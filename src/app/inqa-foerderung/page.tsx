import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { InqaOfficial } from "@/components/sections/InqaOfficial";
import { InqaPhases } from "@/components/sections/InqaPhases";
import { InqaRoles } from "@/components/sections/InqaRoles";
import { PageHero } from "@/components/layout/PageHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  inqaCta,
  inqaExplainer,
  inqaHero,
  inqaOfficial,
  inqaPhases,
  inqaRoles,
  inqaSeo,
  inqaSteps,
} from "@/content/inqa-foerderung";

export const metadata: Metadata = {
  title: inqaSeo.title,
  description: inqaSeo.description,
  alternates: { canonical: "/inqa-foerderung" },
};

export default function InqaFoerderungPage() {
  return (
    <>
      <PageHero {...inqaHero} />

      <Section>
        <SectionHeading
          eyebrow={inqaExplainer.eyebrow}
          title={inqaExplainer.title}
          description={inqaExplainer.description}
        />
      </Section>

      <ProcessSteps
        eyebrow="So funktioniert die Förderung"
        title="Drei Schritte bis zum geförderten Coaching"
        steps={inqaSteps}
        tone="raised"
      />

      <InqaRoles
        eyebrow={inqaRoles.eyebrow}
        title={inqaRoles.title}
        intro={inqaRoles.intro}
        image={inqaRoles.image}
        items={inqaRoles.items}
      />

      <InqaPhases
        eyebrow={inqaPhases.eyebrow}
        title={inqaPhases.title}
        intro={inqaPhases.intro}
        image={inqaPhases.image}
        steps={inqaPhases.steps}
      />

      <InqaOfficial note={inqaOfficial.note} linkLabel={inqaOfficial.linkLabel} linkHref={inqaOfficial.linkHref} />

      <CTASection
        eyebrow={inqaCta.eyebrow}
        title={inqaCta.title}
        description={inqaCta.description}
        primaryCta={inqaCta.primaryCta}
      />
    </>
  );
}
