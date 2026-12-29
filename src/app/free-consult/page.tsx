import type { Metadata } from "next";
import Image from "next/image";
import { BookingCalendar } from "@/components/ads/BookingCalendar";
import { BookLink, CallLink, StickyBook } from "@/components/ads/ConsultLinks";
import { MetaPixel } from "@/components/ads/MetaPixel";
import { HeroVideo } from "@/components/HeroVideo";
import { FaqList } from "@/components/motion";
import { nightGlow } from "@/components/site";
import { lindsey, site, videos } from "@/content/home";

/*
 * Landing page for Meta ads. One goal: book the free consult. The form saves a "free-consult" lead first.
 * On purpose there is no menu, no footer links and no popup, and nothing links to the rest of the site.
 * Only the legal links leave (new tab), because Meta expects a privacy policy on ad pages.
 * It is noindex and out of the sitemap, so it never competes with the home page in Google.
 */
export const metadata: Metadata = {
  title: "Book a Free Consult | Mike Fiddler Coaching",
  description:
    "New Jersey real estate agents: book a free 30-minute consult with coach Mike Fiddler and learn how to win more listings without paying for leads.",
  alternates: { canonical: "/free-consult" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "Book a free 30-minute consult with Mike Fiddler",
    description: "Win more listings without paying for leads.",
    url: "/free-consult",
    siteName: "Mike Fiddler Training & Coaching",
    type: "website",
    locale: "en_US",
  },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const stats = [
  ["Top 10", "of 2,000+ agents"],
  ["$15M", "closed by a client"],
  ["86+", "free trainings"],
];

const steps = [
  ["Pick a time that suits you", "Leave your details and choose a slot."],
  ["Mike reviews your last 12 months", "He'll also ask about your goal for 2027."],
  ["You leave with your first steps", "And an honest answer on whether coaching fits."],
];

// Copy from Mike's "Landing Page Changes" doc (Dec 2026).
const benefits = [
  {
    title: "Generate your own leads",
    body: "Build referral networks, reconnect with past clients and prospect FSBOs.",
  },
  {
    title: "Win more listings",
    body: "Master a 15-minute listing presentation and communicate your value.",
  },
  {
    title: "Build accountability",
    body: "Create a personal business plan and develop consistent daily habits.",
  },
];

const results = [
  { figure: "19 to 92 closings", detail: "in two years", name: "Frank Mellace", org: "Century 21 Rauh & Johns" },
  { figure: "4x business growth", detail: "with Mike's coaching", name: "Chris Valianti", org: "RE/MAX Preferred, NJ" },
  { figure: "$15M closed", detail: "volume in 2014", name: "Nick Christopher", org: "Century 21 Rauh & Johns, NJ" },
  {
    figure: "$30K to nearly $300K",
    detail: "About $30K annual income reported in 2020, nearly $300K projected for the year of her testimonial",
    name: lindsey.name,
    org: lindsey.org,
  },
];

const mikeStats = [
  ["Top 10", "of 2,000+ agents"],
  ["86+", "free training videos"],
];

const faqs = [
  { q: "Is the consultation really free?", a: "Yes, a 30-minute one-on-one Zoom call with no obligation." },
  { q: "What happens during the consultation?", a: "Mike reviews your business, goals and next steps." },
  { q: "Can I get listings without buying leads?", a: "Mike teaches referral, relationship and prospecting strategies." },
  { q: "Do I need to be in Connecticut?", a: "No. Coaching is available online via Zoom." },
  { q: "Can new and experienced agents join?", a: "Yes. Coaching options are available for both." },
  { q: "How much does Mike's coaching cost?", a: "Group: $149/month. One-on-one: $479/month." },
];

function Hero() {
  return (
    <section className="rounded-b-[2.5rem] bg-night pb-14 pt-4 text-white sm:rounded-b-[3.5rem] lg:pb-20" style={nightGlow()}>
      <div className="wrap">
        <header className="flex items-center justify-between gap-4 rounded-full bg-white py-2 pl-6 pr-2 text-ink">
          {/* The logo is not a link: it would only take people away from the booking. */}
          <Image src="/images/logo-full.png" alt="Mike Fiddler Training & Coaching" width={600} height={283} preload className="h-11 w-auto" />
          <CallLink className="flex min-h-11 items-center rounded-full bg-teal-tint px-5 text-sm font-semibold text-teal-deep sm:text-base" />
        </header>

        <div className="mt-10 grid items-center gap-12 lg:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="enter inline-flex items-center gap-3 rounded-full bg-white/10 py-1.5 pl-1.5 pr-4 text-sm font-medium ring-1 ring-white/15" style={d(0)}>
              <span className="rounded-full bg-teal px-3 py-1 font-semibold text-night">Free</span>
              30-minute consult with Mike Fiddler
            </p>
            <h1 className="display enter mt-6 text-[3rem] sm:text-7xl lg:text-[5.2rem]" style={d(80)}>
              Win more listings <span className="text-gold">without paying</span> for leads.
            </h1>
            <p className="enter mt-6 max-w-xl text-lg leading-relaxed text-mist" style={d(180)}>
              <strong className="font-semibold text-white">New Jersey real estate agents</strong>, are you done renting pipeline from
              lead portals? Mike will map your first steps to listings from FSBOs, referrals and peer networks.
            </p>
            <div className="enter mt-8" style={d(260)}>
              <BookLink className="w-full text-lg sm:w-auto sm:px-9">Book my free 30-min consult</BookLink>
              <p className="mt-4 text-center text-sm text-mist sm:text-left">On Zoom. No card, no obligation.</p>
            </div>
            <dl className="enter mt-9 grid max-w-xl grid-cols-3 gap-2 sm:gap-3" style={d(340)}>
              {stats.map(([n, l]) => (
                <div key={l} className="rounded-2xl bg-cloud px-2 py-4 text-center text-ink">
                  <dt className="sr-only">{l}</dt>
                  <dd>
                    <span className="display block text-2xl text-teal-deep sm:text-3xl">{n}</span>
                    <span className="mt-1 block text-xs font-medium text-slate">{l}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="enter lg:col-span-5" style={d(200)}>
            <div className="relative mx-auto aspect-[16/11] max-w-[480px] overflow-hidden rounded-[2.5rem] bg-teal shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)] lg:mr-0 lg:aspect-[4/5]">
              <Image
                src="/images/mike-portrait.webp"
                alt="Mike Fiddler, real estate coach"
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover object-[50%_12%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Lindsey's video first, then the steps: on phones they stack in that order. */
function VideoAndCall() {
  return (
    <section aria-labelledby="call-h" className="pt-16 lg:pt-24">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <figure className="mx-auto w-full max-w-[320px] lg:col-span-5">
          <HeroVideo vertical {...videos.lindsey} sizes="320px" className="shadow-[var(--shadow-lift)]" />
          <figcaption className="mt-4 text-center text-sm text-slate">
            <span className="block text-base font-semibold text-ink">{lindsey.name}</span>
            {lindsey.org}
          </figcaption>
        </figure>
        <div className="lg:col-span-7">
          <h2 id="call-h" className="display text-[2.4rem] sm:text-6xl">
            What happens on the call
          </h2>
          <ol className="mt-8 space-y-6">
            {steps.map(([title, body], i) => (
              <li key={title} className="flex gap-5">
                <span className="display flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-night text-lg text-gold" aria-hidden="true">
                  {i + 1}
                </span>
                <p className="text-lg leading-snug text-slate">
                  <strong className="block text-xl font-semibold text-ink">{title}</strong>
                  {body}
                </p>
              </li>
            ))}
          </ol>
          {/* Phones have the button bar at the bottom here, so this one is for larger screens. */}
          <div className="mt-10 hidden lg:block">
            <BookLink>Book my free 30-min consult</BookLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhoIsMike() {
  return (
    <section aria-labelledby="who-h" className="pt-16 lg:pt-24">
      <div className="wrap grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <h2 id="who-h" className="display text-[2.4rem] sm:text-6xl">
            Who is Mike Fiddler?
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate">
            Mike Fiddler is a real estate coach and former top-producing agent. After changing his approach to real estate, he
            ranked among the top 10 of more than 2,000 agents the following year. He now helps agents build their own leads, win
            listings and grow their business.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-teal-tint lg:col-span-5">
          <Image src="/images/mike-office.webp" alt="Mike Fiddler smiling on a video call" fill sizes="(min-width: 1024px) 480px, 100vw" className="scale-105 object-cover object-[72%_50%]" />
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section aria-labelledby="benefits-h" className="pt-16 lg:pt-24">
      <div className="wrap">
        <h2 id="benefits-h" className="display max-w-4xl text-[2.4rem] sm:text-6xl">
          What does Mike do as a real estate coach?
        </h2>
        <ul className="mt-8 grid gap-4 lg:mt-12 lg:grid-cols-3">
          {benefits.map((b) => (
            <li key={b.title} className="rounded-[2rem] bg-white p-7 shadow-[var(--shadow-soft)] lg:p-8">
              <h3 className="text-xl font-bold">{b.title}</h3>
              <p className="mt-3 leading-relaxed text-slate">{b.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Results() {
  return (
    <section aria-labelledby="results-h" className="pt-16 lg:pt-24">
      <div className="wrap">
        <h2 id="results-h" className="display text-[2.4rem] sm:text-6xl">
          Ask the agents who did the work
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-12">
          {results.map((r) => (
            <li key={r.name} className="flex flex-col justify-between rounded-[2rem] bg-night p-7 text-mist">
              <p>
                <span className="display block text-4xl text-gold">{r.figure}</span>
                <span className="mt-2 block">{r.detail}</span>
              </p>
              <p className="mt-6 text-sm">
                <span className="block text-base font-semibold text-white">{r.name}</span>
                {r.org}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-col gap-5 rounded-[2rem] bg-white p-7 shadow-[var(--shadow-soft)] sm:flex-row sm:items-center sm:gap-12">
          <p className="text-xl font-bold">Mike Fiddler</p>
          <ul className="flex flex-wrap gap-x-12 gap-y-4">
            {mikeStats.map(([n, l]) => (
              <li key={l}>
                <span className="display block text-4xl text-teal-deep">{n}</span>
                <span className="mt-1 block text-slate">{l}</span>
              </li>
            ))}
          </ul>
        </div>
        <Disclaimer className="mt-8 text-slate" />
      </div>
    </section>
  );
}

function Disclaimer({ className = "" }: { className?: string }) {
  return (
    <p className={`max-w-3xl text-xs leading-relaxed ${className}`}>
      Results described are from individual clients and are not typical or guaranteed. Your results depend on your effort,
      market, experience and other factors.
    </p>
  );
}

function Faq() {
  return (
    <section aria-labelledby="faq-h" className="py-16 lg:py-24">
      <div className="wrap grid gap-8 lg:grid-cols-12">
        <h2 id="faq-h" className="display text-[2.4rem] sm:text-6xl lg:col-span-4">
          Before you book
        </h2>
        <div className="lg:col-span-8">
          <FaqList items={faqs} />
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" aria-labelledby="book-h" className="scroll-mt-0 rounded-t-[2.5rem] bg-night pb-12 pt-14 text-white sm:rounded-t-[3.5rem] lg:pt-20" style={nightGlow("50% 0%")}>
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="book-h" className="display text-[2.4rem] sm:text-6xl">
            Your next listing shouldn&apos;t cost you a lead fee.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-balance text-lg text-mist">
            Pick a time, bring your numbers, and leave with a plan for your first steps.
          </p>
        </div>
        <div className="mx-auto mt-10 max-w-5xl">
          <BookingCalendar />
          <p className="mt-6 text-center text-mist">
            Prefer to talk now? Call{" "}
            <CallLink className="inline-flex min-h-11 items-center font-semibold text-white underline underline-offset-4" />
          </p>
        </div>
      </div>
    </section>
  );
}

const legal = "inline-flex min-h-11 items-center underline underline-offset-4";

export default function FreeConsult() {
  return (
    <>
      {/* This page has its own header with no menu. */}
      <style>{`[data-site-chrome]{display:none!important}html{scroll-padding-top:0}`}</style>
      <main id="main">
        <Hero />
        <VideoAndCall />
        <WhoIsMike />
        <Benefits />
        <Results />
        <Faq />
        <Book />
      </main>
      <footer className="bg-night pb-8 text-sm text-mist">
        <div className="wrap">
          <div className="flex flex-col gap-x-6 gap-y-1 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {site.year} {site.name}, {site.location}
            </p>
            <p className="flex gap-6">
              <a href="/privacy-policy" target="_blank" rel="noopener" className={legal}>
                Privacy policy
              </a>
              <a href="/terms" target="_blank" rel="noopener" className={legal}>
                Terms
              </a>
            </p>
          </div>
          <p className="mt-4 max-w-3xl text-xs leading-relaxed">
            This site is not part of Facebook or Meta Platforms, Inc., and is not endorsed by them.
          </p>
        </div>
      </footer>
      <StickyBook />
      <MetaPixel />
    </>
  );
}
