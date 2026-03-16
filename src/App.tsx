import { useState } from "react";
import { Bell, ChevronDown, Moon, Sun } from "lucide-react";
import { useTheme } from "./lib/useTheme";

import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import DashboardPage from "./pages/DashboardPage";
import AgentsPage from "./pages/AgentsPage";
import JobsPage from "./pages/JobsPage";
import ProjectsPage from "./pages/ProjectsPage";
import SecretsPage from "./pages/SecretsPage";
import { CreateAgentDialog } from "./components/modals/CreateAgentDialog";
import AuditLogsPage from "./pages/AuditLogsPage";
import SettingsPage from "./pages/SettingsPage";

export type Page =
  | "dashboard"
  | "agents"
  | "jobs"
  | "projects"
  | "secrets"
  | "audit"
  | "settings";

function App() {
  const [page, setPage] = useState<Page>("dashboard");
  const [agentModalOpen, setAgentModalOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <div
      data-theme={theme}
      className="h-screen overflow-hidden flex bg-background/60 text-foreground transition-colors backdrop-blur-[var(--glass-blur)]"
      style={{ backgroundImage: "var(--app-gradient)" }}
    >
      {/* SIDEBAR (fixed, no scroll) */}
      <Sidebar page={page} onChangePage={setPage} />

      {/* MAIN SHELL */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* HEADER (fixed, no scroll) */}
        <Header theme={theme} onToggleTheme={toggleTheme}>
          <div className="flex items-center gap-4">
            {/* API chip – liquid/glass badge */}
            <div className="px-3 py-2 rounded-xl bg-primary-soft/30 border border-primary/30 flex items-center gap-2 shadow-[var(--glow-soft)] backdrop-blur-[var(--glass-blur)]">
              <svg className="w-4 h-4 text-primary" viewBox="0 0 24 24">
                <path
                  d="M3 12h18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-sm font-medium text-foreground">
                API: 78%
              </span>
            </div>

            {/* Notifications – glass icon button */}
            <button
              className="
                p-2 rounded-xl 
                bg-card/40 
                border border-border/60 
                hover:bg-card/70 
                shadow-[var(--glow-soft)]
                transition-colors
              "
            >
              <Bell className="w-5 h-5 text-muted-foreground" />
            </button>

            {/* Theme toggle – glass pill */}
            <button
              onClick={toggleTheme}
              className="
                theme-toggle p-2 rounded-xl flex items-center
                bg-card/40 border border-border/60
                hover:bg-card/70
                shadow-[var(--glow-soft)]
                transition-colors
              "
            >
              {theme === "light" ? (
                <Sun className="w-5 h-5 text-amber-400" />
              ) : (
                <Moon className="w-5 h-5 text-sky-300" />
              )}
            </button>

            {/* Profile – glass button */}
            <button
              className="
                flex items-center gap-2 p-2 rounded-xl
                bg-card/40 border border-border/60
                hover:bg-card/70
                shadow-[var(--glow-soft)]
                transition-colors
              "
            >
              <img
                src="https://picsum.photos/seed/telekom/32/32.jpg"
                className="w-8 h-8 rounded-full"
                alt="Profile"
              />
              <span className="text-sm font-medium">Admin</span>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </Header>

        {/* CONTENT – the ONLY scrollable area */}
        <main className="flex-1 overflow-y-auto p-6 soft-scrollbar">
          {page === "dashboard" && <DashboardPage />}
          {page === "agents" && (
            <AgentsPage onCreateAgent={() => setAgentModalOpen(true)} />
          )}
          {page === "jobs" && <JobsPage />}
          {page === "projects" && <ProjectsPage />}
          {page === "secrets" && <SecretsPage />}
          {page === "audit" && <AuditLogsPage />}
          {page === "settings" && <SettingsPage />}
        </main>
      </div>

      {/* MODAL – create agent */}
      <CreateAgentDialog
        open={agentModalOpen}
        onOpenChange={setAgentModalOpen}
      />
    </div>
  );
}

export default App;
