import type { Metadata } from "next";
import { CaseTeasers } from "@/components/sections/CaseTeasers";
import { CTASection } from "@/components/sections/CTASection";
import { HeroHome } from "@/components/sections/HeroHome";
import { PainPoints } from "@/components/sections/PainPoints";
import { StatementSection } from "@/components/sections/StatementSection";
import { ThemeTeasers } from "@/components/sections/ThemeTeasers";
import { TwoNetworks } from "@/components/sections/TwoNetworks";
import { cases, casesTeaser } from "@/content/cases";
import {
  homeClosingCta,
  homeHero,
  homeNetworks,
  homePainPoints,
  homeSeo,
  homeStatement,
  homeThemes,
} from "@/content/home";

export const metadata: Metadata = {
  title: homeSeo.title,
  description: homeSeo.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <HeroHome {...homeHero} />

      <ThemeTeasers eyebrow={homeThemes.eyebrow} title={homeThemes.title} items={homeThemes.items} />

      <TwoNetworks
        eyebrow={homeNetworks.eyebrow}
        left={homeNetworks.left}
        right={homeNetworks.right}
        imageSrc="/visuals/handshake-neon.png"
      />

      <StatementSection
        intro={homeStatement.intro}
        question={homeStatement.question}
        lines={homeStatement.lines}
      />

      <PainPoints title={homePainPoints.title} intro={homePainPoints.intro} items={homePainPoints.items} />

      <CaseTeasers
        eyebrow={casesTeaser.eyebrow}
        title={casesTeaser.title}
        description={casesTeaser.description}
        items={cases.slice(0, 2)}
        cta={casesTeaser.cta}
      />

      <CTASection
        eyebrow={homeClosingCta.eyebrow}
        title={homeClosingCta.title}
        description={homeClosingCta.description}
        primaryCta={homeClosingCta.primaryCta}
      />
    </>
  );
}
