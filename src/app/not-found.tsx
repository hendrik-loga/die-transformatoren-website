import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { GradientText } from "@/components/ui/GradientText";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden py-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 [background:var(--gradient-portal-radial)] opacity-50"
      />
      <Container className="relative z-[2]">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent-pink">Fehler 404</p>
          <h1 className="mt-5 text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            Dieses Tor führt <GradientText>ins Nichts</GradientText>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Die gesuchte Seite existiert nicht oder wurde verschoben. Vielleicht führt einer dieser Wege
            weiter zur passenden Station deiner Transformation.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/" variant="primary">
              Zur Startseite
            </Button>
            <Button href="/kontakt" variant="secondary">
              Kontakt aufnehmen
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
