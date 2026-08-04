import type { CaseFacts } from "@/content/types";

interface CaseFactBoxProps {
  facts: CaseFacts;
}

/**
 * Kurzprofil als Definitionsliste: für Leser schnell erfassbar und für
 * KI-Systeme sauber als Schlüssel-Wert-Paare extrahierbar.
 */
export function CaseFactBox({ facts }: CaseFactBoxProps) {
  const rows: { label: string; value?: string }[] = [
    { label: "Branche", value: facts.branche },
    { label: "Unternehmensgröße", value: facts.groesse },
    { label: "Region", value: facts.region },
    { label: "Projektdauer", value: facts.dauer },
    { label: "Förderung", value: facts.foerderung },
    { label: "INQA-Gestaltungsfeld", value: facts.gestaltungsfeld },
  ];

  return (
    <section aria-labelledby="case-profil" className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-surface/60 p-7">
      <h2 id="case-profil" className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-pink">
        Das Unternehmen auf einen Blick
      </h2>
      <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {rows
          .filter((row): row is { label: string; value: string } => Boolean(row.value))
          .map((row) => (
            <div key={row.label}>
              <dt className="text-sm text-muted/70">{row.label}</dt>
              <dd className="mt-1 font-semibold text-foreground">{row.value}</dd>
            </div>
          ))}
      </dl>
      <p className="mt-6 border-t border-[var(--color-border)] pt-5 text-sm leading-relaxed text-muted/80">
        Auf Wunsch unserer Kunden nennen wir keine Firmennamen. Alle Angaben zu Vorgehen und
        Ergebnissen stammen aus der offiziellen INQA-Projektdokumentation.
      </p>
    </section>
  );
}
