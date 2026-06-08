import { useState, useEffect } from "react";
import { X, Trash2, Power, ChevronDown, CheckCircle } from "lucide-react";
import { Node } from "@xyflow/react";
import { WorkflowNodeData, NODE_CATEGORY_COLORS, NODE_CATEGORY_LABELS, FieldConfig } from "@/types/workflow";

interface NodeEditPanelProps {
  node: Node<WorkflowNodeData> | null;
  onClose: () => void;
  onUpdate: (id: string, data: Partial<WorkflowNodeData>) => void;
  onDelete: (id: string) => void;
}

function FieldRenderer({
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
        className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all placeholder:text-muted-foreground/50"
      />
    );
  }

  if (field.type === "textarea") {
    return (
      <textarea
        value={strValue}
        onChange={e => onChange(field.key, e.target.value)}
        placeholder={field.placeholder}
        rows={3}
        className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all resize-none placeholder:text-muted-foreground/50"
      />
    );
  }

  if (field.type === "select") {
    return (
      <div className="relative">
        <select
          value={strValue || (field.defaultValue as string) || ""}
          onChange={e => onChange(field.key, e.target.value)}
          className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent appearance-none cursor-pointer transition-all"
        >
          {field.options?.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
      </div>
    );
  }

  if (field.type === "toggle") {
    const boolVal = typeof value === "boolean" ? value : field.defaultValue === true;
    return (
      <button
        onClick={() => onChange(field.key, !boolVal)}
        className={`relative w-10 h-5 rounded-full transition-colors ${boolVal ? "bg-primary" : "bg-muted-foreground/30"}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${boolVal ? "translate-x-5" : "translate-x-0"}`} />
      </button>
    );
  }

  return null;
}

export function NodeEditPanel({ node, onClose, onUpdate, onDelete }: NodeEditPanelProps) {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    if (node) setEnabled(node.data.enabled !== false);
  }, [node?.id]);

  if (!node) return null;

  const colors = NODE_CATEGORY_COLORS[node.data.category] ?? NODE_CATEGORY_COLORS["input"];
  const fields = node.data.fields ?? [];

  const handleFieldChange = (key: string, val: string | string[] | boolean) => {
    onUpdate(node.id, {
      config: { ...node.data.config, [key]: val },
    });
  };

  const filledCount = fields.filter(f => {
    const v = node.data.config?.[f.key];
    return v && v !== "" && v !== f.defaultValue;
  }).length;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div>
          <h3 className="font-semibold text-sm text-foreground">{node.data.label}</h3>
          <div className="flex items-center gap-2 mt-0.5">
            <span className={`text-xs font-medium ${colors.text}`}>
              {NODE_CATEGORY_LABELS[node.data.category]}
            </span>
            <span className="text-xs text-muted-foreground">
              {filledCount}/{fields.length} filled
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Fields form */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {fields.map(field => {
          const val = node.data.config?.[field.key];
          const isFilled = val && val !== "" && val !== field.defaultValue;
          return (
            <div key={field.key}>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wide">
                {field.label}
                {isFilled && <CheckCircle className="w-3 h-3 text-emerald-500" />}
              </label>
              <FieldRenderer
                field={field}
                value={val}
                onChange={handleFieldChange}
              />
            </div>
          );
        })}

        {fields.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-6">
            No configurable fields for this node
          </p>
        )}

        {/* Enable toggle */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border">
          <div>
            <p className="text-sm font-medium text-foreground">Enable Node</p>
            <p className="text-xs text-muted-foreground">Disabled nodes are excluded from prompt</p>
          </div>
          <button
            onClick={() => {
              const next = !enabled;
              setEnabled(next);
              onUpdate(node.id, { enabled: next });
            }}
            className={`relative w-10 h-5 rounded-full transition-colors ${enabled ? "bg-primary" : "bg-muted-foreground/30"}`}
          >
            <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${enabled ? "translate-x-5" : "translate-x-0"}`} />
          </button>
        </div>

        {/* Node info */}
        <div className={`p-3 rounded-lg ${colors.bg} border ${colors.border}`}>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5">Node Info</p>
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Type</span>
              <span className={`font-medium ${colors.text}`}>{NODE_CATEGORY_LABELS[node.data.category]}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">ID</span>
              <span className="font-mono text-foreground/70">{node.id.slice(0, 12)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <button
          onClick={() => { onDelete(node.id); onClose(); }}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-destructive/40 text-destructive text-sm font-medium hover:bg-destructive/10 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          Remove Node
        </button>
      </div>
    </div>
  );
}
