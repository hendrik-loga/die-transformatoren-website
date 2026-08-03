import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";
import { footerNav, primaryNav, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] py-16">
      <Container>
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Image
              src="/brand/logo-negativ.png"
              alt={site.name}
              width={180}
              height={32}
              className="h-7 w-auto"
            />
            <p className="mt-4 text-sm leading-relaxed text-muted">{site.tagline}</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-block cursor-pointer text-sm font-medium text-foreground transition-colors duration-200 hover:text-accent-pink"
            >
              {site.email}
            </a>
          </div>

          <nav aria-label="Footer-Navigation" className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3">
            {primaryNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="cursor-pointer text-sm text-muted transition-colors duration-200 hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--color-border)] pt-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalEntity}
          </p>
          <div className="flex gap-6">
            {footerNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="cursor-pointer transition-colors duration-200 hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
