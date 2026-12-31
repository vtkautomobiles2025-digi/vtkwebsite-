import type { Metadata } from "next";
import Link from "next/link";
import { activeOffers } from "@/lib/offers";
import { MODELS } from "@/lib/models";
import { SITE, PRICE_DISCLAIMER } from "@/lib/site";
import JsonLd from "@/components/schema/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Section, SectionHead, Breadcrumbs, Pill } from "@/components/ui";

export const metadata: Metadata = {
  title: "Citroën Offers in Chennai | VTK Citroën",
  description:
    "Current offers and benefits on the Citroën range at VTK Citroën, Chennai — Nungambakkam and Chitlapakkam. Call 095000 22916 for the latest price.",
  alternates: { canonical: `${SITE.url}/offers` },
};

export default function OffersPage() {
  const offers = activeOffers();
  const trail = [
    { name: "Home", path: "/" },
    { name: "Offers", path: "/offers" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <Breadcrumbs trail={trail} />

      <Section>
        <SectionHead
          eyebrow="Current offers"
          title="Citroën offers in Chennai"
          lead="Benefits change month to month and vary by variant and colour. This page shows what is running right now."
        />

        {offers.length > 0 ? (
          <div className="grid gap-8 lg:grid-cols-2">
            {offers.map((o) => {
              const names = o.models
                .map((slug) => MODELS.find((m) => m.slug === slug)?.name)
                .filter(Boolean);
              return (
                <article key={o.slug} className="card flex flex-col p-8 md:p-10">
                  <div className="flex flex-wrap items-center gap-2">
                    {names.length > 0 ? (
                      names.map((n) => (
                        <Pill key={n} tone="brand">
                          {n}
                        </Pill>
                      ))
                    ) : (
                      <Pill tone="brand">Across the range</Pill>
                    )}
                  </div>

                  <p className="display mt-6 text-5xl text-brand">{o.headline}</p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    {o.headlineLabel}
                  </p>

                  <h2 className="display mt-6 text-2xl">{o.title}</h2>
                  <p className="mt-3 leading-relaxed text-ink-muted">{o.summary}</p>

                  {o.terms.length > 0 && (
                    <ul className="mt-6 space-y-2 border-t border-line pt-6">
                      {o.terms.map((t) => (
                        <li key={t} className="flex gap-3 text-xs leading-relaxed text-ink-muted">
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-brand" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="mt-6 text-xs text-ink-muted">
                    Valid until{" "}
                    {new Date(o.validTo).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link href="/book-test-drive" className="btn btn-primary">
                      Claim this offer
                    </Link>
                    <a href={`tel:${SITE.phone}`} className="btn btn-outline">
                      Call {SITE.phoneDisplay}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="card mx-auto max-w-2xl p-10 text-center md:p-14">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
              Nothing running right now
            </p>
            <h2 className="display mt-4 text-2xl md:text-3xl">
              Offers change every month
            </h2>
            <p className="mx-auto mt-4 max-w-md leading-relaxed text-ink-muted">
              We publish benefits here as soon as they are announced. In the meantime,
              call or message us — the price we quote you over the phone is the real
              one, including whatever is current that week.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={`tel:${SITE.phone}`} className="btn btn-primary">
                Call {SITE.phoneDisplay}
              </a>
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                WhatsApp us
              </a>
              <Link href="/models" className="btn btn-outline">
                Browse the range
              </Link>
            </div>
          </div>
        )}

        <p className="mt-10 text-xs leading-relaxed text-ink-muted">{PRICE_DISCLAIMER}</p>
      </Section>
    </>
  );
}
