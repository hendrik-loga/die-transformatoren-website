import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { OfferSection } from "@/components/sections/OfferSection";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getCasesByTopic } from "@/content/cases";
import {
  angebotCta,
  angebotDigitalIntro,
  angebotHero,
  angebotKi,
  angebotNachfolge,
  angebotProzesse,
  angebotSeo,
  angebotWissen,
} from "@/content/angebot";

export const metadata: Metadata = {
  title: angebotSeo.title,
  description: angebotSeo.description,
  alternates: { canonical: "/angebot" },
};

export default function AngebotPage() {
  return (
    <>
      <PageHero {...angebotHero} />

      <OfferSection content={angebotNachfolge} relatedCases={getCasesByTopic("nachfolge")} />

      <Section tone="raised" className="pb-0">
        <div id={angebotDigitalIntro.id} className="scroll-mt-28">
          <SectionHeading
            eyebrow={angebotDigitalIntro.eyebrow}
            title={angebotDigitalIntro.title}
            description={angebotDigitalIntro.description}
          />
        </div>
      </Section>

      <OfferSection
        content={angebotProzesse}
        tone="raised"
        relatedCases={getCasesByTopic("prozessoptimierung")}
      />
      <OfferSection content={angebotKi} relatedCases={getCasesByTopic("ki-implementierung")} />
      <OfferSection
        content={angebotWissen}
        tone="raised"
        relatedCases={getCasesByTopic("wissensschaetze")}
      />

      <CTASection
        eyebrow={angebotCta.eyebrow}
        title={angebotCta.title}
        description={angebotCta.description}
        primaryCta={angebotCta.primaryCta}
      />
    </>
  );
}
