import { useState } from "react";
import { PanelCard } from "@/components/layout/PanelCard";
import { CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Cog, Shield, Bell, Database, Bot, Users } from "lucide-react";

type Section =
  | "general"
  | "ai"
  | "security"
  | "notifications"
  | "users"
  | "database";

const sections = [
  { id: "general", label: "General", icon: Cog },
  { id: "ai", label: "AI Configuration", icon: Bot },
  { id: "security", label: "Security", icon: Shield },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "users", label: "Users & Teams", icon: Users },
  { id: "database", label: "Database", icon: Database },
];

const SettingsPage = () => {
  const [active, setActive] = useState<Section>("general");

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div>
        <h1
          className="
            text-3xl font-semibold tracking-tight
            bg-gradient-to-r from-primary via-[var(--neon-blue)] to-[var(--neon-purple)]
            bg-clip-text text-transparent
          "
        >
          Settings
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Configure system preferences and parameters.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 items-start">
        {/* LEFT SIDEBAR */}
        <PanelCard>
          <CardContent className="p-2 space-y-1">
            {sections.map((s) => {
              const Icon = s.icon;
              const activeItem = active === s.id;

              return (
                <button
                  key={s.id}
                  onClick={() => setActive(s.id as Section)}
                  className={[
                    "flex items-center gap-3 w-full px-3 py-2.5 rounded-2xl text-left text-sm transition-all",
                    activeItem
                      ? "bg-[var(--neon-blue)]/15 border border-[var(--neon-blue)]/50 shadow-[var(--glow-soft)]"
                      : "bg-transparent border border-transparent hover:bg-card/40 hover:border-border/60",
                  ].join(" ")}
                >
                  <div
                    className={[
                      "flex h-8 w-8 items-center justify-center rounded-xl",
                      activeItem
                        ? "bg-[var(--neon-blue)]/20 text-[var(--neon-blue)]"
                        : "bg-muted/60 text-muted-foreground",
                    ].join(" ")}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span
                    className={[
                      "text-sm",
                      activeItem
                        ? "font-semibold text-foreground"
                        : "text-muted-foreground",
                    ].join(" ")}
                  >
                    {s.label}
                  </span>
                </button>
              );
            })}
          </CardContent>
        </PanelCard>

        {/* RIGHT CONTENT */}
        <PanelCard>
          <CardContent className="p-6 space-y-6">
            {active === "general" && (
              <>
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  General Settings
                </h2>
                <p className="text-xs text-muted-foreground mb-4">
                  Basic configuration for your DEX.master environment.
                </p>

                {/* Organization name */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Organization Name
                  </label>
                  <Input
                    placeholder="DEX Corporation"
                    className="bg-card/60 border border-border/70 placeholder:text-muted-foreground/70"
                  />
                </div>

                {/* Default language */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Default Language
                  </label>
                  <select
                    className="
                      w-full rounded-xl border border-border/70
                      bg-card/60 px-3 py-2 text-sm text-foreground
                      shadow-[var(--glow-soft)]
                    "
                  >
                    <option>English</option>
                    <option>Slovak</option>
                    <option>German</option>
                  </select>
                </div>

                {/* Debug mode */}
                <div className="flex items-center justify-between border-t border-border/60 pt-4 mt-2">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Enable Debug Mode
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Show detailed logs & error messages in the UI.
                    </p>
                  </div>

                  <Switch />
                </div>

                <button
                  className="
                    mt-4 rounded-full px-6 py-2 text-sm font-semibold
                    bg-primary text-primary-foreground
                    hover:bg-primary/90
                    shadow-[0_0_24px_rgba(205,0,102,0.6)]
                  "
                >
                  Save Changes
                </button>
              </>
            )}

            {active !== "general" && (
              <div className="flex flex-col items-center justify-center py-16 text-center gap-2">
                <p className="text-sm font-medium text-foreground">
                  This section is not implemented yet.
                </p>
                <p className="text-xs text-muted-foreground">
                  You can wire it later to your backend configuration or
                  feature flags.
                </p>
              </div>
            )}
          </CardContent>
        </PanelCard>
      </div>
    </div>
  );
};

export default SettingsPage;
