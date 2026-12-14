import Link from "next/link";

export default function GrowthCtaSection() {
  return (
    <section
      aria-labelledby="growth-cta-heading"
      className="relative isolate overflow-hidden bg-[#f5f7ff] py-16 text-[#071342] sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(2,35,120,0.12),transparent_68%)]"
      />
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-[#022378]/10 bg-white/80 px-6 py-8 shadow-[0_20px_60px_rgba(7,19,66,0.08)] backdrop-blur-sm sm:px-10 sm:py-10 lg:flex-row lg:items-center lg:px-14">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#022378]">
              Let&apos;s grow together
            </p>
            <h2
              id="growth-cta-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              Ready to build your next growth story?
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Talk with our team about performance campaigns built around your
              goals.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#022378] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#022378]/15 transition-colors hover:bg-[#01184F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#022378]"
          >
            Talk to our team
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4"
            >
              <path
                d="M5 12h14m-6-6 6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
