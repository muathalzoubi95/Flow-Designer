import { Node, Edge } from "@xyflow/react";
import { WorkflowNodeData, NODE_TEMPLATES } from "@/types/workflow";

function findTemplate(label: string) {
  return NODE_TEMPLATES.find(t => t.label === label);
}

export const defaultNodes: Node<WorkflowNodeData>[] = [
  {
    id: "project-1",
    type: "workflowNode",
    position: { x: 340, y: 40 },
    data: {
      label: "Project Type",
      description: "What are you building?",
      category: "input",
      icon: "rocket",
      enabled: true,
      status: "idle",
      config: { projectType: "Website", projectName: "", projectGoal: "" },
      fields: findTemplate("Project Type")?.fields ?? [],
    },
  },
  {
    id: "audience-1",
    type: "workflowNode",
    position: { x: 140, y: 200 },
    data: {
      label: "Target Audience",
      description: "Who is it for?",
      category: "context",
      icon: "users",
      enabled: true,
      status: "idle",
      config: { audience: "", ageRange: "All ages", audienceGoals: "" },
      fields: findTemplate("Target Audience")?.fields ?? [],
    },
  },
  {
    id: "style-1",
    type: "workflowNode",
    position: { x: 540, y: 200 },
    data: {
      label: "Visual Style",
      description: "Look and feel direction",
      category: "design",
      icon: "palette",
      enabled: true,
      status: "idle",
      config: { style: "Modern & Clean", colorPreference: "", inspiration: "" },
      fields: findTemplate("Visual Style")?.fields ?? [],
    },
  },
  {
    id: "features-1",
    type: "workflowNode",
    position: { x: 140, y: 380 },
    data: {
      label: "Core Features",
      description: "Must-have functionality",
      category: "feature",
      icon: "star",
      enabled: true,
      status: "idle",
      config: { features: "", priority: "Critical - Must have" },
      fields: findTemplate("Core Features")?.fields ?? [],
    },
  },
  {
    id: "pages-1",
    type: "workflowNode",
    position: { x: 540, y: 380 },
    data: {
      label: "Pages & Sections",
      description: "Page structure and content",
      category: "content",
      icon: "file-text",
      enabled: true,
      status: "idle",
      config: { pages: "", heroContent: "" },
      fields: findTemplate("Pages & Sections")?.fields ?? [],
    },
  },
  {
    id: "tech-1",
    type: "workflowNode",
    position: { x: 340, y: 550 },
    data: {
      label: "Tech Stack",
      description: "Technology preferences",
      category: "tech",
      icon: "code",
      enabled: true,
      status: "idle",
      config: { frontend: "No preference", backend: "No preference", styling: "No preference" },
      fields: findTemplate("Tech Stack")?.fields ?? [],
    },
  },
];

export const defaultEdges: Edge[] = [
  { id: "e1-2", source: "project-1", target: "audience-1", type: "animatedEdge", data: { animated: true } },
  { id: "e1-3", source: "project-1", target: "style-1", type: "animatedEdge", data: { animated: true } },
  { id: "e2-4", source: "audience-1", target: "features-1", type: "animatedEdge", data: { animated: true } },
  { id: "e3-5", source: "style-1", target: "pages-1", type: "animatedEdge", data: { animated: true } },
  { id: "e4-6", source: "features-1", target: "tech-1", type: "animatedEdge", data: { animated: true } },
  { id: "e5-6", source: "pages-1", target: "tech-1", type: "animatedEdge", data: { animated: true } },
];
