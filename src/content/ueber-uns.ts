import type { BenefitContent, CTAContent, FounderContent, PageHeroContent, SEOContent } from "./types";

export const ueberUnsSeo: SEOContent = {
  title: "Über uns – Die Transformatoren",
  description:
    "Die Transformatoren sind ein kuratiertes INQA-Coach-Netzwerk, gegründet von Hendrik Loga, Eugenia Wiest und Gerold Kirchner – getragen von echter Coaching-Erfahrung im Mittelstand.",
};

export const ueberUnsHero: PageHeroContent = {
  eyebrow: "Über uns",
  title: "Vertrauen ist keine Behauptung. Es ist eine Struktur.",
  intro:
    "Die Transformatoren sind ein kuratiertes Netzwerk aus INQA-Coaches, die Transformation nicht nur begleiten, sondern selbst erlebt haben. Statt einer anonymen Plattform: Menschen mit Namen, die für ihre Empfehlungen geradestehen.",
};

export const ueberUnsStory = {
  eyebrow: "Wie alles begann",
  title: "Aus drei Perspektiven wird ein gemeinsamer Weg",
  paragraphs: [
    "Die Idee zu den Transformatoren entstand aus einer wiederkehrenden Beobachtung: Mittelständische Unternehmen stehen oft an einem Punkt, an dem fachliche Beratung allein nicht mehr reicht – Führung muss sich verändern, Digitalisierung muss gestaltet werden, Strukturen müssen mitwachsen. Genau hier setzt INQA-Coaching an, und genau hier braucht es Menschen, die beides verbinden: Fördermodell und Praxis.",
    "Hendrik Loga, Eugenia Wiest und Gerold Kirchner haben dafür ein Netzwerk aufgebaut, das nicht auf Masse, sondern auf Passung setzt. Jeder Coach im Netzwerk ist persönlich kuratiert – wir kennen seine Stärken und Grenzen und vermitteln entsprechend gezielt.",
    "So entsteht ein Modell, das nicht auf reinem Stundenverkauf basiert, sondern auf einer fairen Vermittlungslogik – getragen von echtem Interesse an Wirkung, nicht an Auslastung.",
  ],
};

export const ueberUnsFounders: FounderContent[] = [
  {
    name: "Hendrik Loga",
    role: "Mitgründer · Netzwerk & Strategie",
    bio: "Verantwortet den Aufbau des Coach-Netzwerks und die strategischen Partnerschaften. Sein Anspruch: Vermittlung, die auf echter Passung beruht – nicht auf Verfügbarkeit.",
    image: "/team/hendrik.jpeg",
  },
  {
    name: "Eugenia Wiest",
    role: "Mitgründerin · Coaching & Qualität",
    bio: "Bringt die Coaching-Perspektive ins Netzwerk ein und sorgt dafür, dass jede Vermittlung fachlich wie menschlich trägt – von der Auswahl bis zur Begleitung.",
    image: "/team/eugenia.jpg",
  },
  {
    name: "Gerold Kirchner",
    role: "Mitgründer · Systemische Organisationsberatung & Technologie",
    bio: "Verbindet systemische Organisationsberatung mit technologischem Handwerk: Er entwickelt die Plattform, über die das Netzwerk arbeitet, und berät Betriebe an der Schnittstelle von Organisation und Technik.",
    image: "/team/gerold-platzhalter.png",
  },
];

export const ueberUnsHolistic = {
  eyebrow: "Der holistische Weg",
  title: "Drei Gestaltungsfelder in Unternehmen",
  intro:
    "Nachhaltige Transformation entsteht nicht in einem Feld allein. Wir arbeiten immer an allen dreien – weil sie sich gegenseitig tragen.",
  fields: [
    {
      accent: "blue" as const,
      label: "Mensch",
      description:
        "Kompetenzen, Eigenschaften und Mindset der Mitarbeitenden stärken, um Veränderung aktiv gestalten zu können.",
    },
    {
      accent: "pink" as const,
      label: "Organisation",
      description:
        "Strukturen, Entscheidungswege und Prozesse so gestalten, dass Unternehmen schneller und flexibler handeln können.",
    },
    {
      accent: "orange" as const,
      label: "Technik",
      description:
        "Digitale Lösungen, Automatisierung und KI gezielt einsetzen, um Effizienz und Innovationskraft zu steigern.",
    },
  ],
};

export const ueberUnsPromise = {
  eyebrow: "Was uns wichtig ist",
  title: "Worauf du dich verlassen kannst.",
  intro:
    "Keine von außen entwickelten Konzepte, die nach der Präsentation verschwinden. Unser Verständnis zeichnet uns aus — und deswegen unterscheiden wir uns von klassischer Beratung.",
};

export const ueberUnsPromiseItems: (BenefitContent & { label: string })[] = [
  {
    label: "Methodik",
    title: "Strukturiert, aber nicht starr.",
    description:
      "Analyse, Interviews, Hypothesen, Issue-Maps, Priorisierung, Arbeitspakete, Workshops, Reviews, Umsetzung. Ein klarer roter Faden — der sich an deiner Realität ausrichtet, nicht an einer Schablone.",
  },
  {
    label: "Erfahrung",
    title: "Aus der Praxis, nicht aus der Theorie.",
    description:
      "Operative und unternehmerische Praxis statt Beratungsfolklore. Wirtschaftlicher Druck, Personalmangel, Führungsprobleme, Tool-Wildwuchs — kennen wir aus erster Hand, nicht aus der Fallstudie.",
  },
  {
    label: "Netzwerk-Modell",
    title: "Der passende Coach. Kein Zufallstreffer.",
    description:
      "Ein einzelner Coach ist an seine Kapazität und Region gebunden. Wir sind ein kuratiertes Netzwerk ausgewählter Coaches mit gemeinsamer Haltung — du bekommst den, der zu deiner Situation passt.",
  },
  {
    label: "Haltung",
    title: "Befähigung statt fertige Lösungen.",
    description:
      "Nachhaltige Veränderung entsteht nur, wenn die Menschen im Unternehmen verstehen, mitgestalten und Verantwortung übernehmen. Wir arbeiten mit euren Leuten — nicht über ihre Köpfe hinweg.",
  },
];

export const ueberUnsCta: { title: string; description: string; primaryCta: CTAContent; secondaryCta?: CTAContent } = {
  title: "Lern uns im Gespräch kennen",
  description:
    "Ob du vor einer Nachfolge stehst, deine Prozesse verschlanken willst oder einfach wissen möchtest, ob wir zu dir passen – wir freuen uns auf den Austausch.",
  primaryCta: { label: "Erstgespräch buchen", href: "/kontakt" },
  secondaryCta: { label: "Zum Angebot", href: "/angebot" },
};
