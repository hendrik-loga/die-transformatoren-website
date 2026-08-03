import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "@/components/layout/Section";

interface ThemeTeaser {
  title: string;
  description: string;
  href: string;
}

interface ThemeTeasersProps {
  eyebrow: string;
  title: string;
  items: ThemeTeaser[];
}

export function ThemeTeasers({ eyebrow, title, items }: ThemeTeasersProps) {
  return (
    <Section tone="raised">
      <SectionHeading eyebrow={eyebrow} title={title} />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group rounded-[var(--radius-card)] border border-[var(--color-border)] bg-surface/60 p-6 transition-colors hover:border-accent-blue/60"
          >
            <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
            <span className="mt-4 inline-block text-sm font-semibold text-accent-blue transition-transform group-hover:translate-x-1">
              Mehr erfahren →
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}
