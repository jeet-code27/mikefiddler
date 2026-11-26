// Pieces shared by every page: header, footer, the plan band and small icons.
import Image from "next/image";
import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { SiteHeader, TiltCard } from "@/components/motion";
import { learn, site } from "@/content/home";

// Absolute paths so the same menu works from the home page and from /why-mike.
export const nav = [
  { href: "/why-mike", label: "Why Mike" },
  { href: "/#programs", label: "Programs" },
  { href: "/#results", label: "Results" },
  { href: "/#media", label: "Videos" },
  { href: "/#friday", label: "Friday call" },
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
              {nav.map((n) => (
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
          <p className="mt-3">© {site.year} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
