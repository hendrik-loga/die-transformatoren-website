import Image from "next/image";
import { Section } from "@/components/layout/Section";

interface NetworkCard {
  title: string;
  description: string;
}

interface TwoNetworksProps {
  eyebrow: string;
  left: NetworkCard;
  right: NetworkCard;
  imageSrc: string;
}

export function TwoNetworks({ eyebrow, left, right, imageSrc }: TwoNetworksProps) {
  return (
    <Section>
      <p className="text-center text-sm font-semibold uppercase tracking-[0.25em] text-accent-pink">{eyebrow}</p>
      <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
        <h3 className="text-center text-3xl font-semibold text-accent-blue lg:text-right">{left.title}</h3>
        <Image
          src={imageSrc}
          alt="Neon-Illustration zweier Hände, die sich im Unterarm-Griff fassen – Sinnbild für die Verbindung beider Netzwerke"
          width={320}
          height={180}
          className="mx-auto h-auto w-56 sm:w-72"
        />
        <h3 className="text-center text-3xl font-semibold text-accent-orange lg:text-left">{right.title}</h3>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[var(--radius-card)] border-t-2 border-accent-blue bg-surface/60 p-7">
          <p className="text-base leading-relaxed text-muted">{left.description}</p>
        </div>
        <div className="rounded-[var(--radius-card)] border-t-2 border-accent-orange bg-surface/60 p-7">
          <p className="text-base leading-relaxed text-muted">{right.description}</p>
        </div>
      </div>
    </Section>
  );
}
