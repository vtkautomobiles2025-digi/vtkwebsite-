import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import LocationPanel from "@/components/LocationPanel";
import { SHOWROOMS } from "@/lib/showrooms";
import JsonLd from "@/components/schema/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Section, SectionHead, Breadcrumbs, Pill } from "@/components/ui";

export const metadata: Metadata = {
  title: "Citroën Showrooms in Chennai — Nungambakkam & Chitlapakkam",
  description:
    "Visit VTK Citroën in Chennai. Two authorised Citroën showrooms — La Maison Citroën Nungambakkam and VTK Citroën Chitlapakkam, Tambaram. Addresses, phone numbers, hours and directions.",
  alternates: { canonical: "/showrooms" },
};

export default function ShowroomsPage() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Showrooms", path: "/showrooms" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <Breadcrumbs trail={trail} />

      <Section>
        <SectionHead
          eyebrow="Visit Us"
          title="Citroën showrooms & service in Chennai"
          lead="A showroom in the city centre at Nungambakkam, a full sales-and-service site at Chitlapakkam, and a workshop at Kattupakkam."
        />
        <div className="grid gap-8 lg:grid-cols-2">
          {SHOWROOMS.map((s) => (
            <div key={s.slug} className="card p-0">
              {s.photo ? (
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={s.photo}
                    alt={`${s.name} — ${s.locality}, Chennai`}
                    width={1360}
                    height={765}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <LocationPanel s={s} />
              )}
              <div className="p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="display text-2xl">{s.name}</h2>
                    <p className="mt-1.5 text-xs font-semibold text-brand">{s.type}</p>
                  </div>
                  {s.reviewCount > 0 && (
                    <Pill>
                      {s.rating}★ · {s.reviewCount}
                    </Pill>
                  )}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-ink-muted">{s.blurb}</p>
                <dl className="mt-6 space-y-3 border-t border-line pt-6 text-sm">
                  <div className="flex gap-3">
                    <dt className="w-20 shrink-0 text-ink-muted">Address</dt>
                    <dd>
                      {s.addressLine}, {s.locality}, {s.city} – {s.postalCode}
                    </dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-20 shrink-0 text-ink-muted">Phone</dt>
                    <dd>
                      <a href={`tel:${s.phone}`} className="font-semibold hover:text-brand">
                        {s.phone}
                      </a>
                    </dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-20 shrink-0 text-ink-muted">Hours</dt>
                    <dd>{s.hours}</dd>
                  </div>
                </dl>
                <div className="mt-7 flex flex-wrap gap-2">
                  <Link href={`/showroom/${s.slug}`} className="btn btn-dark !px-5 !py-2.5 !text-sm">
                    Full details
                  </Link>
                  <a
                    href={s.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline !px-5 !py-2.5 !text-sm"
                  >
                    Directions
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
