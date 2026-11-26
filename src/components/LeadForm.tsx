"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Props = {
  /** Which list the person is joining; sent to /api/lead. */
  list: "business-plan" | "friday-call";
  submitLabel: string;
  successMessage: string;
  /** "onColor" = on the teal CTA panel, "light" = on white. */
  tone?: "onColor" | "light";
  askLastName?: boolean;
};

export function LeadForm({ list, submitLabel, successMessage, tone = "light", askLastName }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, list }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  const onColor = tone === "onColor";
  const field = `w-full rounded-2xl px-5 py-3.5 text-base outline-none transition-all duration-200 focus:ring-4 ${
    onColor
      ? "bg-white/15 text-white placeholder:text-white/60 ring-1 ring-white/30 focus:bg-white/20 focus:ring-white/40"
      : "bg-cloud text-ink ring-1 ring-ink/10 focus:bg-white focus:ring-teal/25"
  }`;
  const label = `mb-1.5 block text-sm font-medium ${onColor ? "text-white" : "text-ink-soft"}`;

  return (
    <AnimatePresence mode="wait">
      {status === "done" ? (
        <motion.div
          key="done"
          role="status"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`flex items-center gap-4 rounded-3xl p-6 ${onColor ? "bg-white/15 text-white" : "bg-teal-tint text-ink"}`}
        >
          <motion.span
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", duration: 0.45, bounce: 0.25, delay: 0.1 }}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-ink"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6">
              <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.span>
          <p className="text-lg font-medium">{successMessage}</p>
        </motion.div>
      ) : (
        <motion.form key="form" exit={{ opacity: 0, y: -8 }} onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${list}-first`} className={label}>
              First name
            </label>
            <input id={`${list}-first`} name="firstName" required autoComplete="given-name" className={field} />
          </div>
          {askLastName ? (
            <div>
              <label htmlFor={`${list}-last`} className={label}>
                Last name
              </label>
              <input id={`${list}-last`} name="lastName" required autoComplete="family-name" className={field} />
            </div>
          ) : null}
          <div className={askLastName ? "sm:col-span-2" : ""}>
            <label htmlFor={`${list}-email`} className={label}>
              Email
            </label>
            <input id={`${list}-email`} name="email" type="email" required autoComplete="email" className={field} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor={`${list}-mobile`} className={label}>
              Mobile <span className="font-normal">(optional, for reminder texts)</span>
            </label>
            <input id={`${list}-mobile`} name="mobile" type="tel" autoComplete="tel" className={field} />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={status === "sending"} className="btn btn-gold w-full disabled:opacity-60 sm:w-auto">
              {status === "sending" ? "Sending…" : submitLabel}
              <svg viewBox="0 0 24 24" className="btn-icon h-5 w-5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {status === "error" ? (
              <p role="alert" className={`mt-3 text-sm ${onColor ? "text-white" : "text-[#b42318]"}`}>
                That didn&apos;t go through. Check your email address and try again, or email mike@mikefiddler.com.
              </p>
            ) : null}
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
