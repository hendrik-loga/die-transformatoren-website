# IN-1 · Inhaltsinventar alte Seite → neue Struktur

Stand: 07.12.2026 · Branch `docs/in-1-inventar` · Datei `content/inventar.md`

| AK | Ergebnis | Nachweis |
|---|---|---|
| AK1: Jede Aussage aus `inhalte-alt/` hat ein Ziel (Seite + Baustein), nichts geht verloren | erfüllt | Inventar §1–§7 (S01–S27, A01–A16, U01–U18, I01–I15, C01–C03, F1, F2, K01–K06, R01–R03), Prüfsumme §10 |
| AK2: Weiterleitungsliste alt → neu vollständig | erfüllt | Inventar §8; alle alten URLs aus den Quellen plus Muster `/cases/:slug` |

## Prüfverlauf

1. **Prüfung 1** (unabhängiger Agent, alle 10 Quelldateien zeilenweise): AK1 nicht erfüllt. Fehlend u. a. Abschluss-CTA beider Fallseiten, Steckbrief-Angaben (Förderart, Gestaltungsfeld, Anonymisierung), Datenschutz-Platzhalter; Weiterleitung `/` fehlte. Alle Punkte nachgetragen.
2. **Prüfung 2** (frischer Agent): frühere Lücken geschlossen, AK2 erfüllt. AK1 formal noch nicht erfüllt: ##-Abschnitte von Impressum und Datenschutz nicht einzeln genannt, Bausteine bei I04, K03, U16 fehlten. Zusätzlich drei neue Befunde (INQA-Bezug im CTA von Fall 2, zweiter Widerspruch zur Anonymisierung, 14.400 €). Alles nachgetragen; Weiterleitungen auf `statusCode: 301` festgelegt wie spec.md §3; Anker `#digitalisierung` zeigt auf `/organisation`, wo der Inhalt liegt.
3. Die Nachträge aus Prüfung 2 sind punktweise gegen den Bericht abgeglichen; eine dritte unabhängige Prüfung wurde nicht durchgeführt.

## Offen an die PL (Inventar §9)

- Fall 2 fehlt im Repo: gibt es einen nicht gepushten Stand?
- Fall 2 ist kein INQA-Fall (Landesprogramm Brandenburg); darf er in Wir-Form erscheinen (Freigaben, aufgelöste Gesellschaft)?
- Förderhöhe 14.400 € widersprüchlich formuliert.
- Speicherdauer der Logfiles für die Datenschutzerklärung.
- Anker-Namen der alten Angebotsseite vor WEB-1 gegen die Live-Seite prüfen.

## Bewertung

Beide AK belegt. Schritt nach grüner CI und Freigabe der PL erledigt.
