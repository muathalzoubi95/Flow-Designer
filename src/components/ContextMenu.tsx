import { useEffect, useRef } from "react";
import {
  Pencil, Trash2, Copy, Power, PowerOff, GitBranch,
  Zap, Database, Globe, Mail, MessageSquare, Clock,
  Code2, BarChart2, Braces, ArrowRightCircle, FileText,
  Filter, Shuffle, Webhook, Settings, Maximize2, RotateCcw,
  ChevronRight
} from "lucide-react";
import { NodeCategory, NODE_CATEGORY_COLORS, NODE_CATEGORY_LABELS, NodeTemplate, NODE_TEMPLATES } from "@/types/workflow";

interface MenuItem {
  type: "item" | "separator" | "submenu";
  label?: string;
  icon?: React.ReactNode;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children?: MenuItem[];
}

interface ContextMenuProps {
  x: number;
  y: number;
  items: MenuItem[];
  onClose: () => void;
}

function MenuItemRow({ item, onClose }: { item: MenuItem; onClose: () => void }) {
  const subMenuRef = useRef<HTMLDivElement>(null);

  if (item.type === "separator") {
    return <div className="h-px mx-2 my-1 bg-border" />;
  }

  if (item.type === "submenu" && item.children) {
    return (
      <div className="relative group/sub">
        <button
          className="w-full flex items-center gap-2.5 px-3 py-1.5 text-sm rounded-md hover:bg-muted text-foreground transition-colors"
          disabled={item.disabled}
        >
          {item.icon && <span className="w-4 h-4 flex-shrink-0 text-muted-foreground">{item.icon}</span>}
          <span className="flex-1 text-left">{item.label}</span>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
        </button>
        {/* Submenu */}
        <div
          ref={subMenuRef}
          className="absolute left-full top-0 ml-1 hidden group-hover/sub:block z-50"
        >
          <div className="min-w-[180px] bg-popover border border-border rounded-xl shadow-xl p-1">
            {item.children.map((child, i) => (
              <MenuItemRow key={i} item={child} onClose={onClose} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={() => {
        item.onClick?.();
        onClose();
      }}
      disabled={item.disabled}
      className={[
        "w-full flex items-center gap-2.5 px-3 py-1.5 text-sm rounded-md transition-colors",
        item.danger
          ? "hover:bg-destructive/10 text-destructive hover:text-destructive"
          : "hover:bg-muted text-foreground",
        item.disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer",
      ].join(" ")}
    >
      {item.icon && (
        <span className={`w-4 h-4 flex-shrink-0 ${item.danger ? "text-destructive" : "text-muted-foreground"}`}>
          {item.icon}
        </span>
      )}
      <span className="flex-1 text-left">{item.label}</span>
      {item.shortcut && (
        <span className="text-xs text-muted-foreground/60 font-mono">{item.shortcut}</span>
      )}
    </button>
  );
}

export function ContextMenu({ x, y, items, onClose }: ContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  // Adjust position so menu doesn't go off screen
  const style: React.CSSProperties = {
    position: "fixed",
    left: x,
    top: y,
    zIndex: 9999,
  };

  // Nudge into viewport after mount
  useEffect(() => {
    if (!menuRef.current) return;
    const rect = menuRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (rect.right > vw) {
      menuRef.current.style.left = `${x - rect.width}px`;
    }
    if (rect.bottom > vh) {
      menuRef.current.style.top = `${y - rect.height}px`;
    }
  }, [x, y]);

  return (
    <div ref={menuRef} style={style}>
      <div className="min-w-[200px] bg-popover border border-border rounded-xl shadow-2xl p-1 backdrop-blur-sm">
        {items.map((item, i) => (
          <MenuItemRow key={i} item={item} onClose={onClose} />
        ))}
      </div>
    </div>
  );
}
