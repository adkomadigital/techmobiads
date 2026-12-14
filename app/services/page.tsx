import type { Metadata } from "next";
import Link from "next/link";
import services from "@/app/_data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore performance marketing services for advertisers and publishers, from affiliate acquisition to tracking and optimization.",
};

const processSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We align on your audience, goals, markets, and the outcomes that matter.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We shape the traffic mix, campaign structure, and measurement approach.",
  },
  {
    number: "03",
    title: "Launch",
    description:
      "Campaigns go live with the right tracking, controls, and partner support.",
  },
  {
    number: "04",
    title: "Optimize",
    description:
      "We refine delivery and scale the opportunities that create lasting value.",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-white text-[#071342]">
      <section className="relative isolate overflow-hidden border-b border-slate-200 bg-[#f7f9fc]">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_82%_16%,rgba(2,35,120,0.13),transparent_34%),radial-gradient(circle_at_12%_88%,rgba(56,212,0,0.08),transparent_28%)]"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:px-10 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#022378]/10 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#022378] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#38D400]" />
              Performance solutions
            </p>
            <h2 className="mt-6 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Strategy, traffic, and{" "}
              <span className="text-[#022378]">results—connected.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              Flexible performance marketing services built to help advertisers
              grow and publishers monetize with clarity.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#service-directory"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#022378] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#022378]/15 transition-all hover:-translate-y-0.5 hover:bg-[#01184F]"
              >
                Explore our services
                <span aria-hidden="true">↓</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-[#022378]/20 bg-white px-6 py-3.5 text-sm font-bold text-[#022378] transition-colors hover:border-[#022378]/40 hover:bg-[#f2f5fb]"
              >
                Plan a campaign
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
                    Campaign health
                  </p>
                  <p className="mt-2 text-3xl font-extrabold tracking-tight">
                    Optimized
                  </p>
                </div>
                <span className="rounded-full bg-[#38D400]/10 px-3 py-1.5 text-xs font-bold text-[#247900]">
                  Live
                </span>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {[
                  ["Traffic", "Quality-led"],
                  ["Tracking", "Real-time"],
                  ["Reporting", "Transparent"],
                  ["Support", "Dedicated"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-slate-100 bg-[#f7f9fc] p-4"
                  >
                    <p className="text-xs text-slate-500">{label}</p>
                    <p className="mt-1 text-sm font-bold">{value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-slate-100 bg-[#f7f9fc] p-5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-500">Optimization progress</span>
                  <span className="text-[#022378]">86%</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#022378]/10">
                  <div className="h-full w-[86%] rounded-full bg-[#38D400]" />
                </div>
                <p className="mt-4 text-xs leading-5 text-slate-500">
                  Continually improving campaign delivery, conversion, and
                  partner value.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="service-directory"
        aria-labelledby="service-directory-heading"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
              Our capabilities
            </p>
            <h2
              id="service-directory-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              One partner. Six growth solutions.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Choose a focused service or combine capabilities into a complete
              performance strategy.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#022378] hover:text-[#01184F]"
          >
            Not sure where to start?
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.slug}
              id={service.slug}
              className="group scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#022378]/25 hover:shadow-[0_18px_45px_rgba(7,19,66,0.10)] sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex rounded-md bg-[#022378]/5 px-2.5 py-1 text-xs font-semibold text-[#022378]">
                  {service.tag}
                </span>
                <span className="text-xs font-bold tracking-[0.16em] text-slate-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-8 text-xl font-bold tracking-tight">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {service.description}
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#022378] transition-colors group-hover:text-[#01184F]"
              >
                Discuss this service
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#071342] text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#38D400]">
              How we work
            </p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              A clear path from idea to impact.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-300">
              Every engagement follows a focused process, with transparent
              decisions and continuous improvement at every stage.
            </p>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <article key={step.number} className="bg-[#071342] p-6 sm:p-7">
                <span className="text-xs font-bold tracking-[0.18em] text-[#38D400]">
                  {step.number}
                </span>
                <h3 className="mt-7 text-lg font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#f2f5fb]">
          <div className="flex flex-col items-start justify-between gap-8 px-7 py-10 sm:px-10 lg:flex-row lg:items-center lg:px-14 lg:py-14">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
                Let&apos;s build your plan
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
                The right mix of services for your next growth stage.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                Tell us where you want to grow and our team will help shape a
                focused, measurable approach.
              </p>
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
