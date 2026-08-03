import type { Metadata } from "next";
import Image from "next/image";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { AvatarPlaceholder } from "@/components/ui/AvatarPlaceholder";
import { KeyVisual } from "@/components/media/KeyVisual";
import { HolisticPath } from "@/components/sections/HolisticPath";
import {
  ueberUnsCta,
  ueberUnsFounders,
  ueberUnsHero,
  ueberUnsHolistic,
  ueberUnsPromise,
  ueberUnsPromiseItems,
  ueberUnsSeo,
  ueberUnsStory,
} from "@/content/ueber-uns";

export const metadata: Metadata = {
  title: ueberUnsSeo.title,
  description: ueberUnsSeo.description,
  alternates: { canonical: "/ueber-uns" },
};

const promiseAccents = [
  { text: "text-accent-blue", border: "border-accent-blue" },
  { text: "text-accent-orange", border: "border-accent-orange" },
  { text: "text-accent-pink", border: "border-accent-pink" },
  { text: "text-accent-blue", border: "border-accent-blue" },
];

export default function UeberUnsPage() {
  return (
    <>
      <PageHero {...ueberUnsHero} />

      <Section>
        <SectionHeading eyebrow={ueberUnsStory.eyebrow} title={ueberUnsStory.title} />
        <div className="mt-8 max-w-3xl space-y-5">
          {ueberUnsStory.paragraphs.map((paragraph, index) => (
            <p key={index} className="text-lg leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <Section tone="raised">
        <SectionHeading eyebrow="Das Team" title="Drei Gründer, ein gemeinsamer Anspruch" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {ueberUnsFounders.map((founder) => (
            <Card key={founder.name}>
              {founder.image ? (
                <Image
                  src={founder.image}
                  alt={`Porträt von ${founder.name}`}
                  width={400}
                  height={400}
                  className="aspect-square w-full rounded-[calc(var(--radius-card)-0.5rem)] object-cover"
                />
              ) : (
                <AvatarPlaceholder name={founder.name} size="lg" />
              )}
              <p className="mt-5 text-lg font-semibold text-foreground">{founder.name}</p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-[0.15em] text-accent-pink">
                {founder.role}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted">{founder.bio}</p>
            </Card>
          ))}
        </div>
      </Section>

      <KeyVisual
        src="/visuals/stills/portal-netzwerk.jpg"
        alt="Leuchtendes Portal in Form des Transformatoren-Monogramms in Blau und Pink, umgeben von Nebel – Sinnbild für das Netzwerk als Zugang zur Transformation"
        scrim="bottom"
        className="h-[50vh] min-h-[360px]"
      />

      <HolisticPath
        eyebrow={ueberUnsHolistic.eyebrow}
        title={ueberUnsHolistic.title}
        intro={ueberUnsHolistic.intro}
        fields={ueberUnsHolistic.fields}
      />

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <h2 className="text-4xl font-semibold text-foreground sm:text-5xl">
            {ueberUnsPromise.title.replace(/\.$/, "")}
            <span className="text-accent-pink">.</span>
          </h2>
          <p className="text-lg leading-relaxed text-muted">{ueberUnsPromise.intro}</p>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-2">
          {ueberUnsPromiseItems.map((item, index) => {
            const accent = promiseAccents[index % promiseAccents.length];
            return (
              <div key={item.title} className={`border-l-2 ${accent.border} bg-background p-8`}>
                <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${accent.text}`}>
                  {String(index + 1).padStart(2, "0")} — {item.label}
                </p>
                <h3 className={`mt-4 text-2xl font-semibold ${accent.text}`}>{item.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-muted">{item.description}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <CTASection
        title={ueberUnsCta.title}
        description={ueberUnsCta.description}
        primaryCta={ueberUnsCta.primaryCta}
        secondaryCta={ueberUnsCta.secondaryCta}
      />
    </>
  );
}
