import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import services from "@/app/_data/services";

type Service = (typeof services)[number];
type ServiceDetailProps = Pick<PageProps<"/services/[slug]">, "params">;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function getService(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) notFound();

  return service;
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = await getService(params);

  return {
    title: service.title,
    description: service.description,
  };
}

const serviceSteps: Record<Service["category"], string[]> = {
  growth: [
    "Set clear goals and priorities around your audience and channels.",
    "Build a practical plan with the right creative, partners, and measurement.",
    "Learn from performance and improve the approach over time.",
  ],
  technology: [
    "Clarify the product, audience, and experience your business needs.",
    "Plan a focused design and development approach around those priorities.",
    "Launch, learn, and keep improving as your product grows.",
  ],
};

export default function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<ServiceDetailFallback />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

function ServiceDetailFallback() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading service details"
      className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
    >
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div className="space-y-5">
          <div className="h-4 w-28 animate-pulse rounded bg-slate-100" />
          <div className="h-10 max-w-xl animate-pulse rounded bg-slate-100" />
          <div className="h-20 max-w-2xl animate-pulse rounded bg-slate-100" />
          <div className="h-12 w-40 animate-pulse rounded-xl bg-slate-100" />
        </div>
        <div className="h-64 animate-pulse rounded-3xl border border-slate-100 bg-[#f7f9fc]" />
      </div>
    </section>
  );
}

async function ServiceDetailContent({
  params,
}: ServiceDetailProps) {
  const service = await getService(params);
  const relatedServices = services
    .filter(
      (item) => item.category === service.category && item.slug !== service.slug,
    )
    .slice(0, 3);

  return (
    <div className="bg-white text-[#071342]">
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#022378]">
              <span className="h-2 w-2 rounded-full bg-[#38A900]" />
              {service.tag}
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
              A focused plan, built around your goals.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              {service.description}
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#022378] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#01184F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#022378]"
            >
              Talk to our team
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <aside className="rounded-3xl border border-slate-200 bg-[#f7f9fc] p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#022378]">
              How we work
            </p>
            <ol className="mt-6 space-y-5">
              {serviceSteps[service.category].map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-xs font-bold text-[#022378] shadow-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="pt-1 text-sm leading-6 text-slate-600">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        {relatedServices.length > 0 && (
          <div className="mt-14 border-t border-slate-200 pt-8 sm:mt-16">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#022378]">
                  Keep exploring
                </p>
                <h3 className="mt-2 text-xl font-bold tracking-tight">
                  Related services
                </h3>
              </div>
              <Link
                href="/services"
                className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#022378] hover:text-[#01184F]"
              >
                View all services
                <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {relatedServices.map((related) => (
                <Link
                  key={related.slug}
                  href={`/services/${related.slug}`}
                  className="rounded-2xl border border-slate-200 p-5 transition-all hover:-translate-y-0.5 hover:border-[#022378]/25 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#022378]"
                >
                  <span className="text-base font-bold">{related.title}</span>
                  <span className="mt-2 block text-sm leading-6 text-slate-600">
                    {related.description}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
