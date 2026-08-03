"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";
import { Container } from "./Container";
import { Button } from "../ui/Button";
import { headerCta, primaryNav, site } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50 px-4">
      <Container className="px-0">
        <div className="flex items-center justify-between rounded-full border border-[var(--color-border)] bg-surface/70 px-4 py-3 backdrop-blur-md sm:px-6">
          <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <Image
              src="/brand/logo-negativ.png"
              alt={site.name}
              width={160}
              height={28}
              priority
              className="h-7 w-auto"
            />
            <span className="sr-only">{site.name}</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Hauptnavigation">
            {primaryNav.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                    active ? "text-foreground" : "text-muted hover:text-foreground",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Button href={headerCta.href} variant="primary" className="px-5 py-2.5 text-sm">
              {headerCta.label}
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="cursor-pointer rounded-full border border-[var(--color-border)] p-2.5 text-foreground lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>

        {open ? (
          <nav
            className="mt-2 flex flex-col gap-1 rounded-3xl border border-[var(--color-border)] bg-surface/90 p-4 backdrop-blur-md lg:hidden"
            aria-label="Mobile Navigation"
          >
            {primaryNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={clsx(
                  "cursor-pointer rounded-2xl px-4 py-3 text-base font-medium transition-colors duration-200",
                  pathname === link.href ? "bg-surface-raised text-foreground" : "text-muted hover:text-foreground",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Button href={headerCta.href} variant="primary" className="mt-2 justify-center">
              {headerCta.label}
            </Button>
          </nav>
        ) : null}
      </Container>
    </header>
  );
}
