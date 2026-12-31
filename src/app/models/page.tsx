import type { Metadata } from "next";
import Link from "next/link";
import { MODELS } from "@/lib/models";
import ModelSelectorCard from "@/components/ModelSelectorCard";
import JsonLd from "@/components/schema/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Section, SectionHead, Breadcrumbs } from "@/components/ui";
import { PRICE_DISCLAIMER } from "@/lib/site";

export const metadata: Metadata = {
  title: "Citroën Models & Price List in Chennai (2026)",
  description:
    "Every Citroën available in Chennai at VTK Citroën — C3 X, Basalt X, Aircross X, ë-C3 X and C5 Aircross. Pick a model to see prices, specs, variants and colours, and book a test drive.",
  alternates: { canonical: "/models" },
};

export default function ModelsPage() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Models", path: "/models" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <Breadcrumbs trail={trail} />

      <Section>
        <SectionHead
          eyebrow="Choose your Citroën"
          title="The full range, in Chennai"
          lead="Five models, from a ₹4.99 lakh hatchback to a 177 ps flagship SUV. Pick one to see full specifications, variants, colours and on-road pricing."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MODELS.map((m) => (
            <ModelSelectorCard key={m.slug} model={m} />
          ))}
        </div>

        {/* price table — a strong surface for "citroen price list chennai" */}
        <div className="mt-24">
          <h2 className="display mb-8 text-2xl md:text-3xl">
            Citroën price list — Chennai, December 2026
          </h2>
          <div className="overflow-x-auto border border-line">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-line bg-surface-alt">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">Model</th>
                  <th className="px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">Body style</th>
                  <th className="px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">Fuel</th>
                  <th className="px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">Seats</th>
                  <th className="px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">Price (ex-showroom)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {MODELS.map((m) => (
                  <tr key={m.slug} className="transition-colors hover:bg-surface-alt/70">
                    <td className="px-6 py-4">
                      <Link href={`/models/${m.slug}`} className="font-semibold hover:text-brand">
                        Citroën {m.name}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-ink-muted">{m.bodyStyle}</td>
                    <td className="px-6 py-4 text-ink-muted">{m.fuel}</td>
                    <td className="px-6 py-4 text-ink-muted">{m.seating.replace(" Seater", "")}</td>
                    <td className="num px-6 py-4">
                      {m.priceFrom === m.priceTo ? m.priceFrom : `${m.priceFrom} – ${m.priceTo}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-ink-muted">{PRICE_DISCLAIMER}</p>
        </div>
      </Section>
    </>
  );
}
