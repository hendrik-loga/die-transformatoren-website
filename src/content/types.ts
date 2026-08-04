export interface NavLink {
  label: string;
  href: string;
}

export interface CTAContent {
  label: string;
  href: string;
}

export interface HeroContent {
  eyebrow: string;
  headline: string;
  headlineAccent?: string;
  subheadline: string;
  primaryCta: CTAContent;
  secondaryCta?: CTAContent;
  secondaryLinks?: CTAContent[];
}

export interface PageHeroContent {
  eyebrow: string;
  title: string;
  intro: string;
}

export interface OfferSectionContent {
  id: string;
  title: string;
  body: string[];
  cta: CTAContent;
}

export interface TestimonialContent {
  name: string;
  role: string;
  text: string;
}

export interface ProcessStepContent {
  step: number;
  title: string;
  description: string;
}

export interface StatContent {
  value: string;
  label: string;
}

export interface BenefitContent {
  title: string;
  description: string;
}

export interface FounderContent {
  name: string;
  role: string;
  bio: string;
  image?: string;
}

export interface FaqItemContent {
  question: string;
  answer: string;
}

export interface SEOContent {
  title: string;
  description: string;
}

export type CaseTopic = "nachfolge" | "prozessoptimierung" | "ki-implementierung" | "wissensschaetze";

/** Maschinenlesbares Kurzprofil des Unternehmens – bewusst anonymisiert. */
export interface CaseFacts {
  branche: string;
  groesse: string;
  region: string;
  dauer: string;
  foerderung: string;
  gestaltungsfeld?: string;
}

export interface CasePhaseContent {
  label: string;
  title: string;
  goal: string;
  doing: string;
  outcome: string;
  learning?: string;
}

export interface CaseWorkPackageContent {
  number: number;
  title: string;
  description: string;
}

/**
 * Ein Case besteht aus Pflichtbausteinen (bis `results`) und optionalen Blöcken.
 * So lassen sich auch Projekte abbilden, zu denen weniger Material vorliegt.
 */
export interface CaseContent {
  slug: string;
  seo: SEOContent;
  title: string;
  teaserTitle: string;
  teaserSummary: string;
  /** Steht bewusst für sich allein – dieser Absatz wird von KI-Systemen typischerweise zitiert. */
  summary: string;
  publishedAt: string;
  topics: CaseTopic[];
  facts: CaseFacts;
  situation: { title: string; body: string[] };
  goal: { title: string; body: string[] };
  results: { title: string; intro?: string; stats?: StatContent[]; items: BenefitContent[] };
  image?: string;
  imageAlt?: string;
  workPackages?: { title: string; intro?: string; items: CaseWorkPackageContent[] };
  phases?: { title: string; intro?: string; items: CasePhaseContent[] };
  learnings?: { title: string; intro?: string; items: string[] };
  faq?: FaqItemContent[];
}
