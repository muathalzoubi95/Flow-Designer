import { useState, useMemo, useCallback } from "react";
import {
  X, ChevronLeft, ChevronRight, ChevronDown, CheckCircle, Circle,
  Rocket, Building2, Users, Search, UserCircle,
  Palette, Layout, Megaphone, Star, Lock, Plug,
  Database, FileText, Target, ImageIcon, Code2,
  Cloud, Gauge, MessageCircle, Clipboard, Settings,
  Play, Wand2, SkipForward, Check
} from "lucide-react";
import { Node } from "@xyflow/react";
import { WorkflowNodeData, NODE_CATEGORY_COLORS, NODE_CATEGORY_LABELS, FieldConfig } from "@/types/workflow";

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  rocket: Rocket, building: Building2, users: Users, search: Search,
  "user-circle": UserCircle, palette: Palette, layout: Layout,
  megaphone: Megaphone, star: Star, lock: Lock, plug: Plug,
  database: Database, "file-text": FileText, target: Target,
  image: ImageIcon, code: Code2, cloud: Cloud, gauge: Gauge,
  "message-circle": MessageCircle, clipboard: Clipboard,
};

interface AutoRunWizardProps {
  nodes: Node<WorkflowNodeData>[];
  onUpdateNode: (id: string, data: Partial<WorkflowNodeData>) => void;
  onClose: () => void;
  onFinish: () => void;
}

function FieldInput({
  field,
  value,
  onChange,
}: {
  field: FieldConfig;
  value: string | string[] | boolean | undefined;
  onChange: (key: string, val: string | string[] | boolean) => void;
}) {
  const strValue = typeof value === "string" ? value : "";

  if (field.type === "text") {
    return (
      <input
        type="text"
        value={strValue}
        onChange={e => onChange(field.key, e.target.value)}
        placeholder={field.placeholder}
        className="w-full px-4 py-3 text-sm rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all placeholder:text-muted-foreground/50"
      />
    );
  }

  if (field.type === "textarea") {
    return (
      <textarea
        value={strValue}
        onChange={e => onChange(field.key, e.target.value)}
        placeholder={field.placeholder}
        rows={4}
        className="w-full px-4 py-3 text-sm rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all resize-none placeholder:text-muted-foreground/50"
      />
    );
  }

  if (field.type === "select") {
    return (
      <div className="relative">
        <select
          value={strValue || (field.defaultValue as string) || ""}
          onChange={e => onChange(field.key, e.target.value)}
          className="w-full px-4 py-3 text-sm rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent appearance-none cursor-pointer transition-all"
        >
          {field.options?.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
      </div>
    );
  }

  if (field.type === "toggle") {
    const boolVal = typeof value === "boolean" ? value : field.defaultValue === true;
    return (
      <button
        onClick={() => onChange(field.key, !boolVal)}
        className={`relative w-12 h-6 rounded-full transition-colors ${boolVal ? "bg-primary" : "bg-muted-foreground/30"}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${boolVal ? "translate-x-6" : "translate-x-0"}`} />
      </button>
    );
  }

  return null;
}

export function AutoRunWizard({ nodes, onUpdateNode, onClose, onFinish }: AutoRunWizardProps) {
  const enabledNodes = useMemo(
    () => nodes.filter(n => n.data.enabled !== false && (n.data.fields?.length ?? 0) > 0),
    [nodes]
  );

  const [currentStep, setCurrentStep] = useState(0);
  const [animating, setAnimating] = useState(false);

  const totalSteps = enabledNodes.length;
  const currentNode = enabledNodes[currentStep];

  const getNodeProgress = useCallback((node: Node<WorkflowNodeData>) => {
    const fields = node.data.fields ?? [];
    const config = node.data.config ?? {};
    let filled = 0;
    for (const f of fields) {
      const val = config[f.key];
      if (val && val !== "" && val !== f.defaultValue) filled++;
    }
    return { filled, total: fields.length };
  }, []);

  const overallProgress = useMemo(() => {
    let filled = 0, total = 0;
    for (const node of enabledNodes) {
      const p = getNodeProgress(node);
      filled += p.filled;
      total += p.total;
    }
    return total > 0 ? Math.round((filled / total) * 100) : 0;
  }, [enabledNodes, getNodeProgress]);

  const handleFieldChange = useCallback((key: string, val: string | string[] | boolean) => {
    if (!currentNode) return;
    onUpdateNode(currentNode.id, {
      config: { ...(currentNode.data.config ?? {}), [key]: val },
    });
  }, [currentNode, onUpdateNode]);

  const goNext = useCallback(() => {
    if (currentStep < totalSteps - 1) {
      setAnimating(true);
      setTimeout(() => {
        setCurrentStep(s => s + 1);
        setAnimating(false);
      }, 150);
    } else {
      onFinish();
    }
  }, [currentStep, totalSteps, onFinish]);

  const goPrev = useCallback(() => {
    if (currentStep > 0) {
      setAnimating(true);
      setTimeout(() => {
        setCurrentStep(s => s - 1);
        setAnimating(false);
      }, 150);
    }
  }, [currentStep]);

  const goToStep = useCallback((step: number) => {
    setAnimating(true);
    setTimeout(() => {
      setCurrentStep(step);
      setAnimating(false);
    }, 150);
  }, []);

  if (!currentNode) return null;

  const colors = NODE_CATEGORY_COLORS[currentNode.data.category] ?? NODE_CATEGORY_COLORS["input"];
  const IconComponent = ICON_MAP[currentNode.data.icon ?? ""] ?? Settings;
  const fields = currentNode.data.fields ?? [];
  const nodeProgress = getNodeProgress(currentNode);
  const isLastStep = currentStep === totalSteps - 1;

  return (
    <div className="fixed inset-0 z-50 flex bg-black/40 backdrop-blur-sm">
      {/* Left sidebar - Step list */}
      <div className="w-64 bg-card border-r border-border flex flex-col shrink-0">
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-sm">
              <Play className="w-3.5 h-3.5 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Auto Run</h3>
              <p className="text-xs text-muted-foreground">{overallProgress}% complete</p>
            </div>
          </div>
          <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-emerald-500 transition-all duration-500"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2">
          {enabledNodes.map((node, i) => {
            const prog = getNodeProgress(node);
            const isActive = i === currentStep;
            const isDone = prog.filled === prog.total && prog.total > 0;
            const nodeColors = NODE_CATEGORY_COLORS[node.data.category] ?? NODE_CATEGORY_COLORS["input"];
            const NodeIcon = ICON_MAP[node.data.icon ?? ""] ?? Settings;

            return (
              <button
                key={node.id}
                onClick={() => goToStep(i)}
                className={[
                  "w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all mb-0.5",
                  isActive ? `${nodeColors.bg} ${nodeColors.border} border shadow-sm` : "hover:bg-muted/50 border border-transparent",
                ].join(" ")}
              >
                <div className="relative flex-shrink-0">
                  {isDone ? (
                    <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  ) : (
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${isActive ? nodeColors.text + " bg-white/80 dark:bg-black/30" : "bg-muted text-muted-foreground"}`}>
                      <NodeIcon className="w-3 h-3" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-medium truncate ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                    {node.data.label}
                  </p>
                  <p className="text-xs text-muted-foreground/60">
                    {prog.filled}/{prog.total} fields
                  </p>
                </div>
                {isActive && (
                  <ChevronRight className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        <div className="p-3 border-t border-border">
          <button
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-border text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            Exit Wizard
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col bg-background">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-4 border-b border-border bg-card/50">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors.text} bg-white dark:bg-black/20 shadow-sm border ${colors.border}`}>
              <IconComponent className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">{currentNode.data.label}</h2>
              <p className="text-xs text-muted-foreground">
                Step {currentStep + 1} of {totalSteps} · <span className={colors.text}>{NODE_CATEGORY_LABELS[currentNode.data.category]}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground">
              {nodeProgress.filled}/{nodeProgress.total} fields filled
            </span>
            {nodeProgress.filled === nodeProgress.total && nodeProgress.total > 0 && (
              <CheckCircle className="w-4 h-4 text-emerald-500" />
            )}
          </div>
        </div>

        {/* Form */}
        <div className={`flex-1 overflow-y-auto px-8 py-6 transition-opacity duration-150 ${animating ? "opacity-0" : "opacity-100"}`}>
          {currentNode.data.description && (
            <p className="text-sm text-muted-foreground mb-6 max-w-xl">
              {currentNode.data.description}
            </p>
          )}

          <div className="max-w-xl space-y-5">
            {fields.map(field => {
              const val = (currentNode.data.config ?? {})[field.key];
              const isFilled = val && val !== "" && val !== field.defaultValue;
              return (
                <div key={field.key}>
                  <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                    {isFilled ? (
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Circle className="w-3.5 h-3.5 text-muted-foreground/40" />
                    )}
                    {field.label}
                  </label>
                  <FieldInput
                    field={field}
                    value={val}
                    onChange={handleFieldChange}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer navigation */}
        <div className="flex items-center justify-between px-8 py-4 border-t border-border bg-card/50">
          <button
            onClick={goPrev}
            disabled={currentStep === 0}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border text-sm font-medium text-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <div className="flex items-center gap-2">
            {/* Step dots */}
            {enabledNodes.map((_, i) => (
              <button
                key={i}
                onClick={() => goToStep(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === currentStep ? "w-6 bg-primary" :
                  i < currentStep ? "bg-emerald-500" :
                  "bg-muted-foreground/20"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            {!isLastStep && (
              <button
                onClick={goNext}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                Skip
                <SkipForward className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={goNext}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground text-sm font-semibold shadow-sm hover:shadow-md transition-all"
            >
              {isLastStep ? (
                <>
                  <Wand2 className="w-4 h-4" />
                  Generate Prompt
                </>
              ) : (
                <>
                  Next
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
