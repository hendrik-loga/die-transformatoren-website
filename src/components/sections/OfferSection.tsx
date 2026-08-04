import Link from "next/link";
import type { CaseContent, OfferSectionContent } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/layout/Section";

interface OfferSectionProps {
  content: OfferSectionContent;
  tone?: "default" | "raised";
  relatedCases?: CaseContent[];
}

export function OfferSection({ content, tone = "default", relatedCases = [] }: OfferSectionProps) {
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
        {relatedCases.length ? (
          <div className="mt-8 max-w-2xl rounded-[var(--radius-card)] border border-[var(--color-border)] bg-surface/40 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-accent-pink">
              So sieht das in der Praxis aus
            </p>
            <ul className="mt-4 space-y-3">
              {relatedCases.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/cases/${item.slug}`}
                    className="text-base font-semibold text-foreground underline-offset-4 hover:text-accent-blue hover:underline"
                  >
                    {item.teaserTitle} →
                  </Link>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{item.teaserSummary}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-8">
          <Button href={content.cta.href} variant="primary">
            {content.cta.label}
          </Button>
        </div>
      </div>
    </Section>
  );
}
