import type { Metadata } from "next";
import { CaseCard } from "@/components/cases/CaseCard";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { cases, casesHero, casesSeo } from "@/content/cases";

export const metadata: Metadata = {
  title: casesSeo.title,
  description: casesSeo.description,
  alternates: { canonical: "/cases" },
};

export default function CasesPage() {
  return (
    <>
      <PageHero {...casesHero} />

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {cases.map((item) => (
            <CaseCard key={item.slug} item={item} />
          ))}
        </div>
      </Section>

      <CTASection
        eyebrow="Dein Fall ist anders?"
        title="Genau darüber sprechen wir im Erstgespräch."
        description="Kein Case gleicht dem anderen. Erzähl uns, wo es bei dir hakt – wir ordnen ein, was davon in ein gefördertes Coaching passt."
        primaryCta={{ label: "Erstgespräch buchen", href: "/kontakt" }}
      />
    </>
  );
}
