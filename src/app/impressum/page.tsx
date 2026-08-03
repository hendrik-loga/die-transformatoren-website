import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { impressumHero, impressumSeo, impressumSections } from "@/content/legal";

export const metadata: Metadata = {
  title: impressumSeo.title,
  description: impressumSeo.description,
  alternates: { canonical: "/impressum" },
  robots: { index: false },
};

export default function ImpressumPage() {
  return (
    <>
      <PageHero {...impressumHero} />
      <Section className="pt-0">
        <div className="mx-auto max-w-2xl space-y-10">
          {impressumSections.map((section) => (
            <div key={section.heading}>
              <h2 className="text-lg font-semibold text-foreground">{section.heading}</h2>
              <div className="mt-3 space-y-2">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-base leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
