import type { FaqItemContent } from "@/content/types";

interface CaseFaqProps {
  items: FaqItemContent[];
}

export function CaseFaq({ items }: CaseFaqProps) {
  return (
    <div className="mt-8 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
      {items.map((item) => (
        <details key={item.question} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-lg font-semibold text-foreground marker:hidden">
            <h3 className="text-lg font-semibold">{item.question}</h3>
            <span
              aria-hidden="true"
              className="mt-1 shrink-0 text-accent-blue transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
