import Image from "next/image";
import Link from "next/link";
import services from "@/app/_data/services";

const serviceImagePaths: Record<string, string> = {
  "affiliate-marketing": "/images/Affiliatemarketing.webp",
  "performance-marketing": "/images/perfomancemarketing.webp",
  "lead-generation": "/images/leadgenration.webp",
  "mobile-app-marketing": "/images/mobileappmarketing.webp",
  "e-commerce-marketing": "/images/ecommercemarketing.webp",
  "campaign-tracking-optimization":
    "/images/campign_tracking_and_optimization.webp",
};

const serviceIconPaths: Record<string, string[]> = {
  affiliate: [
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
    "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    "M20 8v6",
    "M23 11h-6",
  ],
  chart: ["M3 17l6-6 4 4 8-9", "M15 6h6v6"],
  users: [
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
    "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    "M22 21v-2a4 4 0 0 0-3-3.87",
    "M16 3.13a4 4 0 0 1 0 7.75",
  ],
  mobile: [
    "M5 2h14a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z",
    "M12 18h.01",
  ],
  bag: ["M6 7h12l1 14H5L6 7z", "M9 7a3 3 0 0 1 6 0"],
  activity: ["M22 12h-4l-3 9L9 3l-3 9H2"],
};

export default function ServicesSection() {
  return (
    <section
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-[#f7f9fc] py-16 text-[#071342] sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-[#87CEFA]/15 blur-3xl"
      />
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-9 flex flex-col gap-5 sm:mb-11 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#022378]">
              <span className="h-2 w-2 rounded-full bg-[#38A900]" />
              Services
            </p>
            <h2
              id="services-heading"
              className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              Growth, built around your goals.
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">
              Six focused ways to reach more people, earn better results, and
              keep moving forward.
            </p>
          </div>
          <Link
            href="/services"
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-[#022378]/15 bg-white px-5 py-3 text-sm font-bold text-[#022378] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#022378]/30 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#022378]"
          >
            View all services
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service, index) => (
            <article
              key={service.slug}
              className="group h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_18px_rgba(7,19,66,0.025)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#022378]/20 hover:shadow-[0_18px_42px_rgba(7,19,66,0.09)]"
            >
              <Link
                href={`/services/${service.slug}`}
                className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#022378]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-50">
                  <Image
                    src={serviceImagePaths[service.slug]}
                    alt=""
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#022378]/[0.06] text-[#022378]">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          className="h-4 w-4"
                        >
                          {serviceIconPaths[service.icon].map((path) => (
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
                      <span className="inline-flex w-fit rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                        {service.tag}
                      </span>
                    </div>
                    <span className="text-xs font-bold tracking-[0.12em] text-slate-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold tracking-tight text-[#0B2340]">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                    {service.description}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#022378]">
                    Explore service
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
