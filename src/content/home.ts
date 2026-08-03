import type { HeroContent, SEOContent } from "./types";

export const homeSeo: SEOContent = {
  title: "Die Transformatoren – Wir transformieren Deutschland",
  description:
    "Bundesweites Netzwerk für Veränderungsbegleitung im Mittelstand: Nachfolge, Prozessoptimierung, KI-Implementierung und Wissensschätze – in 4 bis 7 Monaten, gefördert bis zu 14.400 €.",
};

export const homeHero: HeroContent = {
  eyebrow: "INQA-Coach-Netzwerk für den Mittelstand",
  headline: "Wir transformieren",
  headlineAccent: "Deutschland.",
  subheadline:
    "Überall im Mittelstand verändern sich Strukturen, die jahrelang getragen haben. Wir sind ein bundesweites Netzwerk aus Menschen, die Unternehmen bei ihren Veränderungsprozessen begleiten. Und gemeinsam mit deinem Team bringen wir Struktur in den Wandel – für die meisten Unternehmen in 4 bis 7 Monaten, gefördert bis zu 14.400 € und ohne Beratungstheater.",
  primaryCta: { label: "Erstgespräch buchen", href: "/kontakt" },
};

export const homeThemes = {
  eyebrow: "Unsere Schwerpunkte",
  title: "Für jede Transformation der passende Weg",
  items: [
    {
      title: "Nachfolge-Begleitung",
      description:
        "Die weiche Seite der Unternehmensnachfolge: Wissenstransfer, Führung und Mitarbeiterbindung – damit der Unternehmenswert die Übergabe übersteht.",
      href: "/angebot#nachfolge",
    },
    {
      title: "Prozessoptimierung",
      description:
        "Weniger Verwaltung, mehr Zeit zum Geldverdienen – mit konkreten Einstiegen wie dem papierlosen Büro.",
      href: "/angebot#prozessoptimierung",
    },
    {
      title: "KI-Implementierung",
      description:
        "Orientierung und Starthilfe ohne Hype: die Stellen finden, an denen KI wirklich Arbeit abnimmt.",
      href: "/angebot#ki-implementierung",
    },
    {
      title: "Wissensschätze sichern",
      description:
        "Wissen aus Köpfen in Systeme bringen – ehrlich im Umgang mit dem, was sich nicht dokumentieren lässt.",
      href: "/angebot#wissensschaetze",
    },
  ],
};

export const homeNetworks = {
  eyebrow: "Zwei Netzwerke, ein Ziel",
  title: "Die effektivsten Berater. Die stärksten Lösungspartner.",
  left: {
    title: "Die effektivsten Berater",
    description:
      "Ein kuratiertes Netzwerk erfahrener Coaches, die Transformation nicht nur begleiten, sondern über INQA auch fördern lassen — gemeinsame Haltung, geprüfte Qualität, der passende Coach für eure Situation.",
  },
  right: {
    title: "Die stärksten Lösungspartner",
    description:
      "Nicht jede Herausforderung braucht dieselbe Lösung. Deshalb greifen wir auf ein großes Netzwerk spezialisierter Anbieter und Expert:innen zurück und bringen die richtigen Menschen an einen Tisch – passend zu eurer Situation und euren Zielen.",
  },
};

export const homeStatement = {
  intro: "Digitalisierung. KI. Fachkräftemangel.",
  question: "What's next?",
  lines: [
    { accent: "blue" as const, strong: "Wandel hört nicht auf.", rest: "Er war auch nie ein Projekt." },
    { accent: "orange" as const, strong: "Macht ihn zu eurer Fähigkeit.", rest: "" },
  ],
};

export const homePainPoints = {
  title: "Daran merkst du, dass Veränderung kein Nebenthema mehr ist.",
  intro:
    "Fachlich stark, am Markt erfolgreich — aber organisatorisch zieht es sich zusammen. Das Wissen steckt in Köpfen statt in Systemen. Die Frage ist selten, ob sich etwas ändern muss. Sondern: wo anfangen, wie priorisieren, wie das Team mitnehmen?",
  items: [
    {
      strong: "KI erzeugt mehr Fragen als Antworten.",
      rest: "Es gibt viele Möglichkeiten, aber keine klare Priorität, wie und wo man sinnvoll beginnt.",
    },
    {
      strong: "Mangelhafte Wissenskultur.",
      rest: "Wissenssilos und informelle Strukturen, die früher Tempo gaben, kosten heute Energie und produzieren Missverständnisse.",
    },
    {
      strong: "Digitalisierung verpennt.",
      rest: "Daten nicht gepflegt, viel angeschafft, wenig verzahnt. Und bei KI und Daten kommt die Unsicherheit gleich mit dazu.",
    },
    {
      strong: "Zeitverschwendung durch Overhead.",
      rest: "Meetings, Abstimmungsschleifen und manuelle Prozesse binden Ressourcen, ohne echten Mehrwert zu schaffen.",
    },
  ],
};

export const homeClosingCta = {
  eyebrow: "Der nächste Schritt",
  title: "Lass uns über eure Veränderung sprechen.",
  description:
    "Ein Erstgespräch kostet nichts und verpflichtet zu nichts – du schilderst deine Situation, wir sagen ehrlich, ob und wie wir helfen können.",
  primaryCta: { label: "Erstgespräch buchen", href: "/kontakt" },
};
