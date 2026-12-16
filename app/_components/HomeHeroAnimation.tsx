"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HomeHeroAnimation() {
  const rootRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const root = rootRef.current;
    const section = root?.parentElement;
    const nextSection = section?.nextElementSibling as HTMLElement | null;
    if (!root || !section) return;

    const backdrop = root.querySelector<HTMLElement>("[data-hero-backdrop]");
    const introVeil = root.querySelector<HTMLElement>("[data-hero-intro-veil]");
    const topEntrance = root.querySelector<HTMLElement>(".lens-enter--top");
    const bottomEntrance = root.querySelector<HTMLElement>(".lens-enter--bottom");
    const topOrbit = root.querySelector<HTMLElement>(".lens-scroll--top");
    const bottomOrbit = root.querySelector<HTMLElement>(".lens-scroll--bottom");
    const topSurface = root.querySelector<HTMLElement>("#glass-lens-top");
    const bottomSurface = root.querySelector<HTMLElement>("#glass-lens-bottom");
    const content = section.querySelector<HTMLElement>("[data-hero-content]");
    if (
      !backdrop ||
      !introVeil ||
      !topEntrance ||
      !bottomEntrance ||
      !topOrbit ||
      !bottomOrbit ||
      !topSurface ||
      !bottomSurface ||
      !nextSection ||
      !content
    ) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    let scrollTimeline: gsap.core.Timeline | null = null;
    let navigationTimeline: gsap.core.Timeline | null = null;
    const navigationInProgress = { current: false };

    const context = gsap.context(() => {
      if (reducedMotion) return;

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .fromTo(
          introVeil,
          { autoAlpha: 1 },
          { autoAlpha: 0, duration: 1.1 },
          0,
        )
        .from(
          section.querySelector("[data-hero-content] h1"),
          { autoAlpha: 0, y: 34, duration: 0.8 },
          0.14,
        )
        .from(
          section.querySelectorAll("[data-hero-content] p"),
          { autoAlpha: 0, y: 22, duration: 0.65, stagger: 0.12 },
          0.3,
        )
        .from(
          section.querySelector("[data-hero-cta]"),
          { autoAlpha: 0, y: 18, duration: 0.55 },
          0.45,
        )
        .from(
          section.querySelectorAll("[data-hero-content] li"),
          { autoAlpha: 0, y: 16, duration: 0.45, stagger: 0.07 },
          0.58,
        )
        .fromTo(
          topEntrance,
          { autoAlpha: 0, x: 150, y: -110, scale: 0.92 },
          { autoAlpha: 1, x: 0, y: 0, scale: 1, duration: 1.25 },
          0.16,
        )
        .fromTo(
          bottomEntrance,
          { autoAlpha: 0, x: -145, y: 115, scale: 0.92 },
          { autoAlpha: 1, x: 0, y: 0, scale: 1, duration: 1.25 },
          0.2,
        );

      gsap.to(topSurface, {
        y: -7,
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(bottomSurface, {
        y: 7,
        duration: 4.3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      scrollTimeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${section.offsetHeight}`,
          scrub: 1,
          pin: section,
          pinSpacing: false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      if (isMobile) {
        scrollTimeline
          .to(
            topOrbit,
            {
              x: () => window.innerWidth * 0.2,
              y: () => -window.innerHeight * 0.18,
              duration: 0.35,
            },
            0.2,
          )
          .to(
            bottomOrbit,
            {
              x: () => -window.innerWidth * 0.2,
              y: () => window.innerHeight * 0.18,
              duration: 0.35,
            },
            0.2,
          )
          .to(content, { autoAlpha: 0, y: -28, duration: 0.2 }, 0.38)
          .to(backdrop, { autoAlpha: 0, duration: 0.35 }, 0.65)
          .to(
            root.querySelectorAll(".hero-ornament"),
            { autoAlpha: 0, duration: 0.25 },
            0.65,
          )
          .to(
            topOrbit,
            {
              x: () => window.innerWidth * 1.1,
              y: () => -window.innerHeight * 1.1,
              scale: 1.04,
              autoAlpha: 0,
              duration: 0.25,
            },
            0.75,
          )
          .to(
            bottomOrbit,
            {
              x: () => -window.innerWidth * 1.1,
              y: () => window.innerHeight * 1.1,
              scale: 1.04,
              autoAlpha: 0,
              duration: 0.25,
            },
            0.75,
          );
        return;
      }

      scrollTimeline
        .to(
          topOrbit,
          {
            x: () => window.innerWidth * 0.12,
            y: () => -window.innerHeight * 0.18,
            duration: 0.3,
          },
          0.2,
        )
        .to(
          bottomOrbit,
          {
            x: () => -window.innerWidth * 0.13,
            y: () => window.innerHeight * 0.18,
            duration: 0.3,
          },
          0.2,
        )
        .to(
          content,
          { autoAlpha: 0, y: -38, duration: 0.22 },
          0.34,
        )
        .to(
          topOrbit,
          {
            x: () => window.innerWidth * 0.3,
            y: () => -window.innerHeight * 0.36,
            scale: 1.08,
            duration: 0.25,
          },
          0.5,
        )
        .to(
          bottomOrbit,
          {
            x: () => -window.innerWidth * 0.3,
            y: () => window.innerHeight * 0.36,
            scale: 1.08,
            duration: 0.25,
          },
          0.5,
        )
        .to(backdrop, { autoAlpha: 0, duration: 0.34 }, 0.63)
        .to(
          root.querySelectorAll(".hero-ornament"),
          { autoAlpha: 0, duration: 0.25 },
          0.65,
        )
        .to(
          topOrbit,
          {
            x: () => window.innerWidth * 1.15,
            y: () => -window.innerHeight * 1.2,
            autoAlpha: 0,
            duration: 0.25,
          },
          0.75,
        )
        .to(
          bottomOrbit,
          {
            x: () => -window.innerWidth * 1.15,
            y: () => window.innerHeight * 1.2,
            autoAlpha: 0,
            duration: 0.25,
          },
          0.75,
        );
    }, section);
    let contextReverted = false;
    const revertContext = () => {
        if (contextReverted) return;
        context.revert();
        contextReverted = true;
    };

    const handleNavigation = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target || link.hasAttribute("download")) return;

      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin) return;
      if (
        destination.pathname === window.location.pathname &&
        destination.search === window.location.search
      ) {
        return;
      }

      if (navigationInProgress.current) {
        event.preventDefault();
        return;
      }
      if (reducedMotion) return;

      event.preventDefault();
      navigationInProgress.current = true;
      scrollTimeline?.scrollTrigger?.disable(false);

      navigationTimeline = gsap
        .timeline({
          defaults: { ease: "power2.in" },
          onComplete: () => {
            revertContext();
            router.push(
              `${destination.pathname}${destination.search}${destination.hash}`,
            );
          },
        })
        .to(content, { autoAlpha: 0, y: -24, duration: 0.2, stagger: 0.025 }, 0)
        .to(
          topOrbit,
          {
            x: () => window.innerWidth * 0.3,
            y: () => -window.innerHeight * 1.1,
            duration: 0.62,
          },
          0,
        )
        .to(
          bottomOrbit,
          {
            x: () => -window.innerWidth * 0.3,
            y: () => window.innerHeight * 1.1,
            duration: 0.62,
          },
          0,
        )
        .to(backdrop, { autoAlpha: 0, duration: 0.42 }, 0);
    };

    document.addEventListener("click", handleNavigation, true);
    return () => {
      document.removeEventListener("click", handleNavigation, true);
      navigationTimeline?.kill();
      revertContext();
    };
  }, [router]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="home-hero__canvas pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div data-hero-backdrop className="home-hero__backdrop absolute inset-0" />
      <div
        data-hero-intro-veil
        className="home-hero__intro-veil absolute inset-0"
      />

      <svg
        aria-hidden="true"
        className="hero-ornament hero-ornament--wave absolute inset-x-0 bottom-0 h-[23%] w-full"
        viewBox="0 0 1600 220"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 125C200 82 330 181 548 162c255-22 427-148 640-105 159 32 247 93 412 40v123H0V125Z"
          fill="rgba(255,255,255,.18)"
        />
        <path
          d="M0 123C205 82 330 179 548 160c255-22 427-148 640-105 159 32 247 93 412 40"
          stroke="rgba(255,255,255,.58)"
          strokeWidth="2"
        />
        <path
          d="M0 163c201-40 342 37 544 28 244-10 431-120 650-79 161 30 265 67 406 29"
          stroke="rgba(255,255,255,.22)"
          strokeWidth="1"
        />
      </svg>

      <div className="hero-ornament hero-ornament--rings absolute -right-[13rem] -top-[21rem] h-[44rem] w-[44rem] rounded-full border border-white/35" />
      <div className="hero-ornament hero-ornament--rings absolute -right-[10rem] -top-[18rem] h-[38rem] w-[38rem] rounded-full border border-white/30" />
      <div className="hero-ornament hero-ornament--rings absolute -right-[7rem] -top-[15rem] h-[32rem] w-[32rem] rounded-full border border-white/25" />

      <div className="lens-enter lens-enter--top">
        <div className="lens-scroll lens-scroll--top">
          <div id="glass-lens-top" className="glass-lens" />
        </div>
      </div>
      <div className="lens-enter lens-enter--bottom">
        <div className="lens-scroll lens-scroll--bottom">
          <div id="glass-lens-bottom" className="glass-lens" />
        </div>
      </div>
    </div>
  );
}
