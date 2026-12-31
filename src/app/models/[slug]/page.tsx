import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MODELS, getModel } from "@/lib/models";
import { SALES_LOCATIONS } from "@/lib/showrooms";
import { PRICE_DISCLAIMER, SITE } from "@/lib/site";
import EnquiryForm from "@/components/EnquiryForm";
import ModelCard from "@/components/ModelCard";
import JsonLd from "@/components/schema/JsonLd";
import { breadcrumbSchema, faqSchema, vehicleSchema } from "@/lib/schema";
import { Section, SectionHead, FaqList, Pill } from "@/components/ui";

export function generateStaticParams() {
  return MODELS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const m = getModel(slug);
  if (!m) return {};
  return {
    title: `Citroën ${m.name} Price in Chennai — Specs, Variants & Mileage`,
    description: `Citroën ${m.name} in Chennai from ${m.priceFrom} ex-showroom. ${m.headline}. Full specifications, variants, colours and on-road price from VTK Citroën, Nungambakkam and Chitlapakkam.`,
    alternates: { canonical: `/models/${m.slug}` },
    openGraph: {
      title: `Citroën ${m.name} in Chennai — from ${m.priceFrom}`,
      description: m.summary,
      url: `${SITE.url}/models/${m.slug}`,
      images: [m.imageWide],
    },
  };
}

export default async function ModelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const model = getModel(slug);
  if (!model) notFound();

  const trail = [
    { name: "Home", path: "/" },
    { name: "Models", path: "/models" },
    { name: model.name, path: `/models/${model.slug}` },
  ];
  const others = MODELS.filter((m) => m.slug !== model.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={vehicleSchema(model)} />
      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd data={faqSchema(model.faqs)} />

      {/* ---------- HERO (dark band, whole car) ---------- */}
      <section className="bg-ink pt-[72px] md:pt-[88px]">
        <div className="shell">
          <div className="grid items-center gap-10 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Pill tone="brand">{model.segment}</Pill>
                {model.badge && <Pill tone="dark">{model.badge}</Pill>}
              </div>

              <div className="mt-7">
                <Image
                  src={model.nameplate}
                  alt={model.fullName}
                  width={620}
                  height={190}
                  priority
                  className="h-auto max-h-14 w-auto max-w-[340px] object-contain object-left sm:max-h-16 sm:max-w-[420px] xl:max-h-20 xl:max-w-[520px]"
                />
              </div>

              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/65">
                {model.heroLine}
              </p>

              <div className="mt-8 flex flex-wrap items-start gap-10">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.1em] text-white/40">Starting from</p>
                  <p className="num mt-2 text-3xl text-white xl:text-4xl">
                    {model.priceFrom}
                    <span className="ml-2 font-sans text-[11px] font-normal tracking-normal text-white/40">
                      ex-showroom
                    </span>
                  </p>
                </div>
                {model.priceTo !== model.priceFrom && (
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.1em] text-white/40">Top variant</p>
                    <p className="num mt-2 text-3xl text-white/60 xl:text-4xl">{model.priceTo}</p>
                  </div>
                )}
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/book-test-drive" className="btn btn-primary">
                  Book a test drive
                </Link>
                <a href="#enquire" className="btn btn-ghost-light">
                  Get on-road price
                </a>
                <a
                  href={model.brochure}
                  download
                  className="btn btn-ghost-light"
                  aria-label={`Download the official Citroën ${model.name} brochure (PDF)`}
                >
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden className="mr-1">
                    <path d="M7 1v8m0 0 3.2-3.2M7 9 3.8 5.8M1.5 11.5v1h11v-1" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  Brochure
                </a>
              </div>
            </div>

            {/* whole photo, never cropped */}
            <div className="relative w-full lg:order-first">
              <Image
                src={model.imageHero ?? model.imageWide}
                alt={model.fullName}
                width={1700}
                height={1200}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- KEY SPECS BAR ---------- */}
      <section className="border-y border-line bg-white">
        <div className="shell">
          <dl className="grid grid-cols-2 divide-x divide-y divide-line sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
            {model.keySpecs.map((s) => (
              <div key={s.label} className="px-5 py-7">
                <dt className="text-[10px] uppercase tracking-[0.14em] text-ink-muted">{s.label}</dt>
                <dd className="num mt-2 text-sm leading-snug">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- OVERVIEW ---------- */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
          <div>
            <p className="eyebrow text-brand">{model.tagline}</p>
            <h1 className="display mt-5 text-3xl sm:text-4xl md:text-5xl">{model.headline}</h1>
          </div>
          <p className="text-lg leading-relaxed text-ink-soft">{model.summary}</p>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {model.highlights.map((h) => (
            <div key={h.t} className="bg-white p-7">
              <h3 className="text-base leading-snug" style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>
                {h.t}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{h.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- GALLERY ---------- */}
      <section className="bg-surface-alt py-20 md:py-28">
        <div className="shell">
          <SectionHead eyebrow="Gallery" title={`The ${model.name} up close`} />
        </div>
        <div className="shell grid gap-4 md:grid-cols-2">
          {model.gallery.map((g, i) => (
            <figure
              key={g.src + i}
              className={`relative overflow-hidden ${i === 0 ? "md:col-span-2 aspect-[21/9]" : "aspect-[4/3]"}`}
            >
              <Image
                src={g.src}
                alt={g.caption}
                fill
                sizes={i === 0 ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-6 text-sm text-white">
                {g.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- VARIANTS ---------- */}
      <Section alt>
        <SectionHead
          eyebrow="Variants & pricing"
          title={`Citroën ${model.name} variants`}
          lead="Not sure which trim is worth it? Tell us how you drive and we will tell you which one to buy — and which one to skip."
        />
        <div className="overflow-x-auto border border-line bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-b border-line bg-surface-alt">
              <tr>
                <th className="px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">Variant</th>
                <th className="px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">Powertrain</th>
                <th className="px-6 py-4 text-right text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">Ex-showroom</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {model.variants.map((v) => (
                <tr key={v.name} className="transition-colors hover:bg-surface-alt/60">
                  <td className="px-6 py-4 font-semibold">{v.name}</td>
                  <td className="px-6 py-4 text-ink-muted">{v.powertrain}</td>
                  <td className="num px-6 py-4 text-right">{v.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-ink-muted">{PRICE_DISCLAIMER}</p>
      </Section>

      {/* ---------- SPECS ---------- */}
      <Section>
        <SectionHead
          eyebrow="Specifications"
          title={`Citroën ${model.name} full specs`}
          lead="Taken from the official Citroën India brochure."
        />
        <div className="grid gap-8 md:grid-cols-2">
          {model.fullSpecs.map((group) => (
            <div key={group.group} className="border border-line p-8">
              <h3 className="mb-6 text-lg" style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>
                {group.group}
              </h3>
              <dl className="divide-y divide-line">
                {group.items.map((i) => (
                  <div key={i.label} className="flex flex-col gap-1 py-3.5 text-sm sm:flex-row sm:justify-between sm:gap-8">
                    <dt className="shrink-0 text-ink-muted">{i.label}</dt>
                    <dd className="font-medium sm:text-right">{i.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <div className="mt-8 border border-line p-8">
          <h3 className="mb-5 text-lg" style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>
            Colours
          </h3>
          <div className="flex flex-wrap gap-2">
            {model.colours.map((c) => (
              <Pill key={c}>{c}</Pill>
            ))}
          </div>
        </div>
      </Section>

      {/* ---------- OWNERSHIP ---------- */}
      <Section alt>
        <SectionHead
          eyebrow="Ownership"
          title={`Owning a ${model.name}`}
          lead="Every Citroën sold by VTK comes with the Citizen programme behind it."
        />
        <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "3-year warranty", d: "3 years or 1,00,000 km as standard, with extended cover available through the dealership." },
            { t: "24/7 roadside assistance", d: "Round-the-clock support on 1800 419 2000, anywhere in India." },
            { t: "Service on Wheels", d: "Doorstep servicing for routine work, cleaning and minor repairs." },
            { t: "Genuine parts", d: "Citroën-approved parts fitted in-house, with a warranty on the work." },
          ].map((f) => (
            <div key={f.t} className="bg-white p-7">
              <h3 className="text-base leading-snug" style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>
                {f.t}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{f.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- ENQUIRE ---------- */}
      <Section dark id="enquire">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="eyebrow text-brand-bright">Next step</p>
            <h2 className="display mt-5 text-3xl text-white sm:text-4xl">
              Get the on-road {model.name} price in Chennai
            </h2>
            <p className="mt-6 leading-relaxed text-white/60">
              Send your details and we will come back with the exact Chennai on-road figure for
              the variant you want, current offers, finance options and an exchange value for
              your existing car.
            </p>
            <div className="mt-10 space-y-5">
              {SALES_LOCATIONS.map((s) => (
                <div key={s.slug} className="border-t border-line-dark pt-5">
                  <p className="font-semibold text-white">{s.shortName}</p>
                  <p className="mt-1 text-sm text-white/45">{s.hours}</p>
                  <a href={`tel:${s.phone}`} className="num mt-2 inline-block text-lg text-white transition-colors hover:text-brand-bright">
                    {s.phone.replace("+91", "0")}
                  </a>
                </div>
              ))}
            </div>
          </div>
          <div className="border border-line-dark bg-ink-2 p-7 md:p-10">
            <EnquiryForm dark defaultModel={model.name} defaultPurpose="Price Quote" />
          </div>
        </div>
      </Section>

      {/* ---------- FAQ ---------- */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <FaqList faqs={model.faqs} title={`Citroën ${model.name} — common questions`} />
        </div>
      </Section>

      {/* ---------- OTHER MODELS ---------- */}
      <section className="bg-surface-alt py-20 md:py-28">
        <div className="shell">
          <SectionHead eyebrow="Also consider" title="Other Citroën models" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((m) => (
              <ModelCard key={m.slug} model={m} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
