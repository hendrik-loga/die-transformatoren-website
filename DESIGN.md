# DESIGN.md · Die Transformatoren

Verbindliche Gestaltungsregeln der neuen Website. Grundlage: spec.md §4 (Tokens) und §12 (Regeln gegen „AI slop“), konzept.md §6a. Bei Widerspruch gilt spec.md.
Stand: DS-0, 07.12.2026. Tokens (DS-1), Marke (DS-2), Bausteine (DS-3), Bewegung (DS-4) und Bildwelt (DS-5) werden in den folgenden Schritten ergänzt.

## 1. Design Read

Erlebnis-Landingpage für Geschäftsführungen im Mittelstand. Ruhige, atmosphärische Sprache, an Apple angelehnt: wenig Farbe, viel Luft, präzise Typografie. Ein kinematografischer Hero (Portal, Dunkel zu Hell), danach eine helle, nahbare Seite mit echten Fotos von Menschen bei der Arbeit.

**Regler:** Gestaltungsvarianz 7 · Bewegung 7 im Hero, 4 auf Inhaltsseiten · Dichte 3 (luftig).

## 2. Bewusste Ausnahmen

| Ausnahme | Begründung | Gilt nur für |
|---|---|---|
| Zentrierter Hero | Der Hero ist ein Manifest („Wir transformieren Deutschland“); das Portal gibt die Bildachse vor | Hero und Gesprächszustand der Lichtkugel |
| Ein Farbwechsel Dunkel → Hell | Erzählerischer Themenwechsel am Portal | einmal pro Seite, am Portal; danach durchgehend hell |
| Drei Feldkacheln nebeneinander | Die drei Felder sind die Hauptprotagonisten, mit echten Fotos statt Textkarten | Kacheln Mensch, Organisation, Technologie; ohne Symbole, ohne Fließtext |

Jede weitere Abweichung von §3 braucht hier einen Eintrag mit Begründung.

## 3. Verboten

Mechanisch geprüft durch `npm run check:design` (Teil von `npm run verify`):

- **Farben:** Lila-blaue Verläufe und Violett-Töne (Tailwind `purple|violet|fuchsia|indigo`, Hex mit Farbton 255° bis 295°); warme Papier- und Cremetöne als Fläche (`#F5F1EA`, `#EFEAE0` u. a.); Messing, Ocker, Ochsenblut; Espresso-Schwarz. Die Grundfläche bleibt kühles Hell `#EDF0F2`. `sand #DCD6CB` nur im Übergangsverlauf aus dem Hero.
- **Symbole:** nur Phosphor (`@phosphor-icons/react`), eine Strichstärke. Keine anderen Bibliotheken, keine selbst gezeichneten SVG-Pfade. Ausnahme: die Bildmarke unter `src/components/brand/`.
- **Etiketten in Großbuchstaben** über Überschriften: höchstens eins je drei Abschnitte einer Seite (gezählt in den gebauten Seiten).

Geprüft in der Vorabprüfung (§6), weil nicht sinnvoll automatisierbar:

- Neon-Leuchten um Knöpfe, Glas-Effekte als Dekoration, Verlaufs-„Blobs“.
- Drei oder mehr gleich gebaute Karten mit Symbol, Titel und Text nebeneinander.
- Kopfzeilen „große Überschrift links, kleiner Absatz rechts“ ohne kompositorischen Grund.
- Mehr als zwei Bild-Text-Teilungen hintereinander; dieselbe Layout-Familie mehrfach auf einer Seite (8 Abschnitte brauchen mindestens 4 Familien).
- Bildschirm-Attrappen aus Kästen, Deko-SVGs, Emojis.
- Mehr als ein Laufband pro Seite, Endlos-Animationen ohne Funktion.
- Erfundene Zahlen; jede Zahl hat ein Feld `quelle` in `src/content/`.
- Zitate über 3 Zeilen oder ohne Name und Rolle.

## 4. Pflicht

- **Schrift:** nur Plus Jakarta Sans (über `next/font`). Betonung nur über das Gewicht derselben Schrift. Fließtext höchstens 65 Zeichen breit, Überschriften höchstens 2 Zeilen auf dem Desktop.
- **Radien:** Knöpfe, Chips und Eingabefelder vollständig rund. Kacheln und Bausteine 18 bis 24 px. Keine dritte Form.
- **Schatten:** warm getönt und weich, nur bei echter Hierarchie (andockendes Gespräch, angehobene Kachel). Sonst gruppieren über Abstand und Linien.
- **Ein Wort je Absicht:** Kontakt heißt überall „Erstgespräch buchen“. Knopftexte höchstens 3 Wörter, einzeilig auf dem Desktop.
- **Navigation:** immer sichtbar, einzeilig, 64 bis 72 px hoch, mit Schalter „Gespräch | Klassisch“.
- **Zustände:** Laden (Platzhalter in Endform, keine Drehkreisel), Leer, Fehler, Fokus sichtbar, Gedrückt `scale(0.98)`.
- **Formulare:** Beschriftung über dem Feld, Fehlermeldung darunter, Kontrast AA.
- **Viewport:** Vollhöhe nur mit `min-h-[100dvh]`.
- **Bilder:** echte Fotos von Menschen bei der Arbeit (Entscheidung 3, 06.12.2026). Keine generierten oder gerenderten Stimmungsbilder, keine Stockklischees (Händeschütteln, Leuchtgehirne, Labore). Quelle und Lizenz je Bild in `content/bildquellen.md`. Alternativtexte beschreiben sachlich.
- **Texte:** Du-Ansprache, Doppelpunkt-Gendern, keine Floskeln, keine Gedankenstriche als Stilmittel (Regeln in `content/stil.md`, IN-2).

## 5. Bewegung: jede Animation mit Zweck

| Animation | Zweck | Bereich |
|---|---|---|
| Portal baut sich als Lichtlinie auf und öffnet sich | erzählen (Ankunft) | Hero |
| Kamerafahrt durch Satz und Portal beim Scrollen | erzählen (Übergang in die helle Welt) | Hero |
| Satz am Horizont wächst und wird durchflogen | erzählen | Hero |
| Lichtkugel pulsiert beim Sprechen | Zustandswechsel (das Gegenüber antwortet) | Gespräch |
| Neuer Baustein erscheint mit warmem Rand | lenken (hier ist das Neue) | Gespräch, Seite |
| Gespräch dockt unten an | Zustandswechsel | Gespräch |
| Knopf gedrückt `scale(0.98)` | bestätigen | überall |

Kontinuierliche Werte (Scroll, Zeiger) laufen über Motion-Werte oder die Render-Schleife, nie über React-State. Bei `prefers-reduced-motion` entfallen Kamerafahrt und Pulsieren; der Inhalt erscheint ohne Fahrt.

## 6. Vorabprüfung vor jedem Abschluss eines UI-Schritts

1. Screenshots in 375, 768, 1280 und 1920 px, Hero dunkel und Seite hell.
2. `npm run verify` grün (enthält `check:design`).
3. Mechanische Zählung je Seite: Layout-Familien ≥ Abschnitte/2.
4. Jede sichtbare Zeichenkette lesen und Floskeln, unklare Bezüge und Wortspiele ersetzen.
5. Kontrast AA für jeden Knopf, jedes Feld, jeden Text auf Bild.
6. Unabhängige Gestaltungsprüfung durch einen frischen Prüf-Agenten mit Screenshots, diesen Regeln und den AK. Es zählt die strengere Bewertung.

## 7. Altlasten

`scripts/design-check/baseline.json` listet die Verstöße der bisherigen Seite (Stand 07.12.2026). Die Liste darf nur kleiner werden: Ein neuer Verstoß lässt `verify` scheitern, ebenso ein behobener, der noch in der Liste steht.
