import { useState, useMemo } from "react";
import { X, Copy, Check, Wand2, Download, RefreshCw } from "lucide-react";
import { Node, Edge } from "@xyflow/react";
import { WorkflowNodeData, NODE_CATEGORY_LABELS } from "@/types/workflow";

interface PromptPreviewProps {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
  onClose: () => void;
}

function generatePrompt(nodes: Node<WorkflowNodeData>[], edges: Edge[]): string {
  const enabledNodes = nodes.filter(n => n.data.enabled !== false).map(n => ({
    ...n,
    data: { ...n.data, config: n.data.config ?? {} },
  }));
  if (enabledNodes.length === 0) return "No prompt blocks configured. Add some blocks and fill in their fields to generate a prompt.";

  const byCategory: Record<string, Node<WorkflowNodeData>[]> = {};
  for (const node of enabledNodes) {
    const cat = node.data.category;
    if (!byCategory[cat]) byCategory[cat] = [];
    byCategory[cat].push(node);
  }

  const sections: string[] = [];

  sections.push("You are an expert AI agent that builds software applications. Based on the following detailed specification, create the requested project.\n");

  // Project / Input section
  if (byCategory["input"]) {
    const lines: string[] = ["## PROJECT OVERVIEW"];
    for (const node of byCategory["input"]) {
      const c = node.data.config;
      if (c.projectType) lines.push(`- **Type**: ${c.projectType}`);
      if (c.projectName) lines.push(`- **Name**: ${c.projectName}`);
      if (c.businessName) lines.push(`- **Business**: ${c.businessName}`);
      if (c.industry) lines.push(`- **Industry**: ${c.industry}`);
      if (c.projectGoal) lines.push(`- **Goal**: ${c.projectGoal}`);
      if (c.businessDesc) lines.push(`- **Description**: ${c.businessDesc}`);
    }
    if (lines.length > 1) sections.push(lines.join("\n"));
  }

  // Context section
  if (byCategory["context"]) {
    const lines: string[] = ["## TARGET AUDIENCE & CONTEXT"];
    for (const node of byCategory["context"]) {
      const c = node.data.config;
      if (node.data.label === "Target Audience") {
        if (c.audience) lines.push(`- **Primary Audience**: ${c.audience}`);
        if (c.ageRange && c.ageRange !== "All ages") lines.push(`- **Age Range**: ${c.ageRange}`);
        if (c.audienceGoals) lines.push(`- **User Needs**: ${c.audienceGoals}`);
      }
      if (node.data.label === "Competitors") {
        if (c.competitors) lines.push(`- **Competitor References**: ${c.competitors}`);
        if (c.differentiator) lines.push(`- **Differentiator**: ${c.differentiator}`);
      }
      if (node.data.label === "User Persona") {
        const persona: string[] = [];
        if (c.personaName) persona.push(`Name: ${c.personaName}`);
        if (c.personaRole) persona.push(`Role: ${c.personaRole}`);
        if (c.techLevel && c.techLevel !== "Basic") persona.push(`Tech level: ${c.techLevel}`);
        if (persona.length > 0) lines.push(`- **User Persona**: ${persona.join(", ")}`);
        if (c.painPoints) lines.push(`- **Pain Points**: ${c.painPoints}`);
      }
    }
    if (lines.length > 1) sections.push(lines.join("\n"));
  }

  // Design section
  if (byCategory["design"]) {
    const lines: string[] = ["## DESIGN & VISUAL DIRECTION"];
    for (const node of byCategory["design"]) {
      const c = node.data.config;
      if (node.data.label === "Visual Style") {
        if (c.style) lines.push(`- **Design Style**: ${c.style}`);
        if (c.colorPreference) lines.push(`- **Colors**: ${c.colorPreference}`);
        if (c.inspiration) lines.push(`- **Inspiration**: ${c.inspiration}`);
      }
      if (node.data.label === "Layout & UX") {
        if (c.layout) lines.push(`- **Layout**: ${c.layout}`);
        if (c.responsive) lines.push(`- **Responsive**: ${c.responsive}`);
        if (c.animations && c.animations !== "None") lines.push(`- **Animations**: ${c.animations}`);
      }
      if (node.data.label === "Brand Voice") {
        if (c.tone) lines.push(`- **Tone**: ${c.tone}`);
        if (c.personality) lines.push(`- **Personality**: ${c.personality}`);
      }
    }
    if (lines.length > 1) sections.push(lines.join("\n"));
  }

  // Features section
  if (byCategory["feature"]) {
    const lines: string[] = ["## FEATURES & FUNCTIONALITY"];
    for (const node of byCategory["feature"]) {
      const c = node.data.config;
      if (node.data.label === "Core Features") {
        if (c.features) lines.push(`### Core Features (${c.priority || "Must have"})\n${c.features}`);
      }
      if (node.data.label === "User Authentication") {
        if (c.authType && c.authType !== "No Authentication") {
          lines.push(`### Authentication`);
          lines.push(`- Method: ${c.authType}`);
          if (c.userRoles) lines.push(`- Roles: ${c.userRoles}`);
          if (c.profileFields) lines.push(`- Profile: ${c.profileFields}`);
        }
      }
      if (node.data.label === "Integrations") {
        if (c.integrations) lines.push(`### Integrations\n${c.integrations}`);
        if (c.apis) lines.push(`### External APIs\n${c.apis}`);
      }
      if (node.data.label === "Data & Database") {
        lines.push(`### Data Model`);
        if (c.dataModels) lines.push(`- Entities: ${c.dataModels}`);
        if (c.dbPreference && c.dbPreference !== "No preference") lines.push(`- Database: ${c.dbPreference}`);
        if (c.dataRelations) lines.push(`- Relationships: ${c.dataRelations}`);
      }
    }
    if (lines.length > 1) sections.push(lines.join("\n"));
  }

  // Content section
  if (byCategory["content"]) {
    const lines: string[] = ["## CONTENT & STRUCTURE"];
    for (const node of byCategory["content"]) {
      const c = node.data.config;
      if (node.data.label === "Pages & Sections") {
        if (c.pages) lines.push(`### Pages\n${c.pages}`);
        if (c.heroContent) lines.push(`### Hero Message\n${c.heroContent}`);
      }
      if (node.data.label === "Call to Action") {
        if (c.primaryCTA) lines.push(`- **Primary CTA**: "${c.primaryCTA}"`);
        if (c.secondaryCTA) lines.push(`- **Secondary CTA**: "${c.secondaryCTA}"`);
        if (c.conversionGoal) lines.push(`- **Conversion Goal**: ${c.conversionGoal}`);
      }
      if (node.data.label === "Media & Assets") {
        if (c.mediaType) lines.push(`- **Media**: ${c.mediaType}`);
        if (c.mediaGuidance) lines.push(`- **Direction**: ${c.mediaGuidance}`);
      }
    }
    if (lines.length > 1) sections.push(lines.join("\n"));
  }

  // Tech section
  if (byCategory["tech"]) {
    const lines: string[] = ["## TECHNICAL REQUIREMENTS"];
    for (const node of byCategory["tech"]) {
      const c = node.data.config;
      if (node.data.label === "Tech Stack") {
        if (c.frontend && c.frontend !== "No preference") lines.push(`- **Frontend**: ${c.frontend}`);
        if (c.backend && c.backend !== "No preference") lines.push(`- **Backend**: ${c.backend}`);
        if (c.styling && c.styling !== "No preference") lines.push(`- **Styling**: ${c.styling}`);
      }
      if (node.data.label === "Deployment") {
        if (c.hosting && c.hosting !== "No preference") lines.push(`- **Hosting**: ${c.hosting}`);
        if (c.domain) lines.push(`- **Domain**: ${c.domain}`);
        if (c.seo) lines.push(`- **SEO**: ${c.seo}`);
      }
      if (node.data.label === "Performance") {
        if (c.perfGoal && c.perfGoal !== "Standard") lines.push(`- **Performance**: ${c.perfGoal}`);
        if (c.scalability) lines.push(`- **Scale**: ${c.scalability}`);
      }
    }
    if (lines.length > 1) sections.push(lines.join("\n"));
  }

  // Output section
  if (byCategory["output"]) {
    const lines: string[] = ["## ADDITIONAL INSTRUCTIONS"];
    for (const node of byCategory["output"]) {
      const c = node.data.config;
      if (c.specialNotes) lines.push(`### Special Notes\n${c.specialNotes}`);
      if (c.doNots) lines.push(`### Avoid\n${c.doNots}`);
      if (c.timeline && c.timeline !== "Flexible") lines.push(`- **Timeline**: ${c.timeline}`);
      if (c.examplePrompt) lines.push(`### Reference Prompt\n${c.examplePrompt}`);
    }
    if (lines.length > 1) sections.push(lines.join("\n"));
  }

  sections.push("\n---\nBuild this project now. Start with the core structure, then add all features and styling. Make sure it's production-ready, fully functional, and visually polished.");

  return sections.join("\n\n");
}

export function PromptPreview({ nodes, edges, onClose }: PromptPreviewProps) {
  const [copied, setCopied] = useState(false);
  const prompt = useMemo(() => generatePrompt(nodes, edges), [nodes, edges]);

  const wordCount = prompt.split(/\s+/).length;
  const enabledCount = nodes.filter(n => n.data.enabled !== false).length;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const area = document.createElement("textarea");
      area.value = prompt;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([prompt], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ai-prompt.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl max-h-[85vh] bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-sm">
              <Wand2 className="w-4.5 h-4.5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">Generated AI Prompt</h2>
              <p className="text-xs text-muted-foreground">
                {enabledCount} blocks · {wordCount} words
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </button>
            <button
              onClick={handleCopy}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shadow-sm ${
                copied
                  ? "bg-emerald-500 text-white"
                  : "bg-primary text-primary-foreground hover:bg-primary/90"
              }`}
            >
              {copied ? <><Check className="w-3.5 h-3.5" /> Copied!</> : <><Copy className="w-3.5 h-3.5" /> Copy Prompt</>}
            </button>
            <button
              onClick={onClose}
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Prompt content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="prose prose-sm dark:prose-invert max-w-none">
            <pre className="whitespace-pre-wrap text-sm leading-relaxed bg-muted/30 rounded-xl border border-border p-5 text-foreground font-sans">
              {prompt}
            </pre>
          </div>
        </div>

        {/* Footer tip */}
        <div className="px-6 py-3 border-t border-border shrink-0 bg-muted/20">
          <p className="text-xs text-muted-foreground text-center">
            Copy this prompt and paste it into your favorite AI tool (ChatGPT, Claude, Cursor, etc.)
          </p>
        </div>
      </div>
    </div>
  );
}
