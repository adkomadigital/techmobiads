import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "For Advertisers",
  description:
    "Scale customer acquisition with transparent, performance-led campaigns from Techmobiads.",
};

const benefits = [
  {
    number: "01",
    title: "Audience precision",
    description:
      "Reach relevant users through traffic sources selected around your market, objective, and customer profile.",
  },
  {
    number: "02",
    title: "Performance visibility",
    description:
      "Understand what is driving results with clear reporting across traffic, conversions, cost, and campaign progress.",
  },
  {
    number: "03",
    title: "Continuous optimization",
    description:
      "Test, learn, and improve campaigns with a team focused on stronger outcomes and responsible scaling.",
  },
];

const campaignTypes = [
  "Customer acquisition",
  "Lead generation",
  "App growth",
  "E-commerce sales",
  "Brand reach",
  "Market expansion",
];

const steps = [
  {
    title: "Define your goal",
    description:
      "We align on your audience, target action, markets, budget, and the outcome that matters most.",
  },
  {
    title: "Build your campaign",
    description:
      "Our team shapes the offer, traffic mix, tracking, and launch plan around your growth strategy.",
  },
  {
    title: "Measure and scale",
    description:
      "Use performance insights to improve delivery, refine your approach, and expand what works.",
  },
];

export default function AdvertisersPage() {
  return (
    <div className="bg-white text-[#071342]">
      <section className="relative isolate overflow-hidden border-b border-slate-200 bg-[#f7f9fc]">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_82%_18%,rgba(2,35,120,0.14),transparent_34%),radial-gradient(circle_at_10%_82%,rgba(56,212,0,0.09),transparent_28%)]"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:px-10 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#022378]/10 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#022378] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#38D400]" />
              Advertiser solutions
            </p>
            <h2 className="mt-6 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Acquire customers with{" "}
              <span className="text-[#022378]">measurable momentum.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              Launch focused campaigns across quality traffic, turn data into
              decisions, and scale growth with a partner built for performance.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#022378] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#022378]/15 transition-all hover:-translate-y-0.5 hover:bg-[#01184F]"
              >
                Launch a campaign
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-[#022378]/20 bg-white px-6 py-3.5 text-sm font-bold text-[#022378] transition-colors hover:border-[#022378]/40 hover:bg-[#f2f5fb]"
              >
                Discuss your goals
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:mx-0 lg:ml-auto">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2rem] bg-[#022378]/5 blur-xl"
            />
            <div className="relative rounded-3xl border border-white bg-white p-6 shadow-[0_24px_70px_rgba(7,19,66,0.12)] sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                    Campaign overview
                  </p>
                  <p className="mt-2 text-3xl font-extrabold tracking-tight">
                    4.8x
                  </p>
                </div>
                <span className="rounded-full bg-[#38D400]/10 px-3 py-1.5 text-xs font-bold text-[#247900]">
                  On track
                </span>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {[
                  ["Spend", "$48K"],
                  ["Leads", "12.4K"],
                  ["CPA", "$3.87"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-slate-100 bg-[#f7f9fc] p-3 sm:p-4"
                  >
                    <p className="text-[10px] uppercase tracking-wider text-slate-500 sm:text-xs">
                      {label}
                    </p>
                    <p className="mt-1 text-sm font-bold sm:text-lg">{value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-slate-100 bg-[#f7f9fc] p-5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-500">Conversion progress</span>
                  <span className="text-[#022378]">78%</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#022378]/10">
                  <div className="h-full w-[78%] rounded-full bg-[#38D400]" />
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                  <div>
                    <p className="text-xs text-slate-500">Best source</p>
                    <p className="mt-1 text-sm font-bold">Native content</p>
                  </div>
                  <span className="text-sm font-bold text-[#247900]">+24.6%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
            Built for advertisers
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Better signals. Smarter growth.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            We help you move from campaign setup to confident scaling with
            focused strategy, quality traffic, and reporting that keeps every
            decision grounded in evidence.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <article
              key={benefit.number}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#022378]/20 hover:shadow-[0_16px_40px_rgba(7,19,66,0.09)] sm:p-8"
            >
              <span className="text-xs font-bold tracking-[0.18em] text-[#38A900]">
                {benefit.number}
              </span>
              <h3 className="mt-8 text-xl font-bold tracking-tight">
                {benefit.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#071342] text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 lg:py-24">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#38D400]">
              Campaign opportunities
            </p>
            <h2 className="mt-4 max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              A growth strategy built around your objective.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
              Whether you need qualified leads, app installs, or direct sales,
              we shape each campaign around the action that creates real value
              for your business.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {campaignTypes.map((campaignType) => (
              <div
                key={campaignType}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4"
              >
                <span
                  aria-hidden="true"
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#38D400] text-xs font-bold text-[#071342]"
                >
                  ✓
                </span>
                <span className="text-sm font-semibold">{campaignType}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            From brief to scalable performance.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="relative rounded-2xl border border-slate-200 p-7"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#022378] text-sm font-bold text-white">
                {index + 1}
              </span>
              <h3 className="mt-6 text-lg font-bold">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#f2f5fb]">
          <div className="flex flex-col items-start justify-between gap-8 px-7 py-10 sm:px-10 lg:flex-row lg:items-center lg:px-14 lg:py-14">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
                Start growing
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
                Turn your next campaign into measurable growth.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                Tell us what you want to achieve and we&apos;ll help build the
                right path to performance.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#022378] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#01184F] hover:shadow-lg"
            >
              Send an inquiry
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
