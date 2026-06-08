import { memo } from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";
import {
  Rocket, Building2, Users, Search, UserCircle,
  Palette, Layout, Megaphone, Star, Lock, Plug,
  Database, FileText, Target, ImageIcon, Code2,
  Cloud, Gauge, MessageCircle, Clipboard,
  Settings, CheckCircle, AlertCircle, Loader2, Power
} from "lucide-react";
import { WorkflowNodeData, NODE_CATEGORY_COLORS, NODE_CATEGORY_LABELS } from "@/types/workflow";

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  rocket: Rocket,
  building: Building2,
  users: Users,
  search: Search,
  "user-circle": UserCircle,
  palette: Palette,
  layout: Layout,
  megaphone: Megaphone,
  star: Star,
  lock: Lock,
  plug: Plug,
  database: Database,
  "file-text": FileText,
  target: Target,
  image: ImageIcon,
  code: Code2,
  cloud: Cloud,
  gauge: Gauge,
  "message-circle": MessageCircle,
  clipboard: Clipboard,
};

type WorkflowNodeProps = NodeProps & {
  data: WorkflowNodeData;
};

function getFilledCount(data: WorkflowNodeData): { filled: number; total: number } {
  const fields = data.fields ?? [];
  const total = fields.length;
  let filled = 0;
  for (const f of fields) {
    const val = (data.config ?? {})[f.key];
    if (val && val !== "" && val !== f.defaultValue) filled++;
  }
  return { filled, total };
}

function WorkflowNodeInner({ data, selected }: WorkflowNodeProps) {
  const colors = NODE_CATEGORY_COLORS[data.category] ?? NODE_CATEGORY_COLORS["input"];
  const IconComponent = ICON_MAP[data.icon ?? ""] ?? Settings;
  const isEnabled = data.enabled !== false;
  const { filled, total } = getFilledCount(data);
  const progress = total > 0 ? (filled / total) * 100 : 0;

  const getStatusIcon = () => {
    switch (data.status) {
      case "running": return <Loader2 className="w-3 h-3 animate-spin text-blue-500" />;
      case "success": return <CheckCircle className="w-3 h-3 text-emerald-500" />;
      case "error": return <AlertCircle className="w-3 h-3 text-rose-500" />;
      default: return null;
    }
  };

  return (
    <div
      className={[
        "workflow-node",
        "relative min-w-[200px] max-w-[240px] rounded-xl border-2 shadow-sm",
        "transition-all duration-200",
        colors.bg, colors.border,
        selected ? "shadow-lg ring-2 ring-primary ring-offset-2" : "hover:shadow-md",
        !isEnabled ? "opacity-60" : "",
      ].join(" ")}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!w-3 !h-3 !border-2 !border-white !bg-gray-400 hover:!bg-primary transition-colors"
      />

      <div className="p-3">
        <div className="flex items-start gap-2.5">
          <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${colors.text} bg-white/70 dark:bg-black/20 shadow-sm`}>
            <IconComponent className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-sm text-foreground truncate leading-tight">{data.label}</span>
              {getStatusIcon()}
            </div>
            <span className={`text-xs font-medium ${colors.text} uppercase tracking-wide`}>
              {NODE_CATEGORY_LABELS[data.category]}
            </span>
          </div>
          {!isEnabled && (
            <Power className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
          )}
        </div>

        {data.description && (
          <p className="mt-2 text-xs text-muted-foreground leading-relaxed line-clamp-2">
            {data.description}
          </p>
        )}

        {/* Progress indicator */}
        {total > 0 && (
          <div className="mt-2.5">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-muted-foreground">
                {filled}/{total} fields
              </span>
              {filled === total && (
                <CheckCircle className="w-3 h-3 text-emerald-500" />
              )}
            </div>
            <div className="h-1 rounded-full bg-black/5 dark:bg-white/10 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  filled === total ? "bg-emerald-500" : "bg-primary/60"
                }`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-3 !h-3 !border-2 !border-white !bg-gray-400 hover:!bg-primary transition-colors"
      />
    </div>
  );
}

export const WorkflowNode = memo(WorkflowNodeInner);
