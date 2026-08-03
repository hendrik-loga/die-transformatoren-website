import type { Metadata } from "next";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { kontaktHero, kontaktNote, kontaktSeo } from "@/content/kontakt";

export const metadata: Metadata = {
  title: kontaktSeo.title,
  description: kontaktSeo.description,
  alternates: { canonical: "/kontakt" },
};

export default function KontaktPage() {
  return (
    <>
      <PageHero {...kontaktHero} />

      <ContactBlock />

      <Section tone="raised" className="pt-0">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-xl font-semibold text-foreground">{kontaktNote.title}</h2>
          <p className="mt-3 text-base leading-relaxed text-muted">{kontaktNote.description}</p>
        </div>
      </Section>
    </>
  );
}
