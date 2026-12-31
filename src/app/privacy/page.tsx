import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { SHOWROOMS } from "@/lib/showrooms";
import JsonLd from "@/components/schema/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Section, SectionHead, Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy | VTK Citroën Chennai",
  description:
    "How VTK Automobiles Pvt Ltd collects, uses and protects the information you share through the VTK Citroën website.",
  alternates: { canonical: `${SITE.url}/privacy` },
  robots: { index: true, follow: true },
};

const UPDATED = "30 December 2026";

export default function PrivacyPage() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <Breadcrumbs trail={trail} />

      <Section>
        <SectionHead
          eyebrow="Legal"
          title="Privacy Policy"
          lead={`How we handle the information you share with us. Last updated ${UPDATED}.`}
        />

        <div className="prose-vtk mx-auto max-w-3xl space-y-10">
          <section>
            <h2 className="display text-2xl">Who we are</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">
              This website is operated by {SITE.legalName}, an authorised Citroën dealer in
              Chennai, Tamil Nadu. In this policy &ldquo;we&rdquo; and &ldquo;us&rdquo; mean{" "}
              {SITE.legalName}. We are the data fiduciary for the information collected here.
            </p>
          </section>

          <section>
            <h2 className="display text-2xl">What we collect</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">
              We only collect what you type into an enquiry or test-drive form:
            </p>
            <ul className="mt-4 space-y-2 text-ink-soft">
              <li>• Your name</li>
              <li>• Your phone number</li>
              <li>• The model you are interested in and the showroom you prefer</li>
              <li>• Anything you choose to write in the message box</li>
            </ul>
            <p className="mt-4 leading-relaxed text-ink-soft">
              We do not ask for your address, date of birth, identity documents, or payment
              details anywhere on this website. If a page ever asks you for those, it is not ours.
            </p>
          </section>

          <section>
            <h2 className="display text-2xl">How your enquiry reaches us</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">
              When you submit an enquiry form, your details are composed into a WhatsApp
              message and WhatsApp opens on your device. Nothing is sent until you press send
              in WhatsApp, and the message goes from your own WhatsApp account to ours. Your
              use of WhatsApp is governed by WhatsApp&rsquo;s own privacy policy, not this one.
            </p>
          </section>

          <section>
            <h2 className="display text-2xl">Why we use it</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">
              To answer your enquiry, arrange a test drive, quote a price, or book a service
              slot. We may call or message you about that enquiry. We do not sell your details
              to anyone, and we do not add you to marketing lists without your consent.
            </p>
          </section>

          <section>
            <h2 className="display text-2xl">Who else sees it</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">
              Our sales and service staff at the location you contacted. Where your enquiry
              concerns a vehicle warranty, recall or a manufacturer programme, we may need to
              share it with Citroën India (Stellantis). We may also share information where the
              law requires it.
            </p>
          </section>

          <section>
            <h2 className="display text-2xl">Cookies and analytics</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">
              This website sets no advertising or tracking cookies of its own. If we add
              analytics in future, we will update this page before doing so. Pages that embed a
              Google Map will load content from Google, which may set its own cookies.
            </p>
          </section>

          <section>
            <h2 className="display text-2xl">Your rights</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">
              You can ask us what information we hold about you, ask us to correct it, or ask us
              to delete it. Call us on{" "}
              <a href={`tel:${SITE.phone}`} className="font-semibold text-brand hover:underline">
                {SITE.phoneDisplay}
              </a>{" "}
              or visit any of our locations and we will act on your request.
            </p>
          </section>

          <section>
            <h2 className="display text-2xl">Contact us</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">{SITE.legalName}</p>
            <ul className="mt-3 space-y-1 text-sm text-ink-muted">
              {SHOWROOMS.map((s) => (
                <li key={s.slug}>
                  <Link href={`/showroom/${s.slug}`} className="hover:text-brand">
                    {s.shortName}
                  </Link>{" "}
                  — {s.addressLine}, {s.locality}, {s.city} – {s.postalCode}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-muted">
              Phone{" "}
              <a href={`tel:${SITE.phone}`} className="font-semibold text-ink hover:text-brand">
                {SITE.phoneDisplay}
              </a>
            </p>
          </section>

          <section className="border-t border-line pt-8">
            <p className="text-xs leading-relaxed text-ink-muted">
              We may update this policy. The date at the top tells you when it last changed.
            </p>
          </section>
        </div>
      </Section>
    </>
  );
}
