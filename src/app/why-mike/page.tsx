/*
 * Why Mike: the long-form page the home page teases. Mike's own story, the three skills in full,
 * and every testimonial. Same system as the home page: night hero, cream ground, teal plan band.
 */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeroVideo } from "@/components/HeroVideo";
import { TiltCard } from "@/components/motion";
import { Arrow, Footer, PlanBand, SkillList, initials, nightGlow } from "@/components/site";
import { lindsey, site, testimonials, videos } from "@/content/home";

export const metadata: Metadata = {
  title: "Why Choose Mike Fiddler | Real Estate Coach, Middletown CT",
  description:
    "Meet Mike Fiddler, a Middletown, CT real estate coach who went from new agent to Top 10 of 2,000+ agents. Read his story and results from agents he coaches.",
  alternates: { canonical: "/why-mike" },
};

function PageHero() {
  return (
    <section
      className="relative -mt-16 overflow-hidden rounded-b-[2.5rem] bg-night pb-16 pt-32 text-white sm:-mt-[72px] sm:rounded-b-[3.5rem] lg:pb-20 lg:pt-40"
      style={nightGlow()}
    >
      <div className="wrap grid items-center gap-12 lg:grid-cols-12">
        <div className="enter lg:col-span-7">
          <h1 className="display text-[3rem] sm:text-7xl lg:text-[5rem]">Why agents choose Mike Fiddler</h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-mist">
            Mike is a real estate coach in Middletown, Connecticut. He trains agents to list FSBOs and expireds, build referral
            businesses and win listing appointments, with the same daily systems that took him to the top of his company.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/coaching-programs" className="btn btn-gold">
              See programs and prices <Arrow />
            </Link>
            <a href={site.consultUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              Book a free consult
            </a>
          </div>
        </div>
        <div className="enter lg:col-span-5" style={{ "--d": "150ms" } as React.CSSProperties}>
          <TiltCard max={5} className="rounded-[2.5rem] bg-white p-3 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)]">
            <HeroVideo
              src={videos.hero.src}
              poster={videos.hero.poster}
              title={videos.hero.title}
              className="rounded-[2rem]"
            />
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section aria-labelledby="story-h" className="py-20 lg:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <h2 id="story-h" className="display text-[2.6rem] sm:text-6xl">
            From no savings to the top 10
          </h2>
          <div className="mt-7 space-y-5 text-lg leading-relaxed text-ink-soft">
            <p>
              With less than 6 months in the business and no savings, Mike knew he had to make some changes.
            </p>
            <p>
              I talked to the people who already knew me, called the FSBOs nobody else wanted to call, and walked into every
              listing appointment with a presentation built to get a signature. The next year I was one of the top 10 agents in a
              company of more than 2,000.
            </p>
            <p className="font-medium text-ink">
              None of it was complicated. It was a short list of things done every day. That&apos;s what I coach.
            </p>
          </div>
          <Image src="/images/signature.png" alt="Mike Fiddler's signature" width={674} height={200} className="mt-7 h-14 w-auto" />
        </div>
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
        <dl className="mx-auto mt-3 grid max-w-[420px] grid-cols-3 gap-2">
          {[
            ["Top 10", "of 2,000+ agents"],
            ["86+", "free trainings"],
            ["Fridays", "free call, 9 AM ET"],
          ].map(([n, l]) => (
            <div key={n} className="rounded-2xl bg-white px-2 py-3 text-center shadow-[var(--shadow-soft)]">
              <dt className="display text-2xl text-teal-deep sm:text-3xl">{n}</dt>
              <dd className="mt-1 text-xs font-medium text-slate">{l}</dd>
            </div>
          ))}
        </dl>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section aria-labelledby="skills-h" className="pb-20 lg:pb-28">
      <div className="wrap">
        <h2 id="skills-h" className="display max-w-3xl text-[2.6rem] sm:text-6xl">
          Three skills every agent I coach gets better at
        </h2>
        <div className="mt-10">
          <SkillList />
        </div>
      </div>
    </section>
  );
}

/** Lindsey's testimonial in full, in her words. The home page quotes its first lines and links here. */
function LindseyStory() {
  return (
    <section id="lindsey" aria-labelledby="lindsey-h" className="scroll-mt-24 pb-20 lg:pb-28">
      <div className="wrap">
        <article className="rounded-[2.5rem] bg-night p-8 text-white sm:p-12 lg:p-16" style={nightGlow("100% 0%", "0% 100%")}>
          <h2 id="lindsey-h" className="display max-w-3xl text-[2.4rem] sm:text-6xl">
            From $30,000 to almost $300,000: Lindsey&apos;s story
          </h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <blockquote className="text-2xl font-semibold leading-snug sm:text-3xl">&ldquo;{lindsey.quote}&rdquo;</blockquote>
              <div className="mt-10 max-w-[300px]">
                <HeroVideo vertical {...videos.lindsey} sizes="300px" className="ring-1 ring-white/15" />
              </div>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-mist lg:col-span-7">
              {lindsey.story.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <footer className="mt-10 flex items-center gap-4 border-t border-white/15 pt-8">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold text-lg font-bold text-ink">
              {initials(lindsey.name)}
            </span>
            <span>
              <span className="block text-lg font-semibold">{lindsey.name}</span>
              <span className="text-mist">{lindsey.org}</span>
            </span>
          </footer>
        </article>
      </div>
    </section>
  );
}

function Stories() {
  return (
    <section id="stories" aria-labelledby="stories-h" className="scroll-mt-24 pb-20 lg:pb-28">
      <div className="wrap">
        <h2 id="stories-h" className="display max-w-3xl text-[2.6rem] sm:text-6xl">
          More stories from agents Mike coaches
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.more.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-3xl bg-white p-7 shadow-[var(--shadow-soft)] sm:p-8">
              <blockquote className="flex-1 leading-relaxed text-ink-soft">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-tint font-semibold text-teal-deep">
                  {initials(t.name)}
                </span>
                <span>
                  <span className="block font-semibold">{t.name}</span>
                  <span className="block text-sm text-slate">{t.org}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 text-xs text-slate">
          Results described are from individual clients and are not typical or guaranteed. Your results depend on your effort,
          market, experience and other factors.
        </p>
      </div>
    </section>
  );
}

function NextStep() {
  return (
    <section aria-labelledby="next-h" className="pb-20 lg:pb-28">
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[2.5rem] bg-white p-8 shadow-[var(--shadow-soft)] sm:p-12 lg:flex-row lg:items-center">
          <div>
            <h2 id="next-h" className="display text-4xl sm:text-5xl">
              Ready to see what coaching costs?
            </h2>
            <p className="mt-3 text-lg text-ink-soft">Group coaching from $149 a month. Every price is on the page.</p>
          </div>
          <Link href="/coaching-programs" className="btn btn-gold shrink-0">
              See programs and prices <Arrow />
            </Link>
        </div>
      </div>
    </section>
  );
}

export default function WhyMike() {
  return (
    <>
      <main id="main">
        <PageHero />
        <Story />
        <Skills />
        <LindseyStory />
        <Stories />
        <NextStep />
        <PlanBand />
      </main>
      <Footer />
    </>
  );
}
