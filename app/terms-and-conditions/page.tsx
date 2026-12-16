import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/app/_components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the terms that apply when you access and use the Techmobiads website.",
  robots: { index: true, follow: true },
};

const sections: LegalSection[] = [
  {
    title: "Agreement to these terms",
    paragraphs: [
      "These terms apply to your access to and use of the Techmobiads website. By using the website, you agree to these terms. If you do not agree, do not use the website.",
      "These terms govern website use only. Any advertising, publisher, or other services are subject to a separate written agreement, which will govern if it conflicts with these website terms.",
    ],
  },
  {
    title: "Permitted use",
    paragraphs: ["You agree to use the website lawfully and responsibly. You must not:"],
    bullets: [
      "Use the site in a way that violates applicable law or another person's rights.",
      "Attempt to gain unauthorized access to the site, its systems, or another user's account.",
      "Interfere with site availability, security, or normal operation, including by introducing malicious code.",
      "Use automated tools to scrape or copy site content in a way that burdens or disrupts the service.",
      "Submit information that is knowingly false, unlawful, or harmful.",
    ],
  },
  {
    title: "Website content and availability",
    paragraphs: [
      "Website text, branding, graphics, and other materials are provided for general informational purposes. Unless otherwise stated, they belong to Techmobiads or its licensors and may not be copied, republished, or commercially exploited without permission, except where applicable law allows.",
      "We aim to keep the website available and current, but do not promise uninterrupted access, error-free operation, or that all information is complete or up to date. We may change or remove content or features without notice.",
    ],
  },
  {
    title: "Enquiries and business relationships",
    paragraphs: [
      "Submitting an enquiry does not create a client, publisher, agency, employment, or other business relationship, and does not guarantee that we will accept or respond to a proposed opportunity. Do not send confidential or sensitive information through the general contact form.",
    ],
  },
  {
    title: "Third-party services and links",
    paragraphs: [
      "The website may link to third-party websites or services. We do not control and are not responsible for their content, availability, or practices. Accessing third-party services is at your discretion and subject to their own terms and policies.",
    ],
  },
  {
    title: "Disclaimers and liability",
    paragraphs: [
      "To the extent permitted by law, the website and its content are provided on an \"as is\" and \"as available\" basis, without warranties not expressly stated in a separate written agreement. Nothing in these terms excludes a warranty or right that cannot legally be excluded.",
      "To the extent permitted by applicable law, Techmobiads is not liable for indirect or consequential loss arising from website use. These terms do not limit liability that cannot lawfully be limited, including liability for fraud or intentional misconduct where applicable.",
    ],
  },
  {
    title: "Suspension, changes, and governing law",
    paragraphs: [
      "We may suspend or restrict access where reasonably necessary to protect the site, users, or our legal rights. We may update these terms by posting a revised version here; continued use after an update means you accept the revised terms to the extent permitted by law.",
      "The governing law and courts for a dispute depend on the contracting entity, the relationship, and applicable law. A separate written service agreement may specify these terms. Nothing here removes any mandatory protections available to you under local law.",
    ],
  },
  {
    title: "Contact",
    paragraphs: [
      "Questions about these terms can be sent through the contact page on this website.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & Conditions"
      summary="The terms for accessing and using the Techmobiads website."
      updated="December 15, 2026"
      sections={sections}
    />
  );
}
