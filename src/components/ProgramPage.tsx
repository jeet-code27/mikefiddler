/*
 * One template for the three program pages. The memorable piece is the gold price sticker on the hero photo:
 * "prices on the page" is the brand promise, so the price is the loudest thing after the headline. Everything
 * else stays quiet: a facts strip, a sticky summary card on desktop, a booking bar on phones, and one section
 * per program that is its own (the call's running order, the deliverables, or the scroll-filled curriculum).
 */
import Image from "next/image";
import Link from "next/link";
import { FaqList, StickyBookBar, Timeline, TiltCard } from "@/components/motion";
import { Arrow, Check, Footer, PlanBand, nightGlow } from "@/components/site";
import { programs } from "@/content/home";
import type { ProgramPageData } from "@/content/programs";

const ext = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

function Hero({ d }: { d: ProgramPageData }) {
  const p = d.program;
  return (
    <section
      className="relative -mt-16 overflow-hidden rounded-b-[2.5rem] bg-night pb-24 pt-32 text-white sm:-mt-[72px] sm:rounded-b-[3.5rem] lg:pb-32 lg:pt-40"
      style={nightGlow()}
    >
      <div className="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <nav aria-label="Breadcrumb" className="enter text-sm text-mist">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link href="/" className="draw-link">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/coaching-programs" className="draw-link">
                  Coaching programs
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">
                {p.name}
              </li>
            </ol>
          </nav>
          {p.status ? (
            <p className="enter mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
              {p.status}
            </p>
          ) : null}
          <h1 className="enter display mt-6 text-[2.9rem] leading-[0.95] sm:text-7xl lg:text-[4.6rem]" style={{ "--d": "60ms" } as React.CSSProperties}>
            {d.h1}
          </h1>
          <p className="enter mt-7 max-w-xl text-lg leading-relaxed text-mist" style={{ "--d": "140ms" } as React.CSSProperties}>
            {d.lead}
          </p>
          <div className="enter mt-9 flex flex-col gap-3 sm:flex-row" style={{ "--d": "220ms" } as React.CSSProperties}>
            <a href={p.href} {...ext(p.href)} className="btn btn-gold">
              {p.cta} <Arrow />
            </a>
            <Link href={d.secondary.href} className="btn btn-line">
              {d.secondary.label}
            </Link>
          </div>
        </div>

        <div className="enter relative mx-auto w-full max-w-[540px] lg:col-span-5" style={{ "--d": "180ms" } as React.CSSProperties}>
          <TiltCard max={5} className="rounded-[2.25rem] bg-white p-2.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)]">
            <Image
              src={d.image.src}
              alt={d.image.alt}
              width={d.image.width}
              height={d.image.height}
              sizes="(min-width: 1024px) 520px, 92vw"
              preload
              className="aspect-[4/3] w-full rounded-[1.8rem] object-cover"
              style={{ objectPosition: d.image.position }}
            />
          </TiltCard>
          {p.badge ? (
            <span className="absolute -top-3 right-6 z-10 rounded-full bg-gold px-4 py-1.5 text-sm font-bold uppercase tracking-wide text-ink shadow-[0_8px_18px_-8px_rgb(200_149_44/0.9)]">
              {p.badge}
            </span>
          ) : null}
          {/* The price sticker. Slightly turned, like a tag stuck on the photo. */}
          <div
            className="absolute -bottom-10 -left-2 z-10 flex h-36 w-36 -rotate-[8deg] flex-col items-center justify-center rounded-full bg-gold text-center text-ink shadow-[0_18px_30px_-12px_rgb(0_0_0/0.55)] ring-[6px] ring-night sm:-left-8 sm:h-44 sm:w-44"
          >
            <span className="display text-[2.6rem] leading-none sm:text-5xl">{p.price}</span>
            <span className="mt-1 max-w-[7.5rem] text-xs font-semibold leading-tight sm:text-sm">{p.priceNote}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Facts({ d }: { d: ProgramPageData }) {
  return (
    <div className="wrap relative z-10 -mt-12 lg:-mt-14">
      <dl className="grid grid-cols-2 overflow-hidden rounded-[2rem] bg-white shadow-[var(--shadow-lift)] lg:grid-cols-4">
        {d.facts.map((f, i) => (
          <div
            key={f.label}
            className={`px-5 py-5 sm:px-7 sm:py-6 ${i % 2 === 1 ? "border-l border-ink/10" : ""} ${i > 1 ? "border-t border-ink/10 lg:border-t-0" : ""} ${
              i === 2 ? "lg:border-l" : ""
            }`}
          >
            <dt className="text-sm font-medium text-slate">{f.label}</dt>
            <dd className="mt-1 text-lg font-bold leading-snug sm:text-xl">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Who({ d }: { d: ProgramPageData }) {
  return (
    <section aria-labelledby="who-h">
      <h2 id="who-h" className="display text-[2.4rem] leading-[0.95] sm:text-5xl">
        {d.whoTitle}
      </h2>
      <ul className="mt-8 space-y-4">
        {d.who.map((w) => (
          <li key={w} className="flex gap-4 rounded-3xl bg-white p-5 text-lg leading-snug shadow-[var(--shadow-soft)] sm:p-6">
            <Check />
            <span>{w}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Feature({ d }: { d: ProgramPageData }) {
  const f = d.feature;
  return (
    <section aria-labelledby="feature-h">
      <h2 id="feature-h" className="display text-[2.4rem] leading-[0.95] sm:text-5xl">
        {f.title}
      </h2>
      <p className="mt-4 max-w-2xl text-lg text-ink-soft">{f.intro}</p>

      {f.kind === "call" ? (
        // A call has a running order, so these are numbered.
        <ol className="mt-8 grid gap-4 sm:grid-cols-2">
          {f.steps.map((s, i) => (
            <li key={s.title} className="rounded-[2rem] bg-white p-7 shadow-[var(--shadow-soft)]">
              <span className="display text-5xl text-teal" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      ) : null}

      {f.kind === "build" ? (
        // Deliverables, not a sequence. The listing presentation leads with its 90% figure.
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {f.steps.map((s, i) =>
            i === 0 ? (
              <li
                key={s.title}
                className="flex flex-col justify-between gap-6 rounded-[2rem] bg-night p-7 text-white sm:col-span-2 sm:flex-row sm:items-center sm:p-9"
                style={nightGlow("100% 0%", "0% 120%")}
              >
                <div>
                  <h3 className="text-2xl font-bold">{s.title}</h3>
                  <p className="mt-2 max-w-md leading-relaxed text-mist">{s.body}</p>
                </div>
                <p className="shrink-0 text-left sm:text-right">
                  <span className="display block text-7xl leading-none text-gold sm:text-8xl">90%</span>
                  <span className="text-sm text-mist">success rate</span>
                </p>
              </li>
            ) : (
              <li key={s.title} className="flex gap-4 rounded-[2rem] bg-white p-6 shadow-[var(--shadow-soft)]">
                <Check />
                <div>
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-1 leading-relaxed text-ink-soft">{s.body}</p>
                </div>
              </li>
            ),
          )}
        </ul>
      ) : null}

      {f.kind === "timeline" ? (
        <div className="mt-10">
          <Timeline steps={f.steps} />
        </div>
      ) : null}
    </section>
  );
}

function Commit({ d }: { d: ProgramPageData }) {
  if (!d.commit) return null;
  return (
    <section aria-labelledby="commit-h" className="rounded-[2rem] bg-teal-tint p-7 sm:p-9">
      <h2 id="commit-h" className="display text-3xl text-teal-deep sm:text-4xl">
        {d.commit.title}
      </h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {d.commit.items.map((c) => (
          <li key={c} className="rounded-2xl bg-white p-5 font-semibold leading-snug">
            {c}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Quote({ d }: { d: ProgramPageData }) {
  const q = d.quote;
  return (
    <figure className="relative overflow-hidden rounded-[2rem] bg-night p-8 text-white sm:p-12" style={nightGlow("100% 100%", "0% 0%")}>
      <span aria-hidden="true" className="display absolute -top-6 right-6 text-[10rem] leading-none text-gold/25">
        &ldquo;
      </span>
      <blockquote className="relative text-2xl font-semibold leading-snug sm:text-3xl">&ldquo;{q.quote}&rdquo;</blockquote>
      <figcaption className="relative mt-6">
        <span className="block font-semibold">{q.name}</span>
        <span className="text-sm text-mist">{q.org}</span>
      </figcaption>
    </figure>
  );
}

/** Sticky on desktop; on phones it sits at the end of the main column as a summary. */
function Summary({ d }: { d: ProgramPageData }) {
  const p = d.program;
  return (
    <aside aria-label={`${p.name} summary`} className="lg:sticky lg:top-28">
      <div className="overflow-hidden rounded-[2rem] bg-white shadow-[var(--shadow-lift)]">
        <div className={`px-7 py-5 text-white ${p.highlight ? "bg-night" : "bg-teal"}`}>
          <p className="display text-2xl">{p.name}</p>
        </div>
        <div className="p-7">
          <p className="flex flex-wrap items-baseline gap-x-2">
            <span className="display text-5xl">{p.price}</span>
            <span className="font-medium text-slate">{p.priceNote}</span>
          </p>
          <hr className="my-5 border-ink/10" />
          <p className="text-sm font-semibold text-slate">What&apos;s included</p>
          <ul className="mt-3 space-y-2.5 text-[15px] text-ink-soft">
            {p.points.map((pt) => (
              <li key={pt} className="flex gap-3">
                <Check />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <a href={p.href} {...ext(p.href)} className="btn btn-gold mt-7 w-full">
            {p.cta} <Arrow />
          </a>
        </div>
      </div>
    </aside>
  );
}

function Others({ d }: { d: ProgramPageData }) {
  const others = programs.filter((p) => p.slug !== d.program.slug);
  return (
    <section aria-labelledby="others-h" className="pb-20 lg:pb-28">
      <div className="wrap">
        <h2 id="others-h" className="display text-[2.4rem] sm:text-5xl">
          The other programs
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                href={`/coaching-programs/${o.slug}`}
                className="card-link group flex h-full items-center justify-between gap-6 rounded-[2rem] bg-white p-7 shadow-[var(--shadow-soft)] sm:p-8"
              >
                <span>
                  <span className="display block text-3xl">{o.name}</span>
                  <span className="mt-2 block text-ink-soft">
                    {o.price} {o.priceNote}
                  </span>
                </span>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal text-white">
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const toNumber = (price: string) => price.replace(/[^0-9.]/g, "");

export function ProgramPage({ d }: { d: ProgramPageData }) {
  const p = d.program;
  const url = `https://www.mikefiddler.com/coaching-programs/${p.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.mikefiddler.com/" },
          { "@type": "ListItem", position: 2, name: "Coaching programs", item: "https://www.mikefiddler.com/coaching-programs" },
          { "@type": "ListItem", position: 3, name: p.name, item: url },
        ],
      },
      {
        "@type": "Service",
        name: p.name,
        description: d.seoDescription,
        url,
        provider: { "@type": "Person", name: "Mike Fiddler", url: "https://www.mikefiddler.com/why-mike" },
        areaServed: "US",
        offers: { "@type": "Offer", price: toNumber(p.price), priceCurrency: "USD", url },
      },
      {
        "@type": "FAQPage",
        mainEntity: d.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      <main id="main">
        <Hero d={d} />
        <Facts d={d} />

        <div className="wrap grid gap-14 py-20 lg:grid-cols-12 lg:gap-12 lg:py-28">
          <div className="space-y-20 lg:col-span-8 lg:space-y-24">
            <Who d={d} />
            <Feature d={d} />
            <Commit d={d} />
            <Quote d={d} />
          </div>
          <div className="lg:col-span-4">
            <Summary d={d} />
          </div>
        </div>

        <section aria-labelledby="faq-h" className="pb-20 lg:pb-28">
          <div className="wrap grid gap-10 lg:grid-cols-12">
            <h2 id="faq-h" className="display text-[2.4rem] leading-[0.95] sm:text-5xl lg:col-span-4">
              {p.name} questions
            </h2>
            <div className="lg:col-span-8">
              <FaqList items={d.faqs} />
            </div>
          </div>
        </section>

        <Others d={d} />
        <PlanBand />
      </main>
      <Footer />
      <StickyBookBar price={p.price} note={p.priceNote} label={p.cta} href={p.href} />
      {/* JSON-LD last: Next.js decides whether to scroll to top from the first element, and a script has no box. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
