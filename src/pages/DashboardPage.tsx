import React from "react";
import { CardContent } from "@/components/ui/card";
import { Bot, Play, GitMerge, Coins, CheckCircle2 } from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Area,
} from "recharts";
import { PanelCard } from "@/components/layout/PanelCard";

const jobsPerWeekData = [
  { name: "Mon", jobs: 32 },
  { name: "Tue", jobs: 28 },
  { name: "Wed", jobs: 45 },
  { name: "Thu", jobs: 36 },
  { name: "Fri", jobs: 52 },
  { name: "Sat", jobs: 40 },
  { name: "Sun", jobs: 34 },
];

const execTimeData = [
  { name: "Week 1", time: 3.1 },
  { name: "Week 2", time: 2.8 },
  { name: "Week 3", time: 2.5 },
  { name: "Week 4", time: 2.3 },
];

const DashboardPage: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1
          className="
            text-3xl font-semibold tracking-tight
            bg-gradient-to-r from-primary via-[var(--neon-blue)] to-[var(--neon-purple)]
            bg-clip-text text-transparent
          "
        >
          Dashboard Overview
        </h1>
        <p className="text-sm text-muted-foreground">
          Monitor your AI agents, jobs, and system performance in real time.
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {/* Total AI Agents */}
        <PanelCard>
          <CardContent className="flex items-center justify-between p-5">
            <div className="flex items-start gap-3">
              <div
                className="
                  flex h-11 w-11 items-center justify-center rounded-2xl
                  bg-primary-soft/40 text-primary
                  shadow-[var(--glow-soft)]
                "
              >
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  Total AI Agents
                </p>
                <p className="mt-1 text-2xl font-semibold text-foreground">
                  24
                </p>
                <p className="text-xs text-muted-foreground">
                  18 Online • 6 Offline
                </p>
              </div>
            </div>
            <span
              className="
                rounded-full px-2.5 py-1 text-xs font-medium
                bg-emerald-500/10 text-emerald-400 border border-emerald-500/30
                backdrop-blur-[var(--glass-blur)]
              "
            >
              +12%
            </span>
          </CardContent>
        </PanelCard>

        {/* Active Jobs */}
        <PanelCard>
          <CardContent className="flex items-center justify-between p-5">
            <div className="flex items-start gap-3">
              <div
                className="
                  flex h-11 w-11 items-center justify-center rounded-2xl
                  bg-[var(--neon-blue)]/15 text-[var(--neon-blue)]
                  shadow-[var(--glow-soft)]
                "
              >
                <Play className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  Active Jobs
                </p>
                <p className="mt-1 text-2xl font-semibold text-foreground">
                  142
                </p>
                <p className="text-xs text-muted-foreground">This week</p>
              </div>
            </div>
            <span
              className="
                rounded-full px-2.5 py-1 text-xs font-medium
                bg-amber-500/10 text-amber-300 border border-amber-500/40
                backdrop-blur-[var(--glass-blur)]
              "
            >
              Running
            </span>
          </CardContent>
        </PanelCard>

        {/* MR Success Rate */}
        <PanelCard>
          <CardContent className="flex items-center justify-between p-5">
            <div className="flex items-start gap-3">
              <div
                className="
                  flex h-11 w-11 items-center justify-center rounded-2xl
                  bg-emerald-500/20 text-emerald-300
                  shadow-[0_0_22px_rgba(16,185,129,0.45)]
                "
              >
                <GitMerge className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  MR Success Rate
                </p>
                <p className="mt-1 text-2xl font-semibold text-foreground">
                  94.2%
                </p>
                <p className="text-xs text-muted-foreground">Last 30 days</p>
              </div>
            </div>
            <span
              className="
                rounded-full px-2.5 py-1 text-xs font-medium
                bg-emerald-500/10 text-emerald-300 border border-emerald-500/40
                backdrop-blur-[var(--glass-blur)]
              "
            >
              +5%
            </span>
          </CardContent>
        </PanelCard>

        {/* API Credit Usage */}
        <PanelCard>
          <CardContent className="flex items-center justify-between p-5">
            <div className="flex items-start gap-3">
              <div
                className="
                  flex h-11 w-11 items-center justify-center rounded-2xl
                  bg-[var(--neon-purple)]/20 text-[var(--neon-purple)]
                  shadow-[0_0_22px_rgba(124,58,237,0.45)]
                "
              >
                <Coins className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  API Credit Usage
                </p>
                <p className="mt-1 text-2xl font-semibold text-foreground">
                  $3,847
                </p>
                <p className="text-xs text-muted-foreground">This month</p>
              </div>
            </div>
            <span
              className="
                rounded-full px-2.5 py-1 text-xs font-medium
                bg-rose-500/10 text-rose-300 border border-rose-500/40
                backdrop-blur-[var(--glass-blur)]
              "
            >
              -8%
            </span>
          </CardContent>
        </PanelCard>
      </div>

      {/* Charts row */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Jobs Per Week */}
        <PanelCard>
          <CardContent className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">
                Jobs Per Week
              </h2>
              <span className="text-xs text-muted-foreground">
                Last 7 days
              </span>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={jobsPerWeekData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="rgba(148,163,184,0.25)"
                  />
                  <XAxis
                    dataKey="name"
                    tickLine={false}
                    tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                    axisLine={false}
                  />
                  <YAxis
                    tickLine={false}
                    tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15,23,42,0.95)",
                      borderRadius: 12,
                      border: "1px solid rgba(148,163,184,0.35)",
                      color: "#e5e7eb",
                    }}
                  />
                  <Bar
                    dataKey="jobs"
                    radius={[999, 999, 6, 6]}
                    fill="var(--primary)"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </PanelCard>

        {/* Average Job Execution Time */}
        <PanelCard>
          <CardContent className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">
                Average Job Execution Time
              </h2>
              <span className="text-xs text-muted-foreground">
                In minutes per week
              </span>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={execTimeData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.25)"
                  />
                  <XAxis
                    dataKey="name"
                    tickLine={false}
                    tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                    axisLine={false}
                  />
                  <YAxis
                    tickLine={false}
                    domain={[0, "dataMax + 1"]}
                    tickFormatter={(v) => v.toString().replace(".", ",")}
                    tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15,23,42,0.95)",
                      borderRadius: 12,
                      border: "1px solid rgba(148,163,184,0.35)",
                      color: "#e5e7eb",
                    }}
                  />
                  <defs>
                    <linearGradient
                      id="execTimeFill"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="var(--primary)"
                        stopOpacity={0.45}
                      />
                      <stop
                        offset="100%"
                        stopColor="var(--primary)"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="time"
                    stroke="none"
                    fill="url(#execTimeFill)"
                  />
                  <Line
                    type="monotone"
                    dataKey="time"
                    stroke="var(--primary)"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </PanelCard>
      </div>

      {/* Recent Jobs – liquid highlight card */}
      <PanelCard>
        <CardContent className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">
              Recent Jobs
            </h2>
            <span className="text-xs text-muted-foreground">
              Latest completed executions
            </span>
          </div>

          <div
            className="
              flex items-center gap-3 rounded-2xl
              bg-gradient-to-r from-emerald-500/20 via-emerald-500/10 to-transparent
              border border-emerald-500/40
              px-4 py-3
              shadow-[0_0_28px_rgba(16,185,129,0.35)]
              backdrop-blur-[var(--glass-blur)]
            "
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/80 text-white">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold text-foreground">
                Refactor authentication module
              </div>
              <div className="text-xs text-muted-foreground">
                Orchestrator • 5 min ago
              </div>
            </div>
          </div>
        </CardContent>
      </PanelCard>
    </div>
  );
};

export default DashboardPage;
