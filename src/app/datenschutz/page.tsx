import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { datenschutzHero, datenschutzSeo, datenschutzSections } from "@/content/legal";

export const metadata: Metadata = {
  title: datenschutzSeo.title,
  description: datenschutzSeo.description,
  alternates: { canonical: "/datenschutz" },
  robots: { index: false },
};

export default function DatenschutzPage() {
  return (
    <>
      <PageHero {...datenschutzHero} />
      <Section className="pt-0">
        <div className="mx-auto max-w-2xl space-y-10">
          {datenschutzSections.map((section) => (
            <div key={section.heading}>
              <h2 className="text-lg font-semibold text-foreground">{section.heading}</h2>
              <div className="mt-3 space-y-3">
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
