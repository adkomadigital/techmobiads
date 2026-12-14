import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";
import PageIntro from "@/app/_components/PageIntro";
import PublicChrome from "@/app/_components/PublicChrome";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Techmobiads | Global Performance & Affiliate Marketing Network",
    template: "%s | Techmobiads",
  },
  description:
    "Techmobiads connects advertisers, brands, and publishers worldwide through measurable, result-oriented performance marketing solutions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-white text-slate-900"
      >
        <Suspense fallback={null}>
          <PublicChrome>
            <Navbar />
            <PageIntro />
          </PublicChrome>
        </Suspense>
        <main className="flex-1">{children}</main>
        <Suspense fallback={null}>
          <PublicChrome>
            <Footer />
          </PublicChrome>
        </Suspense>
      </body>
    </html>
  );
}
