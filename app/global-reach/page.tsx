import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Global Reach",
  description:
    "Connect with audiences across high-growth markets through a trusted global performance marketing network.",
};

const regions = [
  {
    name: "North America",
    markets: "United States · Canada",
    description:
      "High-volume acquisition programs shaped around mature audiences and competitive categories.",
  },
  {
    name: "Europe",
    markets: "UK · DACH · Nordics · Southern Europe",
    description:
      "Localized campaign strategies that balance market nuance, compliance, and scalable growth.",
  },
  {
    name: "Asia Pacific",
    markets: "India · Southeast Asia · ANZ",
    description:
      "Fast-growing digital audiences reached through relevant mobile, content, and app traffic.",
  },
  {
    name: "Middle East & Africa",
    markets: "GCC · Levant · Africa",
    description:
      "Emerging-market opportunities supported by regional insight and adaptable campaign delivery.",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Local market insight",
    description:
      "Understand audience behavior, category demand, and the channels that resonate in each market.",
  },
  {
    number: "02",
    title: "Cross-border delivery",
    description:
      "Coordinate traffic, creative, tracking, and optimization across multiple regions from one partner.",
  },
  {
    number: "03",
    title: "Flexible scaling",
    description:
      "Start in priority markets, learn from clear performance signals, and expand with confidence.",
  },
];

const markets = [
  "Finance",
  "Technology",
  "E-commerce",
  "Mobile apps",
  "Education",
  "Lifestyle",
];

export default function GlobalReachPage() {
  return (
    <div className="bg-white text-[#071342]">
      <section className="relative isolate overflow-hidden border-b border-slate-200 bg-[#f7f9fc]">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_20%,rgba(2,35,120,0.14),transparent_36%),radial-gradient(circle_at_8%_90%,rgba(56,212,0,0.09),transparent_28%)]"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_0.95fr] lg:px-10 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#022378]/10 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#022378] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#38D400]" />
              Worldwide network
            </p>
            <h2 className="mt-6 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Grow beyond borders with{" "}
              <span className="text-[#022378]">local intelligence.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              Connect your brand or traffic to high-growth markets through one
              trusted performance network.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/advertisers"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#022378] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#022378]/15 transition-all hover:-translate-y-0.5 hover:bg-[#01184F]"
              >
                Explore advertiser solutions
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/publishers"
                className="inline-flex items-center justify-center rounded-xl border border-[#022378]/20 bg-white px-6 py-3.5 text-sm font-bold text-[#022378] transition-colors hover:border-[#022378]/40 hover:bg-[#f2f5fb]"
              >
                Explore publisher solutions
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div
              aria-hidden="true"
              className="absolute inset-8 rounded-full bg-[#022378]/10 blur-3xl"
            />
            <div className="relative overflow-hidden rounded-3xl border border-white bg-[#071342] p-6 shadow-[0_24px_70px_rgba(7,19,66,0.18)] sm:p-8">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-300">
                  Global network
                </p>
                <span className="flex items-center gap-2 text-xs font-semibold text-[#38D400]">
                  <span className="h-2 w-2 rounded-full bg-[#38D400]" />
                  Connected
                </span>
              </div>

              <svg
                aria-label="Abstract map showing a connected global network"
                role="img"
                viewBox="0 0 720 390"
                className="mt-5 h-auto w-full"
              >
                <g fill="#ffffff" opacity="0.09">
                  <path d="M82 118l28-34 65-15 32 20 42-7 22 30-23 21-30 2-18 28-48 17-39-20-27-10z" />
                  <path d="M223 194l33 7 25 35-10 56-22 55-24-14-12-53-19-37z" />
                  <path d="M329 91l42-26 45 9 24-9 48 20 28-4 45 25 83 11 25 34-25 16-50-10-27 21-52-2-23 27-43-16-30 9-31-24-48-10-22-26z" />
                  <path d="M410 188l39 9 26 27 17 67-26 49-35-12-15-44-29-43z" />
                  <path d="M579 275l40-14 42 20 18 35-31 20-54-12-20-25z" />
                </g>
                <g fill="none" stroke="#7287ff" strokeWidth="2" opacity="0.6">
                  <path d="M154 139C230 72 310 93 372 136S506 198 604 161" />
                  <path d="M154 139C259 238 403 251 585 300" />
                  <path d="M372 136C437 106 514 108 604 161" />
                  <path d="M372 136C367 210 454 263 585 300" />
                </g>
                {[
                  [154, 139],
                  [372, 136],
                  [604, 161],
                  [585, 300],
                  [237, 231],
                  [466, 240],
                ].map(([x, y], index) => (
                  <g key={index}>
                    <circle
                      cx={x}
                      cy={y}
                      r="13"
                      fill="#38D400"
                      opacity="0.16"
                    />
                    <circle cx={x} cy={y} r="5" fill="#38D400" />
                  </g>
                ))}
              </svg>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {["Americas", "Europe", "APAC", "MEA"].map((region) => (
                  <div
                    key={region}
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-center text-xs font-semibold text-slate-200"
                  >
                    {region}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
            Regional expertise
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Global reach. Regional relevance.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            We bring market context to every campaign so your strategy feels
            relevant wherever it launches.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {regions.map((region, index) => (
            <article
              key={region.name}
              className="group rounded-2xl border border-slate-200 p-6 transition-all hover:-translate-y-1 hover:border-[#022378]/20 hover:shadow-[0_16px_40px_rgba(7,19,66,0.09)] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#38A900]">
                    {region.markets}
                  </p>
                  <h3 className="mt-3 text-xl font-bold">{region.name}</h3>
                </div>
                <span className="text-xs font-bold tracking-[0.16em] text-slate-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                {region.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#071342] text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#38D400]">
                Built for expansion
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                One network, many paths to growth.
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-300">
                Build an international strategy without losing sight of the
                details that make each market perform.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {capabilities.map((capability) => (
                <article
                  key={capability.number}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
                >
                  <span className="text-xs font-bold tracking-[0.18em] text-[#38D400]">
                    {capability.number}
                  </span>
                  <h3 className="mt-7 text-lg font-bold">{capability.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {capability.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
              Industries we serve
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Performance for ambitious categories.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Our approach adapts to the customer journey, acquisition goal,
              and market conditions behind each opportunity.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {markets.map((market) => (
              <div
                key={market}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#f7f9fc] px-5 py-4"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#38D400]"
                />
                <span className="text-sm font-semibold">{market}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#f2f5fb]">
          <div className="flex flex-col items-start justify-between gap-8 px-7 py-10 sm:px-10 lg:flex-row lg:items-center lg:px-14 lg:py-14">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
                Ready to expand?
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
                Take your next growth market seriously.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                Tell us your priority regions and we&apos;ll help build a focused
                path to measurable growth.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#022378] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#01184F] hover:shadow-lg"
            >
              Discuss global growth
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
