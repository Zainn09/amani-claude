import React, { useState } from "react";
import { COMPANY, DIVISION_OPTIONS, INQUIRY_CATEGORIES, PARTNERSHIP_TYPES } from "../lib/site";
import { Field } from "./ui";

export type Values = Record<string, string>;
export type Status = "idle" | "sending" | "success" | "error";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s-]{7,20}$/;

/** Sends to a configured endpoint when available; otherwise opens a real,
 *  pre-addressed email so the inquiry is genuinely delivered by the visitor. */
export async function dispatch(payload: Values, subject: string): Promise<"endpoint" | "mailto"> {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, subject, source: window.location.pathname }),
    });
    if (!res.ok) throw new Error(`Submission failed (${res.status})`);
    return "endpoint";
  }
  const body = Object.entries(payload)
    .filter(([k]) => k !== "consent")
    .map(([k, v]) => `${k.replace(/_/g, " ")}: ${v}`)
    .join("\n");
  const href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = href;
  return "mailto";
}

export function useInquiry(initial: Values, opts: { required: string[]; subject: string }) {
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Values>({});
  const [status, setStatus] = useState<Status>("idle");
  const [mode, setMode] = useState<"endpoint" | "mailto">(
    (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) ? "endpoint" : "mailto",
  );

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const t = e.target;
    const name = t.name;
    const value = t instanceof HTMLInputElement && t.type === "checkbox" ? (t.checked ? "yes" : "") : t.value;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((er) => ({ ...er, [name]: "" }));
  };

  const validate = () => {
    const next: Values = {};
    opts.required.forEach((f) => {
      if (!values[f]?.trim()) next[f] = "This field is required.";
    });
    if (values.email && !EMAIL.test(values.email.trim())) next.email = "Enter a valid business email address.";
    if (values.phone && !PHONE.test(values.phone.trim())) next.phone = "Enter a valid phone number.";
    if (values.consent && values.consent !== "yes") next.consent = "Please confirm before submitting.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (values.website) return; // honeypot
    if (!validate()) {
      const first = document.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }
    setStatus("sending");
    try {
      const m = await dispatch(values, opts.subject);
      setMode(m);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
    setStatus("idle");
  };

  return { values, errors, status, mode, set, submit, reset };
}

/* -------------------------------------------------------------------------- */

export function SuccessPanel({ mode, onReset }: { mode: "endpoint" | "mailto"; onReset: () => void }) {
  return (
    <div className="border border-gold/40 bg-obsidian p-8 text-ivory md:p-12" role="status" aria-live="polite">
      <span className="inline-flex h-12 w-12 items-center justify-center border border-gold">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-gold" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 12.5 9.5 18 20 6.5" />
        </svg>
      </span>
      <h3 className="mt-7 font-display text-[clamp(1.5rem,3vw,2.4rem)] font-semibold uppercase leading-[1.06] tracking-[-0.03em]">
        Thank you for connecting with AMANI.
      </h3>
      <p className="mt-5 max-w-xl leading-relaxed text-silver/75">
        {mode === "endpoint"
          ? "Your inquiry has been received. Our team will review the information and follow up through the contact details provided."
          : "Your inquiry has been prepared in your email application, addressed to info@amanigroup.net. Press send to deliver it — our team will review the information and follow up through the contact details provided."}
      </p>
      <p className="mt-4 text-xs leading-relaxed text-silver/50">
        Submission of an inquiry does not create a business relationship or guarantee a partnership.
      </p>
      <button onClick={onReset} className="kicker mt-8 border border-ivory/25 px-6 py-3 transition-colors hover:bg-ivory hover:text-obsidian">
        Send another inquiry
      </button>
    </div>
  );
}

export function ErrorPanel() {
  return (
    <div className="border border-red-500/50 bg-red-950/20 p-6 text-ivory" role="alert">
      <p className="kicker text-red-400">Submission failed</p>
      <p className="mt-3 text-sm leading-relaxed text-silver/80">
        We could not send your message. Please email{" "}
        <a href={`mailto:${COMPANY.email}`} className="text-gold underline underline-offset-4">
          {COMPANY.email}
        </a>{" "}
        or call{" "}
        <a href={`tel:${COMPANY.phoneRaw}`} className="text-gold underline underline-offset-4">
          {COMPANY.phone}
        </a>
        .
      </p>
    </div>
  );
}

/* --------------------------- partnership form ---------------------------- */

export function PartnershipForm() {
  const form = useInquiry(
    {
      full_name: "", company_name: "", email: "", phone: "", country: "", city: "",
      partnership_type: "", division: "", experience: "", message: "", consent: "", website: "",
    },
    { required: ["full_name", "company_name", "email", "phone", "country", "city", "partnership_type", "message", "consent"], subject: "Partnership Inquiry — AMANI GROUP" },
  );

  if (form.status === "success") return <SuccessPanel mode={form.mode} onReset={form.reset} />;

  const e = form.errors;
  return (
    <form onSubmit={form.submit} noValidate className="grid gap-x-8 gap-y-7 md:grid-cols-2">
      <input type="text" name="website" value={form.values.website} onChange={form.set} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <Field label="Full Name" name="full_name" value={form.values.full_name} onChange={form.set} error={e.full_name} required autoComplete="name" placeholder="Your full name" />
      <Field label="Company Name" name="company_name" value={form.values.company_name} onChange={form.set} error={e.company_name} required autoComplete="organization" placeholder="Registered business name" />
      <Field label="Business Email" name="email" type="email" value={form.values.email} onChange={form.set} error={e.email} required autoComplete="email" placeholder="name@company.com" />
      <Field label="Phone Number" name="phone" type="tel" value={form.values.phone} onChange={form.set} error={e.phone} required autoComplete="tel" placeholder="+92 …" />
      <Field label="Country" name="country" value={form.values.country} onChange={form.set} error={e.country} required autoComplete="country-name" placeholder="Country of operation" />
      <Field label="City" name="city" value={form.values.city} onChange={form.set} error={e.city} required autoComplete="address-level2" placeholder="City" />
      <Field label="Partnership Type" name="partnership_type" as="select" options={PARTNERSHIP_TYPES} value={form.values.partnership_type} onChange={form.set} error={e.partnership_type} required />
      <Field label="Interested Business Division" name="division" as="select" options={DIVISION_OPTIONS} value={form.values.division} onChange={form.set} error={e.division} />
      <Field label="Existing Business Experience" name="experience" as="textarea" value={form.values.experience} onChange={form.set} error={e.experience} placeholder="Describe your current business, markets served and distribution capability" className="md:col-span-2" />
      <Field label="Message" name="message" as="textarea" value={form.values.message} onChange={form.set} error={e.message} required placeholder="What would you like to explore with AMANI?" className="md:col-span-2" />

      <div className="md:col-span-2">
        <label htmlFor="consent" className="flex cursor-pointer items-start gap-4 text-sm leading-relaxed text-obsidian/70">
          <input
            id="consent" name="consent" type="checkbox" checked={form.values.consent === "yes"}
            onChange={form.set} aria-invalid={!!e.consent}
            className="mt-1 h-4 w-4 shrink-0 accent-[#C5A46D]"
          />
          <span>
            I consent to AMANI GROUP processing the information submitted here for the purpose of reviewing and
            responding to this inquiry, in accordance with the{" "}
            <a href="/privacy-policy" className="text-gold-deep underline underline-offset-4">Privacy Policy</a>.
          </span>
        </label>
        {e.consent && (
          <p role="alert" className="mt-2 text-xs text-red-600">{e.consent}</p>
        )}
      </div>

      {form.status === "error" && (
        <div className="md:col-span-2"><ErrorPanel /></div>
      )}

      <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
        <button
          type="submit"
          disabled={form.status === "sending"}
          className="group inline-flex items-center justify-center gap-3 bg-gold px-8 py-4 kicker text-obsidian transition-colors duration-300 hover:bg-ivory disabled:opacity-60"
        >
          {form.status === "sending" ? "Sending…" : "Submit Partnership Inquiry"}
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1.5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 12h15M13 6l6 6-6 6" />
          </svg>
        </button>
        <p className="max-w-sm text-xs leading-relaxed text-obsidian/50">
          Inquiries are routed to the team responsible for your selected division. No response timeframe is promised
          here; each submission is reviewed individually.
        </p>
      </div>
    </form>
  );
}

/* ----------------------------- contact form ----------------------------- */

export function ContactForm() {
  const form = useInquiry(
    { full_name: "", email: "", phone: "", category: "", message: "", consent: "", website: "" },
    { required: ["full_name", "email", "category", "message", "consent"], subject: "Website Inquiry — AMANI GROUP" },
  );

  if (form.status === "success") return <SuccessPanel mode={form.mode} onReset={form.reset} />;
  const e = form.errors;

  return (
    <form onSubmit={form.submit} noValidate className="grid gap-x-8 gap-y-7 md:grid-cols-2">
      <input type="text" name="website" value={form.values.website} onChange={form.set} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <Field label="Full Name" name="full_name" value={form.values.full_name} onChange={form.set} error={e.full_name} required autoComplete="name" placeholder="Your full name" />
      <Field label="Business Email" name="email" type="email" value={form.values.email} onChange={form.set} error={e.email} required autoComplete="email" placeholder="name@company.com" />
      <Field label="Phone Number" name="phone" type="tel" value={form.values.phone} onChange={form.set} error={e.phone} autoComplete="tel" placeholder="+92 …" />
      <Field label="Inquiry Category" name="category" as="select" options={INQUIRY_CATEGORIES} value={form.values.category} onChange={form.set} error={e.category} required />
      <Field label="Message" name="message" as="textarea" value={form.values.message} onChange={form.set} error={e.message} required placeholder="How can we help?" className="md:col-span-2" />

      <div className="md:col-span-2">
        <label htmlFor="c-consent" className="flex cursor-pointer items-start gap-4 text-sm leading-relaxed text-silver/70">
          <input id="c-consent" name="consent" type="checkbox" checked={form.values.consent === "yes"} onChange={form.set} aria-invalid={!!e.consent} className="mt-1 h-4 w-4 shrink-0 accent-[#C5A46D]" />
          <span>
            I consent to AMANI GROUP processing this information to respond to my inquiry, as described in the{" "}
            <a href="/privacy-policy" className="text-gold underline underline-offset-4">Privacy Policy</a>.
          </span>
        </label>
        {e.consent && <p role="alert" className="mt-2 text-xs text-red-400">{e.consent}</p>}
      </div>

      {form.status === "error" && <div className="md:col-span-2"><ErrorPanel /></div>}

      <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
        <button type="submit" disabled={form.status === "sending"} className="group inline-flex items-center justify-center gap-3 bg-gold px-8 py-4 kicker text-obsidian transition-colors duration-300 hover:bg-ivory disabled:opacity-60">
          {form.status === "sending" ? "Sending…" : "Send Message"}
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1.5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 12h15M13 6l6 6-6 6" />
          </svg>
        </button>
        <p className="max-w-sm text-xs leading-relaxed text-silver/50">
          Prefer to talk? Call {COMPANY.phone} or message us on WhatsApp.
        </p>
      </div>
    </form>
  );
}
