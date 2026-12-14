import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Performance marketing solutions shaped around the goals and customer journeys of your industry.",
};

const industries = [
  {
    number: "01",
    title: "Finance & fintech",
    description:
      "Acquire qualified customers for banking, payments, lending, and financial technology products.",
    services: "Lead generation · CPA · App growth",
  },
  {
    number: "02",
    title: "E-commerce & retail",
    description:
      "Turn intent into purchases through content, comparison, coupon, and influencer partnerships.",
    services: "CPS · Affiliate · Retargeting",
  },
  {
    number: "03",
    title: "Technology & SaaS",
    description:
      "Build a predictable pipeline for software products with targeted leads and measurable acquisition.",
    services: "CPL · B2B lead generation",
  },
  {
    number: "04",
    title: "Mobile apps",
    description:
      "Grow installs and meaningful in-app activity across relevant global traffic sources.",
    services: "CPI · CPA · In-app events",
  },
  {
    number: "05",
    title: "Education & training",
    description:
      "Reach learners and professionals ready to explore courses, certifications, and development programs.",
    services: "Lead generation · Enrollment",
  },
  {
    number: "06",
    title: "Lifestyle & services",
    description:
      "Connect service-led brands with audiences through focused campaigns and high-intent placements.",
    services: "CPL · CPA · Affiliate",
  },
];

export default function IndustriesPage() {
  return (
    <div className="bg-white text-[#071342]">
      <section className="border-b border-slate-200 bg-[#f7f9fc]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_0.75fr] lg:items-end lg:px-10 lg:py-24">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
              Industry expertise
            </p>
            <h2 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Solutions shaped around{" "}
              <span className="text-[#022378]">your market.</span>
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            Every category has a different customer journey. We build campaigns
            around the context, intent, and outcomes that matter in yours.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
            Where we work
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Focused expertise across growth categories.
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <article
              key={industry.title}
              className="group flex min-h-80 flex-col rounded-2xl border border-slate-200 p-6 transition-all hover:-translate-y-1 hover:border-[#022378]/20 hover:shadow-[0_18px_45px_rgba(7,19,66,0.10)] sm:p-8"
            >
              <span className="text-xs font-bold tracking-[0.18em] text-[#38A900]">
                {industry.number}
              </span>
              <h3 className="mt-8 text-xl font-bold tracking-tight">
                {industry.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {industry.description}
              </p>
              <p className="mt-auto pt-7 text-xs font-semibold text-[#022378]">
                {industry.services}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#071342] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-10 lg:py-24">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#38D400]">
              A tailored approach
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Your industry is unique. Your strategy should be too.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Audience and market analysis",
              "Channel and offer selection",
              "Transparent tracking",
              "Continuous optimization",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4"
              >
                <span className="h-2 w-2 rounded-full bg-[#38D400]" />
                <span className="text-sm font-semibold">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#f2f5fb] px-7 py-10 sm:px-10 lg:px-14 lg:py-14">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
                Need a custom strategy?
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
                Let&apos;s explore what works for your industry.
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#022378] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#01184F] hover:shadow-lg"
            >
              Talk to our team
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
