// Mechanische Gestaltungsregeln aus spec.md §12.2 (DS-0).
// Reine Funktionen, damit sie in Tests mit Beispielen geprüft werden können.

/** Verbotene Hex-Werte: warme Papier-/Cremetöne, Messing/Ocker/Ochsenblut, Espresso-Schwarz. */
export const BANNED_HEX = [
  "#f5f1ea", "#f7f5f1", "#fbf8f1", "#efeae0", "#ece6db", "#faf7f1", "#e8dfcb",
  "#b08947", "#b6553a", "#9a2436", "#9c6e2a", "#bc7c3a", "#7d5621",
  "#1a1714", "#1a1814", "#1b1814",
];

/** Lila/Violett-Töne (KI-Verlauf). Tailwind-Paletten und Farbton 255°–295° bei Sättigung > 35 %. */
const PURPLE_CLASS = /\b(?:bg|from|via|to|text|shadow|ring|border|fill|stroke)-(?:purple|violet|fuchsia|indigo)-\d{2,3}\b/g;
const HEX = /#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g;

function hexToHsl(hex) {
  let h = hex.slice(1);
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let hue;
  if (max === r) hue = ((g - b) / d + (g < b ? 6 : 0)) * 60;
  else if (max === g) hue = ((b - r) / d + 2) * 60;
  else hue = ((r - g) / d + 4) * 60;
  return { h: hue, s, l };
}

export function isPurple(hex) {
  const { h, s, l } = hexToHsl(hex);
  return h >= 255 && h <= 295 && s > 0.35 && l > 0.15 && l < 0.9;
}

/** Liefert verbotene Farben in einem Quelltext. */
export function findForbiddenColors(text) {
  const out = [];
  for (const m of text.matchAll(HEX)) {
    const v = m[0].toLowerCase();
    if (BANNED_HEX.includes(v)) out.push({ rule: "farbe", value: v, why: "warmer Papier-/Messington (spec §12.2)" });
    else if (isPurple(v)) out.push({ rule: "farbe", value: v, why: "Lila/Violett (spec §12.2)" });
  }
  for (const m of text.matchAll(PURPLE_CLASS)) out.push({ rule: "farbe", value: m[0], why: "Lila/Violett-Klasse (spec §12.2)" });
  return out;
}

const ICON_IMPORT = /from\s+["']([^"']+)["']/g;
const FOREIGN_ICON_LIBS = /^(lucide-react|react-icons|@heroicons\/|@tabler\/|@radix-ui\/react-icons|hugeicons|@fortawesome\/|@mui\/icons)/;

/**
 * Symbole nur aus Phosphor. Selbst gezeichnete SVG-Pfade sind verboten,
 * ausgenommen die Bildmarke (Dateien unter src/components/brand/).
 */
export function findForeignIcons(text, file = "") {
  const out = [];
  for (const m of text.matchAll(ICON_IMPORT)) {
    if (FOREIGN_ICON_LIBS.test(m[1])) out.push({ rule: "symbol", value: m[1], why: "Symbolbibliothek außer Phosphor" });
  }
  const isBrand = file.replaceAll("\\", "/").includes("src/components/brand/");
  if (!isBrand && /\.(tsx|jsx)$/.test(file) && /<svg\b[\s\S]*?<(path|polygon|polyline)\b/.test(text)) {
    out.push({ rule: "symbol", value: "<svg> mit Pfaden", why: "selbst gezeichnetes Symbol (nur Phosphor oder Bildmarke)" });
  }
  return out;
}

/** Etiketten in Großbuchstaben je Seite: höchstens ⌈Abschnitte/3⌉ (spec §12.2, §12.4). */
export function countEyebrows(html) {
  const sections = (html.match(/<section\b/g) || []).length;
  const eyebrows = (html.match(/class="[^"]*\buppercase\b[^"]*"/g) || []).length;
  const limit = Math.ceil(Math.max(sections, 1) / 3);
  return { sections, eyebrows, limit, ok: eyebrows <= limit };
}
