import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseFactBox } from "@/components/cases/CaseFactBox";
import { CaseFaq } from "@/components/cases/CaseFaq";
import { CaseJsonLd } from "@/components/cases/CaseJsonLd";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { cases, getCaseBySlug, topicAnchors, topicLabels } from "@/content/cases";

interface CasePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) return {};
  return {
    title: item.seo.title,
    description: item.seo.description,
    alternates: { canonical: `/cases/${item.slug}` },
    openGraph: {
      title: item.seo.title,
      description: item.seo.description,
      type: "article",
      publishedTime: item.publishedAt,
      ...(item.image ? { images: [item.image] } : {}),
    },
  };
}

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) notFound();

  return (
    <>
      <CaseJsonLd item={item} />

      <article>
        <Container className="pt-32 pb-4">
          <nav aria-label="Brotkrumen" className="text-sm text-muted">
            <Link href="/cases" className="hover:text-foreground">
              Cases
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="text-muted/70">{item.teaserTitle}</span>
          </nav>

          <div className="mt-8 flex flex-wrap gap-2">
            {item.topics.map((topic) => (
              <Link
                key={topic}
                href={topicAnchors[topic]}
                className="rounded-full border border-[var(--color-border)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:border-accent-blue/60 hover:text-foreground"
              >
                {topicLabels[topic]}
              </Link>
            ))}
          </div>

          <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            {item.title}
          </h1>

          <p className="mt-8 max-w-3xl text-xl leading-relaxed text-foreground/90">{item.summary}</p>
        </Container>

        {item.image ? (
          <Container className="pt-10">
            <Image
              src={item.image}
              alt={item.imageAlt ?? ""}
              width={1376}
              height={768}
              priority
              className="h-auto w-full rounded-[var(--radius-card)] border border-[var(--color-border)]"
            />
          </Container>
        ) : null}

        <Section>
          <CaseFactBox facts={item.facts} />
        </Section>

        <Section tone="raised" className="pt-0">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">{item.situation.title}</h2>
            <div className="mt-6 space-y-5">
              {item.situation.body.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-16 max-w-3xl">
            <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">{item.goal.title}</h2>
            <div className="mt-6 space-y-5">
              {item.goal.body.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Section>

        {item.workPackages ? (
          <Section>
            <div className="max-w-3xl">
              <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
                {item.workPackages.title}
              </h2>
              {item.workPackages.intro ? (
                <p className="mt-6 text-lg leading-relaxed text-muted">{item.workPackages.intro}</p>
              ) : null}
            </div>
            <ol className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-2 lg:grid-cols-3">
              {item.workPackages.items.map((pkg) => (
                <li key={pkg.number} className="bg-background p-7">
                  <span className="text-gradient-portal text-2xl font-semibold">
                    {String(pkg.number).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-foreground">{pkg.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted">{pkg.description}</p>
                </li>
              ))}
            </ol>
          </Section>
        ) : null}

        {item.phases ? (
          <Section tone="raised">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">{item.phases.title}</h2>
              {item.phases.intro ? (
                <p className="mt-6 text-lg leading-relaxed text-muted">{item.phases.intro}</p>
              ) : null}
            </div>
            <div className="mt-12 space-y-6">
              {item.phases.items.map((phase) => (
                <section
                  key={phase.label}
                  className="rounded-[var(--radius-card)] border-l-2 border-accent-blue bg-background/60 p-8"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-blue">
                    {phase.label}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-foreground">{phase.title}</h3>
                  <dl className="mt-6 space-y-4 text-base leading-relaxed">
                    <div>
                      <dt className="font-semibold text-foreground">Ziel</dt>
                      <dd className="mt-1 text-muted">{phase.goal}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-foreground">Vorgehen</dt>
                      <dd className="mt-1 text-muted">{phase.doing}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-foreground">Ergebnis</dt>
                      <dd className="mt-1 text-muted">{phase.outcome}</dd>
                    </div>
                    {phase.learning ? (
                      <div>
                        <dt className="font-semibold text-accent-orange">Erkenntnis</dt>
                        <dd className="mt-1 text-muted">{phase.learning}</dd>
                      </div>
                    ) : null}
                  </dl>
                </section>
              ))}
            </div>
          </Section>
        ) : null}

        <Section>
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">{item.results.title}</h2>
            {item.results.intro ? (
              <p className="mt-6 text-lg leading-relaxed text-muted">{item.results.intro}</p>
            ) : null}
          </div>

          {item.results.stats?.length ? (
            <dl className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {item.results.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-surface/60 p-6"
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="text-gradient-portal block text-3xl font-semibold">{stat.value}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted">{stat.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          <div className="mt-10 space-y-6">
            {item.results.items.map((result) => (
              <div key={result.title} className="max-w-3xl">
                <h3 className="text-xl font-semibold text-foreground">{result.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted">{result.description}</p>
              </div>
            ))}
          </div>
        </Section>

        {item.learnings ? (
          <Section tone="raised">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">{item.learnings.title}</h2>
              {item.learnings.intro ? (
                <p className="mt-6 text-lg leading-relaxed text-muted">{item.learnings.intro}</p>
              ) : null}
              <ul className="mt-8 space-y-5">
                {item.learnings.items.map((entry) => (
                  <li key={entry} className="flex gap-4 text-lg leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent-orange" />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Section>
        ) : null}

        {item.faq?.length ? (
          <Section>
            <div className="max-w-3xl">
              <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
                Häufige Fragen zu diesem Projekt
              </h2>
              <CaseFaq items={item.faq} />
            </div>
          </Section>
        ) : null}
      </article>

      <CTASection
        eyebrow="Klingt nach eurer Situation?"
        title="Dann lass uns darüber sprechen."
        description="Im Erstgespräch klären wir unverbindlich, was bei euch ansteht und ob ein gefördertes INQA-Coaching der richtige Weg ist."
        primaryCta={{ label: "Erstgespräch buchen", href: "/kontakt" }}
        secondaryCta={{ label: "Weitere Cases", href: "/cases" }}
      />
    </>
  );
}
