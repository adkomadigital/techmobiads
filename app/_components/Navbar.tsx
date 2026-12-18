"use client";

import { useState, useEffect, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import services from "@/app/_data/services";

const colOneLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/publishers", label: "Publishers" },
  { href: "/advertisers", label: "Advertisers" },
  { href: "/services", label: "Services" },
  { href: "/global-reach", label: "Global Reach" },
  { href: "/blogs", label: "Blogs" },
];

const serviceNavGroups = [
  {
    title: "Digital marketing & growth",
    services: services.filter((service) => service.category === "growth"),
  },
  {
    title: "Development & tech",
    services: services.filter((service) => service.category === "technology"),
  },
];

const colTwoLinks = [
  { href: "/partners", label: "Partners" },
  { href: "/industries", label: "Industries" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

const scrolledNavbarStyle: CSSProperties = {
  borderBottomColor: "rgb(255 255 255 / 55%)",
  backgroundColor: "rgb(245 248 252 / 48%)",
  boxShadow: "0 4px 20px rgb(7 19 66 / 6%)",
  WebkitBackdropFilter: "blur(16px) saturate(145%)",
  backdropFilter: "blur(16px) saturate(145%)",
};

export default function Navbar({
  socialLinks,
  siteName,
}: {
  socialLinks: { href: string; label: string }[];
  siteName: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolledOnDesktop, setIsScrolledOnDesktop] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const updateScrollState = () =>
      setIsScrolledOnDesktop(window.innerWidth >= 1024 && window.scrollY > 0);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [isHome]);

  const renderLink = (link: { href: string; label: string }) => {
    const isActive =
      link.href === "/"
        ? pathname === "/"
        : pathname === link.href || pathname.startsWith(`${link.href}/`);

    return (
      <Link
        key={link.href}
        href={link.href}
        onClick={() => setMenuOpen(false)}
        className={`group inline-flex items-center gap-3 text-2xl font-bold tracking-tight transition-all duration-200 sm:text-3xl ${isActive
          ? "text-[#022378]"
          : "text-[#071342] hover:translate-x-1.5 hover:text-[#022378]"
          }`}
      >
        <span>{link.label}</span>
        {isActive && (
          <span className="h-2 w-2 rounded-full bg-[#38D400]" />
        )}
      </Link>
    );
  };

  return (
    <>
      <header
        style={isHome && isScrolledOnDesktop ? scrolledNavbarStyle : undefined}
        className={`z-40 border-b border-white/60 bg-white/70 shadow-sm backdrop-blur-xl transition-all duration-300 ${
          isHome && !isScrolledOnDesktop ? "navbar--over-home-hero" : ""
        } ${
          isHome ? "fixed top-0 left-0 right-0" : "sticky top-0"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:grid sm:h-20 sm:grid-cols-3 sm:px-6 lg:px-8">

          <div className="flex items-center justify-start ">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              onPointerUp={(event) => {
                if (event.pointerType === "touch") setMenuOpen(true);
              }}
              aria-expanded={menuOpen}
              aria-label="Open navigation menu"
              className="group inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-xl text-lg font-medium text-[#071342] transition-all duration-200 hover:border-[#022378]/40 hover:bg-[#022378]/5 sm:h-auto sm:w-auto sm:justify-start sm:px-2 sm:py-2"
            >
              <div className="relative flex h-4 w-5 flex-col justify-between">
                <span className="block h-0.5 w-5 rounded-full bg-[#071342] transition-all duration-300 group-hover:w-4" />
                <span className="block h-0.5 w-3.5 rounded-full bg-[#022378] transition-all duration-200 group-hover:w-5" />
                <span className="block h-0.5 w-5 rounded-full bg-[#071342] transition-all duration-300 group-hover:w-4" />
              </div>
              <span className="hidden text-xs font-semibold uppercase tracking-wider sm:inline">
                Menu
              </span>
            </button>
          </div>

          <div className="flex items-center justify-center">
            <Link
              href="/"
              className="flex items-center transition-transform duration-200 hover:scale-[1.02]"
            >
              <Image
                src="/images/logo.webp"
                alt={siteName}
                width={280}
                height={70}
                sizes="(max-width: 639px) 144px, 256px"
                className="h-9 w-auto object-contain sm:h-16"
              />
            </Link>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center justify-end gap-2 sm:gap-3">
           
            <Link
              href="https://techmobiads.trackier.io/"
              aria-label="Login to Techmobiads"
              className="group inline-flex min-h-11 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl border border-white/20 bg-gradient-to-br from-[#0b3b91] via-[#022378] to-[#01184F] px-3.5 text-xs font-bold text-white shadow-[0_6px_18px_rgba(2,35,120,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#87CEFA]/60 hover:shadow-[0_10px_26px_rgba(2,35,120,0.32)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#87CEFA] sm:px-4 sm:text-sm"
            >
              
              <span className="grid h-7 w-7 place-items-center rounded-lg border border-white/15 bg-white/10 text-[#d9f1ff] transition-colors duration-300 group-hover:bg-white/20">

                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4"
                >
                  <path
                    d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10 16l4-4-4-4m4 4H3"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </svg>
              </span>
              <span>Login</span>
              <span className="h-2 w-2 rounded-full bg-[#39CC00] shadow-[0_0_10px_rgba(57,204,0,0.8)]" />
            </Link>
          </div>
        </div>
      </header>

      {/* Slide-from-Left Full-Screen Menu Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-white transition-transform duration-300 ease-out ${menuOpen ? "translate-x-0" : "-translate-x-full pointer-events-none"
          }`}
        aria-hidden={!menuOpen}
      >
        <div className="relative flex h-full w-full flex-col justify-between px-6 py-6 sm:px-10">
          {/* Top-Left Close Button & Center Logo */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#071342] transition-colors hover:bg-slate-100 hover:text-[#022378]"
            >
              <svg
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <Link href="/" onClick={() => setMenuOpen(false)}>
              <Image
                src="/images/logo.webp"
                alt={siteName}
                width={260}
                height={64}
                sizes="(max-width: 639px) 195px, 227px"
                className="h-12 w-auto object-contain sm:h-14"
              />
            </Link>

            <div className="w-10" />
          </div>

          {/* Main Content: Left Regions + 2-Column Links + Right Socials */}
          <div className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 items-start overflow-y-auto py-8">
            {/* Vertical Regions (Left) */}
            <div className="mr-8 hidden items-center sm:flex md:mr-14">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#071342]/60 [writing-mode:vertical-rl] rotate-180">
                INDIA &nbsp;|&nbsp; SINGAPORE &nbsp;|&nbsp; UAE &nbsp;|&nbsp; UK &nbsp;|&nbsp; USA
              </p>
            </div>

            {/* 2-Column Navigation Links */}
            <nav
              className="grid flex-1 grid-cols-1 gap-x-16 gap-y-4 sm:grid-cols-2 sm:gap-y-5"
              aria-label="Full screen navigation"
            >
              <div className="flex flex-col gap-4 sm:gap-5">
                {colOneLinks.map((link) => (
                  <div key={link.href}>
                    {renderLink(link)}
                    {link.href === "/services" && (
                      <div className="ml-1 mt-3 space-y-4 border-l border-slate-200 pl-4">
                        {serviceNavGroups.map((group) => (
                          <section key={group.title}>
                            <Link
                              href="/services#service-directory"
                              onClick={() => setMenuOpen(false)}
                              className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#022378] transition-colors hover:text-[#38A900]"
                            >
                              {group.title}
                            </Link>
                            <div className="mt-1.5 grid grid-cols-1 gap-x-2 gap-y-0.5 sm:grid-cols-2">
                              {group.services.map((service) => (
                                <Link
                                  key={service.slug}
                                  href={`/services/${service.slug}`}
                                  onClick={() => setMenuOpen(false)}
                                  aria-current={
                                    pathname === `/services/${service.slug}`
                                      ? "page"
                                      : undefined
                                  }
                                  className={`rounded-md px-2 py-1 text-sm leading-5 transition-colors hover:bg-[#022378]/5 hover:text-[#022378] ${
                                    pathname === `/services/${service.slug}`
                                      ? "font-bold text-[#022378]"
                                      : "font-medium text-slate-600"
                                  }`}
                                >
                                  {service.title}
                                </Link>
                              ))}
                            </div>
                          </section>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-4 sm:gap-5">
                {colTwoLinks.map(renderLink)}
              </div>
            </nav>

            {/* Vertical Socials (Right) */}
            {socialLinks.length > 0 && (
              <div className="ml-8 hidden flex-col items-center gap-5 sm:flex">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold tracking-wider text-[#071342]/70 transition-colors hover:text-[#022378] [writing-mode:vertical-rl]"
                >
                  {social.label}
                </a>
              ))}
              </div>
            )}
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
            <p className="text-xs font-medium text-slate-500">
              Global Performance &amp; Affiliate Marketing Network
            </p>
            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-[#071342] transition-colors hover:border-[#022378]/40"
              >
                Contact
              </Link>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg bg-[#071342] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#022378]"
              >
                Send an inquiry
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
