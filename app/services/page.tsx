import type { Metadata } from "next";
import Link from "next/link";
import services from "@/app/_data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore digital marketing, growth, and development services built to move your business forward.",
};

type ServiceIcon = (typeof services)[number]["icon"];

const iconPaths: Record<ServiceIcon, string[]> = {
  chart: ["M3 17l6-6 4 4 8-9", "M15 6h6v6"],
  search: ["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z", "m21 21-4.35-4.35"],
  target: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z", "M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"],
  megaphone: ["m3 11 18-5v12L3 13v-2z", "M11.6 16.8 13 21l3-1-2.2-4.3", "M3 11v2"],
  file: ["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6", "M8 13h8", "M8 17h8"],
  sparkles: ["m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z", "m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14z"],
  bars: ["M4 19V5", "M10 19V9", "M16 19V3", "M22 19H2"],
  affiliate: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M20 8v6", "M23 11h-6"],
  users: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M22 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"],
  mobile: ["M5 2h14a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z", "M12 18h.01"],
  bag: ["M6 7h12l1 14H5L6 7z", "M9 7a3 3 0 0 1 6 0"],
  activity: ["M22 12h-4l-3 9L9 3l-3 9H2"],
  code: ["m16 18 6-6-6-6", "m8 6-6 6 6 6", "m14 4-4 16"],
  laptop: ["M4 5h16v11H4z", "M2 20h20", "m10 9-2 2 2 2", "m14 9 2 2-2 2"],
  layers: ["m12 2 9 5-9 5-9-5 9-5z", "m3 12 9 5 9-5", "m3 17 9 5 9-5"],
  store: ["M3 9h18l-2-6H5L3 9z", "M5 9v12h14V9", "M9 21v-7h6v7", "M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"],
};

const growthServiceOrder = [
  "performance-marketing",
  "seo-content-growth",
  "google-ads-management",
  "meta-ads-management",
  "social-media-marketing",
  "content-marketing",
  "brand-strategy-identity",
  "analytics-cro",
  "affiliate-marketing",
  "lead-generation",
  "mobile-app-marketing",
  "e-commerce-marketing",
  "campaign-tracking-optimization",
];
const growthServices = growthServiceOrder.flatMap((slug) =>
  services.filter((service) => service.slug === slug),
);
const technologyServices = services.filter(
  (service) => service.category === "technology",
);

function ServiceCard({
  service,
}: {
  service: (typeof services)[number];
}) {
  return (
    <article
      id={service.slug}
      className="scroll-mt-28"
    >
      <Link
        href={`/services/${service.slug}`}
        className="group relative flex h-full min-h-[220px] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_18px_rgba(7,19,66,0.025)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#022378]/25 hover:shadow-[0_18px_42px_rgba(7,19,66,0.09)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#022378] motion-reduce:transition-none motion-reduce:hover:transform-none sm:p-6"
      >
        <span className="flex items-start justify-between gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#022378]/[0.06] text-[#022378] transition-colors duration-300 group-hover:bg-[#022378] group-hover:text-white">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
            >
              {iconPaths[service.icon].map((path) => (
                <path
                  key={path}
                  d={path}
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </svg>
          </span>
          <span className="pt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
            {service.category === "growth" ? "Growth" : "Technology"}
          </span>
        </span>
        <h4 className="mt-5 text-lg font-bold tracking-tight text-[#0B2340] transition-colors group-hover:text-[#022378] sm:text-xl">
          {service.title}
        </h4>
        <span className="mt-2 flex-1 text-sm leading-6 text-slate-600">
          {service.description}
        </span>
        <span className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
            {service.tag}
          </span>
          <span className="inline-flex items-center gap-2 text-sm font-bold text-[#022378]">
            Explore
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
            >
              →
            </span>
          </span>
        </span>
      </Link>
    </article>
  );
}

export default function ServicesPage() {
  return (
    <div className="bg-white text-[#071342]">
      <section
        id="service-directory"
        aria-labelledby="service-directory-heading"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16"
      >
        <div className="mb-9 flex flex-col gap-5 border-b border-slate-200 pb-8 sm:mb-11 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#022378]">
              <span className="h-2 w-2 rounded-full bg-[#38A900]" />
              Built around your next move
            </p>
            <h2
              id="service-directory-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              Everything you need to grow digitally.
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">
              Bring strategy, marketing, and technology together with one
              team focused on meaningful outcomes.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-[#022378] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#01184F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#022378]"
          >
            Let&apos;s talk
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="space-y-12">
          <section aria-labelledby="growth-services-heading">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#38A900]" />
                <h3
                  id="growth-services-heading"
                  className="text-sm font-bold uppercase tracking-[0.14em] text-[#022378]"
                >
                  Digital marketing &amp; growth
                </h3>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                {growthServices.length} services
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {growthServices.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          </section>

          <section aria-labelledby="technology-services-heading">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#38A900]" />
                <h3
                  id="technology-services-heading"
                  className="text-sm font-bold uppercase tracking-[0.14em] text-[#022378]"
                >
                  Development &amp; tech
                </h3>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                {technologyServices.length} services
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {technologyServices.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          </section>
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="flex items-center gap-3 text-sm font-medium text-slate-600">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#38A900]" />
            One connected team for ambitious brands and growing businesses.
          </p>
          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#022378] transition-colors hover:text-[#01184F]"
          >
            Start a conversation
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
