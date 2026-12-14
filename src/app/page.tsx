import type { Metadata } from "next";
/*
 * Kind: service (people hire a real estate coach). Sold: coaching for real estate agents. Main action: Get the free plan.
 * Deal: client's own colours (logo teal #009bc1, gold #e8b54a, ink #0b1b2b) on flat light grounds; Anton + Inter.
 * Hero: split, Mike's portrait. Mike's full story and all testimonials live on /why-mike. Moments: 1) discipline stairs, 2) featured quote word highlight. Close: teal brand band.
 */
import Image from "next/image";
import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { HeroVideo } from "@/components/HeroVideo";
import { LiteYouTube } from "@/components/LiteYouTube";
import { VideoHub } from "@/components/VideoHub";
import { DisciplineStairs, FaqList, QuoteHighlight, TiltCard } from "@/components/motion";
import { Arrow, Footer, PlanBand, ProgramCards, SkillList, initials, nightGlow } from "@/components/site";
import { disciplineSteps, faqs, lindsey, proof, site, videos } from "@/content/home";

// Title and description come from the root layout; the home page adds its canonical URL.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  // A page openGraph replaces the layout one, so the full set is repeated here.
  openGraph: {
    title: "Mike Fiddler Training & Coaching",
    description: "Win more listings without paying for leads.",
    url: "/",
    siteName: "Mike Fiddler Training & Coaching",
    type: "website",
    locale: "en_US",
  },
};

/* ---------------------------------------------------------------- Hero */
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
const headline = "Win more listings without paying for leads.";

function Hero() {
  return (
    <section
      id="top"
      className="relative -mt-16 flex min-h-svh items-center overflow-hidden rounded-b-[2.5rem] bg-night pb-14 pt-28 text-white sm:-mt-[72px] sm:rounded-b-[3.5rem] lg:pb-16 lg:pt-32"
      style={nightGlow()}
    >
      <div className="wrap grid items-start gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 lg:pt-6">
          <div className="enter" style={d(0)}>
            <a
              href="#friday"
              className="chip inline-flex min-h-11 items-center gap-3 rounded-full bg-white/10 py-1.5 pl-2 pr-4 text-sm font-medium text-white ring-1 ring-white/15"
            >
              <span className="flex items-center gap-2 rounded-full bg-teal px-3 py-1 text-night">
                <span className="live-dot h-2 w-2 rounded-full bg-white" />
                Fridays
              </span>
              Free call with Mike, every Friday at 9 AM ET
            </a>
          </div>

          <h1 className="display mt-7 text-[3.2rem] text-white sm:text-7xl lg:text-[5.4rem]" aria-label={headline}>
            {headline.split(" ").map((w, i, all) => (
              <span key={i} aria-hidden="true">
                <span className="enter-word" style={d(80 + i * 55)}>
                  {w}
                </span>
                {i < all.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>

          <div className="enter" style={d(450)}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-mist">
              With less than 6 months of real estate experience and no money in the bank, Mike knew he had to make some
              changes. He implemented some simple, yet powerful systems. The next year he became one of the Top 10 agents in a
              company of over 2000. Now he coaches others how to implement those real estate systems to earn what they want to
              earn.
            </p>
          </div>

          <div className="enter" style={d(560)}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#plan" className="btn btn-gold">
                Get the free 2027 plan <Arrow />
              </a>
              <a href="#friday" className="btn btn-line">
                Save a Friday seat
              </a>
            </div>
          </div>
        </div>

        <div className="enter lg:col-span-5" style={d(200)}>
          {/* Card stops at 560px so the video card stays beside the headline, not on top of it. */}
          <div className="mx-auto max-w-[560px] lg:mr-0">
            <TiltCard max={6} className="rounded-[2.5rem] bg-white p-3 text-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)]">
            <HeroVideo
              src={videos.hero.src}
              poster={videos.hero.poster}
              title={videos.hero.title}
              className="rounded-[2rem]"
            />
            <dl className="mt-3 grid grid-cols-3 gap-2">
              {[
                ["Top 10", "of 2,000+ agents"],
                ["$15M", "closed by a client"],
                ["86+", "free trainings"],
              ].map(([n, l]) => (
                <div key={l} className="rounded-2xl bg-cloud px-2 py-3 text-center">
                  <dt className="sr-only">{l}</dt>
                  <dd>
                    <span className="display block text-2xl text-teal-deep sm:text-3xl">{n}</span>
                    <span className="text-xs font-medium text-slate">{l}</span>
                  </dd>
                </div>
              ))}
            </dl>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Moment 1: discipline */
function Discipline() {
  return (
    <section aria-labelledby="discipline-h" className="py-20 lg:py-28">
      <div className="wrap">
        <div className="grid gap-10 rounded-[2.5rem] bg-white p-7 shadow-[var(--shadow-soft)] sm:p-12 lg:grid-cols-2 lg:p-16">
          <div>
            <h2 id="discipline-h" className="display text-[2.6rem] text-ink sm:text-6xl">
              Motivation without discipline will not get you to the top.
            </h2>
            <p className="mt-7 text-lg leading-relaxed text-ink-soft">
              That&apos;s why my coaching focuses on discipline. Motivation gets you through a good Monday. Discipline gets you
              through the slow month, the cancelled appointment and the deal that almost falls apart.
            </p>
            <div className="mt-8 max-w-sm">
              <LiteYouTube id={videos.discipline.id} title="Discipline, a training by Mike Fiddler" sizes="384px" />
            </div>
          </div>
          <div className="flex flex-col justify-end rounded-[2rem] bg-cloud p-6 sm:p-8">
            <DisciplineStairs steps={disciplineSteps} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Results (moment 2) */
function Results() {
  return (
    <section id="results" aria-labelledby="results-h" className="py-20 lg:py-28">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 id="results-h" className="display text-[2.6rem] sm:text-6xl lg:col-span-7">
            Is coaching with Mike worth it?
          </h2>
          <p className="text-lg text-ink-soft lg:col-span-5">
            Ask the agents who did the work. Their numbers, in their own words.
          </p>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {proof.map((p) => (
            <div key={p.label} className="rounded-3xl bg-white p-6 shadow-[var(--shadow-soft)]">
              <dt className="sr-only">{p.label}</dt>
              <dd>
                <span className="display block text-4xl text-teal-deep sm:text-5xl">
                  {p.lead}
                  {p.to}
                  {p.suffix}
                </span>
                <span className="mt-2 block font-semibold">{p.label}</span>
                <span className="mt-1 block text-sm text-slate">{p.who}</span>
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-8 text-xs text-slate">
          Results described are from individual clients and are not typical or guaranteed. Your results depend on your effort,
          market, experience and other factors.
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Why Mike (teaser; full story on /why-mike) */
function About() {
  return (
    <section id="about" aria-labelledby="about-h" className="py-20 lg:py-28">
      <div className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="zoom-frame mx-auto max-w-[420px] overflow-hidden rounded-[2.5rem] bg-teal shadow-[var(--shadow-soft)]">
            <Image
              src="/images/mike-portrait.webp"
              alt="Mike Fiddler, real estate coach, in a suit and tie"
              width={470}
              height={680}
              sizes="420px"
              className="zoom-media aspect-[4/5] w-full object-cover object-top"
            />
          </div>
        </div>
        <div className="lg:col-span-7">
          <h2 id="about-h" className="display text-[2.6rem] sm:text-6xl">
            Why agents choose Mike Fiddler
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">
            Mike is a real estate coach in Middletown, Connecticut, who trains agents to list FSBOs and expireds, build referral
            businesses and win listing appointments. Every agent he coaches gets better at three things.
          </p>
          <div className="mt-7">
            <SkillList compact />
          </div>
          <Link href="/why-mike" className="btn btn-ghost mt-8">
            Read Mike&apos;s story <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- Lindsey (video) */
// Client (Dec 2026): Lindsey’s story sits between “Why agents choose Mike” and the pricing.
function Lindsey() {
  return (
    <section id="lindsey" aria-label="Lindsey’s story" className="scroll-mt-24 py-16 lg:py-20">
      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <figure>
              <QuoteHighlight text={`“${lindsey.quote}”`} />
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-deep text-lg font-bold text-white">
                  {initials(lindsey.name)}
                </span>
                <span>
                  <span className="block text-lg font-semibold">{lindsey.name}</span>
                  <span className="text-slate">{lindsey.org}</span>
                </span>
              </figcaption>
            </figure>

            <p className="mt-10 max-w-2xl text-lg text-ink-soft">{lindsey.teaser}</p>
            <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <Link href="/why-mike#lindsey" className="btn btn-gold">
                Read Lindsey&apos;s full story <Arrow />
              </Link>
              <Link href="/why-mike#stories" className="btn btn-ghost">
                More stories from agents
              </Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[300px] lg:col-span-4 lg:mr-0">
            <HeroVideo vertical {...videos.lindsey} sizes="300px" className="shadow-[var(--shadow-lift)]" />
            <p className="mt-3 text-center text-sm text-slate">Watch Lindsey tell it herself</p>
          </div>
        </div>
        <p className="mt-8 text-xs text-slate">
          Results described are from individual clients and are not typical or guaranteed. Your results depend on your effort,
          market, experience and other factors.
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Programs */
function Programs() {
  return (
    <section id="programs" aria-labelledby="programs-h" className="py-16 lg:py-20">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="programs-h" className="display text-[2.6rem] sm:text-5xl lg:col-span-7">
            Coaching programs with the prices on the page
          </h2>
          <p className="text-ink-soft lg:col-span-5 lg:text-lg">
            Most coaches make you book a call to find out what they charge. Here is everything, up front.
          </p>
        </div>

        <ProgramCards className="mt-10" />

        <p className="mt-8 text-ink-soft">
          Not sure which fits? Mike will look at your last 12 months and your goal, then tell you which program makes sense, or
          whether you need one at all.{" "}
          <a href={site.consultUrl} target="_blank" rel="noopener noreferrer" className="draw-link font-semibold text-teal-deep">
            Book a free 30-minute consult
          </a>
          , or{" "}
          <Link href="/coaching-programs#compare" className="draw-link font-semibold text-teal-deep">
            compare every program side by side
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Friday call */
function FridayCall() {
  return (
    <section id="friday" aria-labelledby="friday-h" className="py-20 lg:py-28">
      <div className="wrap">
        <div className="rounded-[2.5rem] bg-white p-3 shadow-[var(--shadow-soft)]">
          {/* Wide frame so the whole group stays in the picture. */}
          <div className="zoom-frame relative aspect-[16/10] overflow-hidden rounded-[2rem] sm:aspect-[16/8] lg:aspect-[21/8]">
            <Image
              src="/images/friday-meeting.webp"
              alt="A coach leaning in to talk with three agents on red chairs, city skyline behind them"
              fill
              sizes="(min-width: 1280px) 1232px, 100vw"
              className="zoom-media object-cover object-[50%_30%]"
            />
          </div>
          <div className="grid gap-10 p-5 sm:p-9 lg:grid-cols-2 lg:gap-14 lg:p-12">
            <div>
              <h2 id="friday-h" className="display text-[2.6rem] sm:text-6xl">
                Breakfast with Mike, every Friday at 9 AM ET
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">
                A free call on Zoom for agents who want one useful idea to use that day. Recent topics include how to build a
                listing business in 30 days and how to list expireds. Bring your coffee and your toughest question.
              </p>
              <Link href="/friday-call" className="draw-link mt-5 inline-block font-semibold text-teal-deep">
                How the Friday call works
              </Link>
            </div>
            <div className="lg:pt-2">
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
    </section>
  );
}

/* ---------------------------------------------------------------- Media */
function Media() {
  return (
    <section id="media" aria-labelledby="media-h" className="py-20 lg:py-28">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="media-h" className="display text-[2.6rem] sm:text-6xl lg:col-span-7">
            Free training videos and podcasts
          </h2>
          <p className="text-lg text-ink-soft lg:col-span-5">
            86+ trainings from the Friday call and coaching sessions. Pick a topic, watch for ten minutes, and use it today.
          </p>
        </div>
        <div className="mt-12">
          <VideoHub harper={videos.harper} training={videos.training} />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- FAQ */
function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-h" className="py-20 lg:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="faq-h" className="display text-[2.6rem] sm:text-6xl">
            Coaching questions agents ask
          </h2>
          <p className="mt-5 text-lg text-ink-soft">
            Something else on your mind?{" "}
            <a href={site.consultUrl} target="_blank" rel="noopener noreferrer" className="draw-link font-semibold text-teal-deep">
              Ask Mike on a free consult
            </a>
          </p>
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
      "@type": "Organization",
      "@id": "https://www.mikefiddler.com/#org",
      name: site.name,
      url: "https://www.mikefiddler.com",
      logo: "https://www.mikefiddler.com/images/logo-full.png",
      telephone: "+1-860-638-9816",
      email: site.email,
      address: { "@type": "PostalAddress", addressLocality: "Middletown", addressRegion: "CT", addressCountry: "US" },
    },
    {
      "@type": "Person",
      name: "Mike Fiddler",
      jobTitle: "Real Estate Coach",
      worksFor: { "@id": "https://www.mikefiddler.com/#org" },
      address: { "@type": "PostalAddress", addressLocality: "Middletown", addressRegion: "CT", addressCountry: "US" },
      knowsAbout: ["Listing FSBOs", "Expired listings", "Referral marketing", "Listing presentations"],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <Discipline />
        <About />
        <Lindsey />
        <Programs />
        <Results />
        <Media />
        <FridayCall />
        <Faq />
        <PlanBand />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
