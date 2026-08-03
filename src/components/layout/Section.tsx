import clsx from "clsx";
import type { ReactNode } from "react";
import { Container } from "./Container";

type SectionTone = "default" | "raised" | "glow";

interface SectionProps {
  children: ReactNode;
  className?: string;
  tone?: SectionTone;
  containerClassName?: string;
}

const toneStyles: Record<SectionTone, string> = {
  default: "",
  raised: "bg-surface/60",
  glow: "relative overflow-hidden before:absolute before:inset-0 before:[background:var(--gradient-portal-radial)] before:content-['']",
};

/**
 * Vertikaler Rhythmus-Wrapper – einzige Stelle, an der section-padding und
 * Hintergrund-Varianten definiert sind, damit alle Seiten konsistent wirken.
 */
export function Section({ children, className, tone = "default", containerClassName }: SectionProps) {
  return (
    <section
      className={clsx("relative py-[var(--section-padding-y)]", toneStyles[tone], className)}
    >
      <Container className={clsx("relative z-[2]", containerClassName)}>{children}</Container>
    </section>
  );
}
