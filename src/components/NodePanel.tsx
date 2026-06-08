import { useState } from "react";
import { Search, ChevronRight, Plus } from "lucide-react";
import {
  Rocket, Building2, Users, SearchIcon, UserCircle,
  Palette, Layout, Megaphone, Star, Lock, Plug,
  Database, FileText, Target, ImageIcon, Code2,
  Cloud, Gauge, MessageCircle, Clipboard, Settings
} from "lucide-react";
import { NodeTemplate, NODE_TEMPLATES, NODE_CATEGORY_COLORS, NODE_CATEGORY_LABELS, NodeCategory } from "@/types/workflow";

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  rocket: Rocket, building: Building2, users: Users, search: SearchIcon,
  "user-circle": UserCircle, palette: Palette, layout: Layout,
  megaphone: Megaphone, star: Star, lock: Lock, plug: Plug,
  database: Database, "file-text": FileText, target: Target,
  image: ImageIcon, code: Code2, cloud: Cloud, gauge: Gauge,
  "message-circle": MessageCircle, clipboard: Clipboard,
};

interface NodePanelProps {
  onAddNode: (template: NodeTemplate) => void;
}

const CATEGORIES: NodeCategory[] = ["input", "context", "design", "feature", "content", "tech", "output"];

export function NodePanel({ onAddNode }: NodePanelProps) {
  const [search, setSearch] = useState("");
  const [collapsed, setCollapsed] = useState<Set<NodeCategory>>(new Set());

  const filtered = NODE_TEMPLATES.filter(t =>
    t.label.toLowerCase().includes(search.toLowerCase()) ||
    t.description.toLowerCase().includes(search.toLowerCase())
  );

  const byCategory = CATEGORIES.reduce((acc, cat) => {
    acc[cat] = filtered.filter(t => t.category === cat);
    return acc;
  }, {} as Record<NodeCategory, NodeTemplate[]>);

  const toggleCategory = (cat: NodeCategory) => {
    setCollapsed(prev => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  };

  const handleDragStart = (e: React.DragEvent, template: NodeTemplate) => {
    e.dataTransfer.setData("application/workflow-node", JSON.stringify(template));
    e.dataTransfer.effectAllowed = "copy";
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 border-b border-sidebar-border">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-sidebar-foreground/40" />
          <input
            type="text"
            placeholder="Search blocks..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-md bg-sidebar-accent/50 border border-sidebar-border text-sidebar-foreground placeholder:text-sidebar-foreground/40 focus:outline-none focus:border-sidebar-primary transition-colors"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {CATEGORIES.map(cat => {
          const nodes = byCategory[cat];
          if (nodes.length === 0) return null;
          const colors = NODE_CATEGORY_COLORS[cat];
          const isCollapsed = collapsed.has(cat);

          return (
            <div key={cat}>
              <button
                onClick={() => toggleCategory(cat)}
                className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-sidebar-accent/50 transition-colors group"
              >
                <div className={`w-2 h-2 rounded-full ${colors.dot}`} />
                <span className="flex-1 text-left text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/60 group-hover:text-sidebar-foreground/80">
                  {NODE_CATEGORY_LABELS[cat]}
                </span>
                <ChevronRight className={`w-3 h-3 text-sidebar-foreground/40 transition-transform ${isCollapsed ? "" : "rotate-90"}`} />
              </button>

              {!isCollapsed && (
                <div className="ml-1 space-y-0.5">
                  {nodes.map((template) => {
                    const IconComponent = ICON_MAP[template.icon] ?? Settings;
                    return (
                      <div
                        key={template.label}
                        draggable
                        onDragStart={e => handleDragStart(e, template)}
                        onClick={() => onAddNode(template)}
                        className="flex items-center gap-2.5 px-2 py-2 rounded-md cursor-grab active:cursor-grabbing hover:bg-sidebar-accent/70 transition-colors group"
                      >
                        <div className={`flex-shrink-0 w-6 h-6 rounded-md flex items-center justify-center ${colors.text} bg-sidebar-accent/50 group-hover:bg-sidebar-accent`}>
                          <IconComponent className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-sidebar-foreground truncate">{template.label}</p>
                          <p className="text-xs text-sidebar-foreground/50 truncate">{template.description}</p>
                        </div>
                        <Plus className="w-3 h-3 text-sidebar-foreground/30 group-hover:text-sidebar-foreground/60 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-3 border-t border-sidebar-border">
        <p className="text-xs text-sidebar-foreground/40 text-center">
          Drag or click to add prompt blocks
        </p>
      </div>
    </div>
  );
}
