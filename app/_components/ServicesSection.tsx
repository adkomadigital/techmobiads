import Link from "next/link";
import services from "@/app/_data/services";

export default function ServicesSection() {
  return (
    <section
      aria-labelledby="services-heading"
      className="bg-white py-16 text-[#071342] sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#022378]">
              What We Do
            </p>
            <h2
              id="services-heading"
              className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              Performance marketing services
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Flexible solutions to help advertisers grow and publishers
              monetize.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#022378] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#01184F]"
          >
            View all services
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.slug}
              className="group rounded-2xl border border-[#022378]/10 bg-slate-50/70 p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-[#022378]/25 hover:bg-white hover:shadow-[0_14px_36px_rgba(7,19,66,0.10)] sm:p-6"
            >
              <span className="inline-flex rounded-md bg-[#022378]/5 px-2.5 py-1 text-xs font-semibold text-[#022378]">
                {service.tag}
              </span>
              <h3 className="mt-4 text-lg font-bold tracking-tight text-[#071342]">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {service.description}
              </p>
              <Link
                href={`/services#${service.slug}`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#022378] hover:text-[#01184F]"
              >
                Learn more
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
