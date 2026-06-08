import { useState, useCallback, useRef, useEffect, useMemo } from "react";
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  addEdge,
  Connection,
  Edge,
  Node,
  useNodesState,
  useEdgesState,
  Panel,
  useReactFlow,
  MarkerType,
  NodeMouseHandler,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { WorkflowNode } from "@/components/WorkflowNode";
import { AnimatedEdge } from "@/components/AnimatedEdge";
import { NodePanel } from "@/components/NodePanel";
import { NodeEditPanel } from "@/components/NodeEditPanel";
import { Toolbar } from "@/components/Toolbar";
import { ContextMenu } from "@/components/ContextMenu";
import { PromptPreview } from "@/components/PromptPreview";
import { AutoRunWizard } from "@/components/AutoRunWizard";
import { WorkflowNodeData, NodeTemplate, NODE_TEMPLATES, NODE_CATEGORY_COLORS, NODE_CATEGORY_LABELS, NodeCategory } from "@/types/workflow";
import { defaultNodes, defaultEdges } from "@/data/defaultWorkflow";
import { useWorkflowHistory } from "@/hooks/useWorkflowHistory";
import { useProjects } from "@/hooks/useProjects";
import {
  SidebarOpen, SidebarClose, Wand2,
  Pencil, Trash2, Copy, Power, PowerOff,
  Rocket, Building2, Users, Search, UserCircle,
  Palette, Layout, Megaphone, Star, Lock, Plug,
  Database, FileText, Target, ImageIcon, Code2,
  Cloud, Gauge, MessageCircle, Clipboard,
  Maximize2, RotateCcw, Settings, PlusCircle, Loader2
} from "lucide-react";

const nodeTypes = { workflowNode: WorkflowNode };
const edgeTypes = { animatedEdge: AnimatedEdge };

function generateId() {
  return `node-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

const defaultEdgeOptions = {
  type: "animatedEdge",
  data: { animated: true },
  markerEnd: {
    type: MarkerType.ArrowClosed,
    width: 16,
    height: 16,
    color: "hsl(var(--muted-foreground))",
  },
};

const ICON_MAP: Record<string, React.ReactElement> = {
  rocket: <Rocket className="w-3.5 h-3.5" />,
  building: <Building2 className="w-3.5 h-3.5" />,
  users: <Users className="w-3.5 h-3.5" />,
  search: <Search className="w-3.5 h-3.5" />,
  "user-circle": <UserCircle className="w-3.5 h-3.5" />,
  palette: <Palette className="w-3.5 h-3.5" />,
  layout: <Layout className="w-3.5 h-3.5" />,
  megaphone: <Megaphone className="w-3.5 h-3.5" />,
  star: <Star className="w-3.5 h-3.5" />,
  lock: <Lock className="w-3.5 h-3.5" />,
  plug: <Plug className="w-3.5 h-3.5" />,
  database: <Database className="w-3.5 h-3.5" />,
  "file-text": <FileText className="w-3.5 h-3.5" />,
  target: <Target className="w-3.5 h-3.5" />,
  image: <ImageIcon className="w-3.5 h-3.5" />,
  code: <Code2 className="w-3.5 h-3.5" />,
  cloud: <Cloud className="w-3.5 h-3.5" />,
  gauge: <Gauge className="w-3.5 h-3.5" />,
  "message-circle": <MessageCircle className="w-3.5 h-3.5" />,
  clipboard: <Clipboard className="w-3.5 h-3.5" />,
};

interface ContextMenuState {
  x: number;
  y: number;
  nodeId?: string;
  flowPosition?: { x: number; y: number };
}

const CATEGORIES: NodeCategory[] = ["input", "context", "design", "feature", "content", "tech", "output"];

interface WorkflowEditorProps {
  projectId: string;
  isDark: boolean;
  onToggleDark: () => void;
  onBackToDashboard: () => void;
}

export function WorkflowEditor({ projectId, isDark, onToggleDark, onBackToDashboard }: WorkflowEditorProps) {
  const { projects, isLoading, updateProject, saveWorkflow } = useProjects();
  const project = projects.find(p => p.id === projectId);

  const initialNodes = useMemo(
    () => (project?.nodes ?? defaultNodes) as Node<WorkflowNodeData>[],
    []
  );
  const initialEdges = useMemo(() => project?.edges ?? defaultEdges, []);

  const [nodes, setNodes, onNodesChange] = useNodesState<Node<WorkflowNodeData>>(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const initializedRef = useRef(false);
  const [selectedNode, setSelectedNode] = useState<Node<WorkflowNodeData> | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [leftPanelOpen, setLeftPanelOpen] = useState(true);
  const [rightPanelOpen, setRightPanelOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [showAutoRun, setShowAutoRun] = useState(false);
  const [saveIndicator, setSaveIndicator] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const { screenToFlowPosition, fitView } = useReactFlow();
  const history = useWorkflowHistory(initialNodes, initialEdges);

  const triggerSave = useCallback((n: Node<WorkflowNodeData>[], e: Edge[]) => {
    clearTimeout(saveTimer.current);
    setSaveIndicator("saving");
    saveTimer.current = setTimeout(async () => {
      try {
        await saveWorkflow(projectId, n, e);
        setSaveIndicator("saved");
        setTimeout(() => setSaveIndicator("idle"), 2000);
      } catch {
        setSaveIndicator("error");
        setTimeout(() => setSaveIndicator("idle"), 4000);
      }
    }, 800);
  }, [projectId, saveWorkflow]);

  useEffect(() => {
    if (!initializedRef.current && project) {
      initializedRef.current = true;
      const projectNodes = (project.nodes ?? defaultNodes) as Node<WorkflowNodeData>[];
      const projectEdges = project.edges ?? defaultEdges;
      setNodes(projectNodes);
      setEdges(projectEdges);
    }
  }, [project]);

  useEffect(() => {
    if (selectedNode) {
      const found = nodes.find(n => n.id === selectedNode.id);
      if (found) setSelectedNode(found as Node<WorkflowNodeData>);
    }
  }, [nodes]);

  const onConnect = useCallback(
    (params: Connection) => {
      const newEdges = addEdge({ ...params, ...defaultEdgeOptions }, edges);
      setEdges(newEdges);
      history.push(nodes, newEdges);
      triggerSave(nodes, newEdges);
    },
    [edges, nodes, history, triggerSave]
  );

  const onNodeClick: NodeMouseHandler = useCallback((_, node) => {
    setSelectedNode(node as Node<WorkflowNodeData>);
    setRightPanelOpen(true);
    setContextMenu(null);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
    setRightPanelOpen(false);
    setContextMenu(null);
  }, []);

  const onNodeContextMenu = useCallback((e: React.MouseEvent, node: Node) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY, nodeId: node.id });
    setSelectedNode(node as Node<WorkflowNodeData>);
  }, []);

  const onPaneContextMenu = useCallback((e: React.MouseEvent | MouseEvent) => {
    e.preventDefault();
    const bounds = reactFlowWrapper.current?.getBoundingClientRect();
    const clientX = (e as React.MouseEvent).clientX;
    const clientY = (e as React.MouseEvent).clientY;
    const flowPos = screenToFlowPosition({
      x: clientX - (bounds?.left ?? 0),
      y: clientY - (bounds?.top ?? 0),
    });
    setContextMenu({ x: clientX, y: clientY, flowPosition: flowPos });
    setSelectedNode(null);
  }, [screenToFlowPosition]);

  const handleNodesChange = useCallback((changes: Parameters<typeof onNodesChange>[0]) => {
    onNodesChange(changes);
    const isSignificant = changes.some(c => c.type === "remove" || c.type === "add" || c.type === "position");
    if (isSignificant) {
      setTimeout(() => { triggerSave(nodes, edges); }, 50);
    }
  }, [onNodesChange, nodes, edges, triggerSave]);

  const addNode = useCallback((template: NodeTemplate, position?: { x: number; y: number }) => {
    const pos = position ?? screenToFlowPosition({
      x: (reactFlowWrapper.current?.clientWidth ?? 800) / 2,
      y: (reactFlowWrapper.current?.clientHeight ?? 600) / 2,
    });

    const defaultConfig: Record<string, string | string[] | boolean> = {};
    for (const f of template.fields) {
      if (f.defaultValue !== undefined) defaultConfig[f.key] = f.defaultValue;
      else defaultConfig[f.key] = "";
    }

    const newNode: Node<WorkflowNodeData> = {
      id: generateId(),
      type: "workflowNode",
      position: {
        x: pos.x - 100 + (position ? 0 : Math.random() * 40 - 20),
        y: pos.y - 60 + (position ? 0 : Math.random() * 40 - 20),
      },
      data: {
        label: template.label,
        description: template.description,
        category: template.category,
        icon: template.icon,
        enabled: true,
        status: "idle",
        config: defaultConfig,
        fields: template.fields,
      },
    };

    const newNodes = [...nodes, newNode];
    setNodes(newNodes);
    history.push(newNodes, edges);
    triggerSave(newNodes, edges);
    setSelectedNode(newNode);
    setRightPanelOpen(true);
  }, [nodes, edges, history, screenToFlowPosition, triggerSave]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const raw = e.dataTransfer.getData("application/workflow-node");
    if (!raw) return;
    try {
      const template: NodeTemplate = JSON.parse(raw);
      const bounds = reactFlowWrapper.current?.getBoundingClientRect();
      const position = screenToFlowPosition({
        x: e.clientX - (bounds?.left ?? 0),
        y: e.clientY - (bounds?.top ?? 0),
      });
      addNode(template, position);
    } catch { /* noop */ }
  }, [addNode, screenToFlowPosition]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  }, []);

  const handleUpdateNode = useCallback((id: string, data: Partial<WorkflowNodeData>) => {
    setNodes(prev => {
      const updated = prev.map(n => n.id === id ? { ...n, data: { ...n.data, ...data } } : n);
      triggerSave(updated, edges);
      return updated;
    });
  }, [edges, triggerSave]);

  const handleDeleteNode = useCallback((id: string) => {
    const newNodes = nodes.filter(n => n.id !== id);
    const newEdges = edges.filter(e => e.source !== id && e.target !== id);
    setNodes(newNodes);
    setEdges(newEdges);
    history.push(newNodes, newEdges);
    triggerSave(newNodes, newEdges);
    setSelectedNode(null);
    setRightPanelOpen(false);
  }, [nodes, edges, history, triggerSave]);

  const handleDuplicateNode = useCallback((id: string) => {
    const original = nodes.find(n => n.id === id) as Node<WorkflowNodeData> | undefined;
    if (!original) return;
    const newNode: Node<WorkflowNodeData> = {
      ...original,
      id: generateId(),
      position: { x: original.position.x + 40, y: original.position.y + 40 },
      data: { ...original.data, config: { ...original.data.config } },
      selected: false,
    };
    const newNodes = [...nodes, newNode];
    setNodes(newNodes);
    history.push(newNodes, edges);
    triggerSave(newNodes, edges);
    setSelectedNode(newNode);
    setRightPanelOpen(true);
  }, [nodes, edges, history, triggerSave]);

  const handleUndo = useCallback(() => {
    const prev = history.undo();
    if (prev) { setNodes(prev.nodes); setEdges(prev.edges); }
  }, [history]);

  const handleRedo = useCallback(() => {
    const next = history.redo();
    if (next) { setNodes(next.nodes); setEdges(next.edges); }
  }, [history]);

  const handleReset = useCallback(() => {
    setNodes(defaultNodes as Node<WorkflowNodeData>[]);
    setEdges(defaultEdges);
    setSelectedNode(null);
    setRightPanelOpen(false);
    history.push(defaultNodes as Node<WorkflowNodeData>[], defaultEdges);
    triggerSave(defaultNodes as Node<WorkflowNodeData>[], defaultEdges);
  }, [history, triggerSave]);

  const handleExport = useCallback(() => {
    const data = { name: project?.name, nodes, edges };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(project?.name ?? "prompt").replace(/\s+/g, "-").toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [project?.name, nodes, edges]);

  const buildNodeContextMenu = useCallback((nodeId: string) => {
    const node = nodes.find(n => n.id === nodeId) as Node<WorkflowNodeData> | undefined;
    if (!node) return [];
    const isEnabled = node.data.enabled !== false;
    return [
      { type: "item" as const, label: "Edit Block", icon: <Pencil className="w-3.5 h-3.5" />, shortcut: "Click",
        onClick: () => { setSelectedNode(node); setRightPanelOpen(true); } },
      { type: "item" as const, label: "Duplicate", icon: <Copy className="w-3.5 h-3.5" />, shortcut: "⌘D",
        onClick: () => handleDuplicateNode(nodeId) },
      { type: "item" as const, label: isEnabled ? "Exclude from Prompt" : "Include in Prompt",
        icon: isEnabled ? <PowerOff className="w-3.5 h-3.5" /> : <Power className="w-3.5 h-3.5" />,
        onClick: () => handleUpdateNode(nodeId, { enabled: !isEnabled }) },
      { type: "separator" as const },
      { type: "item" as const, label: "Remove", icon: <Trash2 className="w-3.5 h-3.5" />, shortcut: "Del", danger: true,
        onClick: () => handleDeleteNode(nodeId) },
    ];
  }, [nodes, handleDuplicateNode, handleUpdateNode, handleDeleteNode]);

  const buildPaneContextMenu = useCallback((flowPos: { x: number; y: number }) => {
    const addByCategory = CATEGORIES.map(cat => ({
      type: "submenu" as const,
      label: NODE_CATEGORY_LABELS[cat],
      icon: <div className={`w-2 h-2 rounded-full ${NODE_CATEGORY_COLORS[cat].dot}`} />,
      children: NODE_TEMPLATES.filter(t => t.category === cat).map(t => ({
        type: "item" as const,
        label: t.label,
        icon: ICON_MAP[t.icon] ?? <Settings className="w-3.5 h-3.5" />,
        onClick: () => addNode(t, flowPos),
      })),
    }));
    return [
      { type: "submenu" as const, label: "Add Block", icon: <PlusCircle className="w-3.5 h-3.5" />, children: addByCategory },
      { type: "separator" as const },
      { type: "item" as const, label: "Fit View", icon: <Maximize2 className="w-3.5 h-3.5" />,
        onClick: () => fitView({ padding: 0.2, duration: 500 }) },
      { type: "item" as const, label: "Reset", icon: <RotateCcw className="w-3.5 h-3.5" />, onClick: handleReset },
    ];
  }, [addNode, fitView, handleReset]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "z") {
        e.preventDefault();
        if (e.shiftKey) handleRedo(); else handleUndo();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "d") {
        e.preventDefault();
        if (selectedNode) handleDuplicateNode(selectedNode.id);
      }
      if (e.key === "Delete" || e.key === "Backspace") {
        if (selectedNode && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA" && document.activeElement?.tagName !== "SELECT") {
          handleDeleteNode(selectedNode.id);
        }
      }
      if (e.key === "Escape") {
        setSelectedNode(null); setRightPanelOpen(false); setContextMenu(null); setShowPrompt(false); setShowAutoRun(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleUndo, handleRedo, selectedNode, handleDeleteNode, handleDuplicateNode]);

  const contextMenuItems = contextMenu
    ? contextMenu.nodeId ? buildNodeContextMenu(contextMenu.nodeId)
    : contextMenu.flowPosition ? buildPaneContextMenu(contextMenu.flowPosition) : []
    : [];

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      <Toolbar
        workflowName={project?.name ?? "Untitled"}
        onWorkflowNameChange={name => updateProject(projectId, { name })}
        isRunning={isRunning}
        onToggleRun={() => {}}
        onReset={handleReset}
        onExport={handleExport}
        onImport={() => {}}
        isDark={isDark}
        onToggleDark={onToggleDark}
        canUndo={history.canUndo}
        canRedo={history.canRedo}
        onUndo={handleUndo}
        onRedo={handleRedo}
        nodeCount={nodes.length}
        edgeCount={edges.length}
        onBackToDashboard={onBackToDashboard}
        saveIndicator={saveIndicator}
        onGeneratePrompt={() => setShowPrompt(true)}
        onAutoRun={() => setShowAutoRun(true)}
      />

      {isLoading && !project && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">Loading workflow…</p>
          </div>
        </div>
      )}

      <div className="flex flex-1 overflow-hidden">
        <aside className={`flex-shrink-0 border-r border-border bg-sidebar overflow-hidden transition-all duration-300 ease-in-out ${leftPanelOpen ? "w-60" : "w-0"}`}>
          {leftPanelOpen && (
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between px-3 py-2.5 border-b border-sidebar-border">
                <span className="text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/60">Prompt Blocks</span>
              </div>
              <NodePanel onAddNode={addNode} />
            </div>
          )}
        </aside>

        <div className="flex-1 relative" ref={reactFlowWrapper}>
          <button
            onClick={() => setLeftPanelOpen(o => !o)}
            className="absolute top-3 left-3 z-10 w-8 h-8 flex items-center justify-center rounded-lg bg-card border border-border shadow-sm hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
          >
            {leftPanelOpen ? <SidebarClose className="w-4 h-4" /> : <SidebarOpen className="w-4 h-4" />}
          </button>

          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={handleNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            onNodeContextMenu={onNodeContextMenu}
            onPaneContextMenu={onPaneContextMenu}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            defaultEdgeOptions={defaultEdgeOptions}
            fitView
            fitViewOptions={{ padding: 0.3 }}
            minZoom={0.2}
            maxZoom={2}
            snapToGrid
            snapGrid={[16, 16]}
            deleteKeyCode={null}
            proOptions={{ hideAttribution: true }}
          >
            <Background variant={BackgroundVariant.Dots} gap={20} size={1}
              color={isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"} />
            <Controls showInteractive={false} />
            <MiniMap
              nodeColor={(node) => {
                const data = node.data as WorkflowNodeData;
                const colors: Record<string, string> = {
                  input: "#8b5cf6", context: "#3b82f6", design: "#ec4899",
                  feature: "#10b981", content: "#f59e0b", tech: "#06b6d4", output: "#f43f5e",
                };
                return colors[data.category] ?? "#94a3b8";
              }}
              maskColor={isDark ? "rgba(0,0,0,0.6)" : "rgba(240,242,248,0.7)"}
              position="bottom-right"
              style={{ width: 160, height: 100 }}
            />
            <Panel position="bottom-left">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-card/90 border border-border shadow-sm text-xs text-muted-foreground backdrop-blur-sm">
                <Wand2 className="w-3 h-3 text-primary" />
                <span>Click <strong>Auto Run</strong> for guided flow or <strong>Generate Prompt</strong> to build</span>
              </div>
            </Panel>
            <Panel position="top-center">
              <div className="px-3 py-1 rounded-full bg-card/80 border border-border shadow-sm text-xs text-muted-foreground backdrop-blur-sm opacity-60">
                Click blocks to configure · Connect to organize · Generate to build prompt
              </div>
            </Panel>
          </ReactFlow>
        </div>

        <aside className={`flex-shrink-0 border-l border-border bg-card overflow-hidden transition-all duration-300 ease-in-out ${rightPanelOpen && selectedNode ? "w-72" : "w-0"}`}>
          {rightPanelOpen && selectedNode && (
            <NodeEditPanel
              node={selectedNode}
              onClose={() => { setRightPanelOpen(false); setSelectedNode(null); }}
              onUpdate={handleUpdateNode}
              onDelete={handleDeleteNode}
            />
          )}
        </aside>
      </div>

      {contextMenu && contextMenuItems.length > 0 && (
        <ContextMenu x={contextMenu.x} y={contextMenu.y} items={contextMenuItems} onClose={() => setContextMenu(null)} />
      )}

      {showPrompt && (
        <PromptPreview
          nodes={nodes}
          edges={edges}
          onClose={() => setShowPrompt(false)}
        />
      )}

      {showAutoRun && (
        <AutoRunWizard
          nodes={nodes}
          onUpdateNode={handleUpdateNode}
          onClose={() => setShowAutoRun(false)}
          onFinish={() => { setShowAutoRun(false); setShowPrompt(true); }}
        />
      )}
    </div>
  );
}

