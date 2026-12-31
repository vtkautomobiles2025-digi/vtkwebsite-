"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export type Slide = {
  image: string;
  nameplate?: string;
  title: string;
  line: string;
  price?: string;
  href: string;
  /** True when the banner already carries its own headline — overlay copy is suppressed. */
  bakedText?: boolean;
  position?: string;
};

const DURATION = 6500;

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = useCallback(
    (n: number) => setIndex(((n % slides.length) + slides.length) % slides.length),
    [slides.length]
  );

  useEffect(() => {
    if (paused || reduced) return;
    timer.current = setTimeout(() => go(index + 1), DURATION);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [index, paused, reduced, go]);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(index - 1);
    if (e.key === "ArrowRight") go(index + 1);
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-ink"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={onKey}
      tabIndex={-1}
      aria-roledescription="carousel"
      aria-label="Citroën range"
    >
      {/* 2.5:1 — the banners' own shape, so nothing is ever cropped on desktop.
          Taller on small screens so the copy has somewhere to sit. */}
      <div className="relative aspect-[5/2] w-full">
        {slides.map((s, i) => {
          const on = i === index;
          return (
            <div
              key={s.title}
              className={`absolute inset-0 transition-opacity duration-[1100ms] ease-out ${
                on ? "z-10 opacity-100" : "pointer-events-none opacity-0"
              }`}
              aria-hidden={!on}
            >
              <Image
                src={s.image}
                alt={s.title}
                fill
                priority={i === 0}
                sizes="100vw"
                className={`object-cover object-[70%_center] lg:object-center ${
                  on && !reduced ? "kenburns" : ""
                }`}
              />
              {/* just enough shading on the left for white text to hold up */}
              <div className="absolute inset-0 hidden bg-gradient-to-r from-ink/75 via-ink/15 to-transparent lg:block" />
            </div>
          );
        })}

        {/* ---------- overlay ---------- */}
        <div
          className={`pointer-events-none absolute inset-0 z-20 hidden lg:flex ${
            slides[index].bakedText ? "items-end pb-14" : "items-center"
          }`}
        >
          <div className="shell w-full">
            <div className="relative max-w-lg">
              {slides.map((s, i) => (
                <div
                  key={s.title}
                  className={`transition-all duration-700 ease-out ${
                    i === index
                      ? "pointer-events-auto relative opacity-100"
                      : "pointer-events-none absolute inset-0 translate-y-4 opacity-0"
                  }`}
                  aria-hidden={i !== index}
                >
                  {!s.bakedText && (
                    <>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
                        Authorised Citroën Dealer · Chennai
                      </p>

                      {s.nameplate ? (
                        <Image
                          src={s.nameplate}
                          alt={s.title}
                          width={520}
                          height={150}
                          priority={i === 0}
                          className="mt-4 h-auto max-h-12 w-auto max-w-[250px] object-contain object-left drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] sm:max-h-14 sm:max-w-[300px]"
                        />
                      ) : (
                        <h1
                          className="mt-3 text-3xl leading-[1.05] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] sm:text-4xl lg:text-[2.6rem]"
                          style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
                        >
                          {s.title}
                        </h1>
                      )}

                      <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80 drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)] sm:text-[15px]">
                        {s.line}
                      </p>

                      {s.price && (
                        <div className="mt-5 inline-flex items-baseline gap-2 border border-white/25 bg-ink/40 px-4 py-2 backdrop-blur-sm">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/60">
                            Starts at
                          </span>
                          <span className="text-lg font-semibold text-white">{s.price}</span>
                          <span className="text-[10px] text-white/50">ex-showroom</span>
                        </div>
                      )}
                    </>
                  )}

                  <div className={`flex flex-wrap gap-3 ${s.bakedText ? "mt-0" : "mt-7"}`}>
                    <Link href={s.href} className="btn btn-primary">
                      Explore
                    </Link>
                    <Link href="/book-test-drive" className="btn btn-ghost-light">
                      Book a test drive
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ---------- edge arrows ---------- */}
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous model"
          className="absolute left-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-ink/35 text-white backdrop-blur-sm transition-colors hover:border-brand hover:bg-brand lg:left-5 lg:h-12 lg:w-12"
        >
          <svg width="16" height="13" viewBox="0 0 16 12" fill="none" aria-hidden>
            <path d="M6.2 1 1.4 6l4.8 5M1.6 6H15" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next model"
          className="absolute right-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-ink/35 text-white backdrop-blur-sm transition-colors hover:border-brand hover:bg-brand lg:right-5 lg:h-12 lg:w-12"
        >
          <svg width="16" height="13" viewBox="0 0 16 12" fill="none" aria-hidden>
            <path d="M9.8 1 14.6 6l-4.8 5M14.4 6H1" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </div>

      {/* ---------- copy, below the banner on phones and tablets ---------- */}
      <div className="relative z-20 bg-ink px-5 pb-8 pt-7 lg:hidden">
        {slides.map((s, i) => (
          <div key={s.title} className={i === index ? "block" : "hidden"} aria-hidden={i !== index}>
            {!s.bakedText && (
              <>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-bright">
                  Authorised Citroën Dealer · Chennai
                </p>
                {s.nameplate ? (
                  <Image
                    src={s.nameplate}
                    alt={s.title}
                    width={420}
                    height={120}
                    className="mt-3 h-auto max-h-9 w-auto max-w-[190px] object-contain object-left"
                  />
                ) : (
                  <h1
                    className="mt-2 text-2xl leading-tight text-white"
                    style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
                  >
                    {s.title}
                  </h1>
                )}
                <p className="mt-3 text-sm leading-relaxed text-white/70">{s.line}</p>
                {s.price && (
                  <p className="mt-3 text-white">
                    <span className="text-[10px] uppercase tracking-[0.12em] text-white/55">
                      Starts at{" "}
                    </span>
                    <span className="font-semibold">{s.price}</span>{" "}
                    <span className="text-[10px] text-white/45">ex-showroom</span>
                  </p>
                )}
              </>
            )}
            <div className="mt-5 flex gap-3">
              <Link href={s.href} className="btn btn-primary flex-1 justify-center">
                Explore
              </Link>
              <Link href="/book-test-drive" className="btn btn-ghost-light flex-1 justify-center">
                Test drive
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* ---------- tabs ---------- */}
      <div className="relative z-20 grid grid-cols-3 gap-px border-t border-line-dark bg-ink lg:grid-cols-6">
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show ${s.title}`}
            aria-current={i === index}
            className={`group relative px-3 py-4 text-left text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors ${
              i === index ? "text-white" : "text-white/45 hover:text-brand-bright"
            }`}
          >
            {i === index && !paused && !reduced && (
              <span
                key={`bar-${index}`}
                className="absolute inset-x-0 top-0 h-[2px] origin-left bg-brand"
                style={{ animation: `barFill ${DURATION}ms linear forwards` }}
              />
            )}
            {i === index && (paused || reduced) && (
              <span className="absolute inset-x-0 top-0 h-[2px] bg-brand" />
            )}
            <span className="line-clamp-1">{s.title}</span>
          </button>
        ))}
      </div>

      <span className="sr-only" aria-live="polite">
        {slides[index].title}
      </span>
    </section>
  );
}
