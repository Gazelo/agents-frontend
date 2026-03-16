import React from "react";
import { CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PanelCard } from "@/components/layout/PanelCard";
import {
  KeyRound,
  AlertTriangle,
  RefreshCw,
  Eye,
  Edit2,
  Trash2,
} from "lucide-react";

const SecretsPage: React.FC = () => {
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
            Secrets Management
          </h1>
          <p className="text-sm text-muted-foreground">
            Securely manage API keys and credentials.
          </p>
        </div>

        <Button
          className="
            rounded-full px-6 py-2 text-sm font-semibold
            bg-primary text-primary-foreground
            hover:bg-primary/90
            shadow-[0_0_24px_rgba(205,0,102,0.6)]
          "
        >
          + Add Secret
        </Button>
      </div>

      {/* STATS ROW */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* Total secrets */}
        <PanelCard>
          <CardContent className="flex items-center justify-between p-5">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                Total Secrets
              </p>
              <p className="text-2xl font-semibold text-foreground">24</p>
            </div>
            <div
              className="
                flex h-11 w-11 items-center justify-center rounded-2xl
                bg-primary-soft/40 text-primary
                shadow-[var(--glow-soft)]
              "
            >
              <KeyRound className="h-5 w-5" />
            </div>
          </CardContent>
        </PanelCard>

        {/* Expired */}
        <PanelCard>
          <CardContent className="flex items-center justify-between p-5">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                Expired
              </p>
              <p className="text-2xl font-semibold text-rose-400">2</p>
            </div>
            <div
              className="
                flex h-11 w-11 items-center justify-center rounded-2xl
                bg-rose-500/15 text-rose-300
                shadow-[0_0_22px_rgba(248,113,113,0.45)]
              "
            >
              <AlertTriangle className="h-5 w-5" />
            </div>
          </CardContent>
        </PanelCard>

        {/* Rotated */}
        <PanelCard>
          <CardContent className="flex items-center justify-between p-5">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                Rotated (30d)
              </p>
              <p className="text-2xl font-semibold text-emerald-400">5</p>
            </div>
            <div
              className="
                flex h-11 w-11 items-center justify-center rounded-2xl
                bg-emerald-500/15 text-emerald-300
                shadow-[0_0_22px_rgba(16,185,129,0.45)]
              "
            >
              <RefreshCw className="h-5 w-5" />
            </div>
          </CardContent>
        </PanelCard>
      </div>

      {/* STORED SECRETS TABLE */}
      <PanelCard>
        <CardContent className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">
              Stored Secrets
            </h2>
            <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              ENCRYPTED AT REST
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
                  <th className="pb-3 pr-4 font-medium">Name</th>
                  <th className="pb-3 pr-4 font-medium">Type</th>
                  <th className="pb-3 pr-4 font-medium">Value</th>
                  <th className="pb-3 pr-4 font-medium">Created</th>
                  <th className="pb-3 pr-4 font-medium">Expires</th>
                  <th className="pb-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* sample row */}
                <tr
                  className="
                    border-t border-border/60
                    hover:bg-card/40
                    transition-colors
                  "
                >
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-2">
                      <span
                        className="
                          flex h-8 w-8 items-center justify-center rounded-full
                          bg-primary-soft/50 text-primary
                          shadow-[var(--glow-soft)]
                        "
                      >
                        <KeyRound className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-foreground">
                          OpenAI API Key
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Primary production key
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 pr-4">
                    <span
                      className="
                        inline-flex items-center rounded-full
                        bg-[var(--neon-blue)]/10 text-[var(--neon-blue)]
                        border border-[var(--neon-blue)]/40
                        px-3 py-1 text-xs font-medium
                        backdrop-blur-[var(--glass-blur)]
                      "
                    >
                      API Key
                    </span>
                  </td>

                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm text-muted-foreground select-none">
                        ••••••••••••••••
                      </span>
                      <button
                        className="
                          text-muted-foreground hover:text-[var(--neon-blue)]
                          transition-colors
                        "
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                  </td>

                  <td className="py-4 pr-4">
                    <span className="text-sm text-muted-foreground">
                      Jan 15, 2024
                    </span>
                  </td>

                  <td className="py-4 pr-4">
                    <span className="text-sm font-medium text-emerald-300">
                      Never
                    </span>
                  </td>

                  <td className="py-4 pl-4 text-right">
                    <div className="flex items-center justify-end gap-3 text-muted-foreground">
                      <button
                        className="hover:text-[var(--neon-blue)] transition-colors"
                        title="Rotate"
                      >
                        <RefreshCw className="h-4 w-4" />
                      </button>
                      <button
                        className="hover:text-primary transition-colors"
                        title="Edit"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        className="hover:text-rose-400 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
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

export default SecretsPage;
