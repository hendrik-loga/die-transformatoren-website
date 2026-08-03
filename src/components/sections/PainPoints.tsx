import { Section } from "@/components/layout/Section";

interface PainPoint {
  strong: string;
  rest: string;
}

interface PainPointsProps {
  title: string;
  intro: string;
  items: PainPoint[];
}

export function PainPoints({ title, intro, items }: PainPointsProps) {
  return (
    <Section>
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">{title}</h2>
        <p className="mt-6 text-lg leading-relaxed text-muted">{intro}</p>
      </div>
      <div className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-2">
        {items.map((item, index) => (
          <div key={item.strong} className="flex gap-6 bg-background p-8">
            <span className="text-4xl font-semibold text-accent-blue [text-shadow:0_0_24px_rgba(79,139,255,0.6)]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="text-base leading-relaxed text-muted">
              <strong className="font-semibold text-foreground">{item.strong}</strong> {item.rest}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
