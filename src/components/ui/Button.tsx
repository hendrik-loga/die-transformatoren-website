import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "text-white shadow-[var(--glow-soft)] [background:var(--gradient-portal)] hover:brightness-110",
  secondary:
    "border border-[var(--color-border)] text-foreground bg-surface hover:border-white/20 hover:bg-surface-raised",
  ghost: "text-foreground hover:text-accent-pink",
};

export function Button({ href, children, variant = "primary", className }: ButtonProps) {
  return (
    <Link
      href={href}
      className={clsx(
        "group inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200",
        variantStyles[variant],
        className,
      )}
    >
      {children}
      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
        →
      </span>
    </Link>
  );
}
