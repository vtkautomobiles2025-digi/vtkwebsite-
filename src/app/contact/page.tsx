import type { Metadata } from "next";
import { SALES_LOCATIONS } from "@/lib/showrooms";
import { SITE } from "@/lib/site";
import EnquiryForm from "@/components/EnquiryForm";
import JsonLd from "@/components/schema/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Section, SectionHead, Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact VTK Citroën Chennai — Phone, WhatsApp & Showroom Address",
  description:
    "Contact VTK Citroën in Chennai. Phone and WhatsApp numbers for our Nungambakkam and Chitlapakkam showrooms, addresses, opening hours and an enquiry form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <Breadcrumbs trail={trail} />

      <Section>
        <SectionHead
          eyebrow="Get in touch"
          title="Contact VTK Citroën"
          lead="Call, WhatsApp or send an enquiry — whichever suits you. We reply to WhatsApp fastest during showroom hours."
        />

        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="space-y-6">
            {SALES_LOCATIONS.map((s) => (
              <div key={s.slug} className="rounded-2xl border border-line p-7">
                <h2 className="display text-xl">{s.name}</h2>
                <p className="mt-1.5 text-xs font-semibold text-brand">{s.type}</p>
                <address className="mt-4 text-sm not-italic leading-relaxed text-ink-muted">
                  {s.addressLine},<br />
                  {s.locality}, {s.city}, {s.state} – {s.postalCode}
                </address>
                <p className="mt-3 text-sm text-ink-muted">{s.hours}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <a href={`tel:${s.phone}`} className="btn btn-dark !px-5 !py-2.5 !text-sm">
                    {s.phone}
                  </a>
                  <a
                    href={`https://wa.me/${s.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline !px-5 !py-2.5 !text-sm"
                  >
                    WhatsApp
                  </a>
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
            ))}

            <div className="rounded-2xl bg-surface-alt p-7">
              <p className="text-sm text-ink-muted">Sales enquiries</p>
              <a href={`tel:${SITE.phone}`} className="display mt-1 block text-xl hover:text-brand">
                {SITE.phoneDisplay}
              </a>
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-block text-sm font-semibold text-brand hover:text-brand-deep"
              >
                WhatsApp us →
              </a>

              <p className="mt-6 text-sm text-ink-muted">Service &amp; bookings</p>
              <a href={`tel:${SITE.servicePhone}`} className="display mt-1 block text-xl hover:text-brand">
                {SITE.servicePhoneDisplay}
              </a>
              <a
                href={`https://wa.me/${SITE.serviceWhatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-block text-sm font-semibold text-brand hover:text-brand-deep"
              >
                WhatsApp service →
              </a>

              {SITE.email && (
                <>
                  <p className="mt-6 text-sm text-ink-muted">Email</p>
                  <a href={`mailto:${SITE.email}`} className="display mt-1 block text-xl hover:text-brand">
                    {SITE.email}
                  </a>
                </>
              )}
            </div>
          </div>

          <div className="h-fit rounded-2xl border border-line bg-surface-alt p-7 md:p-9 lg:sticky lg:top-28">
            <h2 className="display mb-6 text-xl">Send an enquiry</h2>
            <EnquiryForm defaultPurpose="General Enquiry" />
          </div>
        </div>
      </Section>
    </>
  );
}
