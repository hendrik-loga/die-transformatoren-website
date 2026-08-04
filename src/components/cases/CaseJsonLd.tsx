import type { CaseContent } from "@/content/types";
import { topicLabels } from "@/content/cases";
import { site, siteUrl } from "@/content/site";

interface CaseJsonLdProps {
  item: CaseContent;
}

/**
 * Strukturierte Daten als verknüpfter Graph: Organisation (Fachautorität),
 * Article (der Case selbst), FAQPage (Frage-Antwort-Paare) und Breadcrumb.
 * Damit können KI-Systeme Urheberschaft, Fachgebiet und Aussagen sauber zuordnen.
 */
export function CaseJsonLd({ item }: CaseJsonLdProps) {
  const caseUrl = `${siteUrl}/cases/${item.slug}`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: site.name,
      url: siteUrl,
      email: site.email,
      description: site.tagline,
      areaServed: { "@type": "Country", name: "Deutschland" },
      knowsAbout: [
        "INQA-Coaching",
        "Unternehmensnachfolge",
        "Wissenstransfer",
        "Prozessoptimierung",
        "Digitalisierung im Mittelstand",
        "KI-Implementierung",
        "Wissensmanagement",
        "Retrieval Augmented Generation",
        "Organisationsentwicklung",
      ],
    },
    {
      "@type": "Article",
      "@id": `${caseUrl}#article`,
      headline: item.title,
      description: item.summary,
      abstract: item.summary,
      datePublished: item.publishedAt,
      dateModified: item.publishedAt,
      inLanguage: "de-DE",
      url: caseUrl,
      mainEntityOfPage: { "@type": "WebPage", "@id": caseUrl },
      author: { "@id": `${siteUrl}/#organization` },
      publisher: { "@id": `${siteUrl}/#organization` },
      about: item.topics.map((topic) => ({ "@type": "Thing", name: topicLabels[topic] })),
      mentions: [
        { "@type": "Thing", name: "INQA-Coaching" },
        { "@type": "Thing", name: item.facts.branche },
      ],
      ...(item.image ? { image: `${siteUrl}${item.image}` } : {}),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${caseUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Start", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Cases", item: `${siteUrl}/cases` },
        { "@type": "ListItem", position: 3, name: item.teaserTitle, item: caseUrl },
      ],
    },
  ];

  if (item.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${caseUrl}#faq`,
      mainEntity: item.faq.map((entry) => ({
        "@type": "Question",
        name: entry.question,
        acceptedAnswer: { "@type": "Answer", text: entry.answer },
      })),
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
      }}
    />
  );
}
