import Link from "next/link";
import HeroSection from "@/app/_components/HeroSection";
import HomeHeroAnimation from "@/app/_components/HomeHeroAnimation";

const heroMetrics = [
  {
    value: "100K+",
    label: "Active Publishers",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="10" r="4" />
        <path d="M4 27v-2a8 8 0 0 1 16 0v2H4Z" />
        <path d="M21 7a4 4 0 0 1 0 7.8M24 19a7 7 0 0 1 4 6v2h-4" />
      </svg>
    ),
  },
  {
    value: "500+",
    label: "Live Campaigns",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="m16 3 12 6-12 6L4 9l12-6Z" />
        <path d="m4 16 12 6 12-6M4 23l12 6 12-6" />
      </svg>
    ),
  },
  {
    value: "50+",
    label: "Countries Covered",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="16" cy="16" r="13" />
        <path d="M3 16h26M16 3a21 21 0 0 1 0 26M16 3a21 21 0 0 0 0 26" />
      </svg>
    ),
  },
  {
    value: "99.9%",
    label: "Platform Uptime",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M4 27h25M7 25V17h5v8M16 25V11h5v14M25 25V5h5v20" />
      </svg>
    ),
  },
];

export default function HomeHeroSection() {
  return (
    <HeroSection
      className="home-hero z-20 items-center pt-24 pb-12 sm:py-20"
    >
      <HomeHeroAnimation />
      <div className="relative z-10 mx-auto grid w-full max-w-[1366px] items-center gap-8 px-4 sm:px-8 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] xl:gap-10 lg:px-12">
        <div className="max-w-[900px] text-left" data-hero-content>
          <h1
            className="text-3xl leading-[1.08] font-extrabold tracking-tight text-[#071342] sm:text-5xl lg:text-[52px] xl:text-[49px]"
          >
            <span className="block xl:whitespace-nowrap">Drive Measurable Growth for</span>
            <span className="mt-1 block text-[#022378]">
              Advertisers &amp; Publishers
            </span>
          </h1>

          <p
            className="mt-5 max-w-[650px] text-sm leading-6 font-medium text-[#071342] sm:mt-7 sm:text-lg sm:leading-7"
          >
            A results-driven performance marketing platform that connects
            global advertisers with high-quality publishers, delivering
            scalable traffic, qualified leads, and higher ROI across multiple
            digital channels.
          </p>

          <div
            data-hero-cta
            className="mt-6 flex flex-col items-start gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-6"
          >
            <Link
              href="https://techmobiads.trackier.io/"
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#022378] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(2,35,120,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#01184F] hover:shadow-lg sm:w-auto"
            >
              <span>Start as an Advertiser</span>
              <span className="h-2 w-2 rounded-full bg-[#39CC00]" />
            </Link>
            <Link
              href="https://techmobiads.trackier.io/"
              className="inline-flex min-h-14 w-full items-center justify-center rounded-xl border border-white/80 bg-white/75 px-7 py-3.5 text-sm font-bold text-[#071342] shadow-[0_12px_30px_rgba(7,19,66,0.08)] backdrop-blur-md transition-colors hover:border-[#022378]/30 hover:bg-white sm:w-auto"
            >
              Join as a Publisher
            </Link>
          </div>

          <ul
            className="mt-7 grid grid-cols-2 gap-x-4 gap-y-4 sm:mt-10 sm:flex sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-5"
          >
            {heroMetrics.map((metric, index) => (
              <li
                key={metric.label}
                className={`flex items-center gap-2.5 ${
                  index < heroMetrics.length - 1
                    ? "border-r border-slate-300 pr-3 sm:pr-5"
                    : ""
                }`}
              >
                <span className="h-7 w-7 shrink-0 text-[#022378] sm:h-8 sm:w-8">
                  {metric.icon}
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-base font-extrabold text-[#071342] sm:text-lg">
                    {metric.value}
                  </span>
                  <span className="text-[11px] font-semibold text-[#071342] sm:text-xs">
                    {metric.label}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div aria-hidden="true" className="hidden xl:block" />
      </div>
    </HeroSection>
  );
}
