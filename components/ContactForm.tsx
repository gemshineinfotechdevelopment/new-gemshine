"use client";
import Link from "next/link";
import { AlertCircle, Mail, MessageCircle, Send } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  ensureGsapPlugins,
  gsap,
  GSAP_EASE,
  NO_REDUCED_MOTION_QUERY,
  useGSAP,
} from "@/lib/motion/gsap";
import { services, site, whatsappUrl } from "@/lib/site";

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
type Mode = "message" | "business";
type FieldKey = "Name" | "Email" | "Phone" | "Subject" | "Company" | "Service" | "Message";
type Errors = Partial<Record<FieldKey, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d\s().-]{7,24}$/;
const MIN_FILL_MS = 1200;
const COOLDOWN_MS = 10000;

function sanitizeText(value: string, multiline = false) {
  const stripped = multiline
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    : value.replace(/[\u0000-\u001F\u007F]/g, " ");
  return stripped.trim();
}

function validateForm(data: Record<string, string>, mode: Mode): Errors {
  const errors: Errors = {};
  const name = data.Name || "";
  if (name.length < 2) errors.Name = "Please enter your full name (at least 2 characters).";
  else if (name.length > 100) errors.Name = "Name must be 100 characters or fewer.";

  const email = data.Email || "";
  if (!email) errors.Email = "Please enter your email address.";
  else if (!EMAIL_RE.test(email) || email.length > 160) errors.Email = "Please enter a valid email address.";

  const phone = data.Phone || "";
  const digits = phone.replace(/\D/g, "");
  if (mode === "business" && !phone) errors.Phone = "Please enter a phone number for business enquiries.";
  else if (phone && (!PHONE_RE.test(phone) || digits.length < 7 || digits.length > 15)) {
    errors.Phone = "Please enter a valid phone number (7 to 15 digits).";
  }

  if (mode === "message") {
    const subject = data.Subject || "";
    if (subject && subject.length < 3) errors.Subject = "Subject must be at least 3 characters if provided.";
  } else {
    const company = data.Company || "";
    if (company.length < 2) errors.Company = "Please enter your company name (at least 2 characters).";
    if (!data.Service) errors.Service = "Please choose a service.";
  }

  const message = data.Message || "";
  if (message.length < 10) errors.Message = "Please enter at least 10 characters describing your enquiry.";
  else if (message.length > 1500) errors.Message = "Message must be 1500 characters or fewer.";

  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-cyan">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
      <span>{message}</span>
    </p>
  );
}

function Field({
  label,
  name,
  required,
  type = "text",
  autoComplete,
  placeholder,
  maxLength = 160,
  error,
  onClearError,
}: {
  label: string;
  name: FieldKey;
  required?: boolean;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  maxLength?: number;
  error?: string;
  onClearError: (name: FieldKey) => void;
}) {
  const errId = useId();
  return (
    <label data-contact-field className="block min-w-0 text-sm font-semibold text-white/95">
      {label}
      {!required && <span className="font-normal text-mist"> (optional)</span>}
      <input
        className={`field mt-1.5 ${error ? "!border-cyan" : ""}`}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errId : undefined}
        onChange={() => error && onClearError(name)}
      />
      <FieldError id={errId} message={error} />
    </label>
  );
}

export default function ContactForm({ initialMode = "message", initialService = "" }: { initialMode?: Mode; initialService?: string }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [service, setService] = useState(initialService);
  const [msgLen, setMsgLen] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<{ kind: "idle" | "ok" | "err"; text: string }>({ kind: "idle", text: "" });
  const [sending, setSending] = useState(false);

  const form = useRef<HTMLFormElement>(null);
  const loadedAt = useRef<number>(0);
  const lastSubmit = useRef<{ at: number; signature: string }>({ at: 0, signature: "" });

  const serviceErrId = useId();
  const msgErrId = useId();

  useEffect(() => {
    loadedAt.current = Date.now();
    const on = (e: Event) => {
      setMode("business");
      setService((e as CustomEvent<string>).detail);
      setErrors({});
      setStatus({ kind: "idle", text: "" });
    };
    window.addEventListener("enquire", on);
    return () => window.removeEventListener("enquire", on);
  }, []);

  useGSAP(
    () => {
      if (!form.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(form);
      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        gsap.from("[data-contact-field]", {
          y: 16,
          opacity: 0,
          duration: 0.45,
          stagger: 0.055,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: form.current,
            start: "top 86%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: form },
  );

  const clearError = (name: FieldKey) => {
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  function collectAndValidate() {
    const raw = Object.fromEntries(new FormData(form.current!)) as Record<string, string>;
    const cleaned: Record<string, string> = {};
    for (const [k, v] of Object.entries(raw)) {
      cleaned[k] = sanitizeText(v, k === "Message");
    }
    const nextErrors = validateForm(cleaned, mode);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0];
      const firstEl = form.current?.elements.namedItem(firstKey) as HTMLElement | null;
      firstEl?.focus();
      setStatus({ kind: "err", text: "Please check the highlighted fields before sending." });
      return null;
    }

    const subject = mode === "business" ? `Business enquiry: ${cleaned.Service}` : cleaned.Subject || "Website message";
    const body = Object.entries(cleaned)
      .filter(([k, v]) => k !== "website" && v.length > 0)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");
    return { data: cleaned, subject: `${subject} from ${cleaned.Name}`, body };
  }

  function isBotOrDuplicate(data: Record<string, string>, body: string) {
    if (data.website) return "bot";
    if (loadedAt.current && Date.now() - loadedAt.current < MIN_FILL_MS) return "too-fast";
    const now = Date.now();
    if (now - lastSubmit.current.at < COOLDOWN_MS || lastSubmit.current.signature === body) return "duplicate";
    return null;
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    const collected = collectAndValidate();
    if (!collected) return;

    const guard = isBotOrDuplicate(collected.data, collected.body);
    if (guard === "bot" || guard === "too-fast") return;
    if (guard === "duplicate") {
      setStatus({ kind: "err", text: "This message was just prepared. Please wait a few seconds before sending again." });
      return;
    }

    lastSubmit.current = { at: Date.now(), signature: collected.body };

    if (!endpoint) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(collected.subject)}&body=${encodeURIComponent(collected.body)}`;
      setStatus({
        kind: "ok",
        text: `Your email app should open with the message ready. Press send there to deliver it. If nothing opens, email ${site.email} or use WhatsApp.`,
      });
      return;
    }

    setSending(true);
    setStatus({ kind: "idle", text: "" });
    try {
      const fields = { ...collected.data };
      delete fields.website;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...fields, subject: collected.subject }),
      });
      if (!res.ok) throw new Error();
      form.current?.reset();
      setService("");
      setMsgLen(0);
      setErrors({});
      setStatus({ kind: "ok", text: "Message sent. We will reply using the details you gave." });
    } catch {
      lastSubmit.current.at = 0;
      setStatus({ kind: "err", text: `The message was not sent. Check your connection and try again, or email ${site.email}.` });
    } finally {
      setSending(false);
    }
  }

  const viaWhatsApp = () => {
    const collected = collectAndValidate();
    if (!collected) return;
    if (collected.data.website) return;
    window.open(whatsappUrl(`${collected.subject}\n\n${collected.body}`), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute -inset-4 rounded-3xl" style={{ background: "radial-gradient(circle at 50% 45%, rgba(18, 100, 245, 0.22), rgba(0, 200, 255, 0.08) 45%, transparent 72%)" }} />
      <div className="relative rounded-2xl border border-white/10 bg-[#0B1730] p-px shadow-[0_24px_64px_-16px_rgba(18,100,245,0.35)]">
        <div className="overflow-hidden rounded-[calc(1rem-1px)] bg-[#0B1730]/95 p-4 min-[375px]:p-5 sm:p-8" style={{ boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.06)" }}>
          <div role="group" aria-label="Form type" className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-[#050B18] p-1.5">
            {([["message", "Contact form"], ["business", "Business enquiry"]] as const).map(([m, label]) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => {
                  setMode(m);
                  setErrors({});
                  setStatus({ kind: "idle", text: "" });
                }}
                className={`min-h-11 cursor-pointer rounded-lg px-2 py-2 text-xs font-bold transition-all sm:min-h-12 sm:text-sm ${mode === m ? "bg-[#1264F5] text-white shadow-[0_6px_20px_-4px_rgba(18,100,245,0.65)]" : "text-[#94A3B8] hover:text-white"}`}
              >
                {label}
              </button>
            ))}
          </div>
          <form ref={form} onSubmit={submit} noValidate className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label="Your name" name="Name" required autoComplete="name" placeholder="Full name" maxLength={100} error={errors.Name} onClearError={clearError} />
            <Field label="Email" name="Email" type="email" required autoComplete="email" placeholder="you@company.com" error={errors.Email} onClearError={clearError} />
            <Field label="Phone" name="Phone" type="tel" required={mode === "business"} autoComplete="tel" placeholder="+91 98765 43210" maxLength={24} error={errors.Phone} onClearError={clearError} />
            {mode === "message" ? (
              <Field label="Subject" name="Subject" placeholder="How can we help?" error={errors.Subject} onClearError={clearError} />
            ) : (
              <>
                <Field label="Company name" name="Company" required autoComplete="organization" placeholder="Your organization" maxLength={120} error={errors.Company} onClearError={clearError} />
                <label className="block min-w-0 text-sm font-semibold text-white/95">
                  Service needed
                  <select
                    className={`field mt-1.5 ${errors.Service ? "!border-cyan" : ""}`}
                    name="Service"
                    required
                    value={service}
                    aria-invalid={Boolean(errors.Service)}
                    aria-describedby={errors.Service ? serviceErrId : undefined}
                    onChange={(e) => {
                      setService(e.target.value);
                      clearError("Service");
                    }}
                  >
                    <option value="" disabled>Choose a service</option>
                    {services.map((s) => <option key={s.key}>{s.title}</option>)}
                    <option>Not sure yet</option>
                  </select>
                  <FieldError id={serviceErrId} message={errors.Service} />
                </label>
                <label className="block min-w-0 text-sm font-semibold text-white/95">
                  Timeline<span className="font-normal text-mist"> (optional)</span>
                  <select className="field mt-1.5" name="Timeline" defaultValue="">
                    <option value="">Not specified</option>
                    <option>As soon as possible</option>
                    <option>Within 1 month</option>
                    <option>1 to 3 months</option>
                    <option>Just exploring</option>
                  </select>
                </label>
              </>
            )}
            <label data-contact-field className="block min-w-0 text-sm font-semibold text-white/95 sm:col-span-2">
              <span className="flex items-center justify-between gap-2">
                <span>{mode === "message" ? "Message" : "Project requirements"}</span>
                <span className="text-xs font-normal text-mist">{msgLen}/1500</span>
              </span>
              <textarea
                className={`field mt-1.5 min-h-32 ${errors.Message ? "!border-cyan" : ""}`}
                name="Message"
                required
                minLength={10}
                maxLength={1500}
                aria-invalid={Boolean(errors.Message)}
                aria-describedby={errors.Message ? msgErrId : undefined}
                placeholder={mode === "message" ? "Tell us about your requirements (minimum 10 characters)..." : "Describe your project scope, goals, or security needs (minimum 10 characters)..."}
                onChange={(e) => {
                  setMsgLen(e.target.value.length);
                  clearError("Message");
                }}
              />
              <FieldError id={msgErrId} message={errors.Message} />
            </label>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr-only" />
            <p className="text-xs text-mist sm:col-span-2 sm:text-sm">
              We use these details only to respond to you. Please do not include passwords or other sensitive information.{" "}
              <Link href="/privacy/" className="text-cyan underline hover:text-white">Privacy Policy</Link>
            </p>
            <div data-contact-field className="flex flex-col gap-3 pt-1 sm:col-span-2 sm:flex-row">
              <button type="submit" disabled={sending} className="btn btn-primary w-full flex-1 disabled:cursor-not-allowed disabled:opacity-60">
                {endpoint ? <Send className="h-4 w-4 shrink-0" aria-hidden /> : <Mail className="h-4 w-4 shrink-0" aria-hidden />}
                {sending ? "Sending…" : endpoint ? (mode === "message" ? "Send message" : "Send enquiry") : "Send by email"}
              </button>
              <button type="button" onClick={viaWhatsApp} disabled={sending} className="btn btn-ghost w-full flex-1 disabled:opacity-60">
                <MessageCircle className="h-4 w-4 shrink-0 text-cyan" aria-hidden />
                Send on WhatsApp
              </button>
            </div>
            {status.text && (
              <p role="status" aria-live="polite" className="text-sm font-medium text-cyan sm:col-span-2">
                {status.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
