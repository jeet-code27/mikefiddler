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
