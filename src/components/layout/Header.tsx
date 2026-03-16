import * as React from "react";

interface HeaderProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  children?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({ children }) => {
  return (
    <header
      className="
        sticky top-0 z-10
        flex items-center justify-between
        px-6 py-3
        border-b border-border/70
        bg-[var(--background)]/85
        backdrop-blur-[var(--glass-blur)]
        shadow-[0_8px_22px_rgba(15,23,42,0.08)]
        dark:shadow-[0_10px_30px_rgba(15,23,42,0.85)]
      "
    >
      <div className="flex items-center gap-3">
        <div className="flex flex-col">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            DEX.MASTER
          </span>
          <span className="text-sm text-muted-foreground">
            AI Orchestrator Console
          </span>
        </div>
        <span
          className="
            hidden md:inline-flex items-center rounded-full
            bg-card/70 px-3 py-1 text-[11px]
            border border-border/70
            text-muted-foreground
            backdrop-blur-[var(--glass-blur)]
          "
        >
          <span className="mr-1 inline-block h-2 w-2 rounded-full bg-emerald-400" />
          Connected
        </span>
      </div>
      <div className="flex items-center gap-3">{children}</div>
    </header>
  );
};

export default Header;
