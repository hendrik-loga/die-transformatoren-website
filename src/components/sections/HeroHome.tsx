import type { HeroContent } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { PortalVideo } from "@/components/media/PortalVideo";

export function HeroHome({
  eyebrow,
  headline,
  headlineAccent,
  subheadline,
  primaryCta,
  secondaryCta,
  secondaryLinks,
}: HeroContent) {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-28">
      <div className="absolute inset-0">
        <PortalVideo
          src="/visuals/hero/portal-tor.mp4"
          poster="/visuals/hero/portal-tor-poster.jpg"
          alt="Eine Person geht auf ein leuchtendes Portal in Form des Transformatoren-Monogramms zu – Sinnbild für den Aufbruch in die Transformation"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20"
        />
        <div aria-hidden="true" className="absolute inset-0 [background:var(--gradient-portal-radial)] opacity-60" />
      </div>

      <Container className="relative z-[2]">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent-pink">{eyebrow}</p>
          <h1 className="mt-5 text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl">
            {headline}{" "}
            {headlineAccent ? <span className="text-gradient-portal">{headlineAccent}</span> : null}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{subheadline}</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href={primaryCta.href} variant="primary">
              {primaryCta.label}
            </Button>
            {secondaryCta ? (
              <Button href={secondaryCta.href} variant="secondary">
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>
          {secondaryLinks?.length ? (
            <div className="mt-6 flex flex-col gap-2 text-sm sm:flex-row sm:gap-6">
              {secondaryLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  {link.label} →
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
