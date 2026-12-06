import { describe, expect, it } from "vitest";
import { findForbiddenColors, findForeignIcons, countEyebrows, isPurple } from "../scripts/design-check/rules.mjs";

describe("DS-0 Prüfregeln: Farben", () => {
  it("meldet warme Papier- und Messingtöne", () => {
    expect(findForbiddenColors("background:#F5F1EA;color:#b08947")).toHaveLength(2);
  });
  it("meldet Lila als Hex und als Tailwind-Klasse", () => {
    expect(findForbiddenColors('className="bg-gradient-to-r from-purple-500 to-indigo-600"')).toHaveLength(2);
    expect(isPurple("#7c3aed")).toBe(true);
  });
  it("lässt die Tokens der neuen Seite durch", () => {
    const tokens = "#0B1016 #1D2630 #56636F #AAB4BE #EDF0F2 #DCD6CB #FFF7E6 #FFCF7A #E0822E";
    expect(findForbiddenColors(tokens)).toEqual([]);
  });
});

describe("DS-0 Prüfregeln: Symbole", () => {
  it("meldet fremde Symbolbibliotheken", () => {
    expect(findForeignIcons('import { X } from "lucide-react";', "src/a.tsx")).toHaveLength(1);
  });
  it("erlaubt Phosphor", () => {
    expect(findForeignIcons('import { ArrowRight } from "@phosphor-icons/react";', "src/a.tsx")).toEqual([]);
  });
  it("meldet selbst gezeichnete SVG-Pfade außerhalb der Bildmarke", () => {
    const svg = '<svg viewBox="0 0 24 24"><path d="M0 0L1 1"/></svg>';
    expect(findForeignIcons(svg, "src/components/ui/Icon.tsx")).toHaveLength(1);
    expect(findForeignIcons(svg, "src/components/brand/Bildmarke.tsx")).toEqual([]);
  });
});

describe("DS-0 Prüfregeln: Etiketten in Großbuchstaben", () => {
  const page = (sections: number, eyebrows: number) =>
    "<section></section>".repeat(sections) + '<p class="text-xs uppercase tracking-wide">x</p>'.repeat(eyebrows);
  it("erlaubt eins je drei Abschnitte", () => {
    expect(countEyebrows(page(6, 2)).ok).toBe(true);
    expect(countEyebrows(page(7, 3)).ok).toBe(true);
  });
  it("schlägt bei mehr fehl", () => {
    expect(countEyebrows(page(6, 3))).toMatchObject({ ok: false, limit: 2 });
  });
});
