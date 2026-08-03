"use client";

import { useState } from "react";
import { Section } from "@/components/layout/Section";
import { site } from "@/content/site";

const inputClasses =
  "w-full rounded-xl border border-border bg-surface px-4 py-3 text-base text-foreground placeholder:text-muted/60 focus:border-accent-blue focus:outline-none";

export function ContactBlock() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = `Anfrage Erstgespräch – ${name}`;
    const bodyLines = [
      `Name: ${name}`,
      `E-Mail: ${email}`,
      phone ? `Telefon: ${phone}` : null,
      "",
      message,
    ].filter((line): line is string => line !== null);
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      bodyLines.join("\n"),
    )}`;
    window.location.href = mailto;
  }

  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <div>
          <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
            Buch dein Erstgespräch
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
            Unverbindlich und kostenfrei: Wir hören zu, ordnen deine Situation ein und sagen
            dir ehrlich, ob und wie wir helfen können. Nach dem Absenden melden wir uns
            persönlich bei dir – in der Regel innerhalb von zwei Werktagen.
          </p>
          <p className="mt-8 text-base text-muted">
            Lieber direkt schreiben?{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-semibold text-foreground underline underline-offset-4 hover:text-accent-blue"
            >
              {site.email}
            </a>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-foreground">Name</span>
            <input
              type="text"
              name="name"
              required
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={inputClasses}
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-foreground">E-Mail</span>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={inputClasses}
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-foreground">
              Telefon <span className="font-normal text-muted">(optional)</span>
            </span>
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className={inputClasses}
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-foreground">Dein Anliegen</span>
            <textarea
              name="message"
              required
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className={inputClasses}
            />
          </label>
          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center rounded-full px-8 py-3.5 text-base font-semibold text-background transition-opacity [background:var(--gradient-portal)] hover:opacity-90"
          >
            Erstgespräch anfragen
          </button>
          <p className="text-sm leading-relaxed text-muted/80">
            Beim Absenden öffnet sich dein E-Mail-Programm mit der vorbereiteten Nachricht –
            du behältst die volle Kontrolle darüber, was du sendest.
          </p>
        </form>
      </div>
    </Section>
  );
}
