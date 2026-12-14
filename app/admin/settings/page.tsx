import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin settings",
  robots: { index: false, follow: false },
};

type Setting = {
  label: string;
  value: string;
};

function SettingsSection({
  title,
  description,
  settings,
}: {
  title: string;
  description: string;
  settings: Setting[];
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
        <h3 className="font-bold text-[#071342]">{title}</h3>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
      <dl className="divide-y divide-slate-100">
        {settings.map((setting) => (
          <div
            key={setting.label}
            className="grid gap-1 px-5 py-4 sm:grid-cols-[220px_1fr] sm:gap-6 sm:px-6"
          >
            <dt className="text-sm font-semibold text-slate-600">
              {setting.label}
            </dt>
            <dd className="break-all text-sm text-[#071342]">{setting.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function configuredValue(value: string | undefined) {
  return value?.trim() || "Not configured";
}

export default function AdminSettingsPage() {
  const mailPassword = process.env.MAIL_PASSWORD?.trim();

  const siteSettings = [
    { label: "Site name", value: "Techmobiads" },
    {
      label: "Website URL",
      value: configuredValue(process.env.NEXT_PUBLIC_SITE_URL),
    },
    {
      label: "Contact email",
      value: configuredValue(process.env.MAIL_TO),
    },
  ];

  const smtpSettings = [
    { label: "SMTP host", value: configuredValue(process.env.MAIL_HOST) },
    { label: "SMTP port", value: process.env.MAIL_PORT || "587" },
    {
      label: "Secure connection",
      value: process.env.MAIL_SECURE === "true" ? "Enabled" : "Disabled",
    },
    { label: "SMTP username", value: configuredValue(process.env.MAIL_USER) },
    {
      label: "SMTP password",
      value: mailPassword ? "Configured (value hidden)" : "Not configured",
    },
    {
      label: "From name",
      value: process.env.MAIL_FROM_NAME?.trim() || "Techmobiads",
    },
    {
      label: "From email",
      value: configuredValue(process.env.MAIL_FROM_EMAIL),
    },
    { label: "Lead recipient", value: configuredValue(process.env.MAIL_TO) },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#38A900]">
          Configuration
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071342]">
          Settings
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Current site and email configuration. These values are read-only and
          come from the server environment.
        </p>
      </section>

      <div className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm leading-6 text-blue-900">
        To change a setting, update your local environment file and restart the
        app. SMTP passwords are never displayed here.
      </div>

      <SettingsSection
        title="Site details"
        description="Public identity and contact information."
        settings={siteSettings}
      />
      <SettingsSection
        title="Email delivery (SMTP)"
        description="Configuration used for contact lead notifications."
        settings={smtpSettings}
      />
    </div>
  );
}
