import type { Metadata } from "next";
import AdvertiserShowcaseSection from "@/app/_components/AdvertiserShowcaseSection";
import GrowthCtaSection from "@/app/_components/GrowthCtaSection";
import HomeHeroSection from "@/app/_components/HomeHeroSection";
import JoinNetworkSection from "@/app/_components/JoinNetworkSection";
import NumbersMatter from "@/app/_components/NumbersMatter";
import ScrollReveal from "@/app/_components/ScrollReveal";
import ServicesSection from "@/app/_components/ServicesSection";
import TestimonialsSection from "@/app/_components/TestimonialsSection";
import VisionSection from "@/app/_components/VisionSection";

export const metadata: Metadata = {
  title: "Techmobiads | Global Performance & Affiliate Marketing Network",
  description:
    "Techmobiads connects advertisers, brands, and publishers worldwide through measurable, result-oriented CPA, CPL, CPS, and CPI performance marketing solutions.",
  openGraph: {
    title: "Techmobiads | Global Performance & Affiliate Marketing Network",
    description:
      "Scale customer acquisition and monetize global traffic with Techmobiads.",
    type: "website",
    images: [
      {
        url: "/images/logo.png",
        width: 2172,
        height: 724,
        alt: "Techmobiads",
      },
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <HomeHeroSection />
      <ScrollReveal>
        <VisionSection />
      </ScrollReveal>
      <ScrollReveal>
        <AdvertiserShowcaseSection />
      </ScrollReveal>
      <ScrollReveal>
        <JoinNetworkSection />
      </ScrollReveal>
      <ScrollReveal>
        <NumbersMatter />
      </ScrollReveal>
      <ScrollReveal>
        <ServicesSection />
      </ScrollReveal>
      <ScrollReveal>
        <TestimonialsSection />
      </ScrollReveal>
      <ScrollReveal>
        <GrowthCtaSection />
      </ScrollReveal>
    </>
  );
}
