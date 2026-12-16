import Link from "next/link";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export default function LegalPage({
  eyebrow,
  title,
  summary,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  summary: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <article className="bg-white text-[#071342]">
      <header className="bg-[#071342] text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10 lg:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#7FE34B]">
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
            {summary}
          </p>
          <p className="mt-6 text-sm text-slate-300">Last updated: {updated}</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16 lg:px-10">
        <div className="max-w-3xl space-y-10">
          {sections.map((section, index) => (
            <section
              key={section.title}
              id={`section-${index + 1}`}
              className="scroll-mt-24"
            >
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                {section.title}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-4 text-base leading-7 text-slate-600"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-7 text-slate-600 marker:text-[#38A900]">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <aside className="h-fit rounded-2xl border border-slate-200 bg-[#F8FAFD] p-6 lg:sticky lg:top-8">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#022378]">
            Related policies
          </p>
          <nav aria-label="Legal policies" className="mt-4 space-y-3">
            <Link
              href="/privacy-policy"
              className="block text-sm font-semibold text-slate-600 transition-colors hover:text-[#022378]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="block text-sm font-semibold text-slate-600 transition-colors hover:text-[#022378]"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/cookie-policy"
              className="block text-sm font-semibold text-slate-600 transition-colors hover:text-[#022378]"
            >
              Cookie Policy
            </Link>
          </nav>
          <div className="mt-6 border-t border-slate-200 pt-5">
            <p className="text-sm leading-6 text-slate-600">
              Have a question about these policies?
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-flex text-sm font-bold text-[#022378] hover:underline"
            >
              Contact our team <span aria-hidden="true" className="ml-1">→</span>
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
