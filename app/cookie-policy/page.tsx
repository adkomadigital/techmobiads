import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/app/_components/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Find out how Techmobiads uses cookies and similar technologies on this website.",
  robots: { index: true, follow: true },
};

const sections: LegalSection[] = [
  {
    title: "What cookies are",
    paragraphs: [
      "Cookies are small files that a website can store in your browser. Similar technologies can store or access information on your device. This page describes the cookies used by this website based on its current implementation.",
    ],
  },
  {
    title: "Essential administrator session cookie",
    paragraphs: [
      "When an administrator signs in, the site sets an `admin_session` cookie containing the authentication session. It is necessary to keep the administrator signed in and protect the private admin area.",
    ],
    bullets: [
      "HttpOnly: browser scripts cannot read the cookie.",
      "Secure in production: browsers send it only over HTTPS.",
      "SameSite=Lax and scoped to the site path.",
      "Expires after one hour; signing out or clearing browser cookies can end the session sooner.",
    ],
  },
  {
    title: "Other cookies and tracking",
    paragraphs: [
      "The current website code does not intentionally set advertising, analytics, or cross-site tracking cookies for public visitors. Hosting or security infrastructure may process technical request data under its own configuration and policies.",
      "If analytics, advertising, or other optional cookie-based tools are added, this policy should be updated and any consent required by applicable law should be collected before those tools are used.",
    ],
  },
  {
    title: "Managing cookies",
    paragraphs: [
      "You can use your browser settings to view, block, or delete cookies. Blocking essential cookies may prevent administrator login from working correctly. Browser controls differ by browser and device.",
    ],
  },
  {
    title: "Changes and questions",
    paragraphs: [
      "We may update this policy when the site changes. The date at the top shows the latest revision. For questions about cookies or privacy, contact us through the website's contact page.",
    ],
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Cookie Policy"
      summary="The cookies and similar technologies used by the Techmobiads website."
      updated="December 15, 2026"
      sections={sections}
    />
  );
}
