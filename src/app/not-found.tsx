import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow text-brand">404</p>
      <h1 className="display mt-4 text-4xl md:text-5xl">This page took a wrong turn</h1>
      <p className="mt-4 max-w-md text-ink-muted">
        The page you were looking for does not exist. Let us get you back on the road.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Back to home
        </Link>
        <Link href="/models" className="btn btn-outline">
          Browse the range
        </Link>
      </div>
    </div>
  );
}
