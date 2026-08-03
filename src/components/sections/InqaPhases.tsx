import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface InqaPhase {
  title: string;
  description: string;
}

interface InqaPhasesProps {
  eyebrow: string;
  title: string;
  intro?: string;
  image: string;
  steps: InqaPhase[];
}

export function InqaPhases({ eyebrow, title, intro, image, steps }: InqaPhasesProps) {
  return (
    <Section tone="raised">
      <SectionHeading eyebrow={eyebrow} title={title} description={intro} />
      <Image
        src={image}
        alt="Illustration der INQA-Coaching-Arbeitsphasen: ein leuchtender Zeitstrahl mit Stationen vom Start bis zum Abschluss"
        width={1376}
        height={768}
        className="mt-12 h-auto w-full rounded-[var(--radius-card)] border border-[var(--color-border)]"
      />
      <ol className="mt-10 grid gap-6 lg:grid-cols-5">
        {steps.map((step, index) => (
          <li key={step.title} className="relative rounded-[var(--radius-card)] bg-background/60 p-6">
            <span className="text-gradient-portal text-3xl font-semibold">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-lg font-semibold text-foreground">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
