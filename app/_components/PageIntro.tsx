"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import services from "@/app/_data/services";

type PageDetails = {
  title: string;
  description: string;
};

const pageDetails: Record<string, PageDetails> = {
  "/about": {
    title: "About us",
    description:
      "A global performance marketing partner built around clarity, trust, and measurable growth.",
  },
  "/advertisers": {
    title: "For advertisers",
    description:
      "Reach relevant audiences and grow with transparent, performance-led campaigns.",
  },
  "/blogs": {
    title: "Insights",
    description:
      "Fresh thinking and practical ideas from the world of performance marketing.",
  },
  "/contact": {
    title: "Contact us",
    description:
      "Tell us where you want to grow and our team will help you find the right path.",
  },
  "/cookie-policy": {
    title: "Cookie policy",
    description:
      "Learn how Techmobiads uses cookies and how you can manage your preferences.",
  },
  "/faq": {
    title: "Frequently asked questions",
    description:
      "Find clear answers about our network, campaigns, and partnership process.",
  },
  "/global-reach": {
    title: "Global reach",
    description:
      "Connect with audiences across high-growth markets through one trusted network.",
  },
  "/industries": {
    title: "Industries",
    description:
      "Performance solutions shaped around the unique goals of your industry.",
  },
  "/partners": {
    title: "Partners",
    description:
      "Create lasting growth through a network designed for strong collaboration.",
  },
  "/privacy-policy": {
    title: "Privacy policy",
    description:
      "Understand how we collect, use, and protect your personal information.",
  },
  "/publishers": {
    title: "For publishers",
    description:
      "Monetize your audience with quality campaigns, reliable support, and clear reporting.",
  },
  "/services": {
    title: "Our services",
    description:
      "Digital marketing, growth, and development services built around your goals.",
  },
  "/terms-and-conditions": {
    title: "Terms and conditions",
    description:
      "Review the terms that govern your use of the Techmobiads platform.",
  },
};

const segmentLabels: Record<string, string> = {
  advertisers: "Advertisers",
  blogs: "Insights",
  contact: "Contact",
  "cookie-policy": "Cookie policy",
  faq: "FAQ",
  "global-reach": "Global reach",
  industries: "Industries",
  partners: "Partners",
  "privacy-policy": "Privacy policy",
  publishers: "Publishers",
  services: "Services",
  "terms-and-conditions": "Terms & conditions",
};

function formatSegment(segment: string) {
  return (
    segmentLabels[segment] ??
    segment
      .split("-")
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  );
}

function getPageDetails(pathname: string): PageDetails {
  if (pageDetails[pathname]) {
    return pageDetails[pathname];
  }

  const segments = pathname.split("/").filter(Boolean);
  const section = segments[0];
  if (section === "services" && segments[1]) {
    const service = services.find((item) => item.slug === segments[1]);
    if (service) {
      return {
        title: service.title,
        description: service.description,
      };
    }
  }
  const sectionDetails = pageDetails[`/${section}`];

  if (sectionDetails) {
    return {
      title: formatSegment(segments.at(-1) ?? section),
      description: sectionDetails.description,
    };
  }

  return {
    title: formatSegment(segments.at(-1) ?? "Page"),
    description:
      "Explore what Techmobiads can do for your brand, audience, or business.",
  };
}

export default function PageIntro({ siteName }: { siteName: string }) {
  const pathname = usePathname();

  if (pathname === "/" || pathname.startsWith("/services/")) {
    return null;
  }

  const details = getPageDetails(pathname);
  const segments = pathname.split("/").filter(Boolean);

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-[#F7F9FC] text-[#071342]">
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[52px] border-[#022378]/5"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-[12%] h-px w-44 bg-[#38D400]"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-[#022378]"
              >
                Home
              </Link>
            </li>
            {segments.map((segment, index) => {
              const href = `/${segments.slice(0, index + 1).join("/")}`;
              const isLast = index === segments.length - 1;

              return (
                <li key={href} className="flex items-center gap-2">
                  <span aria-hidden="true" className="text-slate-300">
                    /
                  </span>
                  {isLast ? (
                    <span aria-current="page" className="text-[#022378]">
                      {formatSegment(segment)}
                    </span>
                  ) : (
                    <Link
                      href={href}
                      className="transition-colors hover:text-[#022378]"
                    >
                      {formatSegment(segment)}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-8 max-w-3xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-[#38A900]">
            {siteName}
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            {details.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            {details.description}
          </p>
        </div>
      </div>
    </section>
  );
}
