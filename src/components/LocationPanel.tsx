import Image from "next/image";
import type { Showroom } from "@/lib/showrooms";

/**
 * Shown in place of a photo for locations we deliberately don't picture
 * (currently the Kattupakkam workshop). Designed to read as intentional
 * rather than as a missing image.
 */
export default function LocationPanel({
  s,
  ratio = "aspect-[16/9]",
  className = "",
}: {
  s: Showroom;
  ratio?: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-ink ${ratio} ${className}`}>
      {/* decorative chevrons */}
      <svg
        className="pointer-events-none absolute -right-8 top-1/2 h-[150%] w-auto -translate-y-1/2 opacity-[0.07]"
        viewBox="0 0 120 400"
        fill="none"
        aria-hidden
      >
        <path d="M10 0 70 200 10 400M50 0 110 200 50 400" stroke="#fff" strokeWidth="14" />
      </svg>
      <span className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-[60px]" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-8 text-center">
        <Image
          src="/brand/citroen-white.png"
          alt=""
          width={120}
          height={99}
          className="h-9 w-auto opacity-80"
        />
        <p
          className="text-xl text-white"
          style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
        >
          {s.shortName}
        </p>
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-bright">
          {s.type}
        </p>
      </div>
      <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent" />
    </div>
  );
}
