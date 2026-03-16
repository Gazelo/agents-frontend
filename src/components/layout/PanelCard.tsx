import * as React from "react";
import { Card } from "@/components/ui/card";

type PanelCardProps = React.PropsWithChildren<{
  className?: string;
}>;

export const PanelCard: React.FC<PanelCardProps> = ({
  className = "",
  children,
}) => {
  return (
    <Card
      className={[
        "relative rounded-3xl border border-[var(--border)]",
        "bg-[var(--card)]/95 backdrop-blur-[var(--glass-blur)]",
        "shadow-[var(--glow-soft)] hover:shadow-[var(--glow-strong)]",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-[3px] hover:scale-[1.008]",
        "after:absolute after:inset-0 after:pointer-events-none",
        "after:bg-gradient-to-b after:from-white/10 after:to-transparent",
        "dark:after:from-white/5 dark:after:to-transparent",
        "before:absolute before:-bottom-10 before:left-1/2 before:-translate-x-1/2",
        "before:w-[70%] before:h-24 before:rounded-full before:blur-3xl",
        "before:bg-[var(--neon-blue)] before:opacity-20",
        "overflow-hidden",
        className,
      ].join(" ")}
    >
      {children}
    </Card>
  );
};
