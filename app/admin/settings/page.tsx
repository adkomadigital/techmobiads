import { Suspense } from "react";
import type { Metadata } from "next";
import { io } from "next/cache";
import SettingsEditor from "@/app/admin/settings/SettingsEditor";
import {
  getUncachedSiteSettings,
  toPublicSiteSettings,
} from "@/src/server/config/site-settings";

export const metadata: Metadata = {
  title: "Admin settings",
  robots: { index: false, follow: false },
};

export default function AdminSettingsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <section>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#38A900]">
          Configuration
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071342]">
          Settings
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Update your website details and email delivery. Changes save
          automatically as you edit.
        </p>
      </section>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
            Loading current settings...
          </div>
        }
      >
        <SettingsPanel />
      </Suspense>
    </div>
  );
}

async function SettingsPanel() {
  await io();
  const settings = await getUncachedSiteSettings();
  return (
    <SettingsEditor
      initialSettings={toPublicSiteSettings(settings)}
      initialSmtpPasswordConfigured={Boolean(settings.smtpPassword)}
    />
  );
}
