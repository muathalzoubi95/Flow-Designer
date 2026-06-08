import { useState } from "react";
import { X, FileText, Sparkles, Wand2, LayoutTemplate } from "lucide-react";

interface NewProjectDialogProps {
  onClose: () => void;
  onCreate: (name: string, description: string, template: "blank" | "webhook" | "schedule") => void;
}

const TEMPLATES = [
  {
    id: "blank" as const,
    icon: <FileText className="w-5 h-5" />,
    label: "Blank",
    description: "Start with an empty canvas",
    color: "text-muted-foreground",
    bg: "bg-muted/50",
    border: "border-border",
  },
  {
    id: "webhook" as const,
    icon: <Wand2 className="w-5 h-5" />,
    label: "Starter Kit",
    description: "Common blocks pre-connected",
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-50 dark:bg-violet-950/30",
    border: "border-violet-200 dark:border-violet-800",
  },
  {
    id: "schedule" as const,
    icon: <LayoutTemplate className="w-5 h-5" />,
    label: "Full Template",
    description: "All prompt categories included",
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-950/30",
    border: "border-blue-200 dark:border-blue-800",
  },
];

export function NewProjectDialog({ onClose, onCreate }: NewProjectDialogProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [template, setTemplate] = useState<"blank" | "webhook" | "schedule">("blank");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onCreate(name.trim(), description.trim(), template);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div
        className="relative w-full max-w-md bg-card border border-border rounded-2xl shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 pt-6 pb-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">New Prompt Project</h2>
              <p className="text-xs text-muted-foreground">Build an AI prompt visually</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-foreground mb-1.5">
              Project Name <span className="text-destructive">*</span>
            </label>
            <input
              autoFocus
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="My SaaS Landing Page"
              className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-foreground mb-1.5">
              Description <span className="text-muted-foreground font-normal normal-case">(optional)</span>
            </label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="What will the AI build for you?"
              rows={2}
              className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-foreground mb-2">
              Start from
            </label>
            <div className="grid grid-cols-3 gap-2">
              {TEMPLATES.map(t => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTemplate(t.id)}
                  className={[
                    "flex flex-col items-center gap-2 p-3 rounded-xl border-2 text-center transition-all",
                    template === t.id
                      ? `${t.bg} ${t.border} ${t.color} shadow-sm`
                      : "border-border hover:border-border hover:bg-muted/50 text-muted-foreground",
                  ].join(" ")}
                >
                  <span className={template === t.id ? t.color : "text-muted-foreground"}>
                    {t.icon}
                  </span>
                  <div>
                    <p className="text-xs font-semibold leading-tight">{t.label}</p>
                    <p className="text-xs text-muted-foreground leading-tight mt-0.5 hidden sm:block">{t.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!name.trim()}
              className="flex-1 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
            >
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
