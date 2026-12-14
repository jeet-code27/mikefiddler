/*
 * Friday call sign-up. The page has one job: get a seat saved. So the form sits in the hero, inside a "ticket"
 * with a live countdown to the next call (the one bold moment). Below: how the 45 minutes run, the room,
 * past trainings to watch now, and short answers. Content pack section 9.2; the podcast replay line is left
 * out until the podcast exists.
 */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { LiteYouTube } from "@/components/LiteYouTube";
import { FaqList, FridayCountdown } from "@/components/motion";
import { Arrow, Footer, PlanBand, nightGlow } from "@/components/site";
import { videos } from "@/content/home";

export const metadata: Metadata = {
  title: "Free Weekly Real Estate Training Call | Fridays 9 AM ET | Mike Fiddler",
  description:
    "Join Mike Fiddler's free Friday call for real estate agents. 45 minutes on Zoom, one idea you can use the same day, then open questions. Every Friday at 9 AM Eastern.",
  alternates: { canonical: "/friday-call" },
};

const runOrder = [
  { title: "One idea, explained plainly", body: "A single topic agents are dealing with this week, from listing expireds to referrals." },
  { title: "The scripts and numbers to use it", body: "What to say and what to track, so you can try it the same day." },
  { title: "Your questions, live", body: "Open floor. Bring the listing, the objection or the deal that's stuck." },
];

const faqs = [
  { q: "Is the Friday call really free?", a: "Yes. It's free, every Friday at 9 AM Eastern on Zoom, and there's no sales pitch." },
  { q: "Do I need to be one of Mike's coaching clients?", a: "No. The call is open to any agent." },
  { q: "How long is the call?", a: "About 45 minutes." },
  {
    q: "How do I join?",
    a: "Save your seat with your name and email. The Zoom link is sent to your email before Friday's call. Add your mobile if you'd like a reminder text.",
  },
  { q: "Do I need to be in Connecticut?", a: "No. It's on Zoom, so you can join from anywhere." },
];

function Hero() {
  return (
    <section
      className="relative -mt-16 overflow-hidden rounded-b-[2.5rem] bg-night pb-16 pt-32 text-white sm:-mt-[72px] sm:rounded-b-[3.5rem] lg:pb-24 lg:pt-40"
      style={nightGlow("85% 10%", "0% 90%")}
    >
      <div className="wrap grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6 lg:pt-6">
          <nav aria-label="Breadcrumb" className="enter text-sm text-mist">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link href="/" className="draw-link">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">
                Friday call
              </li>
            </ol>
          </nav>
          <p className="enter mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold">
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
            Free for every agent
          </p>
          <h1
            className="enter display mt-6 text-[3rem] leading-[0.95] sm:text-7xl lg:text-[5rem]"
            style={{ "--d": "60ms" } as React.CSSProperties}
          >
            Breakfast with Mike, every Friday at 9 AM ET
          </h1>
          <p className="enter mt-7 max-w-lg text-lg leading-relaxed text-mist" style={{ "--d": "140ms" } as React.CSSProperties}>
            45 minutes on Zoom. One idea you can use the same day, then open questions. No pitch. Bring your coffee and your
            toughest question.
          </p>
          <ul className="enter mt-8 flex flex-wrap gap-2 text-sm font-semibold" style={{ "--d": "200ms" } as React.CSSProperties}>
            {["Every Friday", "9:00 AM Eastern", "About 45 minutes", "Live on Zoom"].map((t) => (
              <li key={t} className="rounded-full px-4 py-2 ring-1 ring-white/25">
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* The ticket: countdown on top, a perforated edge, then the form. */}
        <div id="save-seat" className="enter scroll-mt-28 lg:col-span-6" style={{ "--d": "160ms" } as React.CSSProperties}>
          <div className="relative mx-auto max-w-[560px] rounded-[2.25rem] bg-white text-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]">
            <div className="p-6 sm:p-8">
              <FridayCountdown />
            </div>
            <div className="relative" aria-hidden="true">
              <span className="absolute -left-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-night" />
              <span className="absolute -right-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-night" />
              <div className="mx-6 border-t-2 border-dashed border-ink/15" />
            </div>
            <div className="p-6 sm:p-8">
              <h2 className="display text-3xl">Save your seat</h2>
              <p className="mt-1 text-slate">The Zoom link comes to your email before the call.</p>
              <div className="mt-5">
                <LeadForm
                  list="friday-call"
                  askLastName
                  submitLabel="Save my Friday seat"
                  successMessage="You're on the list. The Zoom link will be sent to your email before Friday's call."
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RunOrder() {
  return (
    <section aria-labelledby="run-h" className="py-20 lg:py-28">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="run-h" className="display text-[2.6rem] leading-[0.95] sm:text-6xl lg:col-span-7">
            How the 45 minutes go
          </h2>
          <p className="text-lg text-ink-soft lg:col-span-5">Same shape every week, so you know what you&apos;re getting.</p>
        </div>
        {/* A running order, so it's numbered. On wide screens it reads as one bar split into three. */}
        <ol className="mt-10 grid overflow-hidden rounded-[2rem] bg-white shadow-[var(--shadow-soft)] md:grid-cols-3">
          {runOrder.map((r, i) => (
            <li key={r.title} className={`relative p-7 sm:p-9 ${i > 0 ? "border-t border-ink/10 md:border-l md:border-t-0" : ""}`}>
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-1.5 ${i === 0 ? "bg-teal" : i === 1 ? "bg-teal-deep" : "bg-gold"}`}
              />
              <span className="display text-6xl text-teal" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="mt-3 text-xl font-bold">{r.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{r.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Room() {
  return (
    <section aria-label="The Friday call" className="pb-20 lg:pb-28">
      <div className="wrap">
        <figure className="zoom-frame relative overflow-hidden rounded-[2.5rem]">
          <Image
            src="/images/friday-meeting.webp"
            alt="A coach leaning in to talk with three agents on red chairs, city skyline behind them"
            width={1672}
            height={941}
            sizes="(min-width: 1280px) 1232px, 100vw"
            className="zoom-media aspect-[4/3] w-full object-cover object-[50%_30%] sm:aspect-[16/8] lg:aspect-[21/8]"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 via-night/50 to-transparent p-6 pt-24 text-white sm:p-10 sm:pt-32">
            <p className="display max-w-2xl text-3xl leading-tight sm:text-5xl">Bring your coffee and your toughest question.</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function PastTrainings() {
  const picks = videos.training.slice(0, 3);
  return (
    <section aria-labelledby="past-h" className="pb-20 lg:pb-28">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="past-h" className="display text-[2.6rem] leading-[0.95] sm:text-6xl lg:col-span-7">
            Can&apos;t wait for Friday? Start here
          </h2>
          <p className="text-lg text-ink-soft lg:col-span-5">
            Trainings from the Friday call and coaching sessions. Watch one now.{" "}
            <Link href="/#media" className="draw-link font-semibold text-teal-deep">
              See more videos
            </Link>
          </p>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {picks.map((v) => (
            <li key={v.id} className="rounded-[2rem] bg-white p-2.5 shadow-[var(--shadow-soft)]">
              <LiteYouTube id={v.id} title={v.title} sizes="(min-width: 768px) 400px, 100vw" className="rounded-[1.6rem]" />
              <h3 className="px-3 pb-3 pt-4 font-bold leading-snug">{v.title}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section aria-labelledby="ffaq-h" className="pb-20 lg:pb-28">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="ffaq-h" className="display text-[2.4rem] leading-[0.95] sm:text-5xl">
            Friday call questions
          </h2>
          <a href="#save-seat" className="btn btn-gold mt-8">
            Save my Friday seat <Arrow />
          </a>
        </div>
        <div className="lg:col-span-8">
          <FaqList items={faqs} />
        </div>
      </div>
    </section>
  );
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.mikefiddler.com/" },
        { "@type": "ListItem", position: 2, name: "Friday call", item: "https://www.mikefiddler.com/friday-call" },
      ],
    },
    {
      "@type": "Event",
      name: "Breakfast with Mike: free Friday call for real estate agents",
      description: "A free 45-minute Zoom call for real estate agents every Friday at 9 AM Eastern: one idea you can use the same day, then open questions.",
      eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
      eventSchedule: {
        "@type": "Schedule",
        repeatFrequency: "P1W",
        byDay: "https://schema.org/Friday",
        startTime: "09:00:00",
        duration: "PT45M",
        scheduleTimezone: "America/New_York",
      },
      location: { "@type": "VirtualLocation", url: "https://www.mikefiddler.com/friday-call" },
      organizer: { "@type": "Person", name: "Mike Fiddler", url: "https://www.mikefiddler.com/why-mike" },
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD", url: "https://www.mikefiddler.com/friday-call" },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function FridayCallPage() {
  return (
    <>
      <main id="main">
        <Hero />
        <RunOrder />
        <Room />
        <PastTrainings />
        <Faq />
        <PlanBand />
      </main>
      <Footer />
      {/* JSON-LD last: Next.js decides whether to scroll to top from the first element, and a script has no box. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
