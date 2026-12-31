import Link from "next/link";
import { MODELS } from "@/lib/models";
import { SALES_LOCATIONS, SERVICE_LOCATIONS } from "@/lib/showrooms";
import { SITE, PRICE_DISCLAIMER } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-dark text-white/70">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          {/* brand */}
          <div>
            <p className="display text-2xl text-white">VTK CITROËN</p>
            <p className="mt-1 text-xs tracking-[0.18em] text-white/40">CHENNAI</p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              Authorised Citroën dealer for Chennai, operated by {SITE.legalName}. Sales,
              service and genuine parts at Nungambakkam and Chitlapakkam.
            </p>
            <div className="mt-6 flex gap-3">
              <a href={`tel:${SITE.phone}`} className="btn btn-ghost-light !px-5 !py-2.5 !text-sm">
                Call us
              </a>
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary !px-5 !py-2.5 !text-sm"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* models */}
          <div>
            <h3 className="eyebrow mb-4 text-white">Models</h3>
            <ul className="space-y-2.5 text-sm">
              {MODELS.map((m) => (
                <li key={m.slug}>
                  <Link href={`/models/${m.slug}`} className="transition-colors hover:text-white">
                    Citroën {m.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* links */}
          <div>
            <h3 className="eyebrow mb-4 text-white">More</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/service" className="hover:text-white">Service &amp; Maintenance</Link></li>
              <li><Link href="/book-test-drive" className="hover:text-white">Book a Test Drive</Link></li>
              <li><Link href="/about" className="hover:text-white">About VTK</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          {/* showrooms */}
          <div>
            <h3 className="eyebrow mb-4 text-white">Showrooms</h3>
            <div className="space-y-6">
              {SALES_LOCATIONS.map((s) => (
                <div key={s.slug} className="text-sm">
                  <Link
                    href={`/showroom/${s.slug}`}
                    className="font-semibold text-white hover:text-brand"
                  >
                    {s.shortName}
                  </Link>
                  <address className="mt-1.5 not-italic leading-relaxed">
                    {s.addressLine},<br />
                    {s.locality}, {s.city} – {s.postalCode}
                  </address>
                  <a href={`tel:${s.phone}`} className="mt-1.5 inline-block hover:text-white">
                    {s.phone}
                  </a>
                  <p className="mt-1 text-xs text-white/40">{s.hours}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 border-t border-line-dark pt-5">
              <h3 className="eyebrow mb-2 text-white">Service</h3>
              <p className="text-sm leading-relaxed">
                {SERVICE_LOCATIONS.map((s, i) => (
                  <span key={s.slug}>
                    {i > 0 && " · "}
                    <Link href={`/showroom/${s.slug}`} className="hover:text-white">
                      {s.shortName}
                    </Link>
                  </span>
                ))}
              </p>
              <a href={`tel:${SITE.servicePhone}`} className="mt-1.5 inline-block text-sm hover:text-white">
                {SITE.servicePhoneDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-line-dark pt-8">
          <p className="text-xs leading-relaxed text-white/40">{PRICE_DISCLAIMER}</p>
          <div className="mt-5 flex flex-col justify-between gap-3 text-xs text-white/40 sm:flex-row">
            <p>
              © {year} {SITE.legalName}. All rights reserved.{" "}
              <Link href="/privacy" className="underline-offset-2 hover:text-white hover:underline">
                Privacy Policy
              </Link>
            </p>
            <p>
              Citroën and the Citroën logo are trademarks of Automobiles Citroën, used here by an
              authorised dealer.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
