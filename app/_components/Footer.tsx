import Image from "next/image";
import Link from "next/link";

const footerSections = [
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/global-reach", label: "Global Reach" },
      { href: "/partners", label: "Partners" },
      { href: "/contact", label: "Contact Us" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { href: "/advertisers", label: "For Advertisers" },
      { href: "/publishers", label: "For Publishers" },
      { href: "/services", label: "All Services" },
      { href: "/industries", label: "Industries" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/blogs", label: "Blogs & Insights" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact Us" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms-and-conditions", label: "Terms & Conditions" },
      { href: "/cookie-policy", label: "Cookie Policy" },
    ],
  },
];

export default function Footer({
  siteName,
  contactEmail,
  contactPhone,
  socialLinks,
}: {
  siteName: string;
  contactEmail: string;
  contactPhone: string;
  socialLinks: { href: string; label: string }[];
}) {
  return (
    <footer className="border-t border-slate-200 bg-[#071342] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-6">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white px-4 py-2.5 text-[#071342] shadow-md shadow-black/10 transition-shadow hover:shadow-lg"
            >
              <Image
                src="/images/logo.webp"
                alt={siteName}
                width={280}
                height={70}
                sizes="180px"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300/80">
              Global affiliate marketing and performance-driven digital
              advertising network connecting advertisers, brands, and publishers
              through measurable, result-oriented campaigns.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-lg bg-[#022378] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#01184F]"
              >
                Talk to Our Team
              </Link>
              <Link
                href="/contact"
                className="rounded-lg border border-slate-600 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#38D400]/60 hover:text-white"
              >
                Send an Inquiry
              </Link>
            </div>
            <div className="mt-5 space-y-2 text-sm text-slate-300">
              {contactEmail && (
                <a
                  href={`mailto:${contactEmail}`}
                  className="block transition-colors hover:text-white"
                >
                  {contactEmail}
                </a>
              )}
              {contactPhone && (
                <a
                  href={`tel:${contactPhone}`}
                  className="block transition-colors hover:text-white"
                >
                  {contactPhone}
                </a>
              )}
            </div>
            {socialLinks.length > 0 && (
              <nav
                aria-label="Social media"
                className="mt-5 flex flex-wrap gap-x-4 gap-y-2"
              >
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-slate-300 transition-colors hover:text-white"
                  >
                    {social.label}
                  </a>
                ))}
              </nav>
            )}
          </div>

          {/* Link Columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 sm:flex-row">
          <p className="text-xs text-slate-300">
            &copy; {siteName}. All rights reserved.
          </p>
          <p className="text-xs text-slate-300">
            Performance Marketing &bull; CPA &bull; CPL &bull; CPS &bull; CPI
          </p>
        </div>
      </div>
    </footer>
  );
}
