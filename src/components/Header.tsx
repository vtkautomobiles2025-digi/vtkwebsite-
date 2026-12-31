"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { MODELS } from "@/lib/models";
import { SITE } from "@/lib/site";

import { HAS_OFFERS } from "@/lib/offers";

const NAV = [
  { label: "Models", href: "/models" },
  ...(HAS_OFFERS ? [{ label: "Offers", href: "/offers" }] : []),
  { label: "Service", href: "/service" },
  { label: "Showrooms", href: "/showrooms" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenu(true);
  };
  const closeMenu = (delay = 140) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenu(false), delay);
  };

  // close the dropdown whenever the route changes
  useEffect(() => {
    setMenu(false);
    setOpen(false);
  }, [pathname]);

  // Escape closes it
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-line bg-white/95 backdrop-blur-xl"
          : "border-b border-transparent bg-white"
      }`}
    >
      {/* utility strip */}
      <div className="hidden bg-ink text-white md:block">
        <div className="shell flex h-10 items-center justify-between text-[11px]">
          <p className="tracking-wide text-white/55">
            Authorised Citroën Dealer · Nungambakkam · Chitlapakkam
          </p>
          <div className="flex items-center gap-6">
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 transition-colors hover:text-white"
            >
              WhatsApp
            </a>
            <span className="h-3 w-px bg-white/20" />
            <a href={`tel:${SITE.phone}`} className="font-semibold text-white">
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <div className="shell flex h-20 items-center gap-6 md:h-24">
        <Link href="/" onClick={() => setOpen(false)} className="flex shrink-0 items-center gap-4">
          <Image
            src="/brand/citroen-black.png"
            alt="Citroën"
            width={120}
            height={99}
            priority
            className="h-10 w-auto md:h-11"
          />
          <span className="h-9 w-px bg-line md:h-10" />
          <Image
            src="/brand/vtk.png"
            alt="VTK Automobiles"
            width={468}
            height={290}
            priority
            className="h-10 w-auto md:h-11"
          />
        </Link>

        <nav className="ml-auto hidden items-center gap-1 lg:flex">
          {NAV.map((item) =>
            item.href === "/models" ? (
              <div
                key={item.href}
                onMouseEnter={openMenu}
                onMouseLeave={() => closeMenu()}
                onFocus={openMenu}
              >
                <Link
                  href={item.href}
                  aria-expanded={menu}
                  className={`flex items-center gap-1.5 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.1em] transition-colors hover:text-brand ${
                    menu ? "text-brand" : "text-ink-soft"
                  }`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {item.label}
                  <svg
                    width="9"
                    height="6"
                    viewBox="0 0 9 6"
                    fill="none"
                    className={`transition-transform duration-300 ${menu ? "rotate-180" : ""}`}
                    aria-hidden
                  >
                    <path d="M1 1.2 4.5 4.6 8 1.2" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </Link>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => closeMenu(0)}
                className="px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-soft transition-colors hover:text-brand"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:ml-6">
          <a
            href={`tel:${SITE.phone}`}
            className="hidden text-sm font-semibold text-ink sm:block md:hidden"
          >
            {SITE.phoneDisplay}
          </a>
          <Link href="/book-test-drive" className="btn btn-primary hidden !px-6 !py-3 !text-[11px] xl:inline-flex">
            Book a Test Drive
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center border border-line lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 block h-[1.5px] w-5 bg-ink transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 block h-[1.5px] w-5 bg-ink transition-opacity ${open ? "opacity-0" : "opacity-100"}`} />
              <span className={`absolute left-0 block h-[1.5px] w-5 bg-ink transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      {/* models dropdown — desktop */}
      <div
        onMouseEnter={openMenu}
        onMouseLeave={() => closeMenu()}
        className={`absolute inset-x-0 top-full hidden border-t border-line bg-white shadow-[0_24px_48px_-24px_rgb(0_0_0_/_0.18)] transition-all duration-300 lg:block ${
          menu
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="shell py-8">
          <div className="grid grid-cols-5 divide-x divide-line border border-line">
            {MODELS.map((m) => (
              <Link
                key={m.slug}
                href={`/models/${m.slug}`}
                onClick={() => setMenu(false)}
                className="group relative flex flex-col items-center px-4 py-6 transition-colors hover:bg-surface-alt"
                tabIndex={menu ? 0 : -1}
              >
                {m.badge && (
                  <span className="absolute left-3 top-3 bg-brand px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.12em] text-white">
                    {m.badge}
                  </span>
                )}
                <div className="flex h-[88px] w-full items-center justify-center">
                  <Image
                    src={m.cutout}
                    alt={m.fullName}
                    width={420}
                    height={250}
                    className="h-auto max-h-[88px] w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.07]"
                  />
                </div>
                <Image
                  src={m.nameplate.replace(".png", "-dark.png")}
                  alt=""
                  width={300}
                  height={85}
                  className="mt-4 h-auto max-h-5 w-auto max-w-[130px] object-contain"
                />
                <span className="mt-2.5 text-[11px] text-ink-muted">from {m.priceFrom}</span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-muted/70">
                  {m.bodyStyle}
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between">
            <p className="text-xs text-ink-muted">
              Five Citroëns, from ₹4.99 Lakh. Test drives at Nungambakkam and Chitlapakkam.
            </p>
            <div className="flex items-center gap-7">
              <Link
                href="/models"
                onClick={() => setMenu(false)}
                tabIndex={menu ? 0 : -1}
                className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:text-brand"
                style={{ fontFamily: "var(--font-display)" }}
              >
                All models &amp; prices →
              </Link>
              <Link
                href="/book-test-drive"
                onClick={() => setMenu(false)}
                tabIndex={menu ? 0 : -1}
                className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand transition-colors hover:text-brand-deep"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Book a test drive →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* mobile drawer */}
      <div
        className={`overflow-hidden bg-white lg:hidden ${open ? "max-h-[85vh] overflow-y-auto border-t border-line" : "max-h-0"} transition-[max-height] duration-500 ease-out`}
      >
        <div className="shell space-y-7 py-7">
          <div className="grid gap-2">
            {MODELS.map((m) => (
              <Link
                key={m.slug}
                href={`/models/${m.slug}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-line py-3.5"
              >
                <Image
                  src={m.nameplate.replace(".png", "-dark.png")}
                  alt={m.fullName}
                  width={300}
                  height={80}
                  className="h-6 w-auto"
                />
                <span className="text-xs text-ink-muted">{m.priceFrom}</span>
              </Link>
            ))}
          </div>
          <div className="grid gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-semibold uppercase tracking-wider text-ink-soft"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="grid gap-2 pb-2">
            <Link href="/book-test-drive" onClick={() => setOpen(false)} className="btn btn-primary w-full">
              Book a Test Drive
            </Link>
            <a href={`tel:${SITE.phone}`} className="btn btn-outline w-full">
              Call {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
