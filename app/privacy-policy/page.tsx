import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/app/_components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Techmobiads collects, uses, stores, and protects information submitted through its website.",
  robots: { index: true, follow: true },
};

const sections: LegalSection[] = [
  {
    title: "Who we are and this policy",
    paragraphs: [
      "Techmobiads operates this website and provides performance marketing information and partnership enquiries. This policy explains how we handle personal information when you browse the site or contact us.",
      "The data controller or business responsible for your information may depend on the service and your location. Where a separate agreement or privacy notice applies to a campaign or business relationship, that notice also applies.",
    ],
  },
  {
    title: "Information you provide",
    paragraphs: [
      "When you submit the contact form, we collect the information you enter so we can respond to your enquiry:",
    ],
    bullets: [
      "Your name and work email address.",
      "Company and phone number, if you choose to provide them.",
      "The topic you select and the message you send.",
    ],
  },
  {
    title: "How we use information",
    paragraphs: ["We use enquiry information to:"],
    bullets: [
      "Respond to your request and communicate with you about it.",
      "Review advertiser, publisher, and other partnership opportunities.",
      "Store and manage enquiries in our administrative system.",
      "Maintain, secure, and troubleshoot the website and prevent misuse.",
      "Meet legal obligations and establish or defend legal claims where necessary.",
    ],
  },
  {
    title: "How information is stored and shared",
    paragraphs: [
      "Contact enquiries are stored in the website's configured database and an email notification containing the enquiry is sent to the configured recipient. The website operator's hosting, database, and email service providers may process information on our behalf to operate these services.",
      "We do not sell contact-form information. We may disclose information when required by law, to protect people or the service, or as part of a business transfer, subject to applicable law.",
      "Service providers and infrastructure may process information in countries other than the country where you are located. Applicable safeguards depend on the providers and jurisdictions involved.",
    ],
  },
  {
    title: "Retention",
    paragraphs: [
      "We keep enquiry information only for as long as reasonably needed to respond, manage a business relationship, meet legal requirements, and resolve disputes. Retention periods may vary based on the enquiry and legal obligations. Contact us to ask about information associated with your enquiry.",
    ],
  },
  {
    title: "Your privacy choices",
    paragraphs: [
      "Depending on where you live, privacy laws may give you rights to request access to, correction or deletion of, or a copy of your personal information, or to object to or restrict certain processing. You may also have the right to complain to a privacy regulator. We will handle requests as required by applicable law and may need to verify your identity.",
      "To make a request or ask a privacy question, contact us through the website's contact page. We may retain information where the law permits or requires it.",
    ],
  },
  {
    title: "Security and children's privacy",
    paragraphs: [
      "We use administrative and technical measures intended to protect information, but no internet transmission or storage system can be guaranteed completely secure.",
      "This website is intended for business audiences and is not directed to children. Please do not submit children's personal information through the site.",
    ],
  },
  {
    title: "Changes and contact",
    paragraphs: [
      "We may update this policy as our website or practices change. The updated date at the top indicates when this page was last revised. Material changes will be reflected on this page.",
      "For questions or requests relating to this policy, use the contact page on this website.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      summary="How we handle information when you visit our website or contact Techmobiads."
      updated="December 15, 2026"
      sections={sections}
    />
  );
}
