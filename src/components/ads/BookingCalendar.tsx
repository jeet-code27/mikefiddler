"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/home";
import { track } from "./track";

const CALENDLY = "https://calendly.com";
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

/** Calendly address for an inline embed, with the ad's UTM tags passed on so each booking shows its campaign. */
function embedUrl() {
  const url = new URL(site.consultUrl);
  // Calendly only reports bookings back to the page when it knows which site it is embedded on.
  url.searchParams.set("embed_domain", window.location.hostname);
  url.searchParams.set("embed_type", "Inline");
  // The page already says what the call is, so show the dates straight away.
  url.searchParams.set("hide_event_type_details", "1");
  url.searchParams.set("hide_landing_page_details", "1");
  const here = new URLSearchParams(window.location.search);
  for (const key of UTM) {
    const value = here.get(key);
    if (value) url.searchParams.set(key, value);
  }
  return url.toString();
}

/**
 * Mike's Calendly calendar inside the page. It loads when the visitor gets close to it, and a finished booking
 * (not just a click) sends Meta's Schedule event once.
 */
export function BookingCalendar() {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const sent = useRef(false);
  const [src, setSrc] = useState<string | null>(null);
  const [height, setHeight] = useState<number | null>(null);
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSrc(embedUrl());
        io.disconnect();
      },
      { rootMargin: "1200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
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
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div>
      <div role="status">
        {booked ? (
          <p className="mb-4 rounded-3xl bg-teal-tint px-6 py-5 text-lg font-semibold text-ink">
            You&apos;re booked. Check your email for the details, and bring your numbers from the last 12 months.
          </p>
        ) : null}
      </div>
      <div
        ref={box}
        className="relative min-h-[700px] overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)]"
      >
        <p className="absolute inset-x-0 top-24 px-6 text-center text-slate">Loading Mike&apos;s calendar…</p>
        {src ? (
          <iframe
            ref={frame}
            src={src}
            title="Pick a time for your free consult with Mike Fiddler"
            className="relative block min-h-[700px] w-full"
            style={height ? { height } : undefined}
          />
        ) : null}
      </div>
    </div>
  );
}
