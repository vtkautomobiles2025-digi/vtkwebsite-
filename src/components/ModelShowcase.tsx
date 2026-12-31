import Image from "next/image";
import Link from "next/link";
import type { CarModel } from "@/lib/models";

/**
 * Dark model band. The photo is never cropped — the whole car sits on the dark
 * surface, lit by a soft spotlight, over an oversized outlined wordmark.
 */
export default function ModelShowcase({
  model,
  index,
  flip = false,
}: {
  model: CarModel;
  index: number;
  flip?: boolean;
}) {
  const ghost = model.name.replace(/\s*X$/, "").toUpperCase();

  return (
    <section className="relative overflow-hidden bg-ink">
      {/* chevron motif */}
      <svg
        viewBox="0 0 120 80"
        aria-hidden="true"
        className={`chevron-motif hidden h-[420px] w-[420px] lg:block ${
          flip ? "-left-24 top-10" : "-right-24 bottom-10"
        }`}
      >
        <path d="M10 42 60 10l50 32-14 9-36-23-36 23Z" fill="#fff" />
        <path d="M10 66 60 34l50 32-14 9-36-23-36 23Z" fill="#fff" />
      </svg>

      <div className="shell relative">
        <div
          className={`grid items-center gap-12 py-16 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-20 lg:py-28 ${
            flip ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          {/* ---------- photo stage ---------- */}
          <div className="relative">
            {/* oversized outlined wordmark, clipped to this column */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden items-center overflow-hidden lg:flex"
            >
              <span
                className={`ghost-word text-[9rem] xl:text-[12rem] ${
                  flip ? "ml-auto translate-x-[14%]" : "-translate-x-[14%]"
                }`}
              >
                {ghost}
              </span>
            </div>

            <div className="car-glow car-shadow relative">
              <Image
                src={model.imageWide}
                alt={model.fullName}
                width={1600}
                height={1100}
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="photo-feather relative h-auto w-full object-contain"
              />
            </div>
          </div>

          {/* ---------- copy ---------- */}
          <div className={flip ? "lg:pr-4" : "lg:pl-4"}>
            <div className="flex items-center gap-4">
              <span className="num text-sm text-brand-bright">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="h-px w-10 bg-brand" />
              <p className="eyebrow text-white/45">{model.segment}</p>
            </div>

            <div className="mt-7">
              <Image
                src={model.nameplate}
                alt={model.fullName}
                width={480}
                height={140}
                className="h-auto max-h-11 w-auto max-w-[300px] object-contain object-left md:max-h-14 md:max-w-[380px]"
              />
            </div>

            <p
              className="mt-7 text-xl leading-snug text-white md:text-2xl"
              style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
            >
              {model.headline}
            </p>
            <p className="mt-5 max-w-lg leading-relaxed text-white/55">{model.summary}</p>

            <dl className="mt-9 grid grid-cols-3 divide-x divide-line-dark border-y border-line-dark">
              {model.keySpecs.slice(0, 3).map((s) => (
                <div key={s.label} className="px-4 py-5 first:pl-0">
                  <dt className="text-[10px] uppercase tracking-[0.14em] text-white/35">{s.label}</dt>
                  <dd className="num mt-2 text-sm leading-snug text-white">{s.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-wrap items-center gap-7">
              <div>
                <p className="text-[10px] uppercase tracking-[0.12em] text-white/35">Starting from</p>
                <p className="num mt-1.5 text-2xl text-white">{model.priceFrom}</p>
              </div>
              <Link href={`/models/${model.slug}`} className="btn btn-primary">
                Explore {model.name}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
