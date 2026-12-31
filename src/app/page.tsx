import Link from "next/link";
import Image from "next/image";
import LocationPanel from "@/components/LocationPanel";
import { MODELS } from "@/lib/models";
import { SALES_LOCATIONS, SHOWROOMS } from "@/lib/showrooms";
import { SITE } from "@/lib/site";
import HeroSlider, { type Slide } from "@/components/HeroSlider";
import ModelShowcase from "@/components/ModelShowcase";
import EnquiryForm from "@/components/EnquiryForm";
import JsonLd from "@/components/schema/JsonLd";
import { faqSchema } from "@/lib/schema";
import { Section, SectionHead, FaqList } from "@/components/ui";

const HOME_FAQS = [
  {
    q: "Where is the Citroën showroom in Chennai?",
    a: "VTK Citroën has two showrooms in Chennai — La Maison Citroën at Old No 179, New No 8, Kodambakkam High Road, Nungambakkam 600034, and VTK Citroën at Jothi Nagar, Chitlapakkam, Tambaram 600064. Service is handled at Chitlapakkam and at our Kattupakkam workshop.",
  },
  {
    q: "Which Citroën cars can I buy in Chennai?",
    a: "The full Citroën India range is available at VTK Citroën: the C3 X hatchback, the Basalt X SUV-Coupé, the Aircross X in five- and seven-seat form, the all-electric ë-C3 X, and the flagship C5 Aircross SUV.",
  },
  {
    q: "Can I book a Citroën test drive at home in Chennai?",
    a: "Yes. We run doorstep test drives across Chennai. Send us your location and a preferred time on WhatsApp and we will bring the car to you.",
  },
  {
    q: "Does VTK Citroën offer finance and exchange?",
    a: "Yes. We work with leading banks and NBFCs on new car finance and will value your existing car for exchange. Citroën also offers step-up finance schemes with tenures up to seven years on selected models.",
  },
  {
    q: "Where can I service my Citroën in Chennai?",
    a: "At VTK Citroën Chitlapakkam and our Kattupakkam workshop, using genuine Citroën parts and factory-trained technicians. Citroën also runs Service on Wheels doorstep servicing and 24/7 roadside assistance.",
  },
];

const SLIDES: Slide[] = [
  {
    image: "/images/banners/lineup.jpg",
    title: "Citroën in Chennai",
    line: "Two showrooms, the full range on the floor, and a team that will tell you which car actually fits your driving.",
    href: "/models",
    position: "50% 55%",
  },
  ...MODELS.map((m) => ({
    image: m.banner,
    nameplate: m.nameplate,
    // the official C5 banner carries Citroën's own headline, so no overlay copy
    bakedText: m.slug === "c5-aircross",
    title: m.name,
    line: m.heroLine,
    price: m.priceFrom,
    href: `/models/${m.slug}`,
    position: m.focalHero,
  })),
];

const RATED_SOURCES = SHOWROOMS.filter((s) => s.reviewCount > 0);
const REVIEWS = RATED_SOURCES.reduce((n, s) => n + s.reviewCount, 0);
/** Weighted by review count, so the bigger showroom carries proportionate weight. */
const RATED =
  RATED_SOURCES.reduce((n, s) => n + s.rating * s.reviewCount, 0) / (REVIEWS || 1);

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(HOME_FAQS)} />

      <HeroSlider slides={SLIDES} />

      {/* ---------- WHY CITROËN ---------- */}
      <Section alt>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <div>
            <p className="eyebrow text-brand">Why Citroën</p>
            <h2 className="display mt-5 text-3xl sm:text-4xl md:text-5xl">
              Engineered around comfort, not the spec sheet
            </h2>
          </div>
          <div className="space-y-6 text-ink-muted">
            <p className="text-lg leading-relaxed">
              Citroën has spent over a century on one idea: that a car should be comfortable.
              Advanced Comfort suspension, seats built with a high-density foam core — these
              are not marketing lines, they are the reason the cars feel the way they do on
              a patched Chennai road.
            </p>
            <p className="leading-relaxed">
              The cars are built at Citroën&apos;s Thiruvallur plant just outside the city, with an
              R&amp;D centre in Chennai. They are local in a way few other brands here can claim.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: "01", t: "Flying Carpet suspension", d: "Progressive hydraulic cushions absorb both big hits and small imperfections." },
            { n: "02", t: "Advanced Comfort seats", d: "High-density foam core with a thick textured surface layer. You notice it after an hour." },
            { n: "03", t: "Made in Tamil Nadu", d: "Built at Thiruvallur, engineered at the Chennai R&D centre." },
            { n: "04", t: "Citizen ownership", d: "Service on Wheels doorstep servicing and 24/7 roadside assistance." },
          ].map((f) => (
            <div key={f.n} className="bg-white p-8">
              <p className="num text-brand">{f.n}</p>
              <h3 className="mt-5 text-lg" style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>
                {f.t}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{f.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- MODEL SHOWCASES (dark band) ---------- */}
      <div className="divide-y divide-line-dark bg-ink">
        {MODELS.map((m, i) => (
          <ModelShowcase key={m.slug} model={m} index={i} flip={i % 2 === 1} />
        ))}
      </div>

      {/* ---------- OWNERSHIP ---------- */}
      <Section>
        <SectionHead
          eyebrow="Citroën Citizen"
          title="What ownership actually looks like"
          lead="Citroën's Citizen programme covers the whole journey — before you buy and long after. All of it is available through VTK Citroën in Chennai."
        />
        <div className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {[
            { t: "La Maison Citroën", d: "The home of Citroën — our phygital showrooms, where the technology and the comfort meet." },
            { t: "ATAWADAC", d: "Any time, any where, any device, any content. Browse, configure and buy online at citroen.in, or in the showroom." },
            { t: "Citroën Finance, Insurance & Lease", d: "Tailor-made financing, including step-up schemes with tenures up to seven years on selected models." },
            { t: "L'Atelier service", d: "The after-sales workshop — maintenance and care for every Citroën, with genuine parts." },
            { t: "Service on Wheels", d: "Doorstep servicing: routine work, car cleaning and minor emergency repairs, wherever you are." },
            { t: "3-year warranty & 24/7 RSA", d: "3 years or 1 lakh km as standard, with round-the-clock roadside assistance on 1800 419 2000." },
          ].map((f) => (
            <div key={f.t} className="bg-white p-8">
              <h3 className="text-base leading-snug" style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>
                {f.t}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{f.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/service" className="btn btn-dark">
            Service &amp; maintenance
          </Link>
          <Link href="/about" className="btn btn-outline">
            About VTK Citroën
          </Link>
        </div>
      </Section>

      {/* ---------- WHY VTK ---------- */}
      <Section>
        <SectionHead
          eyebrow="Why VTK"
          title="An authorised Citroën dealer in Chennai"
          lead="Every car is invoiced by Citroën India, every service uses genuine parts, and every warranty is honoured at the counter."
        />
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              n: RATED.toFixed(1) + "★",
              l: "Google rating",
              d: `Across ${REVIEWS} reviews from customers at our Chennai locations.`,
            },
            { n: "2", l: "Showrooms", d: "Nungambakkam and Chitlapakkam, with service at Chitlapakkam and Kattupakkam." },
            { n: "5", l: "Models on display", d: "The full Citroën range, with test drives from both showrooms." },
            { n: "100%", l: "Genuine parts", d: "Factory-trained technicians and Citroën-supplied components only." },
          ].map((x) => (
            <div key={x.l} className="bg-surface p-8">
              <p className="display text-4xl text-brand">{x.n}</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                {x.l}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{x.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- SHOWROOMS ---------- */}
      <Section alt>
        <SectionHead
          eyebrow="Find us"
          title="Two showrooms across Chennai"
          lead="City centre or South Chennai — whichever is closer, the same range and the same standards."
        />
        <div className="grid gap-8 lg:grid-cols-2">
          {SALES_LOCATIONS.map((s) => (
            <div key={s.slug} className="card group overflow-hidden">
              <div className="relative aspect-[16/9] overflow-hidden">
                {s.photo ? (
                  <Image
                    src={s.photo}
                    alt={`${s.name} — ${s.locality}, Chennai`}
                    width={1360}
                    height={765}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                ) : (
                  <LocationPanel s={s} ratio="h-full w-full" />
                )}
              </div>
              <div className="p-8">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <h3 className="text-xl" style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>
                      {s.shortName}
                    </h3>
                    <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand">
                      {s.type}
                    </p>
                  </div>
                  {s.reviewCount > 0 && (
                    <span className="num shrink-0 text-sm">
                      {s.rating}★{" "}
                      <span className="font-sans text-xs font-normal text-ink-muted">
                        {s.reviewCount}
                      </span>
                    </span>
                  )}
                </div>
                <address className="mt-5 text-sm not-italic leading-relaxed text-ink-muted">
                  {s.addressLine},<br />
                  {s.locality}, {s.city} – {s.postalCode}
                </address>
                <p className="mt-3 text-sm text-ink-muted">{s.hours}</p>
                <div className="mt-7 flex flex-wrap gap-2">
                  <Link href={`/showroom/${s.slug}`} className="btn btn-dark !px-6 !py-3 !text-[11px]">
                    Showroom details
                  </Link>
                  <a href={`tel:${s.phone}`} className="btn btn-outline !px-6 !py-3 !text-[11px]">
                    Call
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- ENQUIRY ---------- */}
      <Section dark id="enquire">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="eyebrow text-brand-bright">Get in touch</p>
            <h2 className="display mt-5 text-3xl text-white sm:text-4xl md:text-5xl">
              Tell us what you drive today
            </h2>
            <p className="mt-6 leading-relaxed text-white/60">
              Send a quick enquiry and we will come back with the on-road Chennai price, the
              variant we would actually recommend for how you drive, and what your current car
              is worth in exchange.
            </p>
            <div className="mt-10 space-y-4">
              {[
                "Exact on-road pricing, no hidden add-ons",
                "Doorstep test drives anywhere in Chennai",
                "Finance and exchange handled in-house",
              ].map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <span className="mt-[7px] h-1 w-5 shrink-0 bg-brand" />
                  <span className="text-sm text-white/70">{p}</span>
                </div>
              ))}
            </div>
            <div className="mt-12 border-t border-line-dark pt-8">
              <p className="text-sm text-white/40">Prefer to call?</p>
              <a href={`tel:${SITE.phone}`} className="num mt-2 block text-3xl text-white transition-colors hover:text-brand-bright">
                {SITE.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="border border-line-dark bg-ink-2 p-7 md:p-10">
            <EnquiryForm dark />
          </div>
        </div>
      </Section>

      {/* ---------- FAQ ---------- */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <FaqList faqs={HOME_FAQS} title="Common questions" />
        </div>
      </Section>
    </>
  );
}
