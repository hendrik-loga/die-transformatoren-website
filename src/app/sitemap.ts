import type { MetadataRoute } from "next";
import { cases } from "@/content/cases";
import { siteUrl } from "@/content/site";

const routes = [
  "",
  "/angebot",
  "/inqa-foerderung",
  "/cases",
  "/ueber-uns",
  "/kontakt",
  "/impressum",
  "/datenschutz",
  ...cases.map((item) => `/cases/${item.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
