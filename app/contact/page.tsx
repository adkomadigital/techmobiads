import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/app/_components/ContactForm";
import { getSiteSettings } from "@/src/server/config/site-settings";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Techmobiads to discuss performance marketing, campaign growth, and partnership opportunities.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const contactOptions = [
    ...(settings.contactEmail
      ? [
          {
            label: "Email",
            value: settings.contactEmail,
            href: `mailto:${settings.contactEmail}`,
            icon: "M4 6h16v12H4V6zm0 1l8 6 8-6",
          },
        ]
      : []),
    ...(settings.contactPhone
      ? [
          {
            label: "Phone",
            value: settings.contactPhone,
            href: `tel:${settings.contactPhone}`,
            icon: "M5 4h4l2 5-3 2a14 14 0 006 6l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 6a2 2 0 012-2z",
          },
        ]
      : []),
    ...(settings.contactAddress
      ? [
          {
            label: "Business address",
            value: settings.contactAddress,
            href: null,
            icon: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1116 0zm-8 2a2 2 0 100-4 2 2 0 000 4z",
          },
        ]
      : []),
    {
      label: "Response time",
      value: "Within one business day",
      href: null,
      icon: "M12 7v5l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z",
    },
    {
      label: "Global presence",
      value: "India · Singapore · UAE · UK · USA",
      href: "/global-reach",
      icon: "M12 21a9 9 0 100-18 9 9 0 000 18zm0 0c2.2-2.5 3.3-5.5 3.3-9S14.2 5.5 12 3m0 18c-2.2-2.5-3.3-5.5-3.3-9S9.8 5.5 12 3M3.6 9h16.8M3.6 15h16.8",
    },
  ];

  return (
    <div className="bg-white text-[#071342]">
      <section className="relative isolate overflow-hidden bg-[#071342] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_82%,rgba(56,212,0,0.14),transparent_28%),radial-gradient(circle_at_82%_12%,rgba(114,135,255,0.22),transparent_34%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.45)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.45)_1px,transparent_1px)] [background-size:48px_48px]"
        />
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16 lg:px-10 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-slate-200">
              <span className="h-2 w-2 rounded-full bg-[#38D400]" />
              Start a conversation
            </p>
            <h2 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]">
              Let&apos;s turn your goals into{" "}
              <span className="text-[#38D400]">growth.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Tell us where you want to grow. Our team will help shape the right
              conversation around your audience, traffic, or campaign goals.
            </p>

            <div className="mt-10 space-y-3 border-t border-white/10 pt-7">
              {contactOptions.map((option) => {
                const content = (
                  <>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.07] text-[#38D400]">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-5 w-5"
                      >
                        <path
                          d={option.icon}
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
                        {option.label}
                      </span>
                      <span className="mt-1 block text-sm font-semibold text-white">
                        {option.value}
                      </span>
                    </span>
                  </>
                );

                return option.href ? (
                  <Link
                    key={option.label}
                    href={option.href}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-all hover:-translate-y-0.5 hover:border-[#38D400]/40 hover:bg-white/[0.07]"
                  >
                    {content}
                  </Link>
                ) : (
                  <div
                    key={option.label}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    {content}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-white/70 bg-white p-6 text-[#071342] shadow-[0_28px_90px_rgba(0,0,0,0.28)] sm:p-8 lg:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#022378]">
              Send an inquiry
            </p>
            <h3 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Tell us what you&apos;re building.
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Share a few details and our team will follow up with the right next
              step.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              number: "01",
              title: "Share your objective",
              description:
                "Tell us what you want to achieve, your audience, and the market you want to reach.",
            },
            {
              number: "02",
              title: "Meet the right team",
              description:
                "We connect you with the specialist who understands your campaign or traffic model.",
            },
            {
              number: "03",
              title: "Build a clear plan",
              description:
                "Together, we define the practical next steps, priorities, and measures of success.",
            },
          ].map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-slate-200 p-6 sm:p-8"
            >
              <span className="text-xs font-bold tracking-[0.18em] text-[#38A900]">
                {step.number}
              </span>
              <h2 className="mt-8 text-xl font-bold">{step.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
