import type { OfferSectionContent, PageHeroContent, SEOContent } from "./types";

export const angebotSeo: SEOContent = {
  title: "Angebot – Die Transformatoren",
  description:
    "Nachfolge-Begleitung, Prozessoptimierung, KI-Implementierung und Wissensschätze: vier Wege, wie wir mittelständische Unternehmen durch Veränderung begleiten – INQA-gefördert.",
};

export const angebotHero: PageHeroContent = {
  eyebrow: "Unser Angebot",
  title: "Vier Wege, ein Ziel: ein Betrieb, der Veränderung kann.",
  intro:
    "Jede Transformation ist anders – aber sie beginnt immer bei den Menschen, die sie tragen. Hier findest du unsere vier Schwerpunkte. Wenn du dich in einem wiedererkennst: Das Erstgespräch ist der einfachste nächste Schritt.",
};

export const angebotNachfolge: OfferSectionContent = {
  id: "nachfolge",
  title: "Nachfolge-Begleitung: Nach einer Übergabe verliert der Unternehmenswert meistens – mit uns nicht.",
  body: [
    "Rechtlich und steuerlich ist deine Nachfolge in guten Händen. Aber wer kümmert sich um das, was in keinem Vertrag steht? Das Wissen, das nur in Köpfen existiert. Die Schlüsselpersonen, die nach der Übergabe abspringen könnten. Die Führung, die neu zusammenfinden muss.",
    "Genau da setzen wir an – vor, während und nach der Übergabe: Vor der Übergabe analysieren wir, wie bereit dein Betrieb wirklich ist (Nachfolge-Readiness). Während der Übergabe begleiten wir Führung und Belegschaft durch den Wechsel. Nach der Übergabe bleiben wir dran – damit Wissen, Menschen und Unternehmenswert an Bord bleiben.",
    "Wichtig: Wir ersetzen weder Steuerberater noch Anwalt – wir ergänzen sie. Die rechtlich-steuerliche Seite bleibt bei deinen bestehenden Beratern; wir übernehmen die menschliche und organisatorische.",
  ],
  cta: { label: "Erstgespräch buchen", href: "/kontakt" },
};

export const angebotDigitalIntro = {
  id: "digitalisierung",
  eyebrow: "Digitalisierung & Prozesse",
  title: "Drei Schwerpunkte, ein zusammenhängender Weg",
  description:
    "Prozesse verschlanken, KI sinnvoll einsetzen, Wissen sichern – das sind keine drei getrennten Projekte, sondern drei Seiten derselben Aufgabe: einen Betrieb zu bauen, in dem die Arbeit zu den Menschen passt und nicht umgekehrt. Wo du einsteigst, hängt davon ab, wo es bei dir am meisten drückt.",
};

export const angebotProzesse: OfferSectionContent = {
  id: "prozessoptimierung",
  title: "Prozessoptimierung: Weniger Verwaltung, mehr Zeit zum Geldverdienen.",
  body: [
    "Unnötige Verwaltungsprozesse fressen die Zeit, die dir an anderer Stelle fehlt – gerade wenn Fachkräfte knapp sind. Wir helfen dir, Abläufe zu verschlanken, Ressourcen zu bündeln und Menschen dort einzusetzen, wo sie wirklich gebraucht werden.",
    "Ein konkreter Einstieg, den viele wählen: das papierlose Büro. Ein klar umrissenes Projekt mit sichtbarem Ergebnis – Zettelwirtschaft raus, nachvollziehbare digitale Abläufe rein. Kein Mammutprojekt, sondern ein erster Schritt, der sich sofort bemerkbar macht.",
  ],
  cta: { label: "Erstgespräch buchen", href: "/kontakt" },
};

export const angebotKi: OfferSectionContent = {
  id: "ki-implementierung",
  title: "KI-Implementierung: Orientierung und Starthilfe – ohne Hype.",
  body: [
    "Alle reden über KI, aber was heißt das für deinen Betrieb konkret? Wir trennen das Nützliche vom Lärm: Gemeinsam finden wir die Stellen, an denen KI dir tatsächlich Arbeit abnimmt – und lassen die Finger von allem, was nur gut klingt.",
    "Statt Software zu verkaufen, befähigen wir deine Mitarbeitenden, die Werkzeuge selbst zu nutzen. Denn ein Tool, das keiner versteht, ist keine Digitalisierung – es ist ein weiteres Abo.",
  ],
  cta: { label: "Erstgespräch buchen", href: "/kontakt" },
};

export const angebotWissen: OfferSectionContent = {
  id: "wissensschaetze",
  title: "Wissensschätze: Was dein Betrieb weiß, sollte ihm gehören.",
  body: [
    "In jedem Betrieb steckt Wissen, das nirgendwo dokumentiert ist – Abläufe, Kniffe, Kundenwissen. Geht die falsche Person, geht es mit. Wir bauen mit euch eine Wissenskultur und ein zentrales Nachschlagewerk (ein „Second Brain“ für den Betrieb), damit Wissen auffindbar bleibt statt personengebunden.",
    "Ehrlich gesagt: Nicht alles Wissen lässt sich aufschreiben – Erfahrung und Fingerspitzengefühl bleiben an Menschen gebunden. Aber alles, was sich dokumentieren lässt, sollte dokumentiert sein. Diesen Teil sichern wir mit euch.",
  ],
  cta: { label: "Erstgespräch buchen", href: "/kontakt" },
};

export const angebotCta = {
  eyebrow: "Nicht sicher, wo du anfangen sollst?",
  title: "Genau dafür ist das Erstgespräch da.",
  description:
    "Du musst nicht mit einem fertigen Projekt kommen – schilder einfach, wo es drückt. Wir ordnen gemeinsam ein, welcher Weg für deinen Betrieb der richtige ist.",
  primaryCta: { label: "Erstgespräch buchen", href: "/kontakt" },
};
