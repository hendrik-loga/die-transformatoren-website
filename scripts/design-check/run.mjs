// Prüft Quelltext (src/) und gebaute Seiten (.next/server/app) gegen spec.md §12.2.
// Bekannte Altlasten der bisherigen Seite stehen in baseline.json und dürfen nur weniger werden.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { findForbiddenColors, findForeignIcons, countEyebrows } from "./rules.mjs";

const root = process.cwd();
const baseline = JSON.parse(readFileSync(join(root, "scripts/design-check/baseline.json"), "utf8"));

function walk(dir, exts) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p, exts) : exts.some((e) => p.endsWith(e)) ? [p] : [];
  });
}

const found = new Map(); // Schlüssel "datei|regel" -> Befunde
const add = (key, items) => items.length && found.set(key, [...(found.get(key) || []), ...items]);

for (const f of walk(join(root, "src"), [".ts", ".tsx", ".css", ".mjs"])) {
  const rel = relative(root, f).replaceAll("\\", "/");
  const t = readFileSync(f, "utf8");
  add(`${rel}|farbe`, findForbiddenColors(t));
  add(`${rel}|symbol`, findForeignIcons(t, rel));
}

const built = join(root, ".next/server/app");
const pages = walk(built, [".html"]).filter((p) => !/_global-error|_not-found/.test(p));
if (!pages.length) {
  console.error("design-check: keine gebauten Seiten gefunden. Erst `npm run build` ausführen.");
  process.exit(1);
}
for (const f of pages) {
  const rel = relative(built, f).replaceAll("\\", "/");
  const r = countEyebrows(readFileSync(f, "utf8"));
  if (!r.ok) add(`page:${rel}|etikett`, [{ rule: "etikett", value: `${r.eyebrows} Etiketten bei ${r.sections} Abschnitten`, why: `erlaubt ${r.limit}` }]);
}

const allowed = new Set(baseline.altlasten);
const neu = [...found.keys()].filter((k) => !allowed.has(k));
const behoben = [...allowed].filter((k) => !found.has(k));

for (const k of neu) for (const v of found.get(k)) console.error(`NEU   ${k.split("|")[0]}: ${v.value} (${v.why})`);
for (const k of behoben) console.error(`BEHOBEN, bitte aus baseline.json streichen: ${k}`);
const alt = [...found.keys()].filter((k) => allowed.has(k)).length;
console.log(`design-check: ${neu.length} neue Verstöße, ${alt} bekannte Altlasten, ${behoben.length} veraltete Einträge.`);
process.exit(neu.length || behoben.length ? 1 : 0);
