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
