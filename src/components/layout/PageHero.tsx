import type { PageHeroContent } from "@/content/types";
import { Section } from "./Section";

export function PageHero({ eyebrow, title, intro }: PageHeroContent) {
  return (
    <Section tone="glow" className="pb-16 pt-36 sm:pt-44">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-pink">{eyebrow}</p>
      <h1 className="mt-4 max-w-3xl text-4xl font-semibold text-foreground sm:text-5xl lg:text-6xl">
        {title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>
    </Section>
  );
}
