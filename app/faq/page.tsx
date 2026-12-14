import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about Techmobiads, campaign partnerships, reporting, and registration.",
};

const faqGroups = [
  {
    title: "About Techmobiads",
    items: [
      {
        question: "What does Techmobiads do?",
        answer:
          "Techmobiads is a global performance marketing network connecting advertisers with quality publishers. We support campaign strategy, traffic acquisition, tracking, reporting, and optimization.",
      },
      {
        question: "Which markets does the network support?",
        answer:
          "We work across major global regions, including the Americas, Europe, Asia Pacific, and the Middle East and Africa. Availability depends on the campaign and target audience.",
      },
    ],
  },
  {
    title: "For advertisers",
    items: [
      {
        question: "What campaign models are available?",
        answer:
          "Campaigns can be structured around CPA, CPL, CPS, CPI, and other performance outcomes based on your objective and customer journey.",
      },
      {
        question: "How do you measure campaign performance?",
        answer:
          "We use transparent tracking and reporting to monitor traffic, conversions, cost, and campaign progress. Measurement plans are agreed before launch.",
      },
    ],
  },
  {
    title: "For publishers",
    items: [
      {
        question: "What types of traffic can join?",
        answer:
          "We work with content, email, social, native, programmatic, incentive, loyalty, mobile, and app traffic when it meets campaign and quality requirements.",
      },
      {
        question: "How are campaigns matched to my audience?",
        answer:
          "Our team reviews your traffic, audience, geographies, and formats, then recommends relevant campaigns that fit your inventory and standards.",
      },
    ],
  },
  {
    title: "Getting started",
    items: [
      {
        question: "How do I become a partner?",
        answer:
          "Choose the advertiser or publisher registration path and submit your details. Our team will review your information and contact you to discuss next steps.",
      },
      {
        question: "How long does approval take?",
        answer:
          "Timing depends on the information provided and the campaign requirements. We aim to review every complete application promptly.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="bg-white text-[#071342]">
      <section className="border-b border-slate-200 bg-[#f7f9fc]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
              Frequently asked questions
            </p>
            <h2 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Clear answers for{" "}
              <span className="text-[#022378]">better decisions.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Learn how our network works, what we support, and how to begin a
              partnership.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-[0.32fr_0.68fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
              Need more help?
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight">
              Can&apos;t find your answer?
            </h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Tell us about your goals or traffic, and our team will point you
              in the right direction.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#022378]"
            >
              Contact us
              <span aria-hidden="true">→</span>
            </Link>
          </aside>

          <div className="space-y-10">
            {faqGroups.map((group) => (
              <div key={group.title}>
                <h2 className="text-lg font-bold">{group.title}</h2>
                <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
                  {group.items.map((item) => (
                    <details key={item.question} className="group py-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left font-semibold marker:hidden">
                        {item.question}
                        <span
                          aria-hidden="true"
                          className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#022378]/15 text-lg font-normal text-[#022378] transition-transform group-open:rotate-45"
                        >
                          +
                        </span>
                      </summary>
                      <p className="mt-4 max-w-3xl pr-10 text-sm leading-6 text-slate-600">
                        {item.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#071342] px-7 py-10 text-white sm:px-10 lg:px-14 lg:py-14">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#38D400]">
                Ready to get started?
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
                Let&apos;s talk about your next campaign.
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#071342] transition-all hover:-translate-y-0.5 hover:bg-[#f2f5fb]"
            >
              Start a conversation
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
