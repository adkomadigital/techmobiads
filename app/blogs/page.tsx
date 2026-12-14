import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical ideas and expert perspectives on performance marketing, affiliate growth, and campaign optimization.",
};

const posts = [
  {
    category: "Performance",
    title: "Building a performance strategy that scales responsibly",
    excerpt:
      "A practical framework for balancing acquisition goals, traffic quality, and sustainable optimization.",
    date: "June 12, 2026",
    readTime: "6 min read",
  },
  {
    category: "Affiliate",
    title: "What makes a strong advertiser-publisher partnership?",
    excerpt:
      "Clear expectations, useful data, and shared incentives are the foundation of long-term campaign value.",
    date: "May 28, 2026",
    readTime: "5 min read",
  },
  {
    category: "Optimization",
    title: "Turning campaign data into better decisions",
    excerpt:
      "Focus on the signals that reveal customer intent, traffic quality, and opportunities to improve.",
    date: "May 14, 2026",
    readTime: "7 min read",
  },
  {
    category: "Growth",
    title: "A smarter approach to entering a new market",
    excerpt:
      "How regional insight, thoughtful testing, and measured expansion can reduce unnecessary risk.",
    date: "April 30, 2026",
    readTime: "6 min read",
  },
  {
    category: "Tracking",
    title: "Why transparent attribution matters",
    excerpt:
      "Reliable tracking helps advertisers and publishers understand performance and improve together.",
    date: "April 16, 2026",
    readTime: "4 min read",
  },
  {
    category: "Mobile",
    title: "Optimizing mobile campaigns beyond the install",
    excerpt:
      "Look past acquisition volume and focus on engagement, retention, and meaningful in-app actions.",
    date: "April 2, 2026",
    readTime: "8 min read",
  },
];

export default function BlogsPage() {
  return (
    <div className="bg-white text-[#071342]">
      <section className="border-b border-slate-200 bg-[#f7f9fc]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
                Insights & ideas
              </p>
              <h2 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Think smarter about{" "}
                <span className="text-[#022378]">performance growth.</span>
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              Practical perspectives for advertisers, publishers, and growth
              teams navigating the changing performance landscape.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#022378]">
              Latest articles
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ideas worth putting into practice.
            </h2>
          </div>
          <span className="hidden rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-500 sm:inline-flex">
            6 articles
          </span>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <article
              key={post.title}
              className="group flex min-h-72 flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#022378]/20 hover:shadow-[0_18px_45px_rgba(7,19,66,0.10)] sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-md bg-[#022378]/5 px-2.5 py-1 text-xs font-bold text-[#022378]">
                  {post.category}
                </span>
                <span className="text-xs font-bold tracking-[0.14em] text-slate-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-7 text-xl font-bold leading-snug tracking-tight">
                {post.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {post.excerpt}
              </p>
              <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-xs text-slate-500">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#071342] px-7 py-10 text-white sm:px-10 lg:px-14 lg:py-14">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#38D400]">
                Stay informed
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
                Want ideas tailored to your growth goals?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
                Talk with our team about the opportunities and challenges in your
                market.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#071342] transition-all hover:-translate-y-0.5 hover:bg-[#f2f5fb]"
            >
              Contact our team
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
