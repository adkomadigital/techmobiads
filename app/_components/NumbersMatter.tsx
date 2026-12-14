"use client";

import { useEffect, useRef, useState } from "react";

const metrics = [
  { label: "Experience", target: 12, suffix: "+" },
  { label: "Team Size", target: 100 },
  { label: "Affiliates", target: 100, suffix: "K+" },
  { label: "Monthly Global Traffic", target: 80, suffix: "M" },
  { label: "Monthly Conversions", target: 25, suffix: "M", decimals: 1 },
  { label: "Monthly GMV", target: 2, prefix: "$", suffix: "B" },
];

export default function NumbersMatter() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEntered) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frameId = requestAnimationFrame(() => setProgress(1));
      return () => cancelAnimationFrame(frameId);
    }

    const duration = 1600;
    const startTime = performance.now();
    let frameId = 0;

    const animate = (now: number) => {
      const elapsed = Math.min((now - startTime) / duration, 1);
      setProgress(1 - Math.pow(1 - elapsed, 4));
      if (elapsed < 1) frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [hasEntered]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="numbers-matter-heading"
      className="bg-[#f1f1f1] py-16 text-[#202326] sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#022378]">
          Performance
        </p>
        <h2
          id="numbers-matter-heading"
          className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
        >
          Numbers Matter
        </h2>
        <p className="mt-6 max-w-4xl text-lg leading-relaxed text-[#525252] sm:text-xl">
          We measure our success in numbers, and we are sure you do, too.
        </p>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-9 sm:mt-12 sm:gap-x-8 lg:grid-cols-4 lg:gap-y-10">
          {metrics.map((metric) => {
            const value = Math.floor(metric.target * progress);
            const displayValue = metric.decimals
              ? (value / 10).toFixed(metric.decimals)
              : value.toLocaleString("en-US");
            const finalValue = metric.decimals
              ? (metric.target / 10).toFixed(metric.decimals)
              : metric.target.toLocaleString("en-US");

            return (
              <div key={metric.label}>
                <dt className="text-sm font-bold text-[#333638] sm:text-base">
                  {metric.label}
                </dt>
                <dd
                  className="mt-2 text-4xl leading-none font-extrabold tracking-tight text-[#022378] sm:text-5xl lg:text-6xl"
                >
                  <span className="sr-only">
                    {metric.prefix}
                    {finalValue}
                    {metric.suffix}
                  </span>
                  <span aria-hidden="true">
                    {metric.prefix}
                    {displayValue}
                    {metric.suffix}
                  </span>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
