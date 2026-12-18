import type { Metadata } from "next";
import Image from "next/image";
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

const serviceImages: Partial<Record<Service["slug"], string>> = {
  "affiliate-marketing": "/images/Affiliatemarketing.webp",
  "performance-marketing": "/images/perfomancemarketing.webp",
  "lead-generation": "/images/leadgenration.webp",
  "mobile-app-marketing": "/images/mobileappmarketing.webp",
  "e-commerce-marketing": "/images/ecommercemarketing.webp",
  "campaign-tracking-optimization":
    "/images/campign_tracking_and_optimization.webp",
};

const serviceDetails: Record<
  Service["slug"],
  { focus: [string, string, string]; bestFor: string }
> = {
  "affiliate-marketing": {
    focus: [
      "Find publisher partners that fit your audience and offer.",
      "Choose CPA or CPS models aligned with your conversion goals.",
      "Grow partner activity with ongoing campaign insights.",
    ],
    bestFor: "Brands looking to grow through performance-based partnerships.",
  },
  "performance-marketing": {
    focus: [
      "Set campaign goals around the outcomes that matter to your business.",
      "Select channels and audiences that fit your growth priorities.",
      "Use performance insights to guide ongoing campaign improvements.",
    ],
    bestFor: "Teams seeking a measurable, adaptable approach to acquisition.",
  },
  "lead-generation": {
    focus: [
      "Reach prospects across relevant business and consumer verticals.",
      "Shape campaigns around lead quality and your ideal customer.",
      "Support timely follow-up with real-time lead validation.",
    ],
    bestFor: "Businesses that rely on a steady flow of qualified prospects.",
  },
  "mobile-app-marketing": {
    focus: [
      "Reach potential users across iOS and Android.",
      "Build acquisition campaigns around installs and in-app engagement.",
      "Protect campaign quality with fraud-aware traffic sources.",
    ],
    bestFor: "App teams focused on sustainable user acquisition and engagement.",
  },
  "e-commerce-marketing": {
    focus: [
      "Connect shoppers with products through relevant publisher partners.",
      "Use coupon, content, comparison, and influencer channels.",
      "Align activity with store sales and customer growth goals.",
    ],
    bestFor: "Online stores looking to expand reach and drive more sales.",
  },
  "campaign-tracking-optimization": {
    focus: [
      "Track conversions with granular postback measurement.",
      "Route traffic toward the campaigns best suited to each opportunity.",
      "Use ongoing performance signals to improve campaign yield.",
    ],
    bestFor: "Advertisers and publishers who need clearer campaign insight.",
  },
  "seo-content-growth": {
    focus: [
      "Improve technical foundations that help search engines understand your site.",
      "Create useful content shaped around your audience and search intent.",
      "Build a long-term organic growth plan around measurable progress.",
    ],
    bestFor: "Businesses investing in durable search visibility and organic traffic.",
  },
  "google-ads-management": {
    focus: [
      "Reach people actively searching for your products or services.",
      "Manage Search, Shopping, and Performance Max campaign activity.",
      "Refine targeting and spend using campaign performance insights.",
    ],
    bestFor: "Businesses ready to turn high-intent searches into customers.",
  },
  "meta-ads-management": {
    focus: [
      "Build creative-led campaigns for Facebook and Instagram.",
      "Reach audiences that align with your brand and offer.",
      "Iterate on messaging and targeting to support campaign goals.",
    ],
    bestFor: "Brands looking to grow awareness and acquisition through social ads.",
  },
  "social-media-marketing": {
    focus: [
      "Choose social channels that make sense for your audience.",
      "Plan platform-specific campaigns and content.",
      "Build a consistent presence around your brand and goals.",
    ],
    bestFor: "Teams building stronger connections with their online community.",
  },
  "content-marketing": {
    focus: [
      "Develop useful content that answers real audience questions.",
      "Support discovery with a consistent, on-brand content plan.",
      "Connect content topics to customer needs and next steps.",
    ],
    bestFor: "Businesses using helpful content to build trust and demand.",
  },
  "brand-strategy-identity": {
    focus: [
      "Clarify your positioning and what sets your business apart.",
      "Develop a consistent narrative and visual direction.",
      "Create a brand foundation that can scale across channels.",
    ],
    bestFor: "Businesses shaping a new identity or refreshing an existing brand.",
  },
  "analytics-cro": {
    focus: [
      "Understand how visitors interact with your digital experience.",
      "Identify friction and opportunities across key conversion journeys.",
      "Use measurement and testing to guide experience improvements.",
    ],
    bestFor: "Teams looking to make better decisions from customer and campaign data.",
  },
  "full-stack-web-react-native": {
    focus: [
      "Connect product requirements to a clear design and build plan.",
      "Develop web and mobile experiences that work together.",
      "Plan for the integrations and workflows your product needs.",
    ],
    bestFor: "Businesses building a connected web and mobile product experience.",
  },
  "custom-website-development": {
    focus: [
      "Shape page structure and content around customer needs.",
      "Build a fast, search-friendly website or landing page.",
      "Create an experience tailored to your business goals.",
    ],
    bestFor: "Businesses that need a purpose-built website or landing page.",
  },
  "saas-development": {
    focus: [
      "Map the product workflows and user needs at the core of your SaaS.",
      "Build scalable product features and useful integrations.",
      "Create a clear experience that can evolve with your customers.",
    ],
    bestFor: "Teams turning a product idea or process into a SaaS platform.",
  },
  "e-commerce-development": {
    focus: [
      "Create a storefront that makes product discovery straightforward.",
      "Build a smooth customer journey from browsing to checkout.",
      "Shape the store around your catalog and business requirements.",
    ],
    bestFor: "Businesses launching or improving their online shopping experience.",
  },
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
  const details = serviceDetails[service.slug];
  const image = serviceImages[service.slug];
  const relatedServices = services
    .filter(
      (item) => item.category === service.category && item.slug !== service.slug,
    )
    .slice(0, 3);

  return (
    <div className="bg-white text-[#071342]">
      <section className="relative overflow-hidden bg-[#f7f9fc]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-40 h-96 w-96 rounded-full bg-[#87CEFA]/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm">
            <ol className="flex flex-wrap items-center gap-2 text-slate-500">
              <li>
                <Link
                  href="/services"
                  className="font-semibold transition-colors hover:text-[#022378]"
                >
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-[#022378]">
                {service.title}
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#022378]/10 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#022378] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#38A900]" />
                {service.category === "growth" ? "Digital growth" : "Technology"}
                <span aria-hidden="true" className="text-slate-300">•</span>
                {service.tag}
              </p>
              <h1 className="mt-5 max-w-2xl text-4xl font-extrabold tracking-tight text-[#071342] sm:text-5xl lg:text-6xl">
                {service.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                {service.description}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">
                Every business has different priorities. We shape the right
                approach around your audience, goals, and the next step you want
                customers to take.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#022378] px-5 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(2,35,120,0.18)] transition-all hover:-translate-y-0.5 hover:bg-[#01184F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#022378]"
                >
                  Discuss your project
                  <span aria-hidden="true">↗</span>
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-bold text-[#022378] transition-colors hover:border-[#022378]/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#022378]"
                >
                  Browse all services
                </Link>
              </div>
            </div>

            {image ? (
              <div className="relative mx-auto aspect-video w-full max-w-2xl overflow-hidden rounded-3xl border border-white bg-white shadow-[0_24px_70px_rgba(7,19,66,0.12)] ring-1 ring-slate-200/80">
                <Image
                  src={image}
                  alt=""
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-contain"
                />
              </div>
            ) : (
              <aside className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-white bg-white p-6 shadow-[0_24px_70px_rgba(7,19,66,0.10)] ring-1 ring-slate-200/80 sm:p-8">
                <div
                  aria-hidden="true"
                  className="absolute -right-12 -top-16 h-52 w-52 rounded-full bg-[#87CEFA]/20 blur-2xl"
                />
                <div className="relative">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#022378]">
                    A plan shaped around your needs
                  </p>
                  <p className="mt-3 text-2xl font-extrabold tracking-tight text-[#071342]">
                    {service.title}
                  </p>
                  <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600">
                    Focused on the right audience, the right experience, and
                    meaningful progress toward your goals.
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {details.focus.map((item, index) => (
                      <div
                        key={item}
                        className="rounded-2xl bg-[#f7f9fc] p-4"
                      >
                        <span className="text-xs font-extrabold text-[#38A900]">
                          0{index + 1}
                        </span>
                        <p className="mt-2 text-xs font-semibold leading-5 text-[#0B2340]">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#022378]">
            Made for your next move
          </p>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            What this service can help you do
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-600">
            A practical focus, shaped around the challenges and opportunities
            that matter to your team.
          </p>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {details.focus.map((item, index) => (
            <article
              key={item}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_18px_rgba(7,19,66,0.025)] sm:p-6"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#022378]/[0.06] text-sm font-extrabold text-[#022378]">
                0{index + 1}
              </span>
              <p className="mt-4 text-sm font-semibold leading-6 text-[#0B2340]">
                {item}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
          <aside className="rounded-3xl bg-[#f7f9fc] p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#022378]">
              Who it&apos;s for
            </p>
            <h2 className="mt-3 text-xl font-extrabold tracking-tight">
              A good fit for
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {details.bestFor}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-600">
              <span className="h-2 w-2 rounded-full bg-[#38A900]" />
              {service.tag}
            </div>
          </aside>

          <div className="rounded-3xl border border-slate-200 p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#022378]">
              A clear process
            </p>
            <h2 className="mt-3 text-xl font-extrabold tracking-tight">
              How we work together
            </h2>
            <ol className="mt-6 grid gap-5 sm:grid-cols-3">
              {serviceSteps[service.category].map((step, index) => (
                <li key={step}>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-[#f7f9fc] text-xs font-extrabold text-[#022378]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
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
                  className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#022378]/25 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#022378]"
                >
                  <span className="flex items-center justify-between gap-3 text-base font-bold text-[#0B2340]">
                    {related.title}
                    <span
                      aria-hidden="true"
                      className="text-[#022378] transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-slate-600">
                    {related.description}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-12 sm:px-8 sm:pb-16 lg:px-10">
        <div className="flex flex-col gap-5 rounded-3xl bg-[#022378] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#A7F078]">
              Ready to get started?
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
              Let&apos;s talk about {service.title.toLowerCase()}.
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/75">
              Tell us what you&apos;re working toward and we&apos;ll help you
              explore the next step.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-[#022378] transition-colors hover:bg-[#f1f5f9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Contact our team
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
