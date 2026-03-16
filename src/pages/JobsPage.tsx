import React from "react";
import { CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Play,
  Square,
  Clock,
  AlertTriangle,
  Filter,
  RefreshCw,
  Eye,
} from "lucide-react";
import { PanelCard } from "@/components/layout/PanelCard";

type JobStatus = "running" | "failed" | "queued" | "completed";

interface Job {
  id: string;
  name: string;
  agent: string;
  status: JobStatus;
  startedAt: string;
  duration: string;
}

const jobs: Job[] = [
  {
    id: "JOB-201",
    name: "Notetaker – Note CRUD endpoints",
    agent: "Python-Master",
    status: "running",
    startedAt: "3 min ago",
    duration: "00:03:12",
  },
  {
    id: "JOB-202",
    name: "Notetaker – Full-text search indexing",
    agent: "Data-Bot",
    status: "queued",
    startedAt: "—",
    duration: "—",
  },
  {
    id: "JOB-301",
    name: "Online Shop – Product listing page build",
    agent: "Frontend-Genius",
    status: "completed",
    startedAt: "45 min ago",
    duration: "00:10:27",
  },
  {
    id: "JOB-302",
    name: "Online Shop – Payment gateway integration",
    agent: "Fullstack-Bot",
    status: "failed",
    startedAt: "1 h ago",
    duration: "00:04:03",
  },
  {
    id: "JOB-401",
    name: "Service – Message queue worker rollout",
    agent: "Platform-Bot",
    status: "running",
    startedAt: "8 min ago",
    duration: "00:08:01",
  },
  {
    id: "JOB-402",
    name: "Service – Monitoring & health checks deploy",
    agent: "DevOps-Bot",
    status: "completed",
    startedAt: "2 h ago",
    duration: "00:06:45",
  },
];

const StatCard: React.FC<{
  label: string;
  value: number;
  icon: React.ReactNode;
}> = ({ label, value, icon }) => (
  <PanelCard>
    <CardContent className="flex items-center justify-between p-5">
      <div className="space-y-1">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <p className="text-2xl font-semibold text-foreground">{value}</p>
      </div>
      <div
        className="
          flex h-11 w-11 items-center justify-center rounded-2xl
          bg-primary-soft/40 text-primary
          shadow-[var(--glow-soft)]
        "
      >
        {icon}
      </div>
    </CardContent>
  </PanelCard>
);

const statusBadge = (status: JobStatus) => {
  switch (status) {
    case "running":
      return (
        <span
          className="
            inline-flex items-center gap-1 rounded-full
            bg-emerald-500/10 text-emerald-300
            border border-emerald-500/40
            px-3 py-1 text-xs font-medium
            backdrop-blur-[var(--glass-blur)]
          "
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Running
        </span>
      );
    case "failed":
      return (
        <span
          className="
            inline-flex items-center gap-1 rounded-full
            bg-rose-500/10 text-rose-300
            border border-rose-500/40
            px-3 py-1 text-xs font-medium
            backdrop-blur-[var(--glass-blur)]
          "
        >
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          Failed
        </span>
      );
    case "queued":
      return (
        <span
          className="
            inline-flex items-center gap-1 rounded-full
            bg-amber-500/10 text-amber-200
            border border-amber-500/40
            px-3 py-1 text-xs font-medium
            backdrop-blur-[var(--glass-blur)]
          "
        >
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          Queued
        </span>
      );
    case "completed":
      return (
        <span
          className="
            inline-flex items-center gap-1 rounded-full
            bg-sky-500/10 text-sky-300
            border border-sky-500/40
            px-3 py-1 text-xs font-medium
            backdrop-blur-[var(--glass-blur)]
          "
        >
          <span className="h-2 w-2 rounded-full bg-sky-400" />
          Completed
        </span>
      );
  }
};

const JobsPage: React.FC = () => {
  const totalJobs = jobs.length;
  const runningJobs = jobs.filter((j) => j.status === "running").length;
  const failedJobs = jobs.filter((j) => j.status === "failed").length;
  const queuedJobs = jobs.filter((j) => j.status === "queued").length;

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="
              text-3xl font-semibold tracking-tight
              bg-gradient-to-r from-primary via-[var(--neon-blue)] to-[var(--neon-purple)]
              bg-clip-text text-transparent
            "
          >
            Jobs
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track and inspect all running and historical jobs.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="
              rounded-full border border-border/70
              bg-card/60
              shadow-[var(--glow-soft)]
              flex items-center
            "
          >
            <Filter className="mr-2 h-4 w-4 text-muted-foreground" />
            <span className="text-xs font-medium">Filter</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="
              rounded-full border border-border/70
              bg-card/60
              shadow-[var(--glow-soft)]
              flex items-center
            "
          >
            <RefreshCw className="mr-2 h-4 w-4 text-muted-foreground" />
            <span className="text-xs font-medium">Refresh</span>
          </Button>
        </div>
      </div>

      {/* STATS ROW */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Jobs"
          value={totalJobs}
          icon={<Clock className="h-4 w-4" />}
        />
        <StatCard
          label="Running"
          value={runningJobs}
          icon={<Play className="h-4 w-4 text-emerald-400" />}
        />
        <StatCard
          label="Failed"
          value={failedJobs}
          icon={<AlertTriangle className="h-4 w-4 text-rose-400" />}
        />
        <StatCard
          label="Queued"
          value={queuedJobs}
          icon={<Square className="h-4 w-4 text-amber-300" />}
        />
      </div>

      {/* JOBS TABLE */}
      <PanelCard>
        <CardContent className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Recent Jobs
              </h2>
              <p className="text-xs text-muted-foreground">
                Showing last {jobs.length} jobs
              </p>
            </div>
            <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              LIVE SNAPSHOT
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr
                  className="
                    text-xs uppercase tracking-[0.14em]
                    text-muted-foreground
                  "
                >
                  <th className="pb-3 pr-4 font-medium">Job</th>
                  <th className="pb-3 pr-4 font-medium">Agent</th>
                  <th className="pb-3 pr-4 font-medium">Status</th>
                  <th className="pb-3 pr-4 font-medium">Started</th>
                  <th className="pb-3 pr-4 font-medium">Duration</th>
                  <th className="pb-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr
                    key={job.id}
                    className="
                      border-t border-border/60
                      hover:bg-card/40
                      transition-colors
                    "
                  >
                    <td className="py-3 pr-4 align-top">
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-foreground">
                          {job.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {job.id}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 pr-4 align-top">
                      <span className="inline-flex items-center rounded-full bg-muted/60 px-3 py-1 text-xs text-muted-foreground">
                        {job.agent}
                      </span>
                    </td>
                    <td className="py-3 pr-4 align-top">
                      {statusBadge(job.status)}
                    </td>
                    <td className="py-3 pr-4 align-top">
                      <span className="text-sm text-muted-foreground">
                        {job.startedAt}
                      </span>
                    </td>
                    <td className="py-3 pr-4 align-top">
                      <span className="text-sm text-muted-foreground">
                        {job.duration}
                      </span>
                    </td>
                    <td className="py-3 pl-4 text-right align-top">
                      <button
                        className="
                          inline-flex items-center gap-1
                          rounded-full px-3 py-1 text-xs font-medium
                          bg-[var(--neon-blue)]/10 text-[var(--neon-blue)]
                          border border-[var(--neon-blue)]/40
                          hover:bg-[var(--neon-blue)]/20
                          transition-colors
                          backdrop-blur-[var(--glass-blur)]
                        "
                      >
                        <Eye className="h-3 w-3" />
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </PanelCard>
    </div>
  );
};

export default JobsPage;
