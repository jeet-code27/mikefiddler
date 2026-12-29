type Win = Window & {
  fbq?: (...args: unknown[]) => void;
  gtag?: (...args: unknown[]) => void;
};

/** Meta standard events used on the ad page. */
export type MetaEvent = "Lead" | "Schedule" | "Contact";

/** Sends a Meta standard event. Does nothing when the pixel is not set up or is blocked. */
export function track(event: MetaEvent) {
  const w = window as Win;
  w.fbq?.("track", event);
  // Same moment for Google, if a Google tag is ever added.
  if (event === "Lead") w.gtag?.("event", "generate_lead");
}

/** Sends a Meta custom event, such as a click on a booking button. */
export function trackCustom(event: string) {
  (window as Win).fbq?.("trackCustom", event);
}
