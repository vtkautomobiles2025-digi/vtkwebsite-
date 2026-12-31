import Link from "next/link";
import type { ReactNode } from "react";

export function Section({
  children,
  className = "",
  dark = false,
  alt = false,
  id,
}: {
  children: ReactNode;
  className?: string;
  dark?: boolean;
  alt?: boolean;
  id?: string;
}) {
  const bg = dark ? "bg-ink text-white" : alt ? "bg-surface-alt" : "bg-surface";
  return (
    <section id={id} className={`${bg} py-20 md:py-28 ${className}`}>
      <div className="shell">{children}</div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  dark = false,
  center = false,
  action,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  dark?: boolean;
  center?: boolean;
  action?: ReactNode;
}) {
  return (
    <div
      className={`mb-12 md:mb-16 ${
        center
          ? "mx-auto max-w-2xl text-center"
          : "flex flex-col gap-7 md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={center ? "" : "max-w-2xl"}>
        {eyebrow && <p className={`eyebrow mb-4 ${dark ? "text-brand-bright" : "text-brand"}`}>{eyebrow}</p>}
        <h2 className={`display text-3xl sm:text-4xl md:text-5xl ${dark ? "text-white" : "text-ink"}`}>
          {title}
        </h2>
        {lead && (
          <p className={`mt-5 text-base leading-relaxed md:text-lg ${dark ? "text-white/60" : "text-ink-muted"}`}>
            {lead}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/** Spacer + breadcrumb for inner pages (the header is fixed). */
export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="shell pt-28 md:pt-44">
      <ol className="flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-[0.08em] text-ink-muted">
        {trail.map((t, i) => (
          <li key={t.path} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === trail.length - 1 ? (
              <span className="font-semibold text-ink-soft">{t.name}</span>
            ) : (
              <Link href={t.path} className="transition-colors hover:text-brand">
                {t.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function FaqList({
  faqs,
  title = "Frequently asked questions",
}: {
  faqs: { q: string; a: string }[];
  title?: string;
}) {
  return (
    <div>
      <h2 className="display mb-10 text-2xl md:text-3xl">{title}</h2>
      <div className="divide-y divide-line border-y border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group py-6">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-semibold text-ink marker:hidden">
              <span>{f.q}</span>
              <span className="mt-1 shrink-0 text-brand transition-transform duration-200 group-open:rotate-45">
                <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
                  <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </span>
            </summary>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export function Placeholder({
  label,
  className = "",
  ratio = "aspect-[16/10]",
  dark = false,
}: {
  label: string;
  className?: string;
  ratio?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`img-fallback ${dark ? "img-fallback-dark" : ""} ${ratio} w-full ${className}`}
      data-label={label}
    />
  );
}

export function Pill({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "brand" | "dark";
}) {
  const tones = {
    light: "bg-surface-alt text-ink-soft",
    brand: "bg-brand text-white",
    dark: "bg-white/10 text-white",
  };
  return (
    <span
      className={`inline-flex items-center px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${tones[tone]}`}
      style={{ fontFamily: "var(--font-display)" }}
    >
      {children}
    </span>
  );
}
