import type { PageHeroContent, SEOContent } from "./types";

interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export const impressumSeo: SEOContent = {
  title: "Impressum",
  description: "Anbieterkennzeichnung von Die Transformatoren gemäß § 5 TMG.",
};

export const impressumHero: PageHeroContent = {
  eyebrow: "Rechtliches",
  title: "Impressum",
  intro: "Angaben gemäß § 5 TMG.",
};

// TODO: Platzhalter-Angaben durch finale, geprüfte Rechtsdaten ersetzen, sobald verfügbar.
export const impressumSections: LegalSection[] = [
  {
    heading: "Anbieter",
    paragraphs: [
      "Die Transformatoren GbR",
      "Hendrik Loga & Eugenia Wiest",
      "[Straße und Hausnummer einsetzen]",
      "[Postleitzahl und Ort einsetzen]",
    ],
  },
  {
    heading: "Kontakt",
    paragraphs: ["E-Mail: info@dietransformatoren.de", "Telefon: [Telefonnummer einsetzen]"],
  },
  {
    heading: "Vertretungsberechtigte",
    paragraphs: ["Hendrik Loga, Eugenia Wiest"],
  },
  {
    heading: "Umsatzsteuer-Identifikationsnummer",
    paragraphs: ["[USt-IdNr. gemäß § 27a Umsatzsteuergesetz einsetzen, sofern vorhanden]"],
  },
  {
    heading: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
    paragraphs: ["Hendrik Loga & Eugenia Wiest", "Anschrift wie oben"],
  },
  {
    heading: "Streitschlichtung",
    paragraphs: [
      "Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: https://ec.europa.eu/consumers/odr/. Wir sind nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
    ],
  },
];

export const datenschutzSeo: SEOContent = {
  title: "Datenschutzerklärung",
  description: "Informationen zur Verarbeitung personenbezogener Daten beim Besuch dieser Website.",
};

export const datenschutzHero: PageHeroContent = {
  eyebrow: "Rechtliches",
  title: "Datenschutzerklärung",
  intro: "Informationen zur Verarbeitung personenbezogener Daten gemäß Art. 13 DSGVO.",
};

// TODO: Vor Veröffentlichung durch eine vollständige, rechtlich geprüfte Datenschutzerklärung ersetzen
// (insbesondere Hosting-/Analyse-Dienstleister final benennen, sobald die Infrastruktur steht).
export const datenschutzSections: LegalSection[] = [
  {
    heading: "1. Verantwortlicher",
    paragraphs: [
      "Verantwortlich für die Datenverarbeitung auf dieser Website ist:",
      "Die Transformatoren GbR · Hendrik Loga & Eugenia Wiest, [Anschrift einsetzen], E-Mail: info@dietransformatoren.de",
    ],
  },
  {
    heading: "2. Allgemeine Hinweise",
    paragraphs: [
      "Wir nehmen den Schutz Ihrer persönlichen Daten ernst und behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.",
      "Diese Website verzichtet bewusst auf nicht notwendige Tracking-Technologien. Sollten künftig Analyse- oder Hosting-Dienste eingebunden werden, wird diese Erklärung entsprechend ergänzt.",
    ],
  },
  {
    heading: "3. Hosting und Server-Logfiles",
    paragraphs: [
      "Beim Aufruf dieser Website erhebt unser Hosting-Anbieter automatisch Informationen in sogenannten Server-Logfiles, die Ihr Browser übermittelt (z. B. Browsertyp, verwendetes Betriebssystem, Referrer-URL, Hostname des zugreifenden Rechners, Uhrzeit der Serveranfrage und IP-Adresse). Diese Daten dienen der technischen Bereitstellung und Absicherung der Website (Art. 6 Abs. 1 lit. f DSGVO) und werden nicht mit anderen Datenquellen zusammengeführt.",
      "[Konkreten Hosting-Anbieter und Speicherdauer ergänzen, sobald final festgelegt.]",
    ],
  },
  {
    heading: "4. Kontaktaufnahme per E-Mail",
    paragraphs: [
      "Wenn Sie uns per E-Mail kontaktieren, werden Ihre Angaben aus der Nachricht – einschließlich der von Ihnen angegebenen Kontaktdaten – zum Zweck der Bearbeitung Ihrer Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Rechtsgrundlage hierfür ist Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen erforderlich ist; in allen übrigen Fällen beruht die Verarbeitung auf unserem berechtigten Interesse an der effektiven Bearbeitung Ihrer Anfrage (Art. 6 Abs. 1 lit. f DSGVO) bzw. auf Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), sofern diese abgefragt wurde.",
      "Diese Daten geben wir nicht ohne Ihre Einwilligung weiter und löschen sie, sobald sie für die Erreichung des Zwecks ihrer Erhebung nicht mehr erforderlich sind oder die Verarbeitung aus sonstigen gesetzlichen Gründen einzuschränken ist.",
    ],
  },
  {
    heading: "5. Ihre Rechte",
    paragraphs: [
      "Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger sowie den Zweck der Datenverarbeitung und ggf. ein Recht auf Berichtigung, Sperrung oder Löschung dieser Daten. Hierzu sowie zu weiteren Fragen zum Thema personenbezogene Daten können Sie sich jederzeit unter der oben genannten E-Mail-Adresse an uns wenden.",
      "Ihnen steht außerdem ein Beschwerderecht bei der zuständigen Aufsichtsbehörde für den Datenschutz zu.",
    ],
  },
  {
    heading: "6. Änderung dieser Datenschutzerklärung",
    paragraphs: [
      "Wir passen diese Datenschutzerklärung an, sobald sich Inhalte der Website oder die rechtlichen bzw. technischen Rahmenbedingungen ändern. Es gilt jeweils die zum Zeitpunkt Ihres Besuchs aktuelle Fassung.",
    ],
  },
];
