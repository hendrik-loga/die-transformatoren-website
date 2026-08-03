import type { CTAContent } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/layout/Section";

interface CTASectionProps {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryCta: CTAContent;
  secondaryCta?: CTAContent;
}

export function CTASection({ eyebrow, title, description, primaryCta, secondaryCta }: CTASectionProps) {
  return (
    <Section tone="glow">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        {eyebrow ? (
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-pink">{eyebrow}</p>
        ) : null}
        <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">{title}</h2>
        {description ? <p className="max-w-xl text-lg leading-relaxed text-muted">{description}</p> : null}
        <div className="mt-2 flex flex-col gap-4 sm:flex-row">
          <Button href={primaryCta.href} variant="primary">
            {primaryCta.label}
          </Button>
          {secondaryCta ? (
            <Button href={secondaryCta.href} variant="secondary">
              {secondaryCta.label}
            </Button>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
