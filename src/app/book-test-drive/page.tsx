import type { Metadata } from "next";
import { MODELS } from "@/lib/models";
import { SALES_LOCATIONS } from "@/lib/showrooms";
import EnquiryForm from "@/components/EnquiryForm";
import JsonLd from "@/components/schema/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Section, Breadcrumbs, Pill } from "@/components/ui";

export const metadata: Metadata = {
  title: "Book a Citroën Test Drive in Chennai — At Home or Showroom",
  description:
    "Book a free Citroën test drive in Chennai. C3 X, Basalt X, Aircross X, ë-C3 X and C5 Aircross — at our Nungambakkam or Chitlapakkam showroom, or at your doorstep.",
  alternates: { canonical: "/book-test-drive" },
};

export default function TestDrivePage() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Book a Test Drive", path: "/book-test-drive" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <Breadcrumbs trail={trail} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <Pill tone="brand">Free · No obligation</Pill>
            <h1 className="display mt-5 text-4xl sm:text-5xl md:text-6xl">
              Book a Citroën test drive in Chennai
            </h1>
            <p className="mt-6 text-base leading-relaxed text-ink-soft md:text-lg">
              Come to us, or we will come to you. Doorstep test drives are available across
              Chennai at no charge — pick a car, pick a time, and we will bring it over.
            </p>

            <div className="mt-10">
              <h2 className="eyebrow mb-4 text-ink-muted">Available for test drive</h2>
              <div className="flex flex-wrap gap-2">
                {MODELS.map((m) => (
                  <Pill key={m.slug}>Citroën {m.name}</Pill>
                ))}
              </div>
            </div>

            <div className="mt-10 space-y-5">
              <h2 className="eyebrow text-ink-muted">What to bring</h2>
              <ul className="space-y-3 text-sm text-ink-soft">
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  A valid driving licence — original, not a photocopy
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  Roughly 30 minutes, so you can drive a route that actually resembles your commute
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  Your current car, if you want an exchange valuation on the spot
                </li>
              </ul>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {SALES_LOCATIONS.map((s) => (
                <div key={s.slug} className="rounded-xl border border-line p-5">
                  <p className="font-semibold">{s.shortName}</p>
                  <p className="mt-1 text-xs text-ink-muted">{s.hours}</p>
                  <a
                    href={`tel:${s.phone}`}
                    className="mt-2 inline-block text-sm font-semibold hover:text-brand"
                  >
                    {s.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="h-fit rounded-2xl border border-line bg-surface-alt p-7 md:p-9 lg:sticky lg:top-28">
            <h2 className="display mb-6 text-xl">Request your test drive</h2>
            <EnquiryForm defaultPurpose="Test Drive" />
          </div>
        </div>
      </Section>
    </>
  );
}
