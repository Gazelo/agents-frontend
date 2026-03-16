import React from "react";
import {
  LayoutDashboard,
  Bot,
  Briefcase,
  FolderKanban,
  KeyRound,
  ScrollText,
  Settings,
} from "lucide-react";

type Page =
  | "dashboard"
  | "agents"
  | "jobs"
  | "projects"
  | "secrets"
  | "audit"
  | "settings";

interface SidebarProps {
  page: Page;
  onChangePage: (page: Page) => void;
}

const navItems: { id: Page; label: string; icon: React.ComponentType<any> }[] =
  [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "agents", label: "AI Agents", icon: Bot },
    { id: "jobs", label: "Jobs", icon: Briefcase },
    { id: "projects", label: "Projects", icon: FolderKanban },
    { id: "secrets", label: "Secrets", icon: KeyRound },
    { id: "audit", label: "Audit Logs", icon: ScrollText },
    { id: "settings", label: "Settings", icon: Settings },
  ];

const Sidebar: React.FC<SidebarProps> = ({ page, onChangePage }) => {
  return (
    <aside
      className="
        relative z-20 flex h-screen w-64 flex-col
        border-r border-[var(--sidebar-border)]
        bg-[var(--sidebar)]/95
        backdrop-blur-[var(--glass-blur)]
        shadow-[var(--glow-soft)]
      "
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-[var(--neon-blue)]/70 blur-sm" />
      <div className="flex items-center gap-2 px-6 pt-6 pb-4">
        <span className="font-dex text-lg tracking-tight text-primary drop-shadow-[0_0_18px_rgba(205,0,102,0.8)]">
          dex.
        </span>
        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-primary">
          orchestrator
        </span>
      </div>

      <nav className="mt-2 flex flex-1 flex-col gap-1 px-3 pb-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = page === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onChangePage(item.id)}
              className={[
                "group relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition-all",
                active
                  ? "bg-[var(--neon-blue)]/12 border border-[var(--neon-blue)]/60 shadow-[var(--glow-soft)]"
                  : "border border-transparent hover:border-[var(--sidebar-border)] hover:bg-white/5 dark:hover:bg-white/5",
              ].join(" ")}
            >
              <div
                className={[
                  "flex h-9 w-9 items-center justify-center rounded-xl transition-all",
                  active
                    ? "bg-[var(--neon-blue)]/25 text-[var(--neon-blue)] shadow-[0_0_18px_rgba(37,99,235,0.5)]"
                    : "bg-muted/70 text-muted-foreground group-hover:bg-muted group-hover:text-foreground",
                ].join(" ")}
              >
                <Icon className="h-4 w-4" />
              </div>

              <span
                className={[
                  "transition-colors",
                  active ? "text-foreground font-semibold" : "text-muted-foreground",
                ].join(" ")}
              >
                {item.label}
              </span>

              {active && (
                <div className="ml-auto h-6 w-1 rounded-full bg-[var(--neon-blue)]/70 shadow-[0_0_16px_rgba(37,99,235,0.8)]" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-[var(--sidebar-border)] px-4 py-4 text-xs text-muted-foreground">
        <div className="flex items-center justify-between">
          <span>Cluster status</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300 border border-emerald-500/40">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Healthy
          </span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
