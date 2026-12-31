import Image from "next/image";
import Link from "next/link";
import type { CarModel } from "@/lib/models";

export default function ModelCard({ model }: { model: CarModel }) {
  return (
    <Link href={`/models/${model.slug}`} className="card group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-warm">
        <Image
          src={model.image}
          alt={model.fullName}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          style={{ objectPosition: "50% 45%" }}
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
        />
        {model.badge && (
          <span
            className="absolute left-5 top-5 bg-brand px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {model.badge}
          </span>
        )}
      </div>

      <div className="p-7">
        <Image
          src={model.nameplate.replace(".png", "-dark.png")}
          alt={model.fullName}
          width={340}
          height={95}
          className="h-8 w-auto"
        />
        <p className="mt-4 text-[10px] uppercase tracking-[0.14em] text-ink-muted">{model.segment}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{model.headline}</p>

        <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5 text-[11px]">
          <div>
            <dt className="text-ink-muted">Fuel</dt>
            <dd className="mt-1 font-semibold">{model.fuel}</dd>
          </div>
          <div>
            <dt className="text-ink-muted">Seats</dt>
            <dd className="mt-1 font-semibold">{model.seating.replace(" Seater", "")}</dd>
          </div>
          <div>
            <dt className="text-ink-muted">Gearbox</dt>
            <dd className="mt-1 font-semibold">
              {model.transmission.includes("/") ? "MT / AT" : "Automatic"}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex items-end justify-between">
          <div>
            <p className="text-[10px] text-ink-muted">Starting from</p>
            <p className="num text-xl">{model.priceFrom}</p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
