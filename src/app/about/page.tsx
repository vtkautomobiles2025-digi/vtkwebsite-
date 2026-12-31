import type { Metadata } from "next";
import Link from "next/link";
import { SALES_LOCATIONS } from "@/lib/showrooms";
import { SITE } from "@/lib/site";
import JsonLd from "@/components/schema/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Section, Breadcrumbs, Placeholder } from "@/components/ui";

export const metadata: Metadata = {
  title: "About VTK Citroën — Authorised Citroën Dealer, Chennai",
  description:
    "VTK Automobiles Pvt Ltd is an authorised Citroën dealer in Chennai, operating showrooms and service centres at Nungambakkam and Chitlapakkam.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <Breadcrumbs trail={trail} />

      <section className="shell pb-12 pt-8">
        <p className="eyebrow text-brand">About us</p>
        <h1 className="display mt-4 max-w-4xl text-4xl sm:text-5xl md:text-6xl">
          Citroën in Chennai, run by people who live here
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          {SITE.legalName} is an authorised Citroën dealer for Chennai, with a showroom at Nungambakkam, a sales and service site at Chitlapakkam, and a workshop at Kattupakkam.
        </p>
      </section>

      <Section>
        <Placeholder
          label="VTK Citroën team / showroom photo, 2400×1000"
          ratio="aspect-[21/9]"
          className="rounded-2xl"
        />
      </Section>

      <Section alt>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div className="space-y-5 text-base leading-relaxed text-ink-soft">
            <h2 className="display text-3xl text-ink md:text-4xl">How we work</h2>
            <p>
              Buying a car should not feel like a negotiation you need to win. We quote the
              on-road price with every component broken out, we tell you what the accessories
              actually cost, and we will say plainly when a higher variant is not worth the
              money for how you drive.
            </p>
            <p>
              Citroën builds its cars around ride comfort — Advanced Comfort suspension and
              seats, engineered for exactly the sort of patched, speed-breakered roads most of
              Chennai drives on every day. The cars are built at Citroën&apos;s Thiruvallur
              plant, just outside the city, so they are local in a way few other brands here
              can claim.
            </p>
            <p>
              If a Citroën is not the right car for you, we would rather you found that out on
              a test drive with us than six months into ownership. Book one, take your time,
              and decide without anyone leaning on you.
            </p>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-line bg-white p-7">
              <h3 className="eyebrow mb-4 text-ink-muted">At a glance</h3>
              <dl className="space-y-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-muted">Entity</dt>
                  <dd className="text-right font-semibold">{SITE.legalName}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-muted">Brand</dt>
                  <dd className="text-right font-semibold">Citroën</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-muted">Locations</dt>
                  <dd className="text-right font-semibold">Nungambakkam, Chitlapakkam, Kattupakkam</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-muted">Services</dt>
                  <dd className="text-right font-semibold">Sales, Service, Parts</dd>
                </div>
              </dl>
            </div>

            {SALES_LOCATIONS.map((s) => (
              <div key={s.slug} className="rounded-2xl border border-line bg-white p-7">
                <h3 className="display text-lg">{s.shortName}</h3>
                {s.reviewCount > 0 && (
                  <p className="mt-1 text-xs font-semibold text-brand">
                    {s.rating}★ from {s.reviewCount} Google reviews
                  </p>
                )}
                <address className="mt-3 text-sm not-italic leading-relaxed text-ink-muted">
                  {s.addressLine}, {s.locality}, {s.city} – {s.postalCode}
                </address>
                <Link
                  href={`/showroom/${s.slug}`}
                  className="mt-4 inline-block text-sm font-semibold hover:text-brand"
                >
                  Showroom details →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section dark>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="display text-3xl text-white md:text-4xl">Come and drive one</h2>
          <p className="mt-5 leading-relaxed text-white/60">
            Thirty minutes behind the wheel tells you more than any brochure. At the showroom or
            at your doorstep, anywhere in Chennai.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/book-test-drive" className="btn btn-primary">
              Book a test drive
            </Link>
            <Link href="/models" className="btn btn-ghost-light">
              See the range
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
