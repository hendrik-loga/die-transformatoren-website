import type { MetadataRoute } from "next";

const baseUrl = "https://www.die-transformatoren.de";

const routes = [
  "",
  "/angebot",
  "/inqa-foerderung",
  "/ueber-uns",
  "/kontakt",
  "/impressum",
  "/datenschutz",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
