import Image from "next/image";
import Link from "next/link";
import type { CarModel } from "@/lib/models";

/** Model selector tile — cut-out car over a soft stage, with the nameplate below. */
export default function ModelSelectorCard({ model }: { model: CarModel }) {
  return (
    <Link
      href={`/models/${model.slug}`}
      className="group relative flex flex-col border border-line bg-white transition-all duration-300 hover:border-brand hover:shadow-[0_28px_70px_-36px_rgb(14_17_19/0.3)]"
    >
      {model.badge && (
        <span
          className="absolute left-5 top-5 z-10 bg-brand px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {model.badge}
        </span>
      )}

      {/* car stage */}
      <div className="relative flex aspect-[5/3] items-center justify-center overflow-hidden bg-gradient-to-b from-surface-alt to-white px-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[14%] left-1/2 h-6 w-[62%] -translate-x-1/2 rounded-[50%] bg-ink/15 blur-xl"
        />
        <Image
          src={model.cutout}
          alt={model.fullName}
          width={900}
          height={540}
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
          className="relative h-auto w-full max-w-[86%] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
      </div>

      {/* details */}
      <div className="flex flex-1 flex-col border-t border-line p-7">
        <Image
          src={model.nameplate.replace(".png", "-dark.png")}
          alt={model.fullName}
          width={340}
          height={95}
          className="h-auto max-h-8 w-auto max-w-[220px] object-contain object-left"
        />

        <p className="mt-4 text-[10px] uppercase tracking-[0.14em] text-ink-muted">
          {model.segment}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{model.headline}</p>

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
            <p className="text-[10px] uppercase tracking-[0.12em] text-ink-muted">Starting from</p>
            <p className="num mt-1 text-xl">{model.priceFrom}</p>
          </div>
          <span className="flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
