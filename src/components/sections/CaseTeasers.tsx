import type { CaseContent } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { CaseCard } from "@/components/cases/CaseCard";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface CaseTeasersProps {
  eyebrow: string;
  title: string;
  description?: string;
  items: CaseContent[];
  cta: { label: string; href: string };
}

export function CaseTeasers({ eyebrow, title, description, items, cta }: CaseTeasersProps) {
  if (!items.length) return null;

  return (
    <Section>
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {items.map((item) => (
          <CaseCard key={item.slug} item={item} />
        ))}
      </div>
      <div className="mt-10">
        <Button href={cta.href} variant="secondary">
          {cta.label}
        </Button>
      </div>
    </Section>
  );
}
