import type { ProcessStepContent } from "@/content/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "@/components/layout/Section";

interface ProcessStepsProps {
  eyebrow: string;
  title: string;
  description?: string;
  steps: ProcessStepContent[];
  tone?: "default" | "raised";
}

export function ProcessSteps({ eyebrow, title, description, steps, tone = "raised" }: ProcessStepsProps) {
  return (
    <Section tone={tone}>
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      <ol className="mt-12 grid gap-6 lg:grid-cols-2">
        {steps.map((item) => (
          <li
            key={item.step}
            className="flex gap-5 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-surface/60 p-6"
          >
            <span
              aria-hidden="true"
              className="text-gradient-portal flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] text-lg font-semibold"
            >
              {String(item.step).padStart(2, "0")}
            </span>
            <div>
              <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
