"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/home";
import { track } from "./track";

const CALENDLY = "https://calendly.com";
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

/** The ad's UTM tags from this page's address. */
function readUtm() {
  const here = new URLSearchParams(window.location.search);
  return Object.fromEntries(UTM.flatMap((key) => (here.get(key) ? [[key, here.get(key)!]] : [])));
}

/** Calendly address for an inline embed, with the visitor's details filled in and the UTM tags passed on. */
function embedUrl(person: { name: string; email: string }) {
  const url = new URL(site.consultUrl);
  // Calendly only reports bookings back to the page when it knows which site it is embedded on.
  url.searchParams.set("embed_domain", window.location.hostname);
  url.searchParams.set("embed_type", "Inline");
  // The page already says what the call is, so show the dates straight away.
  url.searchParams.set("hide_event_type_details", "1");
  url.searchParams.set("hide_landing_page_details", "1");
  url.searchParams.set("name", person.name);
  url.searchParams.set("email", person.email);
  for (const [key, value] of Object.entries(readUtm())) url.searchParams.set(key, value);
  return url.toString();
}

/**
 * Two steps in one card: contact details first (saved as a "free-consult" lead, so Mike can follow up even if the
 * booking is never finished), then Mike's Calendly calendar with those details filled in.
 * Meta gets Lead after step one and Schedule after a finished booking, once each.
 */
export function BookingCalendar() {
  const [src, setSrc] = useState<string | null>(null);
  const token = useRef<string | null>(null);

  if (src) return <Calendar src={src} token={token} />;
  return (
    <DetailsForm
      onDone={(person, bookingToken) => {
        token.current = bookingToken;
        setSrc(embedUrl(person));
      }}
    />
  );
}

const field =
  "w-full rounded-2xl bg-cloud px-5 py-3.5 text-base text-ink outline-none ring-1 ring-ink/10 transition-shadow duration-200 focus:bg-white focus:ring-4 focus:ring-teal/25";
const label = "mb-1.5 block text-sm font-medium text-ink-soft";

function DetailsForm({ onDone }: { onDone: (person: { name: string; email: string }, token: string | null) => void }) {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setError(null);
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    let token: string | null = null;
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, list: "free-consult", utm: readUtm() }),
      });
      const reply = await res.json().catch(() => null);
      if (res.status === 400) {
        setError(reply?.error ?? "Check your details and try again.");
        setSending(false);
        return;
      }
      if (res.ok) {
        token = reply?.bookingToken ?? null;
        track("Lead");
      }
    } catch {
      // Our server is unreachable. Still open the calendar: a booking matters more than the saved lead.
    }
    onDone({ name: `${data.firstName} ${data.lastName}`.trim(), email: data.email }, token);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto max-w-2xl rounded-[2rem] bg-white p-6 text-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)] sm:p-9"
    >
      <h3 className="text-xl font-bold">First, who is Mike talking to?</h3>
      <p className="mt-1 text-slate">Then pick your time on the next step.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="consult-first" className={label}>
            First name
          </label>
          <input id="consult-first" name="firstName" required maxLength={60} autoComplete="given-name" className={field} />
        </div>
        <div>
          <label htmlFor="consult-last" className={label}>
            Last name
          </label>
          <input id="consult-last" name="lastName" required maxLength={60} autoComplete="family-name" className={field} />
        </div>
        <div>
          <label htmlFor="consult-email" className={label}>
            Email
          </label>
          <input id="consult-email" name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="consult-mobile" className={label}>
            Mobile
          </label>
          <input id="consult-mobile" name="mobile" type="tel" required minLength={7} maxLength={40} autoComplete="tel" className={field} />
        </div>
      </div>
      {/* Spam trap: hidden from people, filled in by bots. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button type="submit" disabled={sending} className="btn btn-gold mt-6 w-full text-lg disabled:opacity-60">
        {sending ? "Opening the calendar…" : "See Mike's open times"}
      </button>
      {error ? (
        <p role="alert" className="mt-3 text-sm text-[#b42318]">
          {error}
        </p>
      ) : null}
      <p className="mt-4 text-center text-xs leading-relaxed text-slate">
        Mike may call, text or email you about your consult. See the{" "}
        <a href="/privacy-policy" target="_blank" rel="noopener" className="underline underline-offset-2">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}

function Calendar({ src, token }: { src: string; token: React.RefObject<string | null> }) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const sent = useRef(false);
  const [height, setHeight] = useState<number | null>(null);
  const [booked, setBooked] = useState(false);

  // The form that had focus is gone, so move focus (and the view) to the calendar.
  useEffect(() => {
    box.current?.focus({ preventScroll: true });
    box.current?.scrollIntoView({ block: "start" });
  }, []);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== CALENDLY || e.source !== frame.current?.contentWindow) return;
      const data = e.data as { event?: string; payload?: { height?: string } } | null;
      if (data?.event === "calendly.page_height") {
        const px = parseInt(data.payload?.height ?? "", 10);
        if (px > 0) setHeight(px);
      }
      if (data?.event === "calendly.event_scheduled" && !sent.current) {
        sent.current = true;
        setBooked(true);
        track("Schedule");
        if (token.current) {
          fetch("/api/lead/booked", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token: token.current }),
            keepalive: true,
          }).catch(() => null);
        }
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [token]);

  return (
    <div ref={box} tabIndex={-1} className="scroll-mt-4 outline-none">
      <div role="status">
        {booked ? (
          <p className="mb-4 rounded-3xl bg-teal-tint px-6 py-5 text-lg font-semibold text-ink">
            You&apos;re booked. Check your email for the details, and bring your numbers from the last 12 months.
          </p>
        ) : null}
      </div>
      <div className="relative min-h-[700px] overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)]">
        <p className="absolute inset-x-0 top-24 px-6 text-center text-slate">Loading Mike&apos;s calendar…</p>
        <iframe
          ref={frame}
          src={src}
          title="Pick a time for your free consult with Mike Fiddler"
          className="relative block min-h-[700px] w-full"
          style={height ? { height } : undefined}
        />
      </div>
    </div>
  );
}
