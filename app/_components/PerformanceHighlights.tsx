const highlights = [
  {
    value: "06",
    label: "Core solutions",
    description:
      "A focused suite spanning acquisition, leads, apps, commerce, and tracking.",
  },
  {
    value: "04",
    label: "Performance models",
    description: "CPA, CPL, CPS, and CPI campaigns tailored to your goals.",
  },
  {
    value: "02",
    label: "Partner audiences",
    description: "Built to help advertisers grow and publishers monetize.",
  },
  {
    value: "Global",
    label: "Partner reach",
    description: "Connecting brands with publishers across markets.",
  },
  {
    value: "Real-time",
    label: "Campaign tracking",
    description: "Conversion visibility to support smarter optimization.",
  },
  {
    value: "ROI-first",
    label: "Growth strategy",
    description: "Every campaign is guided by measurable outcomes.",
  },
];

export default function PerformanceHighlights() {
  return (
    <div
      className="relative isolate flex min-h-[90vh] w-full flex-col justify-center overflow-hidden bg-[#071342] py-8 text-white sm:py-10 lg:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_15%,rgba(2,35,120,0.28),transparent_38%),radial-gradient(circle_at_85%_85%,rgba(56,212,0,0.13),transparent_34%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-100">
            <span className="h-2 w-2 rounded-full bg-[#38D400]" />
            Performance
          </p>
          <h2
            id="performance-highlights-heading"
            className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          >
            Growth, made measurable.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-blue-100/75 sm:text-base">
            From campaign models to conversion visibility, we focus on the
            outcomes that move your business forward.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {highlights.map((highlight) => (
            <article
              key={highlight.label}
              className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-[0_18px_60px_rgba(0,0,0,0.12)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.09] sm:p-6"
            >
              <p className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {highlight.value}
              </p>
              <h3 className="mt-3 text-sm font-semibold uppercase tracking-wider text-blue-100/85">
                {highlight.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {highlight.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
