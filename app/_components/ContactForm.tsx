"use client";

import { useState, type FormEvent } from "react";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const interests = [
  "Advertiser partnership",
  "Publisher partnership",
  "Campaign planning",
  "Global expansion",
  "Other",
];

export default function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "We could not send your request.");
      }

      form.reset();
      setSubmitState({
        status: "success",
        message:
          result.message ||
          "Thanks — your request has been received. Our team will be in touch.",
      });
    } catch (error) {
      setSubmitState({
        status: "error",
        message:
          error instanceof Error
            ? error.message
            : "We could not send your request. Please try again.",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Full name" name="name" required>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your name"
            className="form-control"
          />
        </FormField>
        <FormField label="Work email" name="email" required>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
            className="form-control"
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Company" name="company">
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Company name"
            className="form-control"
          />
        </FormField>
        <FormField label="Phone" name="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 000 000 0000"
            className="form-control"
          />
        </FormField>
      </div>

      <FormField label="How can we help?" name="interest" required>
        <select
          id="interest"
          name="interest"
          required
          defaultValue=""
          className="form-control"
        >
          <option value="" disabled>
            Choose an option
          </option>
          {interests.map((interest) => (
            <option key={interest} value={interest}>
              {interest}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Tell us about your goals" name="message" required>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Share your audience, target market, campaign goals, or traffic details..."
          className="form-control resize-y"
        />
      </FormField>

      <div className="flex flex-col gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-5 text-slate-500">
          By submitting, you agree that we may contact you about your request.
        </p>
        <button
          type="submit"
          disabled={submitState.status === "submitting"}
          className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[#022378] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#022378]/15 transition-all hover:-translate-y-0.5 hover:bg-[#01184F] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
          {submitState.status === "submitting" ? "Sending..." : "Send inquiry"}
          <span aria-hidden="true">→</span>
        </button>
      </div>

      {submitState.status !== "idle" &&
        submitState.status !== "submitting" && (
          <p
            role={submitState.status === "error" ? "alert" : "status"}
            className={`rounded-xl border px-4 py-3 text-sm ${
              submitState.status === "success"
                ? "border-[#38D400]/25 bg-[#38D400]/10 text-[#247900]"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {submitState.message}
          </p>
        )}
    </form>
  );
}

function FormField({
  label,
  name,
  required = false,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-slate-600"
      >
        {label}
        {required && <span className="text-[#022378]"> *</span>}
      </label>
      {children}
    </div>
  );
}
