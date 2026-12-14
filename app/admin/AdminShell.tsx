"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const navigation = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/settings", label: "Settings" },
];

export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const currentPage =
    navigation.find((item) => item.href === pathname)?.label ?? "Admin";

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#071342] lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="border-b border-slate-200 bg-white lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-[260px] lg:flex-col lg:border-b-0 lg:border-r">
        <Link
          href="/admin/dashboard"
          className="flex h-16 items-center gap-3 border-b border-slate-100 px-5"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#022378] text-sm font-black text-white">
            T
          </span>
          <span className="text-sm font-extrabold tracking-tight">
            Techmobiads
            <span className="ml-2 rounded-full bg-[#38D400]/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#268000]">
              Admin
            </span>
          </span>
        </Link>

        <nav
          aria-label="Admin navigation"
          className="flex gap-2 overflow-x-auto p-3 lg:flex-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:p-4"
        >
          {navigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-[#022378] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-[#022378]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${
                    isActive ? "bg-[#7FE34B]" : "bg-slate-300"
                  }`}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden border-t border-slate-100 p-4 text-xs leading-5 text-slate-500 lg:block">
          Admin workspace
          <br />
          Manage leads and site configuration.
        </div>
      </aside>

      <div className="min-w-0 lg:col-start-2">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="flex min-h-16 items-center justify-between gap-4 px-5 sm:px-8">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                Admin workspace
              </p>
              <h1 className="text-lg font-bold text-[#071342]">{currentPage}</h1>
            </div>
            <Link
              href="/"
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:border-[#022378]/30 hover:text-[#022378]"
            >
              View site
            </Link>
          </div>
        </header>

        <div className="p-5 sm:p-8 lg:p-10">{children}</div>
      </div>
    </div>
  );
}
