import { useState } from "react";
import {
  RotateCcw, Download, Undo2, Redo2,
  ZoomIn, ZoomOut, Maximize2, Sun, Moon,
  Save, Check, Loader2, ChevronLeft, Wand2, Play, AlertCircle
} from "lucide-react";
import { useReactFlow } from "@xyflow/react";

interface ToolbarProps {
  workflowName: string;
  onWorkflowNameChange: (name: string) => void;
  isRunning: boolean;
  onToggleRun: () => void;
  onReset: () => void;
  onExport: () => void;
  onImport: () => void;
  isDark: boolean;
  onToggleDark: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  nodeCount: number;
  edgeCount: number;
  onBackToDashboard: () => void;
  saveIndicator: "idle" | "saving" | "saved" | "error";
  onGeneratePrompt: () => void;
  onAutoRun: () => void;
}

export function Toolbar({
  workflowName, onWorkflowNameChange,
  onReset, onExport,
  isDark, onToggleDark,
  canUndo, canRedo, onUndo, onRedo,
  nodeCount, edgeCount,
  onBackToDashboard,
  saveIndicator,
  onGeneratePrompt,
  onAutoRun,
}: ToolbarProps) {
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  const [editingName, setEditingName] = useState(false);
  const [tempName, setTempName] = useState(workflowName);

  const SaveIcon = () => {
    if (saveIndicator === "saving") return <Loader2 className="w-3.5 h-3.5 animate-spin" />;
    if (saveIndicator === "saved") return <Check className="w-3.5 h-3.5" />;
    if (saveIndicator === "error") return <AlertCircle className="w-3.5 h-3.5" />;
    return <Save className="w-3.5 h-3.5" />;
  };

  const saveLabel =
    saveIndicator === "saving" ? "Saving..." :
    saveIndicator === "saved" ? "Saved" :
    saveIndicator === "error" ? "Save failed" : "";

  return (
    <header className="h-12 flex items-center justify-between px-4 border-b border-border bg-card/80 backdrop-blur-sm shrink-0 z-10">
      <div className="flex items-center gap-2">
        <button
          onClick={onBackToDashboard}
          className="flex items-center gap-1.5 px-2 py-1 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors text-xs font-medium"
          title="Back to dashboard"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:block">Dashboard</span>
        </button>

        <div className="w-px h-4 bg-border" />

        <div className="flex items-center gap-1.5">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-sm">
            <Wand2 className="w-3 h-3 text-white" />
          </div>
        </div>

        <div className="w-px h-4 bg-border" />

        {editingName ? (
          <input
            autoFocus
            value={tempName}
            onChange={e => setTempName(e.target.value)}
            onBlur={() => { onWorkflowNameChange(tempName); setEditingName(false); }}
            onKeyDown={e => {
              if (e.key === "Enter") { onWorkflowNameChange(tempName); setEditingName(false); }
              if (e.key === "Escape") { setTempName(workflowName); setEditingName(false); }
            }}
            className="text-sm font-semibold text-foreground bg-transparent border-b border-primary focus:outline-none px-1 min-w-0 max-w-[160px]"
          />
        ) : (
          <button
            onClick={() => { setTempName(workflowName); setEditingName(true); }}
            className="text-sm font-semibold text-foreground hover:text-primary transition-colors max-w-[160px] truncate"
          >
            {workflowName}
          </button>
        )}

        <div className="hidden md:flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-muted text-xs text-muted-foreground">
          <span>{nodeCount} blocks</span>
          <span>·</span>
          <span>{edgeCount} connections</span>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <div className="flex items-center gap-0.5 border border-border rounded-lg p-0.5">
          <button onClick={onUndo} disabled={!canUndo} title="Undo"
            className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-foreground"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button onClick={onRedo} disabled={!canRedo} title="Redo"
            className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-foreground"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="hidden md:flex items-center gap-0.5 border border-border rounded-lg p-0.5 ml-1">
          <button onClick={() => zoomOut()} title="Zoom out"
            className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-muted transition-colors text-foreground"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => fitView({ padding: 0.2, duration: 500 })} title="Fit view"
            className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-muted transition-colors text-foreground"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => zoomIn()} title="Zoom in"
            className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-muted transition-colors text-foreground"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <div className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs transition-all ${
          saveIndicator === "saving" ? "text-muted-foreground"
            : saveIndicator === "saved" ? "text-emerald-600 dark:text-emerald-400"
            : saveIndicator === "error" ? "text-destructive"
            : "text-muted-foreground/50"
        }`}>
          <SaveIcon />
          <span>{saveLabel}</span>
        </div>

        <button onClick={onToggleDark}
          className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <button onClick={onExport}
          className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
        >
          <Download className="w-3.5 h-3.5" /> Export
        </button>

        <button onClick={onReset}
          className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          title="Reset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={onAutoRun}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-primary/40 text-primary text-xs font-semibold hover:bg-primary/10 transition-all"
        >
          <Play className="w-3.5 h-3.5" />
          Auto Run
        </button>

        <button
          onClick={onGeneratePrompt}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-primary to-primary/80 text-primary-foreground text-xs font-semibold hover:shadow-md transition-all shadow-sm"
        >
          <Wand2 className="w-3.5 h-3.5" />
          Generate Prompt
        </button>
      </div>
    </header>
  );
}
