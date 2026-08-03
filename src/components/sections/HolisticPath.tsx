import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface HolisticField {
  accent: "blue" | "pink" | "orange";
  label: string;
  description: string;
}

interface HolisticPathProps {
  eyebrow: string;
  title: string;
  intro?: string;
  fields: HolisticField[];
}

const accentStyles = {
  blue: {
    text: "text-accent-blue",
    circle: "border-accent-blue/70 [box-shadow:0_0_50px_-12px_rgba(79,139,255,0.55)]",
  },
  pink: {
    text: "text-accent-pink",
    circle: "border-accent-pink/70 [box-shadow:0_0_50px_-12px_rgba(236,72,153,0.55)]",
  },
  orange: {
    text: "text-accent-orange",
    circle: "border-accent-orange/70 [box-shadow:0_0_50px_-12px_rgba(251,146,60,0.55)]",
  },
} as const;

const circlePositions = [
  "left-1/2 top-0 -translate-x-1/2",
  "bottom-0 left-0",
  "bottom-0 right-0",
];

export function HolisticPath({ eyebrow, title, intro, fields }: HolisticPathProps) {
  return (
    <Section tone="raised">
      <SectionHeading eyebrow={eyebrow} title={title} description={intro} align="center" />

      <div className="relative mx-auto mt-14 h-[300px] w-[300px] sm:h-[400px] sm:w-[400px]">
        {fields.map((field, index) => (
          <div
            key={field.label}
            className={`absolute flex h-[58%] w-[58%] items-center justify-center rounded-full border-2 bg-background/40 backdrop-blur-sm ${accentStyles[field.accent].circle} ${circlePositions[index]}`}
          >
            <span
              className={`relative z-10 px-3 text-center text-xs font-semibold uppercase tracking-[0.1em] sm:text-sm sm:tracking-[0.15em] ${accentStyles[field.accent].text}`}
            >
              {field.label}
            </span>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-14 grid max-w-4xl gap-8 sm:grid-cols-3">
        {fields.map((field) => (
          <div key={field.label}>
            <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${accentStyles[field.accent].text}`}>
              {field.label}
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted">{field.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
