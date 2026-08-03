import { Section } from "@/components/layout/Section";

interface StatementLine {
  accent: "blue" | "orange";
  strong: string;
  rest: string;
}

interface StatementSectionProps {
  intro: string;
  question: string;
  lines: StatementLine[];
}

const accentClass = {
  blue: "text-accent-blue",
  orange: "text-accent-orange",
} as const;

export function StatementSection({ intro, question, lines }: StatementSectionProps) {
  return (
    <Section tone="raised">
      <div className="mx-auto max-w-4xl">
        <p className="text-4xl font-semibold leading-tight text-foreground sm:text-5xl">{intro}</p>
        <p className="mt-2 text-4xl font-light leading-tight text-muted sm:text-5xl">{question}</p>
        {lines.map((line) => (
          <p key={line.strong} className="mt-6 text-4xl leading-tight sm:text-5xl">
            <span className={`font-semibold ${accentClass[line.accent]}`}>{line.strong}</span>
            {line.rest ? <span className="font-light text-muted"> {line.rest}</span> : null}
          </p>
        ))}
      </div>
    </Section>
  );
}
