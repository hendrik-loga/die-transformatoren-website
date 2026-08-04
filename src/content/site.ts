import type { CTAContent, NavLink, SEOContent } from "./types";

export const siteUrl = "https://www.die-transformatoren.de";

export const site = {
  name: "Die Transformatoren",
  tagline: "Das Coach-Netzwerk für die Transformation des Mittelstands",
  email: "info@dietransformatoren.de",
  legalEntity: "Die Transformatoren GbR · Hendrik Loga & Eugenia Wiest",
};

export const primaryNav: NavLink[] = [
  { label: "Start", href: "/" },
  { label: "Angebot", href: "/angebot" },
  { label: "Cases", href: "/cases" },
  { label: "INQA-Förderung", href: "/inqa-foerderung" },
  { label: "Über uns", href: "/ueber-uns" },
  { label: "Kontakt", href: "/kontakt" },
];

export const footerNav: NavLink[] = [
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
];

export const headerCta: CTAContent = {
  label: "Erstgespräch buchen",
  href: "/kontakt",
};

export const defaultSeo: SEOContent = {
  title: "Die Transformatoren – INQA-Coach-Netzwerk für den Mittelstand",
  description:
    "Die Transformatoren sind ein kuratiertes Netzwerk ausgewählter INQA-Coaches: geförderte Begleitung bei Nachfolge, Digitalisierung und Prozessoptimierung – praxisnah, persönlich und zu 80 % gefördert.",
};
