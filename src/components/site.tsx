// Pieces shared by every page: header, footer, the plan band and small icons.
import Image from "next/image";
import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { SiteHeader, TiltCard } from "@/components/motion";
import { learn, programs, site } from "@/content/home";

// Absolute paths so the same menu works from the home page and from /why-mike.
export const nav = [
  { href: "/why-mike", label: "Why Mike" },
  { href: "/coaching-programs", label: "Programs" },
  { href: "/#results", label: "Results" },
  { href: "/#media", label: "Videos" },
  { href: "/friday-call", label: "Friday call" },
];

export const Arrow = () => (
  <svg viewBox="0 0 24 24" className="btn-icon h-5 w-5" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Check = () => (
  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal text-white" aria-hidden="true">
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5">
      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

export const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("");

/** Hero/footer ground: night navy with a teal and a gold glow. */
export const nightGlow = (teal = "88% 18%", gold = "0% 100%") => ({
  backgroundImage: `radial-gradient(55% 60% at ${teal}, rgb(0 155 193 / 0.38), transparent 70%), radial-gradient(45% 55% at ${gold}, rgb(232 181 74 / 0.14), transparent 70%)`,
});

export function Header() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-ink"
      >
        Skip to content
      </a>
      <SiteHeader
        nav={nav}
        consultUrl={site.consultUrl}
        logo={<Image src="/images/logo-full.png" alt="Mike Fiddler Training & Coaching" width={600} height={283} className="h-12 w-auto sm:h-14" preload />}
      />
    </>
  );
}

const learnIcons = [
  <path key="a" d="M4 19V5m0 14h16M8 15l3-4 3 2 5-7" />,
  <path key="b" d="M4 5h16v11H4zM8 20h8M12 16v4" />,
  <path key="c" d="M5 12l4 4L19 6" />,
];

/** The three skills. `compact` shows titles only (home page teaser). */
export function SkillList({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={compact ? "space-y-3" : "grid gap-4 md:grid-cols-3"}>
      {learn.map((l, i) => (
        <li key={l.title}>
          <TiltCard
            max={compact ? 3 : 6}
            className={`rounded-[2rem] bg-white shadow-[var(--shadow-soft)] ${compact ? "flex items-center gap-4 p-4 sm:p-5" : "p-8"}`}
          >
            <span
              className={`flex shrink-0 items-center justify-center rounded-2xl bg-teal-tint text-teal ${compact ? "h-11 w-11" : "h-14 w-14"}`}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {learnIcons[i]}
              </svg>
            </span>
            {compact ? (
              <h3 className="text-lg font-bold">{l.title}</h3>
            ) : (
              <div>
                <h3 className="mt-6 text-xl font-bold">{l.title}</h3>
                <p className="mt-3 leading-relaxed text-slate">{l.body}</p>
              </div>
            )}
          </TiltCard>
        </li>
      ))}
    </ul>
  );
}

/** Closing brand band with the one-page plan form. */
export function PlanBand() {
  return (
    <section id="plan" aria-labelledby="plan-h" className="bg-teal-deep py-20 text-white lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-2">
        <div>
          <h2 id="plan-h" className="display text-[2.6rem] sm:text-6xl">
            Your 2027 plan should fit on one page.
          </h2>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-white">
            Download the same one-page business plan Mike&apos;s students build in week two. It takes about 30 minutes, and
            you&apos;ll know exactly how many appointments your goal needs.
          </p>
        </div>
        <div className="lg:pt-2">
          <LeadForm list="business-plan" tone="onColor" submitLabel="Send me the plan" successMessage="It's on its way. Check your inbox in the next few minutes." />
        </div>
      </div>
    </section>
  );
}

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/coachmikefiddler",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1CrE9GcBuM/?mibextid=wwXIfr",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M13.5 21v-7.8h2.6l.4-3h-3V8.3c0-.9.3-1.5 1.5-1.5h1.6V4.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.5v3h2.7V21h3.3z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mikefiddler/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3V9.75zm6.5 0h3.8v1.55h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V21h-3.9V9.75z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@mikefiddler7608",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M23 12s0-3.6-.46-5.3a2.8 2.8 0 0 0-1.95-1.97C18.88 4.25 12 4.25 12 4.25s-6.88 0-8.59.48A2.8 2.8 0 0 0 1.46 6.7C1 8.4 1 12 1 12s0 3.6.46 5.3a2.8 2.8 0 0 0 1.95 1.97c1.71.48 8.59.48 8.59.48s6.88 0 8.59-.48a2.8 2.8 0 0 0 1.95-1.97C23 15.6 23 12 23 12zM9.75 15.4V8.6l5.9 3.4-5.9 3.4z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="bg-night text-white" style={nightGlow("92% 0%", "0% 100%")}>
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            {/* The logo's teal and navy need a light ground, so it sits on a white pill like in the header. */}
            <Link href="/" className="inline-flex rounded-3xl bg-white px-5 py-3" aria-label="Mike Fiddler Training & Coaching, home">
              <Image src="/images/logo-full.png" alt="" width={600} height={283} className="h-16 w-auto" />
            </Link>
            <p className="display mt-6 text-3xl">Raise your bar today.</p>
            <ul className="mt-5 flex flex-wrap items-center gap-3" aria-label="Social links">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-mist ring-1 ring-white/15 transition hover:bg-gold hover:text-ink hover:ring-gold"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="font-semibold text-gold">Contact</p>
            <p className="mt-3 flex flex-col items-start text-mist">
              <a href={site.phoneHref} className="draw-link inline-flex min-h-11 items-center">
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="draw-link inline-flex min-h-11 items-center">
                {site.email}
              </a>
              <span className="py-2">{site.location}</span>
            </p>
          </div>
          <nav aria-label="Footer" className="md:col-span-4">
            <p className="font-semibold text-gold">Explore</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 text-mist">
              {[...nav, { href: "/blog", label: "Blog" }].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="draw-link inline-flex min-h-11 items-center">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={site.consultUrl} target="_blank" rel="noopener noreferrer" className="draw-link inline-flex min-h-11 items-center">
                  Book a consult
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-12 border-t border-white/15 pt-6 text-sm text-mist">
          <p>
            Results described on this site are from individual clients and are not typical or guaranteed. Your results depend on
            your effort, market, experience and other factors.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p>© {site.year} {site.name}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href="/privacy-policy" className="draw-link inline-flex min-h-11 items-center">
                Privacy Policy
              </Link>
              <Link href="/terms" className="draw-link inline-flex min-h-11 items-center">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

/** The three pricing cards. Used on the home page and on /coaching-programs. */
export function ProgramCards({ className = "" }: { className?: string }) {
  return (
      <div className={`grid items-stretch gap-8 lg:grid-cols-3 lg:gap-5 ${className}`}>
        {programs.map((p) => {
          const dark = p.highlight;
          return (
            <TiltCard key={p.name} max={5} className="rounded-[2rem]">
              {p.badge ? (
                <span className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold px-5 py-1.5 text-sm font-bold uppercase tracking-wide text-ink shadow-[0_8px_18px_-8px_rgb(200_149_44/0.9)]">
                  {p.badge}
                </span>
              ) : null}
              <article
                className={`flex h-full flex-col overflow-hidden rounded-[2rem] text-center ${
                  dark ? "bg-night text-white shadow-[0_30px_60px_-24px_rgb(12_36_49/0.7)]" : "bg-white shadow-[var(--shadow-soft)]"
                }`}
              >
                <div className={`px-6 pb-4 pt-6 ${dark ? "" : "bg-teal text-white"}`}>
                  <h3 className="display text-[1.9rem] sm:text-3xl">{p.name}</h3>
                  {p.status ? (
                    <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm font-semibold">
                      <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
                      {p.status}
                    </p>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col px-6 pb-6 sm:px-8">
                  {p.audience ? (
                    <p className={`mt-4 text-[15px] font-semibold ${dark ? "text-white" : "text-teal-deep"}`}>{p.audience}</p>
                  ) : null}
                  <p className={`${p.audience ? "mt-1" : "mt-4"} text-[15px] ${dark ? "text-mist" : "text-slate"}`}>{p.detail}</p>
                  <p className="mt-3 flex flex-wrap items-baseline justify-center gap-x-2">
                    <span className="display text-5xl">{p.price}</span>
                    {p.priceNote ? <span className={`font-medium ${dark ? "text-mist" : "text-slate"}`}>{p.priceNote}</span> : null}
                  </p>
                  <hr className={`my-5 ${dark ? "border-white/15" : "border-ink/10"}`} />
                  <ul className={`flex-1 space-y-2.5 text-left text-[15px] ${dark ? "text-white" : "text-ink-soft"}`}>
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <Check />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={p.href}
                    {...(p.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="btn btn-gold mt-6 w-full"
                  >
                    {p.cta} <Arrow />
                  </a>
                  <Link
                    href={`/coaching-programs/${p.slug}`}
                    className={`draw-link mx-auto mt-4 text-sm font-semibold ${dark ? "text-white" : "text-teal-deep"}`}
                  >
                    See program details
                  </Link>
                </div>
              </article>
            </TiltCard>
          );
        })}
      </div>
  );
}
