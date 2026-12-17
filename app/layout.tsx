import type { Metadata } from "next";
import Script from "next/script";
import { Suspense } from "react";
import Navbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";
import PageIntro from "@/app/_components/PageIntro";
import PublicChrome from "@/app/_components/PublicChrome";
import SiteCustomCode from "@/app/_components/SiteCustomCode";
import {
  getSiteSettings,
  getSocialLinks,
} from "@/src/server/config/site-settings";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const siteName = settings.siteName;
  const title = settings.metaTitle;
  const description = settings.metaDescription;
  const keywords = settings.metaKeywords
    .split(",")
    .map((keyword) => keyword.trim())
    .filter(Boolean);
  const siteUrl =
    settings.siteUrl ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://techmobiads.com";

  return {
    title: { default: title, template: `%s | ${siteName}` },
    description,
    keywords,
    metadataBase: new URL(siteUrl),
    openGraph: {
      title,
      description,
      siteName,
      type: "website",
      url: settings.siteUrl || undefined,
      images: [
        {
          url: "/images/logo.png",
          width: 2172,
          height: 724,
          alt: siteName,
        },
      ],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const settings = await getSiteSettings();
  const socialLinks = getSocialLinks(settings);

  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <head>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];
            w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
            var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
            j.async=true;
            j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
            f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-TL5TQ2Q7');
          `}
        </Script>
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-white text-slate-900"
      >
        {settings.customCode &&
          settings.customCodePlacement === "head" && (
            <SiteCustomCode
              code={settings.customCode}
              placement="head"
            />
          )}
        <Suspense fallback={null}>
          <PublicChrome>
            <Navbar socialLinks={socialLinks} />
            <PageIntro />
          </PublicChrome>
        </Suspense>
        <main className="flex-1">{children}</main>
        <Suspense fallback={null}>
          <PublicChrome>
            <Footer
              siteName={settings.siteName}
              contactEmail={settings.contactEmail}
              contactPhone={settings.contactPhone}
              socialLinks={socialLinks}
            />
          </PublicChrome>
        </Suspense>
        {settings.customCode &&
          settings.customCodePlacement === "body" && (
            <SiteCustomCode
              code={settings.customCode}
              placement="body"
            />
          )}
      </body>
    </html>
  );
}
