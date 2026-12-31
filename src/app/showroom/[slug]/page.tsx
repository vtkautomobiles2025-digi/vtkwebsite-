import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import LocationPanel from "@/components/LocationPanel";
import { notFound } from "next/navigation";
import { SHOWROOMS, getShowroom } from "@/lib/showrooms";
import { MODELS } from "@/lib/models";
import { SITE } from "@/lib/site";
import EnquiryForm from "@/components/EnquiryForm";
import JsonLd from "@/components/schema/JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { Section, SectionHead, Breadcrumbs, FaqList, Pill } from "@/components/ui";

export function generateStaticParams() {
  return SHOWROOMS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = getShowroom(slug);
  if (!s) return {};
  return {
    title: `Citroën Showroom in ${s.locality}, Chennai — ${s.name}`,
    description: `${s.name} — authorised Citroën showroom and service centre at ${s.addressLine}, ${s.locality}, Chennai ${s.postalCode}. Call ${s.phone}. Open ${s.hours}.`,
    alternates: { canonical: `/showroom/${s.slug}` },
    openGraph: {
      title: `${s.name} — Citroën ${s.locality}, Chennai`,
      description: s.blurb,
      url: `${SITE.url}/showroom/${s.slug}`,
    },
  };
}

export default async function ShowroomPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = getShowroom(slug);
  if (!s) notFound();
  const other = SHOWROOMS.find((x) => x.slug !== s.slug);

  const trail = [
    { name: "Home", path: "/" },
    { name: "Showrooms", path: "/showrooms" },
    { name: s.shortName, path: `/showroom/${s.slug}` },
  ];

  const faqs = [
    {
      q: `Where is the Citroën showroom in ${s.locality}, Chennai?`,
      a: `${s.name} is at ${s.addressLine}, ${s.locality}, ${s.city} – ${s.postalCode}. Call ${s.phone} for directions or to confirm availability before visiting.`,
    },
    {
      q: `What are the opening hours of ${s.name}?`,
      a: `${s.hours}. We recommend calling ahead if you are coming specifically for a test drive, so we can have the car you want ready.`,
    },
    {
      q: `Can I service my Citroën at ${s.shortName}?`,
      a: `Yes. ${s.shortName} handles both sales and service, with genuine Citroën parts and factory-trained technicians. Book a slot on WhatsApp at ${s.phone}.`,
    },
    {
      q: `Which Citroën models are available at ${s.shortName}?`,
      a: `The full range — C3 X, Basalt X, Aircross X, ë-C3 X and C5 Aircross. Display stock varies, so call ahead if you want to see a specific variant or colour.`,
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd data={faqSchema(faqs)} />
      <Breadcrumbs trail={trail} />

      <section className="shell pb-12 pt-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Pill tone="brand">{s.type}</Pill>
              {s.reviewCount > 0 && (
                <Pill>
                  {s.rating}★ · {s.reviewCount} Google reviews
                </Pill>
              )}
            </div>
            <h1 className="display mt-5 text-4xl sm:text-5xl md:text-6xl">{s.name}</h1>
            <p className="mt-5 text-base leading-relaxed text-ink-soft md:text-lg">{s.blurb}</p>

            <dl className="mt-8 space-y-4 text-sm">
              <div className="flex gap-4">
                <dt className="w-24 shrink-0 font-semibold text-ink-muted">Address</dt>
                <dd className="not-italic">
                  {s.addressLine},<br />
                  {s.locality}, {s.city}, {s.state} – {s.postalCode}
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="w-24 shrink-0 font-semibold text-ink-muted">Phone</dt>
                <dd>
                  <a href={`tel:${s.phone}`} className="font-semibold hover:text-brand">
                    {s.phone}
                  </a>
                </dd>
              </div>
              <div className="flex gap-4">
                <dt className="w-24 shrink-0 font-semibold text-ink-muted">Hours</dt>
                <dd>{s.hours}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={s.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Get directions
              </a>
              <a href={`tel:${s.phone}`} className="btn btn-outline">
                Call showroom
              </a>
              <a
                href={`https://wa.me/${s.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {s.photoTall ? (
            <div
              className={`relative overflow-hidden rounded-2xl ${s.photoAspect ?? "aspect-[4/3]"}`}
            >
              <Image
                src={s.photoTall}
                alt={`${s.name} — ${s.addressLine}, ${s.locality}, Chennai`}
                width={1674}
                height={1256}
                priority
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <LocationPanel s={s} ratio="aspect-[4/3]" className="rounded-2xl" />
          )}
        </div>
      </section>

      {/* MAP */}
      <Section alt>
        <SectionHead eyebrow="Find us" title={`How to reach ${s.shortName}`} />
        <div className="overflow-hidden rounded-2xl border border-line">
          <iframe
            src={s.mapEmbed}
            title={`Map showing ${s.name}`}
            className="h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="mt-8">
          <h3 className="eyebrow mb-4 text-ink-muted">Areas we serve from this showroom</h3>
          <div className="flex flex-wrap gap-2">
            {s.areasServed.map((a) => (
              <Pill key={a}>{a}</Pill>
            ))}
          </div>
        </div>
      </Section>

      {/* MODELS ON DISPLAY */}
      <Section>
        <SectionHead
          eyebrow="On the floor"
          title={`Citroën models at ${s.shortName}`}
          lead="Display stock rotates. Call ahead if you want to see a specific variant or colour, and we will have it ready."
        />
        <div className="grid overflow-hidden rounded-2xl border border-line divide-y divide-line sm:grid-cols-2 sm:divide-x lg:grid-cols-5 lg:divide-y-0">
          {MODELS.map((m) => (
            <Link
              key={m.slug}
              href={`/models/${m.slug}`}
              className="group bg-white p-6 transition-colors hover:bg-surface-alt"
            >
              <p className="display text-lg group-hover:text-brand">{m.name}</p>
              <p className="mt-1 text-xs text-ink-muted">{m.bodyStyle}</p>
              <p className="mt-3 text-sm font-semibold">{m.priceFrom}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* ENQUIRE */}
      <Section alt>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="display text-3xl md:text-4xl">Plan your visit to {s.shortName}</h2>
            <p className="mt-5 leading-relaxed text-ink-muted">
              Let us know when you are coming and which car you want to see, and we will have it
              cleaned, fuelled and ready — so you are not waiting around when you arrive.
            </p>
            {other && (
              <div className="mt-10 rounded-2xl border border-line bg-white p-6">
                <p className="text-sm text-ink-muted">Closer to the other side of the city?</p>
                <Link
                  href={`/showroom/${other.slug}`}
                  className="display mt-1 block text-xl hover:text-brand"
                >
                  Visit {other.shortName} instead →
                </Link>
              </div>
            )}
          </div>
          <div className="rounded-2xl border border-line bg-white p-7 md:p-9">
            <EnquiryForm />
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <FaqList faqs={faqs} />
        </div>
      </Section>
    </>
  );
}
