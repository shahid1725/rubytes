"use client";

import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { SelectField, TextAreaField, TextField } from "@/components/ui/Field";
import { ByteLoader } from "@/components/ui/Sparkle";
import { buttonClasses } from "@/components/ui/Button";
import { budgetOptions, contactSchema, serviceOptions, type ContactField } from "@/lib/validation";
import { siteConfig, whatsappHref } from "@/lib/site-config";
import { cn } from "@/lib/cn";

type Values = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  consent: boolean;
  website: string;
};

const initial: Values = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  message: "",
  consent: false,
  website: "",
};

type Errors = Partial<Record<ContactField, string>>;
type Status = "idle" | "submitting" | "success" | "error";

const fieldOrder: ContactField[] = [
  "name",
  "email",
  "phone",
  "company",
  "service",
  "budget",
  "message",
  "consent",
];

function validateField(field: ContactField, value: unknown): string | undefined {
  const schema = contactSchema.shape[field];
  const result = schema.safeParse(value);
  return result.success ? undefined : result.error.issues[0]?.message;
}

export function ContactForm({ className }: { className?: string }) {
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (touched[key as ContactField] || errors[key as ContactField]) {
      setErrors((e) => ({ ...e, [key]: validateField(key as ContactField, value) }));
    }
  };

  const blur = (key: ContactField) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((e) => ({ ...e, [key]: validateField(key, values[key as keyof Values]) }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;

    const payload = { ...values, elapsed: Date.now() - startedAt.current };
    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as ContactField;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setTouched(Object.fromEntries(fieldOrder.map((f) => [f, true])));
      const first = fieldOrder.find((f) => next[f]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Errors;
      };
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerMessage(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setServerMessage("We couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <SuccessState
        className={className}
        onReset={() => {
          setValues(initial);
          setErrors({});
          setTouched({});
          setStatus("idle");
          startedAt.current = Date.now();
        }}
      />
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-describedby="form-note"
      className={cn("relative rounded-card border border-line bg-ivory p-5 sm:p-8", className)}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          id="name"
          label="Your name"
          autoComplete="name"
          required
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
          onBlur={() => blur("name")}
          error={errors.name}
        />
        <TextField
          id="email"
          type="email"
          label="Email"
          autoComplete="email"
          inputMode="email"
          required
          value={values.email}
          onChange={(e) => set("email", e.target.value)}
          onBlur={() => blur("email")}
          error={errors.email}
        />
        <TextField
          id="phone"
          type="tel"
          label="Phone / WhatsApp"
          optional
          autoComplete="tel"
          inputMode="tel"
          value={values.phone}
          onChange={(e) => set("phone", e.target.value)}
          onBlur={() => blur("phone")}
          error={errors.phone}
        />
        <TextField
          id="company"
          label="Company"
          optional
          autoComplete="organization"
          value={values.company}
          onChange={(e) => set("company", e.target.value)}
          onBlur={() => blur("company")}
          error={errors.company}
        />
        <SelectField
          id="service"
          label="Service interested in"
          required
          options={serviceOptions}
          value={values.service}
          onChange={(e) => set("service", e.target.value)}
          onBlur={() => blur("service")}
          error={errors.service}
        />
        <SelectField
          id="budget"
          label="Budget"
          required
          options={budgetOptions}
          value={values.budget}
          onChange={(e) => set("budget", e.target.value)}
          onBlur={() => blur("budget")}
          error={errors.budget}
        />
        <div className="sm:col-span-2">
          <TextAreaField
            id="message"
            label="Tell us about your project"
            required
            rows={5}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            onBlur={() => blur("message")}
            error={errors.message}
          />
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))}
        />
      </div>

      <div className="mt-5">
        <label className="flex cursor-pointer items-start gap-3 text-sm/6 text-stone">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={(e) => set("consent", e.target.checked)}
            onBlur={() => blur("consent")}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-1 size-5 shrink-0 cursor-pointer appearance-none rounded-[6px] border border-onyx/30 bg-white bg-center bg-no-repeat transition-colors checked:border-ruby checked:bg-ruby checked:bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22white%22%20stroke-width=%223%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22%3E%3Cpath%20d=%22M20%206%209%2017l-5-5%22/%3E%3C/svg%3E')] checked:bg-[length:14px]"
          />
          <span>
            I agree that Rubytes may use these details to reply to my enquiry, as described in the{" "}
            <Link href="/privacy" className="font-medium text-onyx underline underline-offset-4">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" role="alert" className="mt-2 text-sm text-ruby">
            {errors.consent}
          </p>
        )}
      </div>

      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="mt-5 rounded-btn border border-ruby/30 bg-ruby/5 px-4 py-3 text-sm text-onyx"
        >
          {serverMessage}{" "}
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ruby underline underline-offset-4"
          >
            Message us on WhatsApp instead
          </a>
          .
        </div>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-sm text-stone">
          {siteConfig.replyPromise}
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className={buttonClasses({ size: "lg", className: "w-full sm:w-auto" })}
        >
          {status === "submitting" ? (
            <>
              <ByteLoader />
              <span>Sending…</span>
            </>
          ) : (
            <>
              Send enquiry
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover/btn:translate-x-1"
              />
            </>
          )}
        </button>
      </div>
      <p aria-live="polite" className="sr-only">
        {status === "submitting" ? "Sending your enquiry…" : ""}
      </p>
    </form>
  );
}

function SuccessState({ onReset, className }: { onReset: () => void; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);

  const bytes = [
    [1, 0],
    [2, 0],
    [3, 0],
    [0, 1],
    [1, 1],
    [2, 1],
    [3, 1],
    [4, 1],
    [1, 2],
    [2, 2],
    [3, 2],
    [2, 3],
  ];

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className={cn(
        "flex min-h-[28rem] flex-col items-center justify-center rounded-card border border-line bg-ivory p-8 text-center outline-none",
        className,
      )}
    >
      <svg viewBox="0 0 140 120" className="h-28 w-auto" aria-hidden="true">
        {bytes.map(([x, y], i) => (
          <m.rect
            key={`${x}-${y}`}
            x={10 + x * 24}
            y={20 + y * 24}
            width={20}
            height={20}
            rx={5}
            fill={y === 0 || (y === 1 && x < 2) ? "#B0123B" : y === 1 ? "#8F0F31" : "#6E0B26"}
            initial={reduce ? false : { opacity: 0, scale: 0.3, y: -16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
        <m.rect
          x={106}
          y={20}
          width={20}
          height={20}
          rx={5}
          fill="#C9A45C"
          initial={reduce ? false : { opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: -14 }}
          transition={{ delay: 0.6, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <h3 className="mt-6 flex items-center gap-2 text-h2">
        <Check aria-hidden="true" className="size-6 text-ruby" /> Thanks!
      </h3>
      <p className="mt-3 max-w-sm text-lg/7 text-stone">
        We&apos;ll reply within 1 business day. A confirmation is on its way to your inbox.
      </p>
      <button
        type="button"
        onClick={onReset}
        className={buttonClasses({ variant: "secondary-light", className: "mt-8" })}
      >
        <RotateCcw aria-hidden="true" className="size-4" />
        Send another message
      </button>
    </div>
  );
}
