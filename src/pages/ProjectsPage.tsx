import React, { useState } from "react";
import { CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  FolderKanban,
  Plus,
  ChevronRight,
  CheckCircle2,
  Clock,
} from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { PanelCard } from "@/components/layout/PanelCard";

type TaskStatus = "backlog" | "in-progress" | "review" | "done";

interface Project {
  id: string;
  name: string;
  owner: string;
  description: string;
}

interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
  agent?: string;
  tag?: string;
  priority?: "low" | "medium" | "high";
}

const projects: Project[] = [
  {
    id: "proj-notetaker",
    name: "Notetaker",
    owner: "Backend Team",
    description: "App for taking and organizing notes.",
  },
  {
    id: "proj-webshop",
    name: "Online Shop",
    owner: "Fullstack Team",
    description: "E-commerce platform for electronics.",
  },
  {
    id: "proj-service",
    name: "Service",
    owner: "Platform Team",
    description: "Microservices for data processing.",
  },
];

const mockTasks: Task[] = [
  {
    id: "TASK-201",
    projectId: "proj-notetaker",
    title: "User authentication API",
    description: "Implement JWT-based login and registration endpoints.",
    status: "backlog",
    tag: "Auth",
    priority: "high",
  },
  {
    id: "TASK-202",
    projectId: "proj-notetaker",
    title: "Note CRUD endpoints",
    description: "Create, update, delete and fetch notes for users.",
    status: "in-progress",
    agent: "Python-Master",
    tag: "Backend",
    priority: "high",
  },
  {
    id: "TASK-203",
    projectId: "proj-notetaker",
    title: "Full-text search",
    description: "Add text indexing and search over notes.",
    status: "review",
    agent: "Data-Bot",
    tag: "Search",
    priority: "medium",
  },
  {
    id: "TASK-204",
    projectId: "proj-notetaker",
    title: "Note tagging system",
    description: "Allow users to categorize notes with tags.",
    status: "done",
    agent: "Backend-Genius",
    tag: "Features",
    priority: "low",
  },

  {
    id: "TASK-301",
    projectId: "proj-webshop",
    title: "Product listing page",
    description: "Create responsive product grid with filters.",
    status: "in-progress",
    agent: "Frontend-Genius",
    tag: "UI",
    priority: "high",
  },
  {
    id: "TASK-302",
    projectId: "proj-webshop",
    title: "Shopping cart logic",
    description: "Implement add/remove items and cart persistence.",
    status: "review",
    agent: "Fullstack-Bot",
    tag: "Cart",
    priority: "high",
  },
  {
    id: "TASK-303",
    projectId: "proj-webshop",
    title: "Payment gateway integration",
    description: "Integrate Stripe for card payments.",
    status: "backlog",
    tag: "Payments",
    priority: "high",
  },
  {
    id: "TASK-304",
    projectId: "proj-webshop",
    title: "Order history page",
    description: "Show past orders with status and invoice download.",
    status: "done",
    agent: "UI-Polisher",
    tag: "UX",
    priority: "medium",
  },

  {
    id: "TASK-401",
    projectId: "proj-service",
    title: "Message queue integration",
    description: "Connect RabbitMQ for async data processing.",
    status: "in-progress",
    agent: "Platform-Bot",
    tag: "Messaging",
    priority: "high",
  },
  {
    id: "TASK-402",
    projectId: "proj-service",
    title: "Data ingestion service",
    description: "Create service that accepts and validates raw data.",
    status: "backlog",
    tag: "Ingestion",
    priority: "medium",
  },
  {
    id: "TASK-403",
    projectId: "proj-service",
    title: "Monitoring & health checks",
    description: "Expose /health and /metrics endpoints for Prometheus.",
    status: "review",
    agent: "DevOps-Bot",
    tag: "Monitoring",
    priority: "high",
  },
  {
    id: "TASK-404",
    projectId: "proj-service",
    title: "Automatic scaling rules",
    description: "Configure HPA autoscaling based on CPU and queue size.",
    status: "done",
    agent: "Cloud-Scaler",
    tag: "Infrastructure",
    priority: "medium",
  },
];


const columnConfig: { key: TaskStatus; title: string; subtitle?: string }[] = [
  { key: "backlog", title: "Backlog", subtitle: "Ideas & planned work" },
  {
    key: "in-progress",
    title: "In Progress",
    subtitle: "Tasks currently running on agents",
  },
  {
    key: "review",
    title: "Ready for Review",
    subtitle: "Waiting for human check",
  },
  { key: "done", title: "Done", subtitle: "Completed & merged" },
];

const ProjectsPage: React.FC = () => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    projects[0]?.id ?? "",
  );

  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  const tasksByStatus = (status: TaskStatus) =>
    mockTasks.filter(
      (t) => t.projectId === selectedProjectId && t.status === status,
    );

  const priorityBadge = (priority?: Task["priority"]) => {
    if (!priority) return null;
    const map: Record<
      NonNullable<Task["priority"]>,
      { label: string; className: string }
    > = {
      low: {
        label: "Low",
        className:
          "bg-emerald-500/10 text-emerald-300 border border-emerald-500/40",
      },
      medium: {
        label: "Medium",
        className:
          "bg-amber-500/10 text-amber-200 border border-amber-500/40",
      },
      high: {
        label: "High",
        className: "bg-rose-500/10 text-rose-300 border border-rose-500/40",
      },
    };
    const cfg = map[priority];
    return (
      <span
        className={`
          inline-flex items-center rounded-full px-2.5 py-0.5
          text-[11px] font-medium
          ${cfg.className}
          backdrop-blur-[var(--glass-blur)]
        `}
      >
        {cfg.label}
      </span>
    );
  };

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <div>
            <h1
              className="
                text-3xl font-semibold tracking-tight
                bg-gradient-to-r from-primary via-[var(--neon-blue)] to-[var(--neon-purple)]
                bg-clip-text text-transparent
              "
            >
              Projects
            </h1>
            <p className="text-sm text-muted-foreground">
              Plan and track tasks for all AI agents.
            </p>
          </div>

          {/* výber projektu */}
          <div className="inline-flex flex-wrap items-center gap-2 text-sm rounded-2xl bg-card/40 px-3 py-2 border border-border/70 shadow-[var(--glow-soft)] backdrop-blur-[var(--glass-blur)]">
            <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Project
            </span>
            <Select
              value={selectedProjectId}
              onValueChange={setSelectedProjectId}
            >
              <SelectTrigger className="h-8 rounded-full border border-border/70 bg-background/60 px-3 text-xs text-foreground shadow-none">
                <SelectValue placeholder="Select project" />
              </SelectTrigger>
              <SelectContent>
                {projects.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    {project.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            className="
              rounded-full border border-border/70
              bg-card/60
              text-sm font-semibold text-foreground
              flex items-center
              shadow-[var(--glow-soft)]
            "
          >
            <FolderKanban className="mr-2 h-4 w-4 text-muted-foreground" />
            Add Project
          </Button>
          <Button
            className="
              rounded-full px-5 py-2 text-sm font-semibold
              bg-primary text-primary-foreground
              hover:bg-primary/90
              shadow-[0_0_24px_rgba(205,0,102,0.6)]
            "
          >
            <Plus className="mr-2 h-4 w-4" />
            Create Task
          </Button>
        </div>
      </div>

      {/* INFO O PROJEKTE */}
      {selectedProject && (
        <PanelCard>
          <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3">
              <div
                className="
                  flex h-11 w-11 items-center justify-center rounded-2xl
                  bg-primary-soft/40 text-primary
                  shadow-[var(--glow-soft)]
                "
              >
                <FolderKanban className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">
                  {selectedProject.name}
                </div>
                <p className="text-xs text-muted-foreground">
                  {selectedProject.description}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span
                className="
                  rounded-full bg-card/60 px-3 py-1 text-xs font-medium
                  border border-border/70
                  backdrop-blur-[var(--glass-blur)]
                "
              >
                Owner: {selectedProject.owner}
              </span>
              <span className="text-xs text-muted-foreground">
                {
                  mockTasks.filter((t) => t.projectId === selectedProjectId)
                    .length
                }{" "}
                tasks
              </span>
            </div>
          </CardContent>
        </PanelCard>
      )}

      {/* KANBAN BOARD */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {columnConfig.map((col) => (
          <PanelCard key={col.key}>
            <CardContent className="flex flex-1 flex-col p-4 min-h-[260px]">
              {/* Column header */}
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    {col.title}
                  </h2>
                  {col.subtitle && (
                    <p className="text-[11px] text-muted-foreground">
                      {col.subtitle}
                    </p>
                  )}
                </div>
                <span
                  className="
                    rounded-full bg-muted/60 px-2 py-0.5 text-xs text-muted-foreground
                    border border-border/60
                    backdrop-blur-[var(--glass-blur)]
                  "
                >
                  {tasksByStatus(col.key).length}
                </span>
              </div>

              {/* Tasks */}
              <div className="space-y-3">
                {tasksByStatus(col.key).map((task) => (
                  <div
                    key={task.id}
                    className="
                      rounded-2xl border border-border/70
                      bg-card/60
                      p-3 text-sm
                      shadow-[var(--glow-soft)]
                      backdrop-blur-[var(--glass-blur)]
                      transition-transform duration-200
                      hover:-translate-y-[1px]
                    "
                  >
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-muted-foreground">
                        {task.id}
                      </span>
                      <div className="flex items-center gap-1">
                        {task.tag && (
                          <span
                            className="
                              rounded-full bg-muted/60 px-2 py-0.5
                              text-[10px] font-medium text-muted-foreground
                              border border-border/60
                            "
                          >
                            {task.tag}
                          </span>
                        )}
                        {priorityBadge(task.priority)}
                      </div>
                    </div>

                    <div className="mb-2 text-[13px] font-semibold text-foreground">
                      {task.title}
                    </div>
                    <p className="mb-3 text-[12px] leading-snug text-muted-foreground">
                      {task.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {task.agent && (
                          <div
                            className="
                              flex items-center gap-1 rounded-full
                              bg-[var(--neon-blue)]/10
                              border border-[var(--neon-blue)]/40
                              px-2 py-0.5 text-[11px] text-[var(--neon-blue)]
                              backdrop-blur-[var(--glass-blur)]
                            "
                          >
                            <span className="mr-1 inline-block h-2 w-2 rounded-full bg-[var(--neon-blue)]" />
                            {task.agent}
                          </div>
                        )}

                        {task.status === "in-progress" && (
                          <span className="flex items-center gap-1 text-[11px] text-amber-400">
                            <Clock className="h-3 w-3" />
                            Running
                          </span>
                        )}
                        {task.status === "review" && (
                          <span className="flex items-center gap-1 text-[11px] text-sky-300">
                            <ChevronRight className="h-3 w-3" />
                            Ready for review
                          </span>
                        )}
                        {task.status === "done" && (
                          <span className="flex items-center gap-1 text-[11px] text-emerald-300">
                            <CheckCircle2 className="h-3 w-3" />
                            Completed
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {tasksByStatus(col.key).length === 0 && (
                  <p
                    className="
                      rounded-2xl border border-dashed border-border/60
                      bg-card/40 p-3 text-center text-xs text-muted-foreground
                      backdrop-blur-[var(--glass-blur)]
                    "
                  >
                    No tasks yet in this column for this project
                  </p>
                )}
              </div>
            </CardContent>
          </PanelCard>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
