import Image from "next/image";
import HeroSection from "@/app/_components/HeroSection";

const visionPillars = [
  {
    number: "01",
    title: "Trust-led",
    description: "Partnerships built on clarity.",
  },
  {
    number: "02",
    title: "Borderless",
    description: "Opportunity across markets.",
  },
  {
    number: "03",
    title: "Outcome-first",
    description: "Growth measured by impact.",
  },
];

export default function VisionSection() {
  return (
    <HeroSection
      labelledBy="vision-heading"
      className="items-center bg-[#f4f7ff] py-16 text-[#071342] sm:py-24 lg:py-12"
    >
      <Image
        src="/images/homehero2.webp"
        alt=""
        fill
        sizes="100vw"
        className="z-0 object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-white/95 via-white/60 to-transparent"
      />

      <div className="relative z-20 mx-auto grid w-full max-w-[1366px] items-center gap-4 px-4 sm:gap-8 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-12">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-[#022378]/10 bg-white/75 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#022378] shadow-sm backdrop-blur">
            <span className="h-2.5 w-2.5 rounded-full bg-[#38D400]" />
            Our Vision
          </p>

          <h2
            id="vision-heading"
            className="mt-4 max-w-2xl text-3xl leading-[1.06] font-extrabold tracking-tight sm:mt-5 sm:text-5xl lg:text-6xl"
          >
            A future where growth has{" "}
            <span className="text-[#022378]">no borders.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:mt-5 sm:text-base sm:leading-7">
            We envision a transparent, connected performance ecosystem where
            brands and publishers grow with confidence, and every partnership
            creates measurable value.
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2.5 sm:mt-9 sm:gap-3">
            {visionPillars.map((pillar) => (
              <article
                key={pillar.number}
                className="rounded-2xl border border-white bg-white/70 p-3 shadow-[0_12px_36px_rgba(7,19,66,0.07)] backdrop-blur-xl sm:p-4"
              >
                <span className="text-[10px] font-extrabold tracking-[0.16em] text-[#022378] sm:text-xs">
                  {pillar.number}
                </span>
                <h3 className="mt-2 text-xs font-bold sm:text-sm">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-[10px] leading-snug text-slate-500 sm:text-xs">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative mx-auto aspect-square w-full max-w-[320px] sm:max-w-[440px]"
        >
          <div className="absolute inset-[20%] rounded-full bg-[#022378]/10 blur-3xl" />

          <svg
            viewBox="0 0 440 440"
            className="absolute inset-0 h-full w-full"
            fill="none"
          >
            <circle cx="220" cy="220" r="164" stroke="#022378" strokeOpacity=".12" />
            <circle
              cx="220"
              cy="220"
              r="126"
              stroke="#022378"
              strokeOpacity=".12"
              strokeDasharray="3 8"
            />
            <ellipse
              cx="220"
              cy="220"
              rx="194"
              ry="82"
              transform="rotate(-31 220 220)"
              stroke="#022378"
              strokeOpacity=".38"
              strokeWidth="1.5"
            />
            <ellipse
              cx="220"
              cy="220"
              rx="194"
              ry="82"
              transform="rotate(31 220 220)"
              stroke="#022378"
              strokeOpacity=".2"
              strokeWidth="1.5"
            />
            <circle cx="45" cy="130" r="6" fill="#38D400" />
            <circle cx="380" cy="97" r="6" fill="#022378" />
            <circle cx="368" cy="340" r="6" fill="#38D400" />
            <circle cx="102" cy="356" r="4" fill="#022378" />
          </svg>

          <div className="absolute inset-0 grid place-items-center">
            <div className="grid h-36 w-36 place-items-center rounded-full border border-white bg-white/75 text-center shadow-[0_20px_70px_rgba(2,35,120,0.18)] backdrop-blur-xl sm:h-44 sm:w-44">
              <div>
                <div className="mx-auto mb-2 flex w-fit items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#38D400]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#022378]/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#022378]/35" />
                </div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                  Connected
                </p>
                <p className="mt-1 text-lg font-extrabold tracking-tight sm:text-xl">
                  Growth
                </p>
              </div>
            </div>
          </div>

          <div className="absolute right-0 top-[21%] rounded-xl border border-white bg-white/85 px-3 py-2 text-xs font-bold text-[#071342] shadow-lg backdrop-blur-xl sm:px-4 sm:py-2.5 sm:text-sm">
            Advertisers
          </div>
          <div className="absolute bottom-[18%] left-0 rounded-xl border border-white bg-white/85 px-3 py-2 text-xs font-bold text-[#071342] shadow-lg backdrop-blur-xl sm:px-4 sm:py-2.5 sm:text-sm">
            Publishers
          </div>
          <div className="absolute bottom-[10%] right-[4%] rounded-xl border border-white bg-white/85 px-3 py-2 text-xs font-bold text-[#071342] shadow-lg backdrop-blur-xl sm:px-4 sm:py-2.5 sm:text-sm">
            Audiences
          </div>
        </div>
      </div>
    </HeroSection>
  );
}
