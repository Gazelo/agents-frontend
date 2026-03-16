import React from "react";
import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import {
  Bot,
  Play,
  Pause,
  Square,
  Filter,
  Download,
  Eye,
  Settings2,
} from "lucide-react";
import { PanelCard } from "@/components/layout/PanelCard";

interface AgentsPageProps {
  onCreateAgent: () => void;
}

const StatCard: React.FC<{
  label: string;
  value: number;
  icon?: React.ReactNode;
  valueClassName?: string;
}> = ({ label, value, icon, valueClassName }) => (
  <PanelCard>
    <CardContent className="flex items-center justify-between p-5">
      <div className="space-y-1">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <p
          className={`text-2xl font-semibold ${
            valueClassName ?? "text-foreground"
          }`}
        >
          {value}
        </p>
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

const Chip: React.FC<{ className?: string; children: React.ReactNode }> = ({
  className,
  children,
}) => (
  <span
    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium backdrop-blur-[var(--glass-blur)] ${className}`}
  >
    {children}
  </span>
);

const ProgressBar: React.FC<{ value: number }> = ({ value }) => (
  <div className="flex items-center gap-2">
    <div className="h-2 w-24 overflow-hidden rounded-full bg-muted/60">
      <div
        className="h-2 rounded-full bg-[var(--neon-blue)]"
        style={{ width: `${value}%` }}
      />
    </div>
    <span className="text-xs text-muted-foreground">{value}%</span>
  </div>
);

const AgentsPage: React.FC<AgentsPageProps> = ({ onCreateAgent }) => {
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
            AI Agents
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage and monitor your AI programmers.
          </p>
        </div>

        <Button
          onClick={onCreateAgent}
          className="
            rounded-full px-6 py-2 text-sm font-semibold
            bg-primary text-primary-foreground
            hover:bg-primary/90
            shadow-[0_0_24px_rgba(205,0,102,0.6)]
          "
        >
          + Create AI Orchestrator
        </Button>
      </div>

      {/* STATS */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Agents"
          value={24}
          icon={<Bot className="h-4 w-4" />}
        />
        <StatCard
          label="Running"
          value={18}
          valueClassName="text-emerald-400"
          icon={<Play className="h-4 w-4 text-emerald-300" />}
        />
        <StatCard
          label="Idle"
          value={4}
          valueClassName="text-amber-300"
          icon={<Pause className="h-4 w-4 text-amber-300" />}
        />
        <StatCard
          label="Offline"
          value={2}
          valueClassName="text-rose-400"
          icon={<Square className="h-4 w-4 text-rose-400" />}
        />
      </div>

      {/* TABLE */}
      <PanelCard>
        <CardContent className="p-6">
          {/* Table header */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                All Agents
              </h2>
              <p className="text-xs text-muted-foreground">
                Current state of all registered AI programmers.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="
                  rounded-full border border-border/70
                  bg-card/60
                  hover:bg-card
                  text-xs font-medium
                  shadow-[var(--glow-soft)]
                  flex items-center
                "
              >
                <Filter className="h-4 w-4 mr-2 text-muted-foreground" />
                Filter
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="
                  rounded-full border border-border/70
                  bg-card/60
                  hover:bg-card
                  text-xs font-medium
                  shadow-[var(--glow-soft)]
                  flex items-center
                "
              >
                <Download className="h-4 w-4 mr-2 text-muted-foreground" />
                Export
              </Button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-left">
              <thead>
                <tr
                  className="
                    text-xs uppercase tracking-[0.14em]
                    text-muted-foreground
                    border-b border-border/60
                  "
                >
                  <th className="pb-3 pr-4 font-medium">Agent</th>
                  <th className="pb-3 pr-4 font-medium">Status</th>
                  <th className="pb-3 pr-4 font-medium">Type</th>
                  <th className="pb-3 pr-4 font-medium">CPU</th>
                  <th className="pb-3 pr-4 font-medium">RAM</th>
                  <th className="pb-3 pr-4 font-medium">Jobs</th>
                  <th className="pb-3 pr-4 font-medium">Last Active</th>
                  <th className="pb-3 text-right font-medium">Actions</th>
                </tr>
              </thead>

              <tbody>
                {/* Sample row */}
                <tr
                  className="
                    border-b border-border/60
                    hover:bg-card/40
                    transition-colors
                  "
                >
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="
                          h-10 w-10 rounded-2xl
                          bg-primary-soft/50 text-primary
                          flex items-center justify-center
                          shadow-[var(--glow-soft)]
                        "
                      >
                        <Bot className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">
                          Orchestrator
                        </div>
                        <div className="text-xs text-muted-foreground">
                          ID: AGT-001
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 pr-4">
                    <Chip className="bg-emerald-500/10 text-emerald-300 border border-emerald-500/40">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 mr-1" />
                      Running
                    </Chip>
                  </td>

                  <td className="py-4 pr-4">
                    <Chip className="bg-[var(--neon-blue)]/10 text-[var(--neon-blue)] border border-[var(--neon-blue)]/40">
                      Manager
                    </Chip>
                  </td>

                  <td className="py-4 pr-4">
                    <ProgressBar value={45} />
                  </td>

                  <td className="py-4 pr-4">
                    <ProgressBar value={62} />
                  </td>

                  <td className="py-4 pr-4">
                    <div className="flex flex-col">
                      <span className="font-medium text-foreground">142</span>
                      <span className="text-xs text-muted-foreground">
                        This week
                      </span>
                    </div>
                  </td>

                  <td className="py-4 pr-4">
                    <span className="text-sm text-muted-foreground">
                      2 min ago
                    </span>
                  </td>

                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end gap-3 text-muted-foreground">
                      <button className="hover:text-[var(--neon-blue)] transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="hover:text-primary transition-colors">
                        <Settings2 className="h-4 w-4" />
                      </button>
                      <button className="hover:text-rose-400 transition-colors">
                        <Square className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </PanelCard>
    </div>
  );
};

export default AgentsPage;
