import Image from "next/image";
import Link from "next/link";
import HeroSection from "@/app/_components/HeroSection";

const advertiserPlaceholders = [
  "Partner Brand 01",
  "Partner Brand 02",
  "Partner Brand 03",
  "Partner Brand 04",
  "Partner Brand 05",
  "Partner Brand 06",
  "Partner Brand 07",
  "Partner Brand 08",
  "Partner Brand 09",
  "Partner Brand 10",
  "Partner Brand 11",
  "Partner Brand 12",
  "Partner Brand 13",
  "Partner Brand 14",
  "Partner Brand 15",
];

export default function AdvertiserShowcaseSection() {
  return (
    <HeroSection
      labelledBy="advertisers-heading"
      className="items-center bg-white pt-32 pb-16 text-[#071342] sm:pt-36 sm:pb-20"
    >
      <Image
        src="/images/homehero3.webp"
        alt=""
        fill
        sizes="100vw"
        className="z-0 object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-white/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle,rgba(7,19,66,0.18)_1px,transparent_1.4px)] bg-[size:28px_28px] opacity-30"
      />
      <div className="relative z-30 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2
              id="advertisers-heading"
              className="mt-1.5 text-3xl font-bold tracking-tight text-[#071342] sm:text-4xl"
            >
              Few Of Our Advertisers.
            </h2>
          </div>
          <Link
            href="/advertisers"
            className="inline-flex items-center gap-2 self-start rounded-xl bg-[#022378] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#01184F] md:self-auto"
          >
            <span>Become an Advertiser</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-5">
          {advertiserPlaceholders.map((brand) => (
            <div
              key={brand}
              className="flex h-16 items-center justify-center rounded-xl border border-white/90 bg-white/40 px-3 text-center text-xs font-semibold tracking-wide text-[#071342] shadow-[0_10px_30px_rgba(7,19,66,0.08)] ring-1 ring-[#071342]/[0.06] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-[#022378]/25 hover:bg-white/70 hover:shadow-[0_14px_36px_rgba(7,19,66,0.12)] sm:h-20 sm:text-sm"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </HeroSection>
  );
}
