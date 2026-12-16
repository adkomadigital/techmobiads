"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { PublicSiteSettings } from "@/src/server/config/site-settings";

type SettingsForm = PublicSiteSettings & { smtpPassword: string };
type TextSetting = {
  [Key in keyof SettingsForm]: SettingsForm[Key] extends string ? Key : never;
}[keyof SettingsForm];
type SimpleTextSetting = Exclude<TextSetting, "customCodePlacement">;
type Tab = "site" | "smtp";

function TextField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  autoComplete,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-[#071342]">
        {label}
      </span>
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#071342] outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:-translate-y-px focus:border-[#022378] focus:shadow-[0_0_0_3px_rgba(2,35,120,0.10)]"
      />
    </label>
  );
}

function TextAreaField({
  label,
  name,
  value,
  onChange,
  help,
  rows = 3,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  help?: string;
  rows?: number;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-[#071342]">
        {label}
      </span>
      <textarea
        name={name}
        value={value}
        rows={rows}
        onChange={(event) => onChange(event.target.value)}
        className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-[#071342] outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:-translate-y-px focus:border-[#022378] focus:shadow-[0_0_0_3px_rgba(2,35,120,0.10)]"
      />
      {help && <span className="mt-2 block text-xs leading-5 text-slate-500">{help}</span>}
    </label>
  );
}

export default function SettingsEditor({
  initialSettings,
  initialSmtpPasswordConfigured,
}: {
  initialSettings: PublicSiteSettings;
  initialSmtpPasswordConfigured: boolean;
}) {
  const router = useRouter();
  const [form, setForm] = useState<SettingsForm>({
    ...initialSettings,
    smtpPassword: "",
  });
  const [activeTab, setActiveTab] = useState<Tab>("site");
  const [saveState, setSaveState] = useState<
    "saved" | "pending" | "saving" | "error"
  >("saved");
  const [errorMessage, setErrorMessage] = useState("");
  const [smtpPasswordConfigured, setSmtpPasswordConfigured] = useState(
    initialSmtpPasswordConfigured
  );
  const latestForm = useRef(form);
  const pendingForm = useRef<SettingsForm | null>(null);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isSaving = useRef(false);
  const hasChanges = useRef(false);

  const processSaveQueue = useCallback(async () => {
    if (isSaving.current) return;
    isSaving.current = true;

    while (pendingForm.current) {
      const settings = pendingForm.current;
      pendingForm.current = null;
      setSaveState("saving");
      setErrorMessage("");

      try {
        const response = await fetch("/api/admin/settings", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify(settings),
        });
        const result = (await response.json()) as {
          message?: string;
          smtpPasswordConfigured?: boolean;
        };

        if (!response.ok) {
          throw new Error(result.message || "Unable to save settings.");
        }

        if (typeof result.smtpPasswordConfigured === "boolean") {
          setSmtpPasswordConfigured(result.smtpPasswordConfigured);
        }
        setSaveState(pendingForm.current ? "saving" : "saved");
        router.refresh();
      } catch (error) {
        setSaveState("error");
        setErrorMessage(
          error instanceof Error ? error.message : "Unable to save settings."
        );
        break;
      }
    }

    isSaving.current = false;
  }, [router]);

  useEffect(() => {
    if (!hasChanges.current) return;

    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      pendingForm.current = latestForm.current;
      void processSaveQueue();
    }, 700);

    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [form, processSaveQueue]);

  useEffect(
    () => () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    },
    []
  );

  function updateForm(updated: SettingsForm) {
    hasChanges.current = true;
    latestForm.current = updated;
    setForm(updated);
    setSaveState("pending");
    setErrorMessage("");
  }

  function updateText(name: SimpleTextSetting, value: string) {
    updateForm({ ...latestForm.current, [name]: value });
  }

  function updateCodePlacement(value: "head" | "body") {
    updateForm({ ...latestForm.current, customCodePlacement: value });
  }

  function updateSecure(value: boolean) {
    updateForm({ ...latestForm.current, smtpSecure: value });
  }

  function retrySave() {
    pendingForm.current = latestForm.current;
    void processSaveQueue();
  }

  const saveLabel = {
    saved: "All changes saved",
    pending: "Saving changes shortly...",
    saving: "Saving...",
    error: "Save failed",
  }[saveState];

  function field(name: SimpleTextSetting, label: string, options?: {
    placeholder?: string;
    type?: string;
    autoComplete?: string;
  }) {
    return (
      <TextField
        key={name}
        name={name}
        label={label}
        value={form[name]}
        onChange={(value) => updateText(name, value)}
        {...options}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className={`h-2.5 w-2.5 rounded-full ${
              saveState === "error"
                ? "bg-red-500"
                : saveState === "saved"
                  ? "bg-[#38A900]"
                  : "animate-pulse bg-amber-500"
            }`}
          />
          <p
            role={saveState === "error" ? "alert" : "status"}
            className={`text-sm font-semibold ${
              saveState === "error" ? "text-red-700" : "text-slate-600"
            }`}
          >
            {saveState === "error" ? errorMessage : saveLabel}
          </p>
        </div>
        {saveState === "error" && (
          <button
            type="button"
            onClick={retrySave}
            className="text-sm font-bold text-[#022378] hover:underline"
          >
            Retry save
          </button>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div
          role="tablist"
          aria-label="Settings categories"
          className="flex border-b border-slate-200 px-4 pt-3 sm:px-6"
        >
          {([
            ["site", "Site details & SEO"],
            ["smtp", "SMTP email"],
          ] as const).map(([tab, label]) => (
            <button
              key={tab}
              id={`settings-tab-${tab}`}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              aria-controls={`settings-panel-${tab}`}
              onClick={() => setActiveTab(tab)}
              className={`relative -mb-px min-h-12 border-b-2 px-4 text-sm font-bold transition-colors duration-200 ${
                activeTab === tab
                  ? "border-[#022378] text-[#022378]"
                  : "border-transparent text-slate-500 hover:text-[#071342]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {activeTab === "site" ? (
          <div
            id="settings-panel-site"
            role="tabpanel"
            aria-labelledby="settings-tab-site"
            className="space-y-9 p-5 sm:p-7"
          >
            <section className="space-y-5">
              <div>
                <h2 className="text-lg font-bold text-[#071342]">Site identity</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Public business details used across your website.
                </p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                {field("siteName", "Company / site name")}
                {field("siteUrl", "Website URL", {
                  placeholder: "https://example.com",
                })}
                {field("contactEmail", "Public contact email", {
                  type: "email",
                  autoComplete: "email",
                })}
                {field("contactPhone", "Public phone", {
                  type: "tel",
                  autoComplete: "tel",
                })}
                <div className="sm:col-span-2">
                  {field("contactAddress", "Business address")}
                </div>
              </div>
            </section>

            <section className="space-y-5 border-t border-slate-100 pt-8">
              <div>
                <h2 className="text-lg font-bold text-[#071342]">Social links</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Leave a link empty to hide that social profile from the site.
                </p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                {field("socialFacebook", "Facebook URL", {
                  placeholder: "https://facebook.com/your-page",
                })}
                {field("socialInstagram", "Instagram URL", {
                  placeholder: "https://instagram.com/your-profile",
                })}
                {field("socialX", "X URL", {
                  placeholder: "https://x.com/your-profile",
                })}
                {field("socialLinkedIn", "LinkedIn URL", {
                  placeholder: "https://linkedin.com/company/your-company",
                })}
                {field("socialYouTube", "YouTube URL", {
                  placeholder: "https://youtube.com/@your-channel",
                })}
              </div>
            </section>

            <section className="space-y-5 border-t border-slate-100 pt-8">
              <div>
                <h2 className="text-lg font-bold text-[#071342]">
                  Search metadata
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  These values provide the site-wide defaults. Individual pages
                  may use their own titles and descriptions.
                </p>
              </div>
              <div className="space-y-5">
                {field("metaTitle", "Default page title")}
                <TextAreaField
                  label="Default meta description"
                  name="metaDescription"
                  value={form.metaDescription}
                  onChange={(value) => updateText("metaDescription", value)}
                  rows={3}
                />
                <TextField
                  label="Meta keywords (comma-separated)"
                  name="metaKeywords"
                  value={form.metaKeywords}
                  onChange={(value) => updateText("metaKeywords", value)}
                  placeholder="performance marketing, affiliate marketing"
                />
              </div>
            </section>

            <section className="space-y-5 border-t border-slate-100 pt-8">
              <div>
                <h2 className="text-lg font-bold text-[#071342]">
                  Custom head/body code
                </h2>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Add trusted HTML or JavaScript snippets such as verification
                  meta tags, analytics scripts, or a noscript fallback. Only
                  administrators can edit this code. Raw JavaScript is also
                  accepted and wrapped automatically.
                </p>
              </div>
              <div className="grid gap-5 sm:grid-cols-[1fr_180px]">
                <TextAreaField
                  label="HTML / JavaScript snippet"
                  name="customCode"
                  value={form.customCode}
                  onChange={(value) => updateText("customCode", value)}
                  help="The snippet is inserted on every public page. Only add code from a source you trust, and handle any required visitor consent."
                  rows={7}
                />
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-[#071342]">
                    Placement
                  </span>
                  <select
                    value={form.customCodePlacement}
                    onChange={(event) =>
                      updateCodePlacement(event.target.value as "head" | "body")
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#071342] outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#022378] focus:shadow-[0_0_0_3px_rgba(2,35,120,0.10)]"
                  >
                    <option value="head">Head (before interactive)</option>
                    <option value="body">Body (after interactive)</option>
                  </select>
                </label>
              </div>
            </section>
          </div>
        ) : (
          <div
            id="settings-panel-smtp"
            role="tabpanel"
            aria-labelledby="settings-tab-smtp"
            className="space-y-8 p-5 sm:p-7"
          >
            <section>
              <h2 className="text-lg font-bold text-[#071342]">
                Outgoing email server
              </h2>
              <p className="mt-1 text-sm leading-6 text-slate-500">
                Used to send notifications when someone submits the contact
                form. Credentials stay on the server and the password is never
                displayed here.
              </p>
            </section>

            <div className="grid gap-5 sm:grid-cols-2">
              {field("smtpHost", "SMTP host", {
                placeholder: "smtp.example.com",
              })}
              {field("smtpPort", "SMTP port", { placeholder: "587" })}
              {field("smtpUser", "SMTP username", {
                autoComplete: "username",
              })}
              <TextField
                label="SMTP password / app password"
                name="smtpPassword"
                type="password"
                autoComplete="new-password"
                value={form.smtpPassword}
                placeholder={
                  smtpPasswordConfigured
                    ? "Password saved; leave blank to keep it"
                    : "Enter SMTP password"
                }
                onChange={(value) => updateText("smtpPassword", value)}
              />
              {field("smtpFromName", "Sender name")}
              {field("smtpFromEmail", "Sender email", { type: "email" })}
              {field("smtpTo", "Lead notification recipient", {
                type: "email",
              })}
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[#071342]">
                  Secure SMTP connection
                </span>
                <select
                  value={form.smtpSecure ? "true" : "false"}
                  onChange={(event) =>
                    updateSecure(event.target.value === "true")
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#071342] outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#022378] focus:shadow-[0_0_0_3px_rgba(2,35,120,0.10)]"
                >
                  <option value="false">Disabled (STARTTLS, usually port 587)</option>
                  <option value="true">Enabled (TLS, usually port 465)</option>
                </select>
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
