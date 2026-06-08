import { useCallback, useEffect, useState } from "react";
import { Node, Edge } from "@xyflow/react";
import { useUser } from "@clerk/react";
import { WorkflowNodeData, NODE_TEMPLATES } from "@/types/workflow";
import { defaultNodes, defaultEdges } from "@/data/defaultWorkflow";

const LS_PREFIX = "flowcraft_projects_v2";
const ANON_SCOPE = "__anon__";

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  status: "draft" | "active" | "paused" | "archived";
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
  runCount: number;
  lastRunAt?: string;
  tags: string[];
}

function findTemplate(label: string) {
  return NODE_TEMPLATES.find((t) => t.label === label);
}

function storageKey(scope: string) {
  return `${LS_PREFIX}::${scope}`;
}

function loadProjects(scope: string): Project[] {
  try {
    const raw = localStorage.getItem(storageKey(scope));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Project[]) : [];
  } catch {
    return [];
  }
}

function saveProjects(scope: string, projects: Project[]) {
  try {
    localStorage.setItem(storageKey(scope), JSON.stringify(projects));
  } catch {
    // ignore quota errors
  }
}

function genId() {
  return `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

type Listener = (p: Project[]) => void;
const listenersByScope = new Map<string, Set<Listener>>();
const cacheByScope = new Map<string, Project[]>();

function getCache(scope: string): Project[] {
  let c = cacheByScope.get(scope);
  if (!c) {
    c = loadProjects(scope);
    cacheByScope.set(scope, c);
  }
  return c;
}

function setCache(scope: string, next: Project[]) {
  cacheByScope.set(scope, next);
  saveProjects(scope, next);
  const set = listenersByScope.get(scope);
  if (set) set.forEach((l) => l(next));
}

export function useProjects() {
  const { user, isLoaded } = useUser();
  const scope = user?.id ?? ANON_SCOPE;

  const [projects, setProjects] = useState<Project[]>(() => getCache(scope));

  useEffect(() => {
    setProjects(getCache(scope));
    let set = listenersByScope.get(scope);
    if (!set) {
      set = new Set();
      listenersByScope.set(scope, set);
    }
    const listener: Listener = (p) => setProjects(p);
    set.add(listener);
    return () => {
      set?.delete(listener);
    };
  }, [scope]);

  const createProject = useCallback(
    async (
      name: string,
      description: string,
      template?: "blank" | "webhook" | "schedule",
    ): Promise<Project> => {
      let nodes: Node<WorkflowNodeData>[] = [];
      let edges: Edge[] = [];

      if (template === "webhook") {
        nodes = defaultNodes as Node<WorkflowNodeData>[];
        edges = defaultEdges;
      } else if (template === "schedule") {
        const allTemplateNames = [
          "Project Type",
          "Target Audience",
          "Visual Style",
          "Core Features",
          "Pages & Sections",
          "Tech Stack",
          "Special Instructions",
        ];
        const fullNodes: Node<WorkflowNodeData>[] = allTemplateNames.map(
          (tname, i) => {
            const t = findTemplate(tname);
            const defaultConfig: Record<string, string | string[] | boolean> = {};
            for (const f of t?.fields ?? []) {
              if (f.defaultValue !== undefined) defaultConfig[f.key] = f.defaultValue;
              else defaultConfig[f.key] = "";
            }
            return {
              id: `full-${i + 1}`,
              type: "workflowNode",
              position: { x: 340, y: 40 + i * 170 },
              data: {
                label: t?.label ?? tname,
                description: t?.description ?? "",
                category: t?.category ?? "input",
                icon: t?.icon ?? "rocket",
                enabled: true,
                status: "idle" as const,
                config: defaultConfig,
                fields: t?.fields ?? [],
              },
            };
          },
        );
        const fullEdges: Edge[] = fullNodes.slice(0, -1).map((n, i) => ({
          id: `fe-${i}`,
          source: n.id,
          target: fullNodes[i + 1].id,
          type: "animatedEdge",
          data: { animated: true },
        }));
        nodes = fullNodes;
        edges = fullEdges;
      }

      const now = new Date().toISOString();
      const project: Project = {
        id: genId(),
        name,
        description,
        createdAt: now,
        updatedAt: now,
        status: "draft",
        nodes,
        edges,
        runCount: 0,
        tags: [],
      };
      setCache(scope, [project, ...getCache(scope)]);
      return project;
    },
    [scope],
  );

  const updateProject = useCallback(
    (id: string, updates: Partial<Project>) => {
      setCache(
        scope,
        getCache(scope).map((p) =>
          p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p,
        ),
      );
    },
    [scope],
  );

  const deleteProject = useCallback(
    (id: string) => {
      setCache(scope, getCache(scope).filter((p) => p.id !== id));
    },
    [scope],
  );

  const duplicateProject = useCallback(
    async (id: string): Promise<Project | null> => {
      const original = getCache(scope).find((p) => p.id === id);
      if (!original) return null;
      const now = new Date().toISOString();
      const copy: Project = {
        ...original,
        id: genId(),
        name: `${original.name} (Copy)`,
        createdAt: now,
        updatedAt: now,
      };
      setCache(scope, [copy, ...getCache(scope)]);
      return copy;
    },
    [scope],
  );

  const saveWorkflow = useCallback(
    async (id: string, nodes: Node<WorkflowNodeData>[], edges: Edge[]) => {
      setCache(
        scope,
        getCache(scope).map((p) =>
          p.id === id
            ? { ...p, nodes, edges, updatedAt: new Date().toISOString() }
            : p,
        ),
      );
    },
    [scope],
  );

  return {
    projects,
    isLoading: !isLoaded,
    error: null as Error | null,
    createProject,
    updateProject,
    deleteProject,
    duplicateProject,
    saveWorkflow,
    isSaving: false,
    saveError: null as string | null,
  };
}
