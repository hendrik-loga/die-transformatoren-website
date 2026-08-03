import type { PageHeroContent, ProcessStepContent, SEOContent } from "./types";

export const inqaSeo: SEOContent = {
  title: "INQA-Förderung – 80 % gefördert | Die Transformatoren",
  description:
    "Das INQA-Coaching-Programm übernimmt 80 % der Beratungskosten für mittelständische Unternehmen. Wir erklären einfach, wie die Förderung funktioniert – und kümmern uns um das meiste.",
};

export const inqaHero: PageHeroContent = {
  eyebrow: "INQA-Förderung",
  title: "80 % gefördert. 100 % Veränderung.",
  intro:
    "INQA-Coaching ist ein Förderprogramm des Bundesministeriums für Arbeit und Soziales: Es übernimmt 80 % der Kosten für professionelle Veränderungsbegleitung im Mittelstand. Die meisten Mittelständler sind förderfähig – ob auch dein Betrieb dazugehört, klären wir im Erstgespräch.",
};

export const inqaExplainer = {
  eyebrow: "Was dahinter steckt",
  title: "Ein Bundesprogramm, das Veränderung bezahlbar macht",
  description:
    "INQA steht für „Initiative Neue Qualität der Arbeit“. Die Idee: Kleine und mittlere Unternehmen sollen sich professionelle Begleitung bei Digitalisierung und Wandel leisten können – nicht nur Konzerne. Deshalb trägt das Programm 80 % der Beratungskosten, wenn ein zertifizierter INQA-Coach die Begleitung durchführt. Alle unsere Coaches sind dafür autorisiert.",
};

export const inqaSteps: ProcessStepContent[] = [
  {
    step: 1,
    title: "Erstgespräch",
    description:
      "Du schilderst deine Situation, wir prüfen gemeinsam, ob dein Vorhaben und dein Betrieb ins Programm passen – unverbindlich und kostenfrei.",
  },
  {
    step: 2,
    title: "Förderung beantragen",
    description:
      "Den Papierkram übernehmen zum größten Teil wir. Du lieferst ein paar Angaben zu deinem Betrieb, wir kümmern uns um den Rest.",
  },
  {
    step: 3,
    title: "Coaching starten",
    description:
      "Nach der Bewilligung geht es los: bis zu zwölf Beratungstage mit deinem INQA-Coach, verteilt über mehrere Monate – im Betrieb, mit den Menschen, die die Veränderung tragen.",
  },
];

export const inqaRoles = {
  eyebrow: "Rollenkonzept von INQA",
  title: "Wer beim INQA-Coaching welche Rolle spielt",
  intro:
    "INQA-Coaching ist Teamarbeit mit klaren Rollen – hier am Beispiel eines Betriebs mit 5 bis weniger als 250 Mitarbeiter:innen.",
  image: "/visuals/inqa-rollen.png",
  items: [
    {
      accent: "blue" as const,
      label: "INQA-Coach",
      description:
        "Verantwortlich für das Aufsetzen, die Durchführung und die Dokumentation des INQA-Coachings im Betrieb.",
    },
    {
      accent: "pink" as const,
      label: "Lenkungskreis",
      description:
        "Vertreter:innen aus der Geschäftsführung und Vertreter:innen der Beschäftigten (z. B. Betriebsrat).",
    },
    {
      accent: "orange" as const,
      label: "Lab-Team Verantwortliche:r",
      description:
        "Teil des Lab-Teams. Ansprechpartner:in für Lenkungskreis und Coach – und Treiber:in des Prozesses im Unternehmen.",
    },
    {
      accent: "blue" as const,
      label: "Lab-Team",
      description: "Expert:innen aus den Bereichen, um die es in der Veränderung konkret geht.",
    },
  ],
};

export const inqaPhases = {
  eyebrow: "Arbeitsphasen im INQA-Coaching",
  title: "So läuft das Coaching ab",
  intro:
    "Nach Erstberatung und Kick-off arbeitet ihr in drei Zyklen – jede Arbeitsphase wird geplant, ausgewertet und vom Lenkungskreis bewertet. So bleibt der Prozess transparent und steuerbar.",
  image: "/visuals/inqa-phasen.png",
  steps: [
    {
      title: "Erstberatung & Kick-off",
      description:
        "Gemeinsamer Start: Erstberatung, Expert:innen-Interview und Kick-off legen fest, woran gearbeitet wird.",
    },
    {
      title: "1. Arbeitszyklus",
      description:
        "Planungssitzung, Arbeitsphase mit dem Lab-Team, Auswertungssitzung – der Lenkungskreis bewertet und ein Fortschrittsbericht hält die Ergebnisse fest.",
    },
    {
      title: "2. Arbeitszyklus",
      description:
        "Der Rhythmus wiederholt sich: planen, arbeiten, auswerten – mit wachsender Selbstständigkeit des Teams.",
    },
    {
      title: "3. Arbeitszyklus",
      description:
        "Der dritte Durchlauf festigt die neuen Arbeitsweisen im Betrieb – wieder mit Bewertung durch den Lenkungskreis.",
    },
    {
      title: "Abschluss",
      description:
        "Evaluationssitzung, Abschlussbericht und Abschlussgespräch mit der INQA-Beratungsstelle (IBS) runden das Coaching ab.",
    },
  ],
};

export const inqaOfficial = {
  note: "INQA-Coaching ist ein Programm der Initiative Neue Qualität der Arbeit (INQA), gefördert durch das Bundesministerium für Arbeit und Soziales.",
  linkLabel: "Mehr auf der offiziellen INQA-Website",
  linkHref: "https://www.inqa.de",
};

export const inqaCta = {
  eyebrow: "Klingt kompliziert? Ist es nicht.",
  title: "Wir kümmern uns um die Förderung – du dich um deinen Betrieb.",
  description:
    "Im Erstgespräch klären wir auch gleich die Förderfrage. Du brauchst dafür nichts vorzubereiten.",
  primaryCta: { label: "Erstgespräch buchen", href: "/kontakt" },
};
