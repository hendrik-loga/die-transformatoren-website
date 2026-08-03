import Image from "next/image";
import clsx from "clsx";

interface KeyVisualProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  scrim?: "bottom" | "full" | "none";
}

const scrimStyles: Record<NonNullable<KeyVisualProps["scrim"]>, string> = {
  bottom: "bg-gradient-to-t from-background via-background/40 to-transparent",
  full: "bg-background/55",
  none: "",
};

/**
 * Einheitliche Behandlung der kinoreifen Keyvisuals: next/image-Optimierung
 * plus Verlaufs-Scrim, damit Texte darüber lesbar bleiben (4.5:1-Kontrast).
 */
export function KeyVisual({ src, alt, priority = false, className, scrim = "bottom" }: KeyVisualProps) {
  return (
    <div className={clsx("relative overflow-hidden", className)}>
      <Image src={src} alt={alt} fill priority={priority} sizes="100vw" className="object-cover" />
      {scrim !== "none" ? <div aria-hidden="true" className={clsx("absolute inset-0", scrimStyles[scrim])} /> : null}
    </div>
  );
}
