import type { CaseContent, CaseTopic, NavLink, PageHeroContent, SEOContent } from "./types";

export const casesSeo: SEOContent = {
  title: "Cases – Praxisbeispiele aus dem Mittelstand | Die Transformatoren",
  description:
    "Echte Projekte aus unserer Arbeit als INQA-Coaches: Ausgangslage, Vorgehen und messbare Ergebnisse – anonymisiert, aber mit konkreten Zahlen.",
};

export const casesHero: PageHeroContent = {
  eyebrow: "Cases",
  title: "Was am Ende dabei herauskommt.",
  intro:
    "Hier findest du unsere Projekte mit dem, was wirklich zählt: der Ausgangslage, dem Weg und dem Ergebnis. Aus Rücksicht auf unsere Kunden anonymisiert – die Zahlen und Erkenntnisse sind es nicht.",
};

/** Verbindet Cases mit den vier Schwerpunkten auf der Angebot-Seite. */
export const topicLabels: Record<CaseTopic, string> = {
  nachfolge: "Nachfolge-Begleitung",
  prozessoptimierung: "Prozessoptimierung",
  "ki-implementierung": "KI-Implementierung",
  wissensschaetze: "Wissensschätze",
};

export const topicAnchors: Record<CaseTopic, string> = {
  nachfolge: "/angebot#nachfolge",
  prozessoptimierung: "/angebot#prozessoptimierung",
  "ki-implementierung": "/angebot#ki-implementierung",
  wissensschaetze: "/angebot#wissensschaetze",
};

const technischerGrosshandel: CaseContent = {
  slug: "ki-wissensdatenbank-technischer-grosshandel",
  publishedAt: "2026-08-03",
  topics: ["prozessoptimierung", "wissensschaetze", "ki-implementierung"],

  seo: {
    title: "Case: Kernprozess digitalisiert und 4.000 Dokumente KI-nutzbar gemacht",
    description:
      "Ein technischer Großhandel mit unter 10 Mitarbeitenden stellte in sechs Monaten seinen Kernprozess von Papier auf digital um und baute eine eigene KI-Wissensdatenbank mit rund 4.000 Dokumenten. INQA-gefördert, begleitet von den Transformatoren.",
  },

  title:
    "Wie ein technischer Großhandel seinen Kernprozess digitalisierte und 4.000 Dokumente KI-nutzbar machte",
  teaserTitle: "Vom Papier-Lieferschein zur KI-Wissensbasis",
  teaserSummary:
    "Ein Familienbetrieb mit unter 10 Mitarbeitenden digitalisiert seinen kompletten Kernprozess und überführt 4.000 technische Dokumente in eine selbst betriebene KI-Wissensdatenbank.",

  summary:
    "Ein familiengeführter Großhändler für industrielle Messtechnik mit unter 10 Mitarbeitenden hat in sechs Monaten seinen kompletten Kernprozess von Papier auf digital umgestellt und rund 4.000 technische Dokumente in eine selbst betriebene KI-Wissensdatenbank überführt. Begleitet wurde das Vorhaben von den Transformatoren im Rahmen eines INQA-Coachings, gefördert mit 80 Prozent der Beratungskosten. Die ursprünglich geplante externe KI-Beratungs-App wurde nach praktischer Erprobung bewusst verworfen – zum Schutz des eigenen Wissensvorsprungs.",

  facts: {
    branche: "Technischer Großhandel (industrielle Messtechnik)",
    groesse: "unter 10 Mitarbeitende",
    region: "Niedersachsen",
    dauer: "6 Monate (Februar bis Juli 2026)",
    foerderung: "INQA-Coaching, 80 % der Beratungskosten",
    gestaltungsfeld: "Produktionsmodell & Arbeitsorganisation",
  },

  image: "/visuals/cases/papier-zu-wissensbasis.png",
  imageAlt:
    "Abstrakte Illustration: Papierdokumente verwandeln sich in leuchtende Datenströme, die in einem Wissensspeicher zusammenlaufen",

  situation: {
    title: "Womit das Unternehmen zu uns kam",
    body: [
      "Ein Handelshaus in dritter Generation, spezialisiert auf industrielle Messtechnik, mit einer klaren Stärke: herstellerunabhängige Beratung. Genau diese Stärke geriet unter Druck. Kundenwünsche verändern sich, während Wettbewerber und digitale Plattformen mit KI-gestützten Prozessen Effizienz- und Wissensvorsprünge aufbauen.",
      "Innen sah es anders aus, als es nach außen wirkte: Der Kernprozess vom Angebot bis zur Rechnung lief in weiten Teilen über Papier – gedruckte Lieferscheine, gedruckte Rechnungen. Das Produktwissen, über Jahrzehnte aufgebaut, steckte in tausenden PDF-Dokumenten und in den Köpfen weniger Menschen. Nicht durchsuchbar, nicht übergabefähig.",
      "Die Frage war nicht, ob KI relevant wird. Sondern wo man in einem Betrieb dieser Größe sinnvoll anfängt, ohne sich zu verzetteln.",
    ],
  },

  goal: {
    title: "Was erreicht werden sollte",
    body: [
      "Das INQA-Coaching sollte das Unternehmen befähigen, passende KI-Lösungen für die eigenen Kernprozesse zu identifizieren, zu bewerten und priorisiert einzuführen – von der Angebotserstellung über Dokumentation und Kommunikation bis zum Wissensmanagement.",
      "Ergänzend sollte eine Markt- und Wettbewerbsanalyse relevante technologische Trends und potenzielle KI-basierte Substitute einordnen. Auf dieser Basis wurde der bestehende Business Case kritisch überprüft: Leistungsportfolio, Ertragslogik, Kostenstruktur, Differenzierung.",
      "Das übergeordnete Ziel: KI als gezielte, wertschöpfende Fähigkeit im Unternehmen verankern – nicht als Einzeltool einkaufen.",
    ],
  },

  workPackages: {
    title: "Woran konkret gearbeitet wurde",
    intro:
      "Aus der Analyse entstanden fünf Arbeitspakete. Jedes wurde von einer eigenverantwortlichen Arbeitsgruppe bearbeitet und regelmäßig mit der Geschäftsführung rückgekoppelt.",
    items: [
      {
        number: 1,
        title: "Digitale Markenpräsenz",
        description:
          "Wettbewerb, Kundenstruktur und technologische Trends analysieren – und die eigene Sichtbarkeit auf die Veränderung durch KI-gestützte Suche ausrichten.",
      },
      {
        number: 2,
        title: "Prozessoptimierung",
        description:
          "Den Kernprozess sichtbar machen, unnötige Verwaltungsschritte identifizieren und die Abläufe digitalisieren.",
      },
      {
        number: 3,
        title: "Gemeinsames Regelwerk",
        description:
          "Verbindliche Regeln für Abläufe und Schnittstellen, damit Zusammenarbeit nicht von Gewohnheiten Einzelner abhängt.",
      },
      {
        number: 4,
        title: "Wissensdatenbank",
        description:
          "Das gesamte Produkt- und Anwendungswissen technisch durchsuchbar machen – als Grundlage für KI-gestützte Beratung.",
      },
      {
        number: 5,
        title: "Eigene KI-Beratungslösung",
        description:
          "Prüfen, ob sich die herstellerunabhängige Beratungskompetenz als digitales Produkt für Kunden anbieten lässt.",
      },
    ],
  },

  phases: {
    title: "Wie wir gearbeitet haben",
    intro:
      "Das Coaching lief in drei aufeinander aufbauenden Arbeitsphasen. Jede Phase wurde geplant, ausgewertet und vom Lenkungskreis bewertet, bevor die nächste startete.",
    items: [
      {
        label: "1. Arbeitsphase",
        title: "Analyse und Priorisierung",
        goal: "Die im Kick-off identifizierten Handlungsfelder konkretisieren und in bearbeitbare Arbeitspakete überführen.",
        doing:
          "Gemeinsam entstanden ein Organigramm und eine Issue-Map, die Spannungen und Abhängigkeiten sichtbar machten. Daraus wurden fünf Arbeitspakete mit Zielbildern, Analyseaufträgen und Meilensteinen definiert.",
        outcome:
          "Kern- und Supportprozesse waren erstmals systematisiert, KI-Potenziale benannt, erste Entwürfe für Regelwerk und Wissenskulturkonzept lagen vor.",
        learning:
          "Strategische und operative Fragestellungen hängen enger zusammen als gedacht – klare Priorisierung und Schutzräume zum Erproben sind notwendig.",
      },
      {
        label: "2. Arbeitsphase",
        title: "Konzeption und Abstimmung",
        goal: "Die Arbeitspakete in konkrete Analysen, Konzepte und Umsetzungspläne überführen.",
        doing:
          "Fünf Arbeitsgruppen arbeiteten parallel: Sichtbarkeitsanalyse für die digitale Markenpräsenz, Aufnahme des Kernprozesses, Entwurf des Regelwerks, Konzeption der Wissensdatenbank auf Basis von RAG-Technologie und Vektordatenbank sowie die strategische Verortung der Beratungs-App.",
        outcome:
          "Es entstand eine Prozesslandkarte mit drei Teilprozessen – Angebot, Auftragserteilung sowie Lieferung und Rechnung – und ein GEO-Konzept für die Sichtbarkeit in KI-Suchsystemen.",
        learning:
          "Die Digitalisierungspotenziale waren größer als angenommen. Und: Ein gemeinsames Regelwerk ist die Voraussetzung für neue Tools, nicht deren Nachbereitung.",
      },
      {
        label: "3. Arbeitsphase",
        title: "Praktische Umsetzung",
        goal: "Die Konzepte in den laufenden Betrieb überführen und im echten Einsatz erproben.",
        doing:
          "Der freigegebene Kernprozess wurde unternehmensweit ausgerollt, alle Mitarbeitenden in einer Veranstaltung informiert und die Prozessschritte digital dokumentiert. Das Regelwerk bekam eine Eskalationslogik. Die Vektordatenbank wurde vom Unternehmen selbst aufgesetzt und mit rund 4.000 PDF-Dokumenten befüllt. Für die Beratungs-App entstand in einem Hackathon ein funktionsfähiger Prototyp.",
        outcome:
          "Der Kernprozess läuft digital, die Wissensdatenbank ist produktiv, das Regelwerk greift. Der App-Prototyp funktionierte – wurde aber bewusst nicht weiterverfolgt.",
        learning:
          "Praktisches Erproben schlägt theoretische Bewertung. Und ein erfolgreicher Rollout steht und fällt mit klarer Kommunikation und sauberer Dokumentation.",
      },
    ],
  },

  results: {
    title: "Was dabei herausgekommen ist",
    intro:
      "Nach sechs Monaten war das im Kick-off gesetzte Ziel erreicht: KI ist im Unternehmen als Fähigkeit verankert, nicht als eingekauftes Werkzeug.",
    stats: [
      { value: "~4.000", label: "Dokumente in der eigenen KI-Wissensdatenbank" },
      { value: "3", label: "Teilprozesse vom Papier auf digital umgestellt" },
      { value: "6", label: "Monate von der Analyse bis zum Rollout" },
      { value: "80 %", label: "der Beratungskosten über INQA gefördert" },
    ],
    items: [
      {
        title: "Kernprozess digitalisiert und ausgerollt",
        description:
          "Angebot, Auftragserteilung sowie Liefer- und Rechnungsprozess sind nahezu vollständig digitalisiert, unternehmensweit eingeführt, geschult und dokumentiert. Gedruckte Lieferscheine und Rechnungen gehören der Vergangenheit an.",
      },
      {
        title: "Produktive Wissensdatenbank mit rund 4.000 Dokumenten",
        description:
          "Auf Basis von RAG-Technologie und einer Vektordatenbank ist das technische Produktwissen durchsuchbar. Aufgesetzt und betrieben wird sie vom Unternehmen selbst – ohne eigene IT-Abteilung.",
      },
      {
        title: "Gemeinsames Regelwerk mit Eskalationslogik",
        description:
          "Abläufe und Schnittstellen sind vereinheitlicht, und es ist geklärt, was passiert, wenn jemand von den Regeln abweicht. Das schafft Transparenz statt Zuständigkeitsdiskussionen.",
      },
      {
        title: "GEO-Konzept für Sichtbarkeit in KI-Suchsystemen",
        description:
          "Ein Konzept dafür, wie das Unternehmen in KI-gestützten Suchsystemen als Fachautorität auffindbar bleibt – inklusive Briefing, mit dem externe Dienstleister es eigenständig umsetzen können.",
      },
      {
        title: "Eine fundierte Entscheidung gegen ein Produkt",
        description:
          "Die geplante KI-Beratungs-App wurde im Hackathon prototypisch gebaut und praktisch getestet. Das Ergebnis: Das enthaltene Wissen ist zu wertvoll, um es nach außen zugänglich zu machen. Die App wird nicht weiterverfolgt – eine bewusste strategische Entscheidung auf Basis echter Erfahrung statt einer Annahme.",
      },
    ],
  },

  learnings: {
    title: "Was wir daraus mitgenommen haben",
    intro: "Drei Erkenntnisse, die wir in vergleichbaren Projekten wiedersehen:",
    items: [
      "Die Digitalisierungspotenziale in gewachsenen Betrieben sind fast immer größer als vermutet. Wer den Kernprozess einmal sauber aufzeichnet, findet mehr Papier, als er erwartet hat.",
      "Ein gemeinsames Regelwerk ist keine Bürokratie, sondern die Voraussetzung dafür, dass neue Tools und Wissensstrukturen überhaupt greifen.",
      "Erproben schlägt Abwägen. Der Hackathon hat in zwei Tagen eine strategische Frage beantwortet, über die man sonst monatelang diskutiert hätte.",
    ],
  },

  faq: [
    {
      question: "Wie lange dauert ein solches Projekt?",
      answer:
        "In diesem Fall sechs Monate, von der Erstberatung im Februar bis zur Evaluationssitzung im Juli 2026. Die Arbeit war in drei Arbeitsphasen gegliedert, die jeweils geplant, umgesetzt und vom Lenkungskreis bewertet wurden. Für die meisten Unternehmen liegt die Spanne bei vier bis sieben Monaten.",
    },
    {
      question: "Was kostet ein INQA-Coaching?",
      answer:
        "Das INQA-Coaching-Programm des Bundesministeriums für Arbeit und Soziales übernimmt 80 Prozent der Beratungskosten. Das Projektvolumen liegt bei maximal 14.400 Euro, der Eigenanteil des Unternehmens entsprechend bei maximal 20 Prozent davon.",
    },
    {
      question: "Braucht ein Unternehmen dafür eine eigene IT-Abteilung?",
      answer:
        "Nein. Dieses Unternehmen hat unter 10 Mitarbeitende und keine IT-Abteilung. Die Vektordatenbank wurde vom Inhaber und seinem Sohn selbst aufgesetzt und befüllt. Unsere Rolle war, Struktur, Priorisierung und Methodik beizusteuern – nicht die Technik zu übernehmen.",
    },
    {
      question: "Was ist eine RAG-Wissensdatenbank?",
      answer:
        "RAG steht für Retrieval Augmented Generation. Dabei werden Dokumente – hier rund 4.000 Betriebsanleitungen und Produktinformationen – so aufbereitet und in einer Vektordatenbank gespeichert, dass eine KI beim Beantworten einer Frage gezielt die passenden Stellen findet und daraus antwortet. Der Vorteil: Die Antworten stützen sich auf das eigene Unternehmenswissen statt auf allgemeines Modellwissen.",
    },
    {
      question: "Warum wurde die geplante KI-App am Ende nicht gebaut?",
      answer:
        "Weil die praktische Erprobung eine andere Antwort gab als die ursprüngliche Annahme. Der Prototyp funktionierte, aber im Test wurde deutlich, dass das darin enthaltene Beratungswissen der eigentliche Wettbewerbsvorteil des Unternehmens ist. Es extern zugänglich zu machen, hätte diesen Vorsprung verschenkt. Der Lenkungskreis entschied deshalb bewusst dagegen.",
    },
    {
      question: "Ist dieser Case auf andere Branchen übertragbar?",
      answer:
        "Das Vorgehen ja, die Inhalte nur bedingt. Die Kombination aus Kernprozess sichtbar machen, Regelwerk schaffen und Wissen technisch nutzbar machen funktioniert branchenunabhängig. Welche KI-Anwendungen sinnvoll sind, hängt dagegen stark vom Geschäftsmodell ab – deshalb steht am Anfang jedes Projekts eine eigene Analyse.",
    },
  ],
};

export const cases: CaseContent[] = [technischerGrosshandel];

export function getCaseBySlug(slug: string): CaseContent | undefined {
  return cases.find((item) => item.slug === slug);
}

export function getCasesByTopic(topic: CaseTopic): CaseContent[] {
  return cases.filter((item) => item.topics.includes(topic));
}

export const casesNavLink: NavLink = { label: "Cases", href: "/cases" };

export const casesTeaser = {
  eyebrow: "Cases",
  title: "So sieht das in der Praxis aus",
  description:
    "Kein Hochglanz, sondern echte Projekte mit Zahlen: was die Ausgangslage war, wie wir vorgegangen sind und was am Ende dabei herauskam.",
  cta: { label: "Alle Cases ansehen", href: "/cases" },
};
