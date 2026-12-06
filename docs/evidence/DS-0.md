# DS-0 · Gestaltungsregeln und Prüfskript

Stand: 07.12.2026 · Branch `feature/ds-0-regeln`

| AK | Ergebnis | Nachweis |
|---|---|---|
| AK1: Verbotene Muster (Farben, fremde Symbolbibliotheken, eigene SVG-Pfade, Etiketten-Häufung) werden in `npm run verify` mechanisch geprüft und lassen die Prüfung scheitern | erfüllt | `scripts/design-check/` (Regeln + Lauf), `tests/design-rules.test.ts` (Positiv- und Negativfälle), Gegenprobe unten |
| AK2: Referenzseite besteht die Vorabprüfung nach spec.md §12.4 mit unabhängiger Gestaltungsprüfung | offen | Es gibt noch keine Referenzseite; wird nach DS-1 bis DS-3 nachgewiesen |

## Gegenprobe AK1

1. Probe-Datei `src/components/_probe.tsx` mit `lucide-react`-Import, `#F5F1EA` und `from-purple-500` angelegt: `npm run check:design` meldet die Funde als `NEU` und endet mit Code 1.
2. Probe entfernt: `design-check: 0 neue Verstöße, 7 bekannte Altlasten, 0 veraltete Einträge.`, Code 0.
3. `npm run verify` (typecheck, lint, test, build, check:design) am 07.12.2026 grün.

## Altlasten

`scripts/design-check/baseline.json` hält 7 Verstöße der bisherigen Seite fest (1 fremde Symbolbibliothek im Header, 6 Seiten mit zu vielen Großbuchstaben-Etiketten). Die Liste darf nur schrumpfen; ein behobener, noch gelisteter Eintrag lässt die Prüfung ebenfalls scheitern.

## Begleitend

- `DESIGN.md` mit Design Read, Reglern (7 / 7-4 / 3), bewussten Ausnahmen, Verboten, Pflichten, Bewegungstabelle und Vorabprüfung.
- Bildregel in spec.md §12.3 und konzept.md §6a an Entscheidung 3 angeglichen (echte Fotos statt generierter Bilder).

## Bewertung

AK1 belegt, AK2 offen. Schritt gilt erst nach AK2 als erledigt.
