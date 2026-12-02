"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Emil Kowalski's strong ease-out: fast start, gentle settle.
const ease = [0.23, 1, 0.32, 1] as const;

/** Honour the visitor's reduced-motion setting everywhere (Motion keeps opacity, drops movement). */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * 3D tilt toward the cursor, sprung so it has weight (Emil: springs for decorative mouse tracking).
 * Mouse only: touch and reduced-motion visitors get a still card. A soft glare follows the pointer.
 */
export function TiltCard({ children, className = "", max = 7 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const spring = { stiffness: 160, damping: 18, mass: 0.6 };
  const rx = useSpring(0, spring);
  const ry = useSpring(0, spring);
  const gx = useSpring(50, spring);
  const gy = useSpring(50, spring);
  const glare = useMotionTemplate`radial-gradient(380px circle at ${gx}% ${gy}%, rgb(255 255 255 / 0.22), transparent 55%)`;

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * max * 2);
    rx.set(-(py - 0.5) * max * 2);
    gx.set(px * 100);
    gy.set(py * 100);
  }
  function onLeave() {
    rx.set(0);
    ry.set(0);
    gx.set(50);
    gy.set(50);
  }

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className={`group/tilt relative h-full ${className}`}
      >
        {children}
        <motion.span
          aria-hidden="true"
          style={{ background: glare }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
        />
      </motion.div>
    </div>
  );
}

/**
 * Moment 1: steps that rise while their own section scrolls past. "Raise your bar", literally.
 * Scroll-linked motion lives only inside this section.
 */
export function DisciplineStairs({ steps }: { steps: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  return (
    <div ref={ref}>
      {/* Phones: bars grow sideways, so every label gets a full line to itself. */}
      <div className="space-y-4 sm:hidden" role="list" aria-label="How discipline compounds">
        {steps.map((s, i) => (
          <Rung key={s} label={s} index={i} total={steps.length} progress={scrollYProgress} />
        ))}
      </div>
      <div className="hidden h-80 items-end gap-3 sm:flex" role="list" aria-label="How discipline compounds">
        {steps.map((s, i) => (
          <Stair key={s} label={s} index={i} total={steps.length} progress={scrollYProgress} />
        ))}
      </div>
    </div>
  );
}

function Rung({ label, index, total, progress }: { label: string; index: number; total: number; progress: MotionValue<number> }) {
  const start = index / (total + 1);
  const end = (index + 1.6) / (total + 1);
  const target = 30 + (index / (total - 1)) * 70;
  const w = useTransform(progress, [start, end], [6, target]);
  const width = useMotionTemplate`${w}%`;
  const last = index === total - 1;
  return (
    <div role="listitem">
      <p className="text-sm font-semibold text-ink-soft">{label}</p>
      <div className="mt-2 h-4 w-full overflow-hidden rounded-full bg-ink/[0.07]">
        <motion.div style={{ width }} className={`h-full rounded-full ${last ? "bg-gold" : "bg-teal"}`} />
      </div>
    </div>
  );
}

function Stair({ label, index, total, progress }: { label: string; index: number; total: number; progress: MotionValue<number> }) {
  const start = index / (total + 1);
  const end = (index + 1.6) / (total + 1);
  const target = 26 + (index / (total - 1)) * 74; // % of the track
  const h = useTransform(progress, [start, end], [8, target]);
  const height = useMotionTemplate`${h}%`;
  const last = index === total - 1;
  return (
    <div role="listitem" className="flex h-full flex-1 flex-col justify-end">
      <p className="mb-2 text-sm font-semibold leading-tight text-ink-soft">
        {label}
      </p>
      <motion.div style={{ height }} className={`w-full rounded-t-2xl ${last ? "bg-gold" : "bg-teal"}`} />
    </div>
  );
}

/**
 * Moment 2: the featured testimonial lights up word by word as its section scrolls through.
 * Text stays fully readable to screen readers and under reduced motion.
 */
export function QuoteHighlight({ text }: { text: string }) {
  const ref = useRef<HTMLQuoteElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 45%"] });
  const words = text.split(" ");
  return (
    <blockquote ref={ref} className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl" aria-label={text}>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </Word>
        ))}
      </span>
    </blockquote>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{" "}
    </>
  );
}

/** Floating navbar that tightens once you scroll; full-screen menu on phones. */
export function SiteHeader({
  nav,
  consultUrl,
  logo,
}: {
  nav: { href: string; label: string }[];
  consultUrl: string;
  logo: React.ReactNode;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-3 z-50">
      <div className="wrap">
        {/* Tightens and floats once you scroll: narrower, lifted, frosted. */}
        <motion.div
          initial={false}
          animate={{ maxWidth: scrolled ? 1040 : 1280, y: scrolled ? 4 : 0, paddingTop: scrolled ? 4 : 8, paddingBottom: scrolled ? 4 : 8 }}
          transition={{ duration: 0.45, ease }}
          className={`mx-auto flex items-center justify-between gap-4 rounded-full pl-5 pr-2 transition-[background-color,box-shadow] duration-300 ${
            scrolled ? "bg-white/85 shadow-[var(--shadow-lift)] backdrop-blur-md" : "bg-white shadow-[var(--shadow-soft)]"
          }`}
        >
          <Link href="/" className="shrink-0" aria-label="Mike Fiddler Training & Coaching, home">
            {logo}
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="chip flex h-11 items-center rounded-full px-4 text-[15px] font-medium text-ink-soft">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={consultUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold hidden !min-h-11 !px-5 !py-2.5 text-sm sm:inline-flex">
              Book a free consult
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease }}
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-white px-6 pb-8 pt-4 lg:hidden"
          >
            {/* The menu carries its own bar, so Close is always on top and in reach. */}
            <div className="flex items-center justify-between">
              <Link href="/" onClick={() => setOpen(false)} aria-label="Mike Fiddler Training & Coaching, home">
                {logo}
              </Link>
              <button
                type="button"
                autoFocus
                onClick={() => setOpen(false)}
                className="chip flex h-11 items-center gap-2 rounded-full bg-cloud pl-4 pr-3 font-semibold"
              >
                Close
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <nav aria-label="Mobile" className="mt-8 flex flex-col">
            {nav.map((n, i) => (
              <motion.div
                key={n.href}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.04 + i * 0.04, ease }}
                className="border-b border-ink/10"
              >
                <Link href={n.href} onClick={() => setOpen(false)} className="display block py-4 text-4xl">
                  {n.label}
                </Link>
              </motion.div>
            ))}
            </nav>
            <a href={consultUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-auto w-full">
              Book a free consult
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

/** Accordion with animated height (opacity + height, Emil's pairing). */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`rounded-3xl bg-white transition-shadow duration-300 ${isOpen ? "shadow-[var(--shadow-lift)]" : "shadow-[var(--shadow-soft)]"}`}>
            <h3>
              <button
                type="button"
                id={`faq-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-11 w-full items-center justify-between gap-6 rounded-3xl px-6 py-5 text-left text-lg font-semibold sm:px-8 sm:text-xl"
              >
                {f.q}
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-2xl font-light transition-[transform,background-color,color] duration-200 ${
                    isOpen ? "rotate-45 bg-teal text-white" : "bg-teal-tint text-teal-deep"
                  }`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl px-6 pb-6 text-lg leading-relaxed text-slate sm:px-8">{f.a}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Program curriculum: a vertical line that fills as the section scrolls through, and each step's dot turns gold
 * when the fill reaches it. The one scroll-linked moment on the Experience the Difference page.
 */
export function Timeline({ steps }: { steps: { title: string; body: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  return (
    <ol ref={ref} className="relative space-y-8 pl-12 sm:pl-16">
      <span aria-hidden="true" className="absolute bottom-3 left-[15px] top-3 w-[3px] rounded-full bg-ink/10 sm:left-[23px]" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: fill }}
        className="absolute bottom-3 left-[15px] top-3 w-[3px] origin-top rounded-full bg-teal sm:left-[23px]"
      />
      {steps.map((s, i) => (
        <TimelineStep key={s.title} step={s} progress={fill} at={steps.length === 1 ? 0 : i / (steps.length - 1)} />
      ))}
    </ol>
  );
}

function TimelineStep({ step, progress, at }: { step: { title: string; body: string }; progress: MotionValue<number>; at: number }) {
  const lit = useTransform(progress, [Math.max(0, at - 0.04), at], [0, 1]);
  const bg = useTransform(lit, [0, 1], ["#ffffff", "#e8b54a"]);
  const ring = useTransform(lit, [0, 1], ["rgb(11 27 43 / 0.15)", "rgb(232 181 74 / 0.35)"]);
  const shadow = useMotionTemplate`0 0 0 6px ${ring}`;
  return (
    <li className="relative">
      <motion.span
        aria-hidden="true"
        style={{ backgroundColor: bg, boxShadow: shadow }}
        className="absolute -left-12 top-1 h-8 w-8 rounded-full border-[3px] border-white sm:-left-16 sm:h-12 sm:w-12"
      />
      <h3 className="text-xl font-bold sm:text-2xl">{step.title}</h3>
      <p className="mt-2 max-w-xl leading-relaxed text-ink-soft">{step.body}</p>
    </li>
  );
}

/**
 * Phones only: a booking bar that slides up once the hero's buttons have scrolled away, so the price and the next
 * step are always one tap away. Hidden from lg up, where the summary card is sticky instead.
 */
export function StickyBookBar({
  price,
  note,
  label,
  href,
}: {
  price: string;
  note?: string;
  label: string;
  href: string;
}) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const footer = document.querySelector("footer");
      const nearEnd = footer ? footer.getBoundingClientRect().top < window.innerHeight : false;
      setShow(window.scrollY > 560 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const external = href.startsWith("http");
  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "110%" }}
          transition={{ duration: 0.35, ease }}
          className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-3 rounded-[1.75rem] bg-night p-2 pl-5 text-white shadow-[0_20px_40px_-12px_rgb(12_36_49/0.6)] lg:hidden"
          style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
        >
          <p className="min-w-0 leading-tight">
            <span className="display block text-2xl">{price}</span>
            {note ? <span className="block truncate text-xs text-mist">{note}</span> : null}
          </p>
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="btn btn-gold shrink-0 px-5 py-3 text-sm"
          >
            {label}
          </a>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ Friday call countdown */

const NY = "America/New_York";

/** Minutes east of UTC for New York at a given instant (e.g. -300 in winter). */
function nyOffset(at: Date) {
  const tz = new Intl.DateTimeFormat("en-US", { timeZone: NY, timeZoneName: "shortOffset" })
    .formatToParts(at)
    .find((p) => p.type === "timeZoneName")?.value;
  const m = tz?.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
  if (!m) return 0;
  return (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3] ?? 0));
}

/** The next Friday 9:00 AM New York time, and whether a call is running right now (9:00 to 9:45). */
function nextFridayCall(now: Date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: NY,
      weekday: "short",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const dow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
  const mins = Number(parts.hour) * 60 + Number(parts.minute);
  const live = dow === 5 && mins >= 540 && mins < 585;
  let ahead = (5 - dow + 7) % 7;
  if (ahead === 0 && mins >= 540) ahead = 7;
  const wall = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day) + ahead, 9, 0);
  const target = new Date(wall - nyOffset(new Date(wall)) * 60_000);
  return { target, live };
}

/**
 * Ticks down to the next Friday call. Renders a quiet placeholder on the server and fills in on the client,
 * so the markup never disagrees between the two.
 */
export function FridayCountdown() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const t = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(t);
    };
  }, []);

  if (!now) {
    return <p className="text-lg font-semibold">Every Friday, 9:00 AM Eastern</p>;
  }

  const { target, live } = nextFridayCall(now);
  const dateLabel = new Intl.DateTimeFormat("en-US", { timeZone: NY, weekday: "long", month: "long", day: "numeric" }).format(target);

  if (live) {
    return (
      <p className="flex items-center gap-3 text-lg font-semibold">
        <span className="relative flex h-3 w-3" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-60" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-teal" />
        </span>
        The call is on right now
      </p>
    );
  }

  const left = Math.max(0, target.getTime() - now.getTime());
  const units = [
    { label: "days", value: Math.floor(left / 86_400_000) },
    { label: "hours", value: Math.floor(left / 3_600_000) % 24 },
    { label: "min", value: Math.floor(left / 60_000) % 60 },
    { label: "sec", value: Math.floor(left / 1000) % 60 },
  ];

  return (
    <div>
      <p className="text-sm font-semibold text-slate">Next call: {dateLabel}, 9:00 AM ET</p>
      {/* Screen readers get one sentence instead of a number changing every second. */}
      <p className="sr-only">
        The next call is {dateLabel} at 9 AM Eastern.
      </p>
      <dl aria-hidden="true" className="mt-3 grid grid-cols-4 gap-2">
        {units.map((u) => (
          <div key={u.label} className="flex flex-col-reverse rounded-2xl bg-cloud px-1 py-3 text-center">
            <dt className="mt-1 text-xs font-medium text-slate">{u.label}</dt>
            <dd className="display text-3xl tabular-nums leading-none sm:text-4xl">{String(u.value).padStart(2, "0")}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
