import Image from "next/image";
import { Container } from "@/components/layout/Container";

interface InqaOfficialProps {
  note: string;
  linkLabel: string;
  linkHref: string;
}

export function InqaOfficial({ note, linkLabel, linkHref }: InqaOfficialProps) {
  return (
    <Container className="pb-20">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 rounded-[var(--radius-card)] bg-white px-8 py-7 sm:flex-row sm:justify-center sm:gap-10">
        <Image
          src="/brand/logo-inqa.webp"
          alt="Logo der Initiative Neue Qualität der Arbeit (INQA)"
          width={96}
          height={96}
          className="h-20 w-20 object-contain"
        />
        <div className="hidden h-16 w-px bg-neutral-200 sm:block" aria-hidden="true" />
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <p className="text-sm text-neutral-500">Gefördert durch:</p>
          <Image
            src="/brand/logo-bmas.jpg"
            alt="Logo des Bundesministeriums für Arbeit und Soziales"
            width={280}
            height={90}
            className="h-16 w-auto object-contain"
          />
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-muted">
        {note}{" "}
        <a
          href={linkHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-foreground underline underline-offset-4 hover:text-accent-blue"
        >
          {linkLabel} →
        </a>
      </p>
    </Container>
  );
}
