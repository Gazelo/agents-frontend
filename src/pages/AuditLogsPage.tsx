import { PanelCard } from "@/components/layout/PanelCard";
import { CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ShieldAlert,
  ArrowLeftRight,
  CalendarClock,
  XCircle,
  Filter,
  Download,
} from "lucide-react";

const logs = [
  {
    timestamp: "2024-03-15 14:32:18",
    user: "admin@dex.com",
    action: "CREATE",
    resource: "Agent: Python-Master",
    ip: "192.168.1.100",
    status: "Success",
  },
];

const AuditLogsPage = () => {
  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1
            className="
              text-3xl font-semibold tracking-tight
              bg-gradient-to-r from-primary via-[var(--neon-blue)] to-[var(--neon-purple)]
              bg-clip-text text-transparent
            "
          >
            Audit Logs
          </h1>
          <p className="text-sm text-muted-foreground">
            Track all system activities and configuration changes.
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
            size="sm"
            className="
              rounded-full border border-[var(--neon-blue)]/50
              bg-[var(--neon-blue)] text-white
              hover:bg-[var(--neon-blue)]/90
              shadow-[var(--glow-strong)]
              flex items-center
            "
          >
            <Download className="mr-2 h-4 w-4" />
            <span className="text-xs font-medium">Export</span>
          </Button>
        </div>
      </div>

      {/* STATS CARDS */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <PanelCard>
          <CardContent className="flex justify-between items-center p-5">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Today
              </p>
              <p className="text-3xl font-semibold text-foreground">342</p>
            </div>
            <div
              className="
                h-11 w-11 rounded-2xl flex items-center justify-center
                bg-primary-soft/40 text-primary
                shadow-[var(--glow-soft)]
              "
            >
              <CalendarClock className="h-5 w-5" />
            </div>
          </CardContent>
        </PanelCard>

        <PanelCard>
          <CardContent className="flex justify-between items-center p-5">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Failed Logins
              </p>
              <p className="text-3xl font-semibold text-rose-400">12</p>
            </div>
            <div
              className="
                h-11 w-11 rounded-2xl flex items-center justify-center
                bg-rose-500/15 text-rose-300
                shadow-[0_0_22px_rgba(248,113,113,0.45)]
              "
            >
              <XCircle className="h-5 w-5" />
            </div>
          </CardContent>
        </PanelCard>

        <PanelCard>
          <CardContent className="flex justify-between items-center p-5">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                API Calls
              </p>
              <p className="text-3xl font-semibold text-[var(--neon-blue)]">
                8,429
              </p>
            </div>
            <div
              className="
                h-11 w-11 rounded-2xl flex items-center justify-center
                bg-[var(--neon-blue)]/15 text-[var(--neon-blue)]
                shadow-[var(--glow-soft)]
              "
            >
              <ArrowLeftRight className="h-5 w-5" />
            </div>
          </CardContent>
        </PanelCard>

        <PanelCard>
          <CardContent className="flex justify-between items-center p-5">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Security Events
              </p>
              <p className="text-3xl font-semibold text-amber-300">3</p>
            </div>
            <div
              className="
                h-11 w-11 rounded-2xl flex items-center justify-center
                bg-amber-500/15 text-amber-300
                shadow-[0_0_22px_rgba(245,158,11,0.45)]
              "
            >
              <ShieldAlert className="h-5 w-5" />
            </div>
          </CardContent>
        </PanelCard>
      </div>

      {/* LOG LIST */}
      <PanelCard className="overflow-hidden">
        <CardContent className="p-0">
          <div className="flex items-center justify-between px-6 py-4 border-b border-border/60 bg-card/40">
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Recent Activity
              </h2>
              <p className="text-xs text-muted-foreground">
                Latest security-relevant actions across the platform.
              </p>
            </div>
            <span className="hidden text-[11px] uppercase tracking-[0.16em] text-muted-foreground md:inline">
              LIVE STREAM
            </span>
          </div>

          <table className="min-w-full text-sm">
            <thead>
              <tr
                className="
                  text-xs uppercase tracking-[0.14em]
                  text-muted-foreground
                  bg-muted/40 border-b border-border/60
                "
              >
                <th className="px-6 py-3 text-left font-medium">Timestamp</th>
                <th className="px-6 py-3 text-left font-medium">User</th>
                <th className="px-6 py-3 text-left font-medium">Action</th>
                <th className="px-6 py-3 text-left font-medium">Resource</th>
                <th className="px-6 py-3 text-left font-medium">IP Address</th>
                <th className="px-6 py-3 text-left font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {logs.map((log, i) => (
                <tr
                  key={i}
                  className="
                    border-b border-border/60
                    hover:bg-card/40
                    transition-colors
                  "
                >
                  <td className="px-6 py-4 text-foreground align-top">
                    <div>{log.timestamp}</div>
                    <div className="text-xs text-muted-foreground">
                      2 minutes ago
                    </div>
                  </td>
                  <td className="px-6 py-4 text-foreground align-top">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{log.user}</span>
                      <span className="text-xs text-muted-foreground">
                        Tenant: dex
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 align-top">
                    <span
                      className="
                        rounded-full bg-primary-soft/60 text-primary
                        px-3 py-1 text-xs font-semibold
                        backdrop-blur-[var(--glass-blur)]
                      "
                    >
                      {log.action}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground align-top">
                    {log.resource}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground align-top">
                    <span className="font-mono text-xs md:text-sm">
                      {log.ip}
                    </span>
                  </td>
                  <td className="px-6 py-4 align-top">
                    <span
                      className="
                        rounded-full bg-emerald-500/10 text-emerald-300
                        px-3 py-1 text-xs font-medium
                        border border-emerald-500/40
                        backdrop-blur-[var(--glass-blur)]
                      "
                    >
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </PanelCard>
    </div>
  );
};

export default AuditLogsPage;
