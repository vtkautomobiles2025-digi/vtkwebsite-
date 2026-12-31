import type { Metadata } from "next";
import Link from "next/link";
import { SERVICE_LOCATIONS } from "@/lib/showrooms";
import { SITE } from "@/lib/site";
import JsonLd from "@/components/schema/JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { Section, SectionHead, Breadcrumbs, FaqList } from "@/components/ui";

export const metadata: Metadata = {
  title: "Citroën Service Centre in Chennai — Book a Service",
  description:
    "Authorised Citroën service in Chennai at VTK Citroën, Nungambakkam and Chitlapakkam. Genuine parts, factory-trained technicians, periodic maintenance, accident repair and roadside support. Book a slot.",
  alternates: { canonical: "/service" },
};

const SERVICES = [
  {
    t: "Periodic maintenance",
    d: "Scheduled servicing to Citroën's maintenance plan, with genuine parts and fluids, so your warranty stays intact.",
  },
  {
    t: "Mechanical repair",
    d: "Engine, transmission, suspension and braking work carried out by technicians trained on Citroën platforms.",
  },
  {
    t: "Accident & body repair",
    d: "Panel work, paint matching and insurance claim support — we deal with the surveyor so you do not have to.",
  },
  {
    t: "Electrical & diagnostics",
    d: "Factory diagnostic tooling for fault codes, connected-car features and software updates.",
  },
  {
    t: "EV service",
    d: "Dedicated support for the ë-C3 X — battery health checks, charging diagnostics and high-voltage trained staff.",
  },
  {
    t: "Genuine parts & accessories",
    d: "Citroën-approved parts and accessory packs, fitted in-house with a warranty on the work.",
  },
];

const FAQS = [
  {
    q: "Where is the authorised Citroën service centre in Chennai?",
    a: "VTK Citroën runs authorised service at Chitlapakkam near Chromepet and at Kattupakkam in west Chennai. Both use genuine Citroën parts and factory-trained technicians, and Citroën's Service on Wheels brings routine work to your doorstep.",
  },
  {
    q: "How do I book a Citroën service in Chennai?",
    a: "Send us a service booking through the form on this page, or message either showroom on WhatsApp. Tell us your registration number, your car's current odometer reading and what you need looked at.",
  },
  {
    q: "How much does a Citroën service cost?",
    a: "It depends on the model, the service interval and anything that needs replacing. Citroën publishes service costs for its models, and we will give you a written estimate before any work begins — no surprises on the final bill.",
  },
  {
    q: "Do you offer pick-up and drop for servicing?",
    a: "Yes, pick-up and drop is available across most of Chennai. Mention it when you book and we will confirm availability for your area and date.",
  },
  {
    q: "Will servicing outside Citroën's network void my warranty?",
    a: "Servicing at an authorised centre with genuine parts keeps your Citroën warranty intact and maintains a clean service history, which matters considerably at resale time.",
  },
];

export default function ServicePage() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Service", path: "/service" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd data={faqSchema(FAQS)} />
      <Breadcrumbs trail={trail} />

      <section className="shell pb-12 pt-8">
        <p className="eyebrow text-brand">Service &amp; Maintenance</p>
        <h1 className="display mt-4 max-w-4xl text-4xl sm:text-5xl md:text-6xl">
          Authorised Citroën service in Chennai
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
          Genuine parts, factory-trained technicians and a written estimate before anyone picks up
          a spanner. Available at Chitlapakkam and Kattupakkam.
        </p>
      </section>

      <Section alt>
        <SectionHead eyebrow="What we do" title="Service you can plan around" />
        <div className="grid overflow-hidden rounded-2xl border border-line divide-y divide-line sm:grid-cols-2 sm:divide-x lg:grid-cols-3 lg:divide-y-0 [&>*:nth-child(-n+3)]:lg:border-b-0">
          {SERVICES.map((s) => (
            <div key={s.t} className="bg-white p-7">
              <h3 className="display text-lg">{s.t}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{s.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Where" title="Service centres in Chennai" lead="Service is handled at Chitlapakkam and Kattupakkam. Our Nungambakkam site is a sales showroom." />
        <div className="grid gap-6 lg:grid-cols-2">
          {SERVICE_LOCATIONS.map((s) => (
            <div key={s.slug} className="rounded-2xl border border-line p-8">
              <h3 className="display text-xl">{s.shortName}</h3>
              <address className="mt-3 text-sm not-italic leading-relaxed text-ink-muted">
                {s.addressLine}, {s.locality}, {s.city} – {s.postalCode}
              </address>
              <p className="mt-3 text-sm text-ink-muted">{s.hours}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <a href={`tel:${s.phone}`} className="btn btn-dark !px-5 !py-2.5 !text-sm">
                  {s.phone}
                </a>
                <a
                  href={`https://wa.me/${s.whatsapp}?text=${encodeURIComponent(
                    "Hi, I'd like to book a Citroën service."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline !px-5 !py-2.5 !text-sm"
                >
                  Book on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section alt id="book">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="display text-3xl md:text-4xl">Book a service slot</h2>
            <p className="mt-5 leading-relaxed text-ink-muted">
              Authorised Citroën service at Chitlapakkam and Kattupakkam — genuine parts,
              factory-trained technicians and a written estimate before any work begins.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-8 md:p-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
              Service desk
            </p>
            <a
              href={`tel:${SITE.servicePhone}`}
              className="display mt-3 block text-3xl transition-colors hover:text-brand md:text-4xl"
            >
              {SITE.servicePhoneDisplay}
            </a>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Call or message with your model, registration number and what needs attention.
              We will confirm a slot and give you an estimate before any work starts.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${SITE.serviceWhatsapp}?text=${encodeURIComponent(
                  "Hi VTK Citroën, I'd like to book a service.\n\nModel:\nRegistration number:\nWhat needs attention:\nPreferred date:"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                WhatsApp the service desk
              </a>
              <a href={`tel:${SITE.servicePhone}`} className="btn btn-outline">
                Call now
              </a>
            </div>

            <div className="mt-8 border-t border-line pt-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Where to bring your car
              </p>
              <ul className="mt-4 space-y-3">
                {SERVICE_LOCATIONS.map((s) => (
                  <li key={s.slug} className="flex items-baseline justify-between gap-4">
                    <Link
                      href={`/showroom/${s.slug}`}
                      className="text-sm font-semibold hover:text-brand"
                    >
                      {s.shortName}
                    </Link>
                    <span className="text-xs text-ink-muted">{s.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <FaqList faqs={FAQS} />
        </div>
      </Section>
    </>
  );
}
