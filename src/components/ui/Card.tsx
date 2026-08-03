import clsx from "clsx";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
}

export function Card({ children, className, glow = false }: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-[var(--radius-card)] border border-[var(--color-border)] bg-surface/80 p-8 backdrop-blur-sm transition-all duration-300",
        "hover:border-white/20 hover:bg-surface-raised/80",
        glow && "hover:shadow-[var(--glow-soft)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
