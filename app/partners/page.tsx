import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "Build lasting growth through transparent, performance-led partnerships with Techmobiads.",
};

const partnerTypes = [
  {
    label: "For brands",
    title: "Turn ambitious goals into measurable growth.",
    description:
      "Connect with relevant traffic sources and build campaigns around acquisition, revenue, and long-term customer value.",
    href: "/advertisers",
    linkLabel: "Explore advertiser solutions",
  },
  {
    label: "For publishers",
    title: "Monetize your audience with quality campaigns.",
    description:
      "Access relevant offers, clear reporting, and responsive support designed to create sustainable partner value.",
    href: "/publishers",
    linkLabel: "Explore publisher solutions",
  },
];

const principles = [
  {
    number: "01",
    title: "Clarity",
    description:
      "Shared goals, transparent data, and direct communication keep every partnership easy to understand.",
  },
  {
    number: "02",
    title: "Quality",
    description:
      "We prioritize relevant offers, suitable traffic, and campaigns designed for lasting results.",
  },
  {
    number: "03",
    title: "Momentum",
    description:
      "Regular insight and thoughtful optimization turn early learning into sustainable progress.",
  },
];

export default function PartnersPage() {
  return (
    <div className="bg-white text-[#071342]">
      <section className="border-b border-slate-200 bg-[#f7f9fc]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_0.75fr] lg:items-end lg:px-10 lg:py-24">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
              Stronger together
            </p>
            <h2 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Partnerships built for{" "}
              <span className="text-[#022378]">shared progress.</span>
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            We connect ambitious brands and quality publishers through
            transparent collaboration, useful insight, and a shared commitment
            to performance.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="grid gap-5 lg:grid-cols-2">
          {partnerTypes.map((partner) => (
            <article
              key={partner.label}
              className="flex min-h-96 flex-col rounded-3xl border border-slate-200 bg-[#f7f9fc] p-7 sm:p-10"
            >
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#38A900]">
                {partner.label}
              </p>
              <h2 className="mt-8 max-w-md text-3xl font-extrabold tracking-tight">
                {partner.title}
              </h2>
              <p className="mt-5 max-w-lg text-base leading-7 text-slate-600">
                {partner.description}
              </p>
              <Link
                href={partner.href}
                className="mt-auto inline-flex w-fit items-center gap-2 pt-8 text-sm font-bold text-[#022378] hover:text-[#01184F]"
              >
                {partner.linkLabel}
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#071342] text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#38D400]">
              Our partnership approach
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              The foundations of a lasting relationship.
            </h2>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
            {principles.map((principle) => (
              <article key={principle.number} className="bg-[#071342] p-7 sm:p-8">
                <span className="text-xs font-bold tracking-[0.18em] text-[#38D400]">
                  {principle.number}
                </span>
                <h3 className="mt-8 text-xl font-bold">{principle.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#f2f5fb] px-7 py-10 sm:px-10 lg:px-14 lg:py-14">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
                Let&apos;s work together
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
                Bring your ambition. We&apos;ll bring the partnership.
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
        </div>
      </section>
    </div>
  );
}
