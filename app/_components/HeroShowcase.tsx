"use client";

import {
  useCallback,
  useState,
  useRef,
  useEffect,
  type ReactNode,
  type TouchEvent,
} from "react";
import Link from "next/link";
import Image from "next/image";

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

const heroMetrics = [
  {
    value: "100K+",
    label: "Active Publishers",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="10" r="4" />
        <path d="M4 27v-2a8 8 0 0 1 16 0v2H4Z" />
        <path d="M21 7a4 4 0 0 1 0 7.8M24 19a7 7 0 0 1 4 6v2h-4" />
      </svg>
    ),
  },
  {
    value: "500+",
    label: "Live Campaigns",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="m16 3 12 6-12 6L4 9l12-6Z" />
        <path d="m4 16 12 6 12-6M4 23l12 6 12-6" />
      </svg>
    ),
  },
  {
    value: "50+",
    label: "Countries Covered",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="16" cy="16" r="13" />
        <path d="M3 16h26M16 3a21 21 0 0 1 0 26M16 3a21 21 0 0 0 0 26" />
      </svg>
    ),
  },
  {
    value: "99.9%",
    label: "Platform Uptime",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M4 27h25M7 25V17h5v8M16 25V11h5v14M25 25V5h5v20" />
      </svg>
    ),
  },
];

const TOTAL_SLIDES = 3;

export default function HeroShowcase({
  visionSlide,
}: {
  visionSlide: ReactNode;
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const isTransitioning = useRef(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const goToSlide = useCallback(
    (index: number) => {
      if (index < 0 || index >= TOTAL_SLIDES || index === activeSlide) return;
      isTransitioning.current = true;
      setActiveSlide(index);
      setTimeout(() => {
        isTransitioning.current = false;
      }, 650);
    },
    [activeSlide],
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e: globalThis.WheelEvent) => {
      if (Math.abs(e.deltaY) < 15) return;

      const scrollingDown = e.deltaY > 0;
      const scrollingUp = e.deltaY < 0;

      // Lock page scroll while cycling through the hero slides
      if (scrollingDown && activeSlide < TOTAL_SLIDES - 1) {
        e.preventDefault();
        if (!isTransitioning.current) {
          goToSlide(activeSlide + 1);
        }
      } else if (scrollingUp && activeSlide > 0 && window.scrollY <= 5) {
        e.preventDefault();
        if (!isTransitioning.current) {
          goToSlide(activeSlide - 1);
        }
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [activeSlide, goToSlide]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchStartY.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.changedTouches[0];
    if (
      touchStartX.current === null ||
      touchStartY.current === null ||
      !touch ||
      isTransitioning.current
    ) {
      touchStartX.current = null;
      touchStartY.current = null;
      return;
    }

    const diffX = touchStartX.current - touch.clientX;
    const diffY = touchStartY.current - touch.clientY;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.max(Math.abs(diffX), Math.abs(diffY)) < 40) return;

    if (Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0 && activeSlide < TOTAL_SLIDES - 1) {
        goToSlide(activeSlide + 1);
      } else if (diffX < 0 && activeSlide > 0) {
        goToSlide(activeSlide - 1);
      }
      return;
    }

    if (diffY > 0 && activeSlide < TOTAL_SLIDES - 1) {
      goToSlide(activeSlide + 1);
    } else if (diffY < 0 && activeSlide > 0) {
      goToSlide(activeSlide - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTransitioning.current) return;
      if (e.key === "ArrowDown" && activeSlide < TOTAL_SLIDES - 1) {
        goToSlide(activeSlide + 1);
      } else if (e.key === "ArrowUp" && activeSlide > 0) {
        goToSlide(activeSlide - 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeSlide, goToSlide]);

  return (
    <div
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative h-[100svh] min-h-[600px] w-full overflow-hidden"
    >
      {/* SLIDE 1: Main Brand & Network Value Proposition */}
      <section
        aria-hidden={activeSlide !== 0}
        className={`no-scrollbar absolute inset-0 flex items-start overflow-y-auto bg-white py-20 transition-all duration-700 ease-out sm:items-center sm:py-0 ${
          activeSlide === 0
            ? "pointer-events-auto translate-y-0 opacity-100"
            : activeSlide > 0
              ? "pointer-events-none -translate-y-10 opacity-0"
              : "pointer-events-none translate-y-10 opacity-0"
        }`}
      >
        <Image
          src="/images/homehero1.webp"
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-white/70 sm:hidden"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1366px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-[780px] text-left">
           

            <h1 className="mt-5 text-3xl leading-[1.08] font-extrabold tracking-tight text-[#071342] sm:mt-7 sm:text-5xl lg:text-[48px]">
              <span className="block">Drive Measurable Growth for</span>
              <span className="mt-1 block text-[#022378]">
                Advertisers &amp; Publishers
              </span>
            </h1>

            <p className="mt-5 max-w-[650px] text-sm leading-6 font-medium text-[#071342] sm:mt-7 sm:text-lg sm:leading-7">
              A results-driven performance marketing platform that connects
              global advertisers with high-quality publishers, delivering
              scalable traffic, qualified leads, and higher ROI across multiple
              digital channels.
            </p>

            <div className="mt-6 flex flex-col items-start gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-6">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#022378] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#01184F] hover:shadow sm:w-auto"
              >
                <span>Start as an Advertiser</span>
                <span className="h-2 w-2 rounded-full bg-[#38D400]" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white/80 px-7 py-3.5 text-sm font-bold text-[#071342] shadow-sm backdrop-blur-xs transition-colors hover:border-[#022378]/40 hover:bg-white sm:w-auto"
              >
                Join as a Publisher
              </Link>
            </div>

            <ul className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-3 sm:mt-8 sm:gap-x-5 sm:gap-y-5">
              {heroMetrics.map((metric, index) => (
                <li
                  key={metric.label}
                  className={`flex items-center gap-2.5 ${
                    index < heroMetrics.length - 1
                      ? "border-r border-slate-300 pr-3 sm:pr-5"
                      : ""
                  }`}
                >
                  <span className="h-7 w-7 shrink-0 text-[#022378] sm:h-8 sm:w-8">
                    {metric.icon}
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-base font-extrabold text-[#071342] sm:text-lg">
                      {metric.value}
                    </span>
                    <span className="text-[11px] font-semibold text-[#071342] sm:text-xs">
                      {metric.label}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SLIDE 2: Vision */}
      <section
        aria-hidden={activeSlide !== 1}
        aria-labelledby="vision-heading"
        className={`no-scrollbar absolute inset-0 flex items-center overflow-y-auto bg-[#f4f7ff] transition-all duration-700 ease-out ${
          activeSlide === 1
            ? "pointer-events-auto translate-y-0 opacity-100"
            : activeSlide > 1
              ? "pointer-events-none -translate-y-10 opacity-0"
              : "pointer-events-none translate-y-10 opacity-0"
        }`}
      >
        {visionSlide}
      </section>

      {/* SLIDE 3: Few Of Our Advertisers */}
      <section
        aria-hidden={activeSlide !== 2}
        aria-labelledby="advertisers-heading"
        className={`no-scrollbar absolute inset-0 flex items-center overflow-y-auto bg-white pt-32 pb-16 text-[#071342] transition-all duration-700 ease-out sm:pt-36 sm:pb-20 ${
          activeSlide === 2
            ? "pointer-events-auto translate-y-0 opacity-100"
            : activeSlide > 2
              ? "pointer-events-none -translate-y-10 opacity-0"
              : "pointer-events-none translate-y-10 opacity-0"
        }`}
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
      </section>

      {/* Bottom-Left Slide Dots & Scroll Hint */}
      <div className="pointer-events-auto absolute bottom-5 left-4 z-20 flex items-center gap-2.5 sm:bottom-7 sm:left-8">
        {[0, 1, 2].map((index) => (
          <button
            key={index}
            type="button"
            onClick={() => goToSlide(index)}
            aria-label={`Go to hero section ${index + 1}`}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38D400]"
          >
            <span
              aria-hidden="true"
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeSlide === index
                  ? "w-7 bg-[#38D400]"
                  : "w-2.5 bg-[#071342]/30 hover:bg-[#022378]/60"
              }`}
            />
          </button>
        ))}
        <span
          className="ml-2 hidden text-[11px] font-semibold uppercase tracking-widest text-slate-500 sm:inline"
        >
          Scroll to explore
        </span>
      </div>
    </div>
  );
}
