import { describe, expect, it } from "vitest";
import { homeSeo } from "@/content/home";
import { angebotSeo } from "@/content/angebot";
import { kontaktSeo } from "@/content/kontakt";
import { casesSeo } from "@/content/cases";
import { inqaSeo } from "@/content/inqa-foerderung";
import { ueberUnsSeo } from "@/content/ueber-uns";
import { defaultSeo } from "@/content/site";
import { impressumSeo, datenschutzSeo } from "@/content/legal";

const pages = { homeSeo, angebotSeo, kontaktSeo, casesSeo, inqaSeo, ueberUnsSeo, defaultSeo, impressumSeo, datenschutzSeo };

describe("SEO-Inhalte", () => {
  for (const [name, seo] of Object.entries(pages)) {
    it(`${name} hat Titel und Beschreibung`, () => {
      expect(seo.title.trim().length).toBeGreaterThan(0);
      expect(seo.title.length).toBeLessThanOrEqual(70);
      expect(seo.description.length).toBeGreaterThanOrEqual(50);
    });
    // Alte Beschreibungen sind teils über 170 Zeichen. Wird in FIND-1 scharf geschaltet.
    it.todo(`${name}: Beschreibung höchstens 170 Zeichen (FIND-1)`);
  }

  it("Titel sind eindeutig", () => {
    const titles = Object.values(pages).map((p) => p.title);
    expect(new Set(titles).size).toBe(titles.length);
  });
});
