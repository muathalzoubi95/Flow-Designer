import { useState } from "react";
import {
  Plus, Search, MoreHorizontal, Play, Pause, Copy, Trash2,
  Zap, GitBranch, ArrowRight,
  TrendingUp, Activity,
  Folder, Sun, Moon, Loader2, AlertCircle
} from "lucide-react";
import { Project, useProjects } from "@/hooks/useProjects";
import { NewProjectDialog } from "@/components/NewProjectDialog";
import flowcraftLogo from "@assets/liftapp_1777076529345.png";

interface DashboardProps {
  onOpenProject: (id: string) => void;
  isDark: boolean;
  onToggleDark: () => void;
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}

const STATUS_CONFIG = {
  draft: { label: "Draft", dot: "bg-muted-foreground/40", text: "text-muted-foreground" },
  active: { label: "Active", dot: "bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400" },
  paused: { label: "Paused", dot: "bg-amber-400", text: "text-amber-600 dark:text-amber-400" },
  archived: { label: "Archived", dot: "bg-muted-foreground/30", text: "text-muted-foreground" },
};

function ProjectCard({
  project,
  onOpen,
  onDuplicate,
  onDelete,
  onStatusChange,
}: {
  project: Project;
  onOpen: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onStatusChange: (status: Project["status"]) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const status = STATUS_CONFIG[project.status];
  const nodeCount = project.nodes.length;
  const edgeCount = project.edges.length;

  const CATEGORY_COLORS: Record<string, string> = {
    input: "bg-violet-400",
    context: "bg-blue-400",
    design: "bg-pink-400",
    feature: "bg-emerald-400",
    content: "bg-amber-400",
    tech: "bg-cyan-400",
    output: "bg-rose-400",
  };

  const categoryCounts = project.nodes.reduce((acc, n) => {
    const cat = (n.data as { category: string }).category;
    acc[cat] = (acc[cat] ?? 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="group relative flex flex-col rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-md transition-all duration-200 overflow-hidden">
      {/* Top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-primary/60 via-primary/30 to-transparent" />

      <div className="flex flex-col flex-1 p-5">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <button
              onClick={onOpen}
              className="text-left font-semibold text-foreground hover:text-primary transition-colors text-sm leading-snug line-clamp-1"
            >
              {project.name}
            </button>
            {project.description && (
              <p className="mt-1 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                {project.description}
              </p>
            )}
          </div>

          {/* Menu */}
          <div className="relative flex-shrink-0">
            <button
              onClick={e => { e.stopPropagation(); setMenuOpen(m => !m); }}
              className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-muted text-muted-foreground hover:text-foreground transition-colors opacity-0 group-hover:opacity-100"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 top-8 z-20 min-w-[160px] bg-popover border border-border rounded-xl shadow-xl p-1">
                  <button
                    onClick={() => { onOpen(); setMenuOpen(false); }}
                    className="w-full flex items-center gap-2.5 px-3 py-1.5 text-sm rounded-md hover:bg-muted text-foreground transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" /> Open
                  </button>
                  <button
                    onClick={() => { onDuplicate(); setMenuOpen(false); }}
                    className="w-full flex items-center gap-2.5 px-3 py-1.5 text-sm rounded-md hover:bg-muted text-foreground transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5 text-muted-foreground" /> Duplicate
                  </button>
                  {project.status === "active" ? (
                    <button
                      onClick={() => { onStatusChange("paused"); setMenuOpen(false); }}
                      className="w-full flex items-center gap-2.5 px-3 py-1.5 text-sm rounded-md hover:bg-muted text-foreground transition-colors"
                    >
                      <Pause className="w-3.5 h-3.5 text-muted-foreground" /> Pause
                    </button>
                  ) : (
                    <button
                      onClick={() => { onStatusChange("active"); setMenuOpen(false); }}
                      className="w-full flex items-center gap-2.5 px-3 py-1.5 text-sm rounded-md hover:bg-muted text-foreground transition-colors"
                    >
                      <Play className="w-3.5 h-3.5 text-muted-foreground" /> Activate
                    </button>
                  )}
                  <div className="h-px mx-2 my-1 bg-border" />
                  <button
                    onClick={() => { onDelete(); setMenuOpen(false); }}
                    className="w-full flex items-center gap-2.5 px-3 py-1.5 text-sm rounded-md hover:bg-destructive/10 text-destructive transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Node type breakdown */}
        {nodeCount > 0 && (
          <div className="flex items-center gap-1 mb-3">
            {Object.entries(categoryCounts).map(([cat, count]) => (
              <div
                key={cat}
                className={`h-1.5 rounded-full ${CATEGORY_COLORS[cat] ?? "bg-gray-400"} transition-all`}
                style={{ width: `${(count / nodeCount) * 100}%`, minWidth: 6 }}
                title={`${count} ${cat}`}
              />
            ))}
          </div>
        )}

        {/* Stats row */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
          <span className="flex items-center gap-1">
            <GitBranch className="w-3 h-3" />
            {nodeCount} blocks
          </span>
          <span className="text-border">·</span>
          <span className="flex items-center gap-1">
            <Activity className="w-3 h-3" />
            {project.runCount} runs
          </span>
          {project.tags.length > 0 && (
            <>
              <span className="text-border">·</span>
              <span className="px-1.5 py-0.5 rounded-md bg-muted text-muted-foreground text-xs">
                {project.tags[0]}
              </span>
            </>
          )}
        </div>

        {/* Footer row */}
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-1.5">
            <div className={`w-1.5 h-1.5 rounded-full ${status.dot} ${project.status === "active" ? "animate-pulse" : ""}`} />
            <span className={`text-xs font-medium ${status.text}`}>{status.label}</span>
          </div>
          <span className="text-xs text-muted-foreground">{timeAgo(project.updatedAt)}</span>
        </div>
      </div>

      {/* Open button (appears on hover) */}
      <button
        onClick={onOpen}
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ background: "transparent" }}
        aria-label="Open project"
      />
      <button
        onClick={e => { e.stopPropagation(); onOpen(); }}
        className="absolute bottom-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold shadow-md opacity-0 group-hover:opacity-100 transition-all translate-y-1 group-hover:translate-y-0 z-10"
      >
        Open <ArrowRight className="w-3 h-3" />
      </button>
    </div>
  );
}

export function Dashboard({ onOpenProject, isDark, onToggleDark }: DashboardProps) {
  const { projects, isLoading, createProject, updateProject, deleteProject, duplicateProject } = useProjects();
  const [showNew, setShowNew] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | Project["status"]>("all");

  const filtered = projects.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || p.status === filter;
    return matchSearch && matchFilter;
  });

  const totalRuns = projects.reduce((s, p) => s + p.runCount, 0);
  const activeCount = projects.filter(p => p.status === "active").length;
  const projectCount = projects.length;
  const lastActivity = projects
    .map(p => p.updatedAt)
    .sort()
    .reverse()[0] ?? null;

  function timeAgo(iso: string | null) {
    if (!iso) return "Never";
    const diff = Date.now() - new Date(iso).getTime();
    const m = Math.floor(diff / 60000);
    if (m < 1) return "Just now";
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    return `${Math.floor(h / 24)}d ago`;
  }

  const FILTER_TABS: { value: "all" | Project["status"]; label: string }[] = [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "paused", label: "Paused" },
    { value: "draft", label: "Draft" },
    { value: "archived", label: "Archived" },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Topbar */}
      <header className="h-14 flex items-center justify-between px-6 border-b border-border bg-card/80 backdrop-blur-sm shrink-0 sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <img src={flowcraftLogo} alt="FlowCraft" className="h-9 w-auto select-none" />
          <span className="text-xs text-muted-foreground border-l border-border pl-3">Dashboard</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleDark}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setShowNew(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all shadow-sm"
          >
            <Plus className="w-4 h-4" />
            New Project
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
        {/* Heading + Stats */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground mb-1">Projects</h1>
          <p className="text-sm text-muted-foreground">Build AI prompts visually with workflow blocks</p>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            {[
              { label: "Total Projects", value: String(projectCount), icon: <Folder className="w-4 h-4" />, color: "text-primary" },
              { label: "Active Workflows", value: String(activeCount), icon: <Activity className="w-4 h-4" />, color: "text-emerald-600 dark:text-emerald-400" },
              { label: "Total Runs", value: String(totalRuns), icon: <TrendingUp className="w-4 h-4" />, color: "text-blue-600 dark:text-blue-400" },
              { label: "Last Activity", value: timeAgo(lastActivity), icon: <GitBranch className="w-4 h-4" />, color: "text-violet-600 dark:text-violet-400" },
            ].map(stat => (
              <div key={stat.label} className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card">
                <div className={`${stat.color} p-2 rounded-lg bg-current/10`}>
                  <span className={stat.color}>{stat.icon}</span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground leading-none">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Search + Filter bar */}
        <div className="flex items-center gap-3 mb-5">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring transition-all"
            />
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-muted border border-border">
            {FILTER_TABS.map(tab => (
              <button
                key={tab.value}
                onClick={() => setFilter(tab.value)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  filter === tab.value
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <Loader2 className="w-8 h-8 text-muted-foreground/50 animate-spin mb-4" />
            <p className="text-sm text-muted-foreground">Loading your projects...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
              <Zap className="w-7 h-7 text-muted-foreground/50" />
            </div>
            <h3 className="text-base font-semibold text-foreground mb-1">
              {search ? "No projects found" : "No projects yet"}
            </h3>
            <p className="text-sm text-muted-foreground mb-5">
              {search ? "Try a different search term" : "Create your first workflow to get started"}
            </p>
            {!search && (
              <button
                onClick={() => setShowNew(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all shadow-sm"
              >
                <Plus className="w-4 h-4" /> Create Project
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* New project card */}
            <button
              onClick={() => setShowNew(true)}
              className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 border-dashed border-border hover:border-primary/50 hover:bg-muted/30 transition-all text-muted-foreground hover:text-foreground group min-h-[180px]"
            >
              <div className="w-10 h-10 rounded-xl border-2 border-dashed border-current flex items-center justify-center group-hover:border-primary group-hover:text-primary transition-colors">
                <Plus className="w-5 h-5" />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold">New Project</p>
                <p className="text-xs text-muted-foreground mt-0.5">Start from scratch or template</p>
              </div>
            </button>

            {filtered.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={() => onOpenProject(project.id)}
                onDuplicate={() => duplicateProject(project.id)}
                onDelete={() => deleteProject(project.id)}
                onStatusChange={status => updateProject(project.id, { status })}
              />
            ))}
          </div>
        )}
      </main>

      {showNew && (
        <NewProjectDialog
          onClose={() => setShowNew(false)}
          onCreate={async (name, desc, template) => {
            try {
              const project = await createProject(name, desc, template);
              onOpenProject(project.id);
            } catch {
            }
          }}
        />
      )}
    </div>
  );
}
