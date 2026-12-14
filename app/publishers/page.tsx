import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "For Publishers",
  description:
    "Monetize your traffic with quality campaigns, transparent reporting, and dedicated support from Techmobiads.",
};

const benefits = [
  {
    number: "01",
    title: "Quality campaigns",
    description:
      "Access carefully selected offers designed to match your audience and create long-term value.",
  },
  {
    number: "02",
    title: "Clear performance data",
    description:
      "Track conversions, revenue, and campaign activity with reporting that keeps every result easy to understand.",
  },
  {
    number: "03",
    title: "Dedicated support",
    description:
      "Work with a team that understands your traffic, responds quickly, and helps you make informed decisions.",
  },
];

const trafficTypes = [
  "Content and editorial",
  "Incentive and loyalty",
  "Social and community",
  "Native and programmatic",
  "Email and newsletter",
  "Mobile and app",
];

const steps = [
  {
    title: "Tell us about your traffic",
    description:
      "Share your audience, geographies, formats, and volumes so we can understand your opportunities.",
  },
  {
    title: "Find the right campaigns",
    description:
      "We match your inventory with relevant offers and help you plan a focused launch.",
  },
  {
    title: "Optimize and scale",
    description:
      "Use transparent reporting and practical insights to improve performance and grow responsibly.",
  },
];

export default function PublishersPage() {
  return (
    <div className="bg-white text-[#071342]">
      <section className="relative isolate overflow-hidden border-b border-slate-200 bg-[#f7f9fc]">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_82%_15%,rgba(2,35,120,0.12),transparent_34%),radial-gradient(circle_at_10%_85%,rgba(56,212,0,0.09),transparent_28%)]"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:px-10 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#022378]/10 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#022378] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#38D400]" />
              Publisher solutions
            </p>
            <h2 className="mt-6 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Turn your audience into{" "}
              <span className="text-[#022378]">sustainable growth.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              Monetize your traffic with relevant campaigns, transparent
              reporting, and a partner focused on long-term performance.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#022378] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#022378]/15 transition-all hover:-translate-y-0.5 hover:bg-[#01184F]"
              >
                Become a publisher
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-[#022378]/20 bg-white px-6 py-3.5 text-sm font-bold text-[#022378] transition-colors hover:border-[#022378]/40 hover:bg-[#f2f5fb]"
              >
                Talk to our team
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
                    Monthly performance
                  </p>
                  <p className="mt-2 text-3xl font-extrabold tracking-tight">
                    +32.8%
                  </p>
                </div>
                <span className="rounded-full bg-[#38D400]/10 px-3 py-1.5 text-xs font-bold text-[#247900]">
                  Growing
                </span>
              </div>

              <div className="mt-8 flex h-44 items-end gap-2 rounded-2xl bg-[#f7f9fc] p-5" aria-hidden="true">
                {[34, 48, 42, 61, 57, 72, 67, 84, 78, 92].map(
                  (height, index) => (
                    <span
                      key={index}
                      className={`flex-1 rounded-t-md ${
                        index === 9 ? "bg-[#38D400]" : "bg-[#022378]/20"
                      }`}
                      style={{ height: `${height}%` }}
                    />
                  )
                )}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-100 bg-[#f7f9fc] p-4">
                  <p className="text-xs text-slate-500">Conversions</p>
                  <p className="mt-1 text-lg font-bold">24.6K</p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-[#f7f9fc] p-4">
                  <p className="text-xs text-slate-500">Revenue</p>
                  <p className="mt-1 text-lg font-bold">$84.2K</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
            Built for publishers
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            More value from every visit.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            We combine campaign quality, useful data, and responsive support so
            you can grow revenue without losing sight of your audience.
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
              Traffic we support
            </p>
            <h2 className="mt-4 max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              The right campaign for your audience.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
              Whether you reach users through content, communities, apps, or
              email, we help you find campaigns that fit your traffic and
              standards.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {trafficTypes.map((trafficType) => (
              <div
                key={trafficType}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4"
              >
                <span
                  aria-hidden="true"
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#38D400] text-xs font-bold text-[#071342]"
                >
                  ✓
                </span>
                <span className="text-sm font-semibold">{trafficType}</span>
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
            From signup to scalable revenue.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.title} className="relative rounded-2xl border border-slate-200 p-7">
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
                Your traffic deserves better opportunities.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                Join Techmobiads and build a monetization strategy around quality,
                clarity, and performance.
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
