import { useState, useCallback, useRef } from "react";
import { Node, Edge } from "@xyflow/react";
import { WorkflowNodeData } from "@/types/workflow";

interface HistoryState {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
}

export function useWorkflowHistory(initialNodes: Node<WorkflowNodeData>[], initialEdges: Edge[]) {
  const [past, setPast] = useState<HistoryState[]>([]);
  const [present, setPresent] = useState<HistoryState>({ nodes: initialNodes, edges: initialEdges });
  const [future, setFuture] = useState<HistoryState[]>([]);
  const skipNextRef = useRef(false);

  const push = useCallback((nodes: Node<WorkflowNodeData>[], edges: Edge[]) => {
    if (skipNextRef.current) {
      skipNextRef.current = false;
      return;
    }
    setPast(prev => [...prev.slice(-49), present]);
    setPresent({ nodes, edges });
    setFuture([]);
  }, [present]);

  const undo = useCallback(() => {
    if (past.length === 0) return null;
    const previous = past[past.length - 1];
    setPast(prev => prev.slice(0, -1));
    setFuture(prev => [present, ...prev]);
    setPresent(previous);
    skipNextRef.current = true;
    return previous;
  }, [past, present]);

  const redo = useCallback(() => {
    if (future.length === 0) return null;
    const next = future[0];
    setFuture(prev => prev.slice(1));
    setPast(prev => [...prev, present]);
    setPresent(next);
    skipNextRef.current = true;
    return next;
  }, [future, present]);

  return {
    present,
    push,
    undo,
    redo,
    canUndo: past.length > 0,
    canRedo: future.length > 0,
  };
}
