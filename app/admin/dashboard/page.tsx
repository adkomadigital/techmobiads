import { Suspense } from "react";
import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { ContactLead } from "@/src/server/models/contact.model";
import { getDatabase } from "@/src/server/config/db";

export const metadata: Metadata = {
  title: "Admin dashboard",
  robots: { index: false, follow: false },
};

export default function AdminDashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#38A900]">
          Overview
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071342]">
          Dashboard
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Review incoming enquiries and manage your site settings.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-slate-500">Contact leads</p>
          <Suspense
            fallback={
              <p className="mt-3 text-3xl font-extrabold text-[#071342]">...</p>
            }
          >
            <LeadCount />
          </Suspense>
          <Link
            href="/admin/leads"
            className="mt-4 inline-flex text-sm font-bold text-[#022378] hover:underline"
          >
            View leads
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-slate-500">Site settings</p>
          <p className="mt-3 text-lg font-bold text-[#071342]">
            SMTP and site details
          </p>
          <Link
            href="/admin/settings"
            className="mt-4 inline-flex text-sm font-bold text-[#022378] hover:underline"
          >
            View settings
          </Link>
        </div>
      </section>
    </div>
  );
}

async function LeadCount() {
  await io();

  let count: number;
  try {
    await getDatabase();
    count = await ContactLead.count();
  } catch (error) {
    console.error("Unable to load admin dashboard lead count", error);
    return (
      <p className="mt-3 text-sm font-semibold text-red-700">
        Lead count unavailable. Check the database connection.
      </p>
    );
  }

  return (
    <p className="mt-3 text-3xl font-extrabold text-[#071342]">{count}</p>
  );
}
