import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface InqaRole {
  accent: "blue" | "pink" | "orange";
  label: string;
  description: string;
}

interface InqaRolesProps {
  eyebrow: string;
  title: string;
  intro?: string;
  image: string;
  items: InqaRole[];
}

const accentText = {
  blue: "text-accent-blue",
  pink: "text-accent-pink",
  orange: "text-accent-orange",
} as const;

export function InqaRoles({ eyebrow, title, intro, image, items }: InqaRolesProps) {
  return (
    <Section>
      <SectionHeading eyebrow={eyebrow} title={title} description={intro} />
      <Image
        src={image}
        alt="Illustration des INQA-Rollenkonzepts: vier leuchtende, verbundene Kreise mit Menschen-Silhouetten stehen für Coach, Lenkungskreis, Lab-Team-Verantwortliche und Lab-Team"
        width={1376}
        height={768}
        className="mt-12 h-auto w-full rounded-[var(--radius-card)] border border-[var(--color-border)]"
      />
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.label}>
            <p className={`text-sm font-semibold uppercase tracking-[0.15em] ${accentText[item.accent]}`}>
              {item.label}
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted">{item.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
