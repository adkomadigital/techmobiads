"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const colOneLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/publishers", label: "Publishers" },
  { href: "/advertisers", label: "Advertisers" },
  { href: "/services", label: "Services" },
  { href: "/global-reach", label: "Global Reach" },
  { href: "/blogs", label: "Blogs" },
];

const colTwoLinks = [
  { href: "/partners", label: "Partners" },
  { href: "/industries", label: "Industries" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  { href: "#facebook", label: "facebook" },
  { href: "#instagram", label: "instagram" },
  { href: "#x", label: "x" },
  { href: "#linkedin", label: "linkedin" },
  { href: "#youtube", label: "youtube" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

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
        className={`z-40 border-b border-white/60 bg-white/70 shadow-sm backdrop-blur-xl transition-all duration-300 ${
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
                alt="Techmobiads"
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
              href="/contact"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#022378] px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#01184F] hover:shadow sm:px-4 sm:py-2 sm:text-sm"
            >
              <span>Get Started</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#38D400]" />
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
                alt="Techmobiads"
                width={260}
                height={64}
                sizes="(max-width: 639px) 195px, 227px"
                className="h-12 w-auto object-contain sm:h-14"
              />
            </Link>

            <div className="w-10" />
          </div>

          {/* Main Content: Left Regions + 2-Column Links + Right Socials */}
          <div className="mx-auto flex w-full max-w-5xl flex-1 items-center py-8">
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
                {colOneLinks.map(renderLink)}
              </div>
              <div className="flex flex-col gap-4 sm:gap-5">
                {colTwoLinks.map(renderLink)}
              </div>
            </nav>

            {/* Vertical Socials (Right) */}
            <div className="ml-8 hidden flex-col items-center gap-5 sm:flex">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-xs font-semibold tracking-wider text-[#071342]/70 transition-colors hover:text-[#022378] [writing-mode:vertical-rl]"
                >
                  {social.label}
                </a>
              ))}
            </div>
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
