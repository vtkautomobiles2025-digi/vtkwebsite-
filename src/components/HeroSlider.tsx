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
  position?: string;
};

const DURATION = 6500;

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = useCallback(
    (n: number) => setIndex(((n % slides.length) + slides.length) % slides.length),
    [slides.length]
  );

  useEffect(() => {
    if (paused) return;
    timer.current = setTimeout(() => go(index + 1), DURATION);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [index, paused, go]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  const active = slides[index];

  return (
    <section
      className="relative w-full bg-surface-warm"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Citroën range"
    >
      {/* photo stage */}
      <div className="relative h-[54vh] min-h-[320px] w-full overflow-hidden lg:h-[86vh] lg:min-h-[620px]">
        {slides.map((s, i) => (
          <div
            key={s.title}
            className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={i !== index}
          >
            <Image
              src={s.image}
              alt={s.title}
              fill
              priority={i === 0}
              sizes="100vw"
              style={{ objectPosition: s.position ?? "62% 50%" }}
              className={`object-cover ${i === index ? "kenburns" : ""}`}
            />
          </div>
        ))}

        {/* soft white falloff so the panel sits into the photo rather than on top of it */}
        <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(100deg, #fff 0%, rgba(255,255,255,0.97) 28%, rgba(255,255,255,0.80) 44%, rgba(255,255,255,0.28) 64%, rgba(255,255,255,0) 82%)",
        }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-surface-warm to-transparent" />

        {/* copy panel — desktop, floated over the photo */}
        <div className="absolute inset-y-0 left-0 hidden items-center lg:flex">
          <div className="shell">
            <div key={index} className="slide-up max-w-xl">
              <p className="eyebrow text-brand">Authorised Citroën Dealer · Chennai</p>

              {active.nameplate ? (
                <div className="mt-7">
                  <Image
                    src={active.nameplate.replace(".png", "-dark.png")}
                    alt={active.title}
                    width={560}
                    height={170}
                    priority={index === 0}
                    className="h-auto max-h-16 w-auto max-w-[420px] object-contain object-left xl:max-h-20 xl:max-w-[520px]"
                  />
                </div>
              ) : (
                <h1 className="display mt-7 text-ink text-[clamp(2.4rem,5vw,4.5rem)]">
                  {active.title}
                </h1>
              )}

              <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">{active.line}</p>

              {active.price && (
                <p className="num mt-7 text-3xl text-ink">
                  from {active.price}
                  <span className="ml-2 font-sans text-[11px] font-normal tracking-normal text-ink-soft">
                    ex-showroom
                  </span>
                </p>
              )}

              <div className="mt-9 flex flex-wrap gap-3">
                <Link href={active.href} className="btn btn-primary">
                  Explore
                </Link>
                <Link href="/book-test-drive" className="btn btn-outline">
                  Book a test drive
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* copy panel — mobile, below the photo */}
      <div className="bg-surface-warm px-5 pb-10 pt-8 lg:hidden">
        <div key={`m-${index}`} className="slide-up">
          <p className="eyebrow text-brand">Authorised Citroën Dealer · Chennai</p>
          {active.nameplate ? (
            <Image
              src={active.nameplate.replace(".png", "-dark.png")}
              alt={active.title}
              width={460}
              height={140}
              className="mt-5 h-auto max-h-11 w-auto max-w-[260px] object-contain object-left sm:max-h-14 sm:max-w-[320px]"
            />
          ) : (
            <h1 className="display mt-5 text-3xl text-ink sm:text-4xl">{active.title}</h1>
          )}
          <p className="mt-4 text-base leading-relaxed text-ink-soft">{active.line}</p>
          {active.price && (
            <p className="num mt-5 text-2xl text-ink">
              from {active.price}
              <span className="ml-2 font-sans text-[11px] font-normal tracking-normal text-ink-muted">
                ex-showroom
              </span>
            </p>
          )}
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={active.href} className="btn btn-primary !px-7 !py-4">
              Explore
            </Link>
            <Link href="/book-test-drive" className="btn btn-outline !px-7 !py-4">
              Test drive
            </Link>
          </div>
        </div>
      </div>

      {/* model tabs */}
      <div className="border-t border-line bg-white">
        <div className="shell">
          <div className="flex items-stretch gap-2 overflow-x-auto md:gap-3">
            {slides.map((s, i) => (
              <button
                key={s.title}
                onClick={() => go(i)}
                className="group min-w-[88px] flex-1 pb-4 pt-3 text-left"
                aria-label={`Show ${s.title}`}
                aria-current={i === index}
              >
                <span className="block h-[2px] w-full overflow-hidden bg-line">
                  <span
                    className="block h-full origin-left bg-brand"
                    style={
                      i === index
                        ? {
                            animation: paused ? "none" : `barFill ${DURATION}ms linear forwards`,
                            transform: paused ? "scaleX(1)" : undefined,
                          }
                        : { transform: "scaleX(0)" }
                    }
                  />
                </span>
                <span
                  className={`mt-3 block whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    i === index ? "text-ink" : "text-ink-muted group-hover:text-ink-soft"
                  }`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {s.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
