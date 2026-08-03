import type { OfferSectionContent } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/layout/Section";

interface OfferSectionProps {
  content: OfferSectionContent;
  tone?: "default" | "raised";
}

export function OfferSection({ content, tone = "default" }: OfferSectionProps) {
  return (
    <Section tone={tone}>
      <div id={content.id} className="scroll-mt-28">
        <h2 className="max-w-2xl text-3xl font-semibold text-foreground sm:text-4xl">{content.title}</h2>
        <div className="mt-6 max-w-2xl space-y-4">
          {content.body.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="mt-8">
          <Button href={content.cta.href} variant="primary">
            {content.cta.label}
          </Button>
        </div>
      </div>
    </Section>
  );
}
