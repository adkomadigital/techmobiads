
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Techmobiads, a global performance marketing network built for transparent, measurable growth.",
};

const principles = [
  {
    number: "01",
    title: "Partnership first",
    description:
      "We build long-term relationships around honest communication and shared goals.",
  },
  {
    number: "02",
    title: "Performance by design",
    description:
      "Every campaign is shaped by real signals, clear reporting, and continuous optimization.",
  },
  {
    number: "03",
    title: "Global perspective",
    description:
      "Local insight and worldwide reach help brands and publishers grow with confidence.",
  },
];

const values = [
  "Transparent reporting",
  "Quality-led partnerships",
  "Smart, agile optimization",
  "People-first collaboration",
];

export default function AboutPage() {
  return (
    <div className="bg-white text-[#071342]">
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
              Who we are
            </p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Growth that makes sense for everyone.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-slate-600 sm:text-lg">
            <p>
              Techmobiads is a global performance marketing network connecting
              ambitious advertisers with quality publishers. We make
              collaboration simpler, campaigns more accountable, and growth
              easier to understand.
            </p>
            <p>
              From strategy and traffic sourcing to optimization and reporting,
              our team brings the right people, technology, and market insight
              together around one clear goal: outcomes that create lasting
              value.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 sm:grid-cols-3 lg:mt-20">
          {principles.map((principle) => (
            <article
              key={principle.number}
              className="bg-[#F8FAFD] p-7 sm:p-8 lg:p-10"
            >
              <span className="text-xs font-bold tracking-[0.18em] text-[#38A900]">
                {principle.number}
              </span>
              <h3 className="mt-8 text-xl font-bold tracking-tight">
                {principle.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#071342] text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-24">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#38D400]">
              How we work
            </p>
            <h2 className="mt-4 max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              Clear thinking. Better decisions. Measurable momentum.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300">
              We keep the process focused: understand the opportunity, build
              the right path, and improve it with evidence. No noise, no hidden
              complexity—just a partnership that moves forward.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {values.map((value) => (
              <div
                key={value}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4"
              >
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#38D400] text-sm font-bold text-[#071342]"
                >
                  ✓
                </span>
                <span className="font-semibold">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-[#F2F5FB] px-7 py-10 sm:px-10 lg:flex-row lg:items-end lg:px-14 lg:py-14">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
              Let&apos;s grow together
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
              Bring us your ambition. We&apos;ll bring the momentum.
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#022378] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#01184F] hover:shadow-lg"
          >
            Start a conversation
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}