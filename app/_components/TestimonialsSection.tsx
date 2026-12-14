"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

const testimonials = [
  {
    quote:
      "Clear campaign visibility makes it easier for our team to focus on the outcomes that matter.",
    partner: "Advertiser partner",
  },
  {
    quote:
      "Reliable communication and transparent performance data make collaboration smoother.",
    partner: "Publisher partner",
  },
  {
    quote:
      "A flexible approach gives us room to test, learn, and scale responsibly.",
    partner: "Growth partner",
  },
];

type Testimonial = (typeof testimonials)[number];

function TestimonialCard({
  testimonial,
  index,
  className,
  ariaHidden = false,
}: {
  testimonial: Testimonial;
  index: number;
  className: string;
  ariaHidden?: boolean;
}) {
  return (
    <figure
      aria-hidden={ariaHidden}
      aria-label={`${index + 1} of ${testimonials.length}`}
      aria-roledescription="slide"
      className={`absolute inset-0 rounded-3xl border border-white/75 bg-gradient-to-r from-[#aab6ff]/95 via-[#f5f6ff]/95 to-[#c1caff]/95 text-[#071342] shadow-[0_28px_90px_rgba(0,0,0,0.32)] ${className}`}
    >
      <div className="flex h-full flex-col justify-center px-6 py-7 sm:px-12 sm:py-10">
        <span
          aria-hidden="true"
          className="text-5xl leading-none font-extrabold text-[#022378]"
        >
          “
        </span>
        <blockquote
          aria-live="polite"
          aria-atomic="true"
          className="mt-2 max-w-3xl text-base leading-relaxed font-medium sm:text-lg lg:text-xl"
        >
          {testimonial.quote}
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#022378] text-white shadow-md"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
              <circle
                cx="12"
                cy="8"
                r="3.5"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path
                d="M5 20a7 7 0 0 1 14 0"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="text-sm font-semibold">{testimonial.partner}</span>
          <span className="ml-auto rounded-full border border-[#022378]/20 bg-white/45 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#022378]">
            Sample
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [transition, setTransition] = useState<{
    index: number;
    direction: "next" | "previous";
  } | null>(null);
  const transitionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastPointerX = useRef<number | null>(null);
  const lastPointerChange = useRef(0);

  useEffect(
    () => () => {
      if (transitionTimer.current) clearTimeout(transitionTimer.current);
    },
    []
  );

  const changeTo = (index: number, direction: "next" | "previous") => {
    if (transition || index === activeIndex) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActiveIndex(index);
      return;
    }

    setTransition({ index, direction });
    transitionTimer.current = setTimeout(() => {
      setActiveIndex(index);
      setTransition(null);
      transitionTimer.current = null;
    }, 620);
  };

  const showSlide = (direction: "next" | "previous") => {
    const offset = direction === "next" ? 1 : -1;
    changeTo(
      (activeIndex + offset + testimonials.length) % testimonials.length,
      direction
    );
  };

  const selectSlide = (index: number) => {
    const forwardDistance = (index - activeIndex + testimonials.length) % testimonials.length;
    changeTo(
      index,
      forwardDistance <= testimonials.length / 2 ? "next" : "previous"
    );
  };

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") lastPointerX.current = event.clientX;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;

    const previousX = lastPointerX.current;
    lastPointerX.current = event.clientX;
    if (previousX === null || transition || Math.abs(event.clientX - previousX) < 48) {
      return;
    }

    const now = event.timeStamp;
    if (lastPointerChange.current && now - lastPointerChange.current < 450) return;

    lastPointerChange.current = now;
    showSlide(event.clientX > previousX ? "next" : "previous");
  };

  const shownIndex = transition?.index ?? activeIndex;
  const backCardTilt =
    shownIndex % 2 === 0
      ? ["-rotate-2 translate-x-2", "rotate-2 -translate-x-1"]
      : ["rotate-2 -translate-x-2", "-rotate-2 translate-x-1"];
  const frontCardTilt = [
    "rotate-0",
    "rotate-[0.4deg] -translate-y-0.5",
    "-rotate-[0.4deg] translate-y-0.5",
  ][shownIndex];

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative isolate overflow-hidden bg-[#071342] pt-20 pb-16 text-white sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_38%,rgba(142,154,255,0.72),transparent_58%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#050b2d]/90 via-[#071342]/45 to-transparent"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-[0.15] [mask-image:linear-gradient(90deg,black,transparent_58%,black)]"
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="testimonial-code-pattern"
            width="116"
            height="58"
            patternUnits="userSpaceOnUse"
          >
            <text x="2" y="13" fill="#cbd5ff" fontSize="8" letterSpacing="2">
              01 10 11 00
            </text>
            <text x="10" y="31" fill="#cbd5ff" fontSize="8" letterSpacing="2">
              10 01 00 11
            </text>
            <text x="1" y="49" fill="#cbd5ff" fontSize="8" letterSpacing="2">
              00 11 01 10
            </text>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#testimonial-code-pattern)" />
      </svg>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">
            <span className="h-2 w-2 rounded-full bg-[#38D400]" />
            Partner voices
          </p>
          <h2
            id="testimonials-heading"
            className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
          >
            Better together.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Sample testimonial copy — replace with verified partner feedback
            before publishing.
          </p>
        </div>

        <div
          role="region"
          aria-label="Partner testimonials"
          aria-roledescription="carousel"
          className="relative mx-auto mt-10 max-w-6xl lg:mt-12"
        >
          <div
            onPointerEnter={handlePointerEnter}
            onPointerMove={handlePointerMove}
            onPointerLeave={() => {
              lastPointerX.current = null;
            }}
            className="relative mx-auto h-[330px] max-w-3xl cursor-move sm:h-[340px]"
          >
            <div
              aria-hidden="true"
              className={`absolute inset-x-2 -top-4 -bottom-4 rounded-3xl border border-white/35 bg-[#7588ff]/35 shadow-xl backdrop-blur-sm transition-transform duration-500 motion-reduce:transition-none ${backCardTilt[0]}`}
            />
            <div
              aria-hidden="true"
              className={`absolute inset-x-1 -top-2 -bottom-2 rounded-3xl border border-white/45 bg-white/25 shadow-lg backdrop-blur-md transition-transform duration-500 motion-reduce:transition-none ${backCardTilt[1]}`}
            />
            {transition ? (
              <>
                <TestimonialCard
                  testimonial={testimonials[activeIndex]}
                  index={activeIndex}
                  ariaHidden
                  className={`z-10 testimonial-card-out-${transition.direction}`}
                />
                <TestimonialCard
                  testimonial={testimonials[transition.index]}
                  index={transition.index}
                  className={`z-20 testimonial-card-in-${transition.direction}`}
                />
              </>
            ) : (
              <TestimonialCard
                testimonial={testimonials[activeIndex]}
                index={activeIndex}
                className={`z-10 transition-transform duration-500 motion-reduce:transition-none ${frontCardTilt}`}
              />
            )}
          </div>

          <CarouselArrow
            direction="previous"
            onClick={() => showSlide("previous")}
            disabled={transition !== null}
            className="absolute left-0 top-[calc(50%-2rem)] hidden -translate-y-1/2 sm:inline-flex"
          />
          <CarouselArrow
            direction="next"
            onClick={() => showSlide("next")}
            disabled={transition !== null}
            className="absolute right-0 top-[calc(50%-2rem)] hidden -translate-y-1/2 sm:inline-flex"
          />

          <div className="mt-6 flex items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => showSlide("previous")}
              aria-label="Previous testimonial"
              disabled={transition !== null}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-[#022378] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38D400] disabled:opacity-50 sm:hidden"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
              >
                <path
                  d="M15 18l-6-6 6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div
              role="group"
              aria-label="Choose testimonial"
              className="flex items-center gap-2"
            >
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.partner}
                  type="button"
                  onClick={() => selectSlide(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                  aria-current={shownIndex === index ? "true" : undefined}
                  disabled={transition !== null}
                  className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38D400] ${
                    shownIndex === index
                      ? "w-8 bg-[#38D400]"
                      : "w-2.5 bg-white/35 hover:bg-white/70"
                  } disabled:opacity-50`}
                />
              ))}
            </div>

            <span
              aria-live="polite"
              aria-atomic="true"
              className="text-xs font-semibold tracking-wider text-slate-300"
            >
              {String(shownIndex + 1).padStart(2, "0")} /{" "}
              {String(testimonials.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={() => showSlide("next")}
              aria-label="Next testimonial"
              disabled={transition !== null}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-[#022378] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38D400] disabled:opacity-50 sm:hidden"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
              >
                <path
                  d="M9 18l6-6-6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
          <p className="mt-3 text-center text-xs text-slate-400">
            Move your cursor across the card to shuffle
          </p>
        </div>

      </div>
    </section>
  );
}

function CarouselArrow({
  direction,
  onClick,
  disabled,
  className,
}: {
  direction: "previous" | "next";
  onClick: () => void;
  disabled: boolean;
  className: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "previous" ? "Previous testimonial" : "Next testimonial"}
      disabled={disabled}
      className={`z-20 h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-white/90 text-[#022378] shadow-lg backdrop-blur transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38D400] disabled:opacity-50 ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-5 w-5"
      >
        <path
          d={direction === "previous" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
