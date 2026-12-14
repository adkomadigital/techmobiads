import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl text-center">
        <p className="inline-flex items-center rounded-full bg-[#022378]/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#022378]">
          404 &bull; Page Not Found
        </p>

        <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          We couldn&apos;t find that page
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-600">
          The page you are looking for may have been moved, renamed, or
          doesn&apos;t exist. Let&apos;s get you back on track.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="w-full rounded-lg bg-[#022378] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#01184F] sm:w-auto"
          >
            Back to Home
          </Link>
          <Link
            href="/services"
            className="w-full rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 sm:w-auto"
          >
            Explore Services
          </Link>
          <Link
            href="/contact"
            className="w-full rounded-lg px-5 py-3 text-sm font-semibold text-[#022378] transition-colors hover:bg-[#022378]/5 sm:w-auto"
          >
            Contact Us &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
