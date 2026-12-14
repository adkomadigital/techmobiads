import type { Metadata } from "next";
import GrowthCtaSection from "@/app/_components/GrowthCtaSection";
import HeroShowcase from "@/app/_components/HeroShowcase";
import NumbersMatter from "@/app/_components/NumbersMatter";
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
  },
};

export default function HomePage() {
  return (
    <>
      <HeroShowcase visionSlide={<VisionSection />} />
      <NumbersMatter />
      <ServicesSection />
      <TestimonialsSection />
      <GrowthCtaSection />
    </>
  );
}
