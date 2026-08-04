import Link from "next/link";
import type { CaseContent } from "@/content/types";
import { topicLabels } from "@/content/cases";

interface CaseCardProps {
  item: CaseContent;
}

export function CaseCard({ item }: CaseCardProps) {
  return (
    <article className="relative flex h-full flex-col rounded-[var(--radius-card)] border border-[var(--color-border)] bg-surface/60 p-7 transition-colors hover:border-accent-blue/60">
      <div className="flex flex-wrap gap-2">
        {item.topics.map((topic) => (
          <span
            key={topic}
            className="rounded-full border border-[var(--color-border)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted"
          >
            {topicLabels[topic]}
          </span>
        ))}
      </div>

      <h3 className="mt-5 text-xl font-semibold text-foreground">
        <Link href={`/cases/${item.slug}`} className="after:absolute after:inset-0">
          {item.teaserTitle}
        </Link>
      </h3>

      <p className="mt-3 text-base leading-relaxed text-muted">{item.teaserSummary}</p>

      <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted/80">
        <div className="flex gap-2">
          <dt className="sr-only">Branche</dt>
          <dd>{item.facts.branche}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="sr-only">Größe</dt>
          <dd>{item.facts.groesse}</dd>
        </div>
      </dl>

      <span className="mt-6 inline-block text-sm font-semibold text-accent-blue">Case lesen →</span>
    </article>
  );
}
