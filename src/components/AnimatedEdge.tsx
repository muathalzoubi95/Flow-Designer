import { memo } from "react";
import { EdgeProps, getBezierPath, EdgeLabelRenderer } from "@xyflow/react";

interface AnimatedEdgeData {
  label?: string;
  condition?: string;
  animated?: boolean;
}

function AnimatedEdgeInner({
  id, sourceX, sourceY, targetX, targetY,
  sourcePosition, targetPosition,
  data, selected, markerEnd
}: EdgeProps) {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX, sourceY, sourcePosition,
    targetX, targetY, targetPosition,
  });

  const isAnimated = (data as AnimatedEdgeData)?.animated !== false;
  const label = (data as AnimatedEdgeData)?.label;

  return (
    <>
      {/* Background stroke (wider, for hover area) */}
      <path
        id={`${id}-bg`}
        d={edgePath}
        fill="none"
        stroke="transparent"
        strokeWidth={12}
        className="cursor-pointer"
      />

      {/* Glow effect when selected */}
      {selected && (
        <path
          d={edgePath}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth={6}
          strokeOpacity={0.2}
          className="pointer-events-none"
        />
      )}

      {/* Main edge */}
      <path
        id={id}
        d={edgePath}
        fill="none"
        stroke={selected ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))"}
        strokeWidth={selected ? 2.5 : 2}
        strokeOpacity={selected ? 1 : 0.6}
        markerEnd={markerEnd}
        className="transition-all duration-200"
      />

      {/* Animated flow dots */}
      {isAnimated && (
        <path
          d={edgePath}
          fill="none"
          stroke={selected ? "hsl(var(--primary))" : "hsl(var(--primary) / 0.7)"}
          strokeWidth={2}
          strokeDasharray="6 12"
          className="pointer-events-none"
          style={{
            animation: "flow 1.2s linear infinite",
          }}
        />
      )}

      {/* Edge label */}
      {label && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: "absolute",
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: "all",
            }}
            className="px-2 py-0.5 rounded-md bg-card border border-border shadow-sm text-xs font-medium text-foreground nodrag nopan"
          >
            {label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

export const AnimatedEdge = memo(AnimatedEdgeInner);
