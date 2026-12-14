/*
 * Programs hub: every program and price on one page, a "which one fits" guide, a side-by-side table and the
 * programs FAQ. Same system as the other pages: night hero, cream ground, teal plan band.
 */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqList, TiltCard } from "@/components/motion";
import { Arrow, Footer, PlanBand, ProgramCards, nightGlow } from "@/components/site";
import {
  compareRows,
  fitGuide,
  programFaqs,
  programs,
  site,
} from "@/content/home";
import { programPages } from "@/content/programs";

export const metadata: Metadata = {
  title: "Real Estate Coaching Programs and Prices | Mike Fiddler",
  description:
    "Compare Mike Fiddler's real estate coaching: group coaching at $149 a month, one-on-one coaching at $479 a month, and Experience the Difference for brokers. Every price listed.",
  alternates: { canonical: "/coaching-programs" },
};

function PageHero() {
  return (
    <section
      className="relative -mt-16 overflow-hidden rounded-b-[2.5rem] bg-night pb-16 pt-32 text-white sm:-mt-[72px] sm:rounded-b-[3.5rem] lg:pb-20 lg:pt-40"
      style={nightGlow()}
    >
      <div className="wrap grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <nav aria-label="Breadcrumb" className="enter text-sm text-mist">
            <Link href="/" className="draw-link">
              Home
            </Link>
            <span aria-hidden="true" className="mx-2">
              /
            </span>
            <span aria-current="page" className="text-white">
              Coaching programs
            </span>
          </nav>
          <h1 className="enter display mt-6 max-w-4xl text-[3rem] sm:text-7xl lg:text-[5rem]">
            Real estate coaching programs, with prices on the page
          </h1>
          <p
            className="enter mt-7 max-w-2xl text-lg leading-relaxed text-mist"
            style={{ "--d": "100ms" } as React.CSSProperties}
          >
            Most coaches make you book a call to find out what they charge.
            Here&apos;s everything, up front: three programs, what each one
            includes, and what it costs.
          </p>
          <div
            className="enter mt-9 flex flex-col gap-3 sm:flex-row"
            style={{ "--d": "180ms" } as React.CSSProperties}
          >
            <a
              href={site.consultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              Book a free consult <Arrow />
            </a>
            <a href="#compare" className="btn btn-line">
              Compare side by side
            </a>
          </div>
        </div>
        <ProgramFan />
      </div>
    </section>
  );
}

/** Three program photos fanned like cards in a hand, each with its own price tag. Each one opens its page. */
function ProgramFan() {
  const turn = [
    "-rotate-[7deg] lg:-translate-x-6",
    "z-10 lg:-translate-y-6",
    "rotate-[7deg] lg:translate-x-6",
  ];
  return (
    <ul
      className="enter grid grid-cols-3 gap-2 sm:gap-4 lg:col-span-6"
      style={{ "--d": "200ms" } as React.CSSProperties}
    >
      {programs.map((p, i) => {
        const img = programPages[p.slug].image;
        return (
          <li key={p.slug} className={`relative ${turn[i]}`}>
            <Link
              href={`/coaching-programs/${p.slug}`}
              className="block"
              aria-label={`${p.name}, ${p.price} ${p.priceNote ?? ""}`}
            >
              <TiltCard
                max={8}
                className="rounded-[1.5rem] bg-white p-1.5 shadow-[0_24px_48px_-18px_rgb(0_0_0/0.6)] sm:rounded-[2rem] sm:p-2"
              >
                <Image
                  src={img.src}
                  alt=""
                  width={img.width}
                  height={img.height}
                  sizes="(min-width: 1024px) 220px, 31vw"
                  className="aspect-[3/4] w-full rounded-[1.1rem] object-cover sm:rounded-[1.6rem]"
                  style={{ objectPosition: img.position }}
                />
                <span className="mt-2 block px-1 pb-1 text-center text-[11px] font-bold leading-tight text-ink sm:text-sm">
                  {p.name}
                </span>
              </TiltCard>
              <span className="absolute -top-4 left-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -rotate-6 items-center justify-center rounded-full bg-gold text-ink shadow-[0_10px_20px_-8px_rgb(0_0_0/0.5)] ring-4 ring-night sm:h-20 sm:w-20">
                <span className="display text-lg sm:text-2xl">{p.price}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function Cards() {
  return (
    <section aria-label="Programs and prices" className="py-16 lg:py-20">
      <div className="wrap">
        <ProgramCards />
      </div>
    </section>
  );
}

function FitGuide() {
  return (
    <section aria-labelledby="fit-h" className="pb-20 lg:pb-28">
      <div className="wrap">
        <h2 id="fit-h" className="display max-w-3xl text-[2.6rem] sm:text-6xl">
          Which program fits you?
        </h2>
        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {fitGuide.map((f) => {
            const p = programs.find((x) => x.name === f.pick);
            return (
              <li key={f.pick}>
                <Link
                  href={`/coaching-programs/${p?.slug ?? ""}`}
                  className="card-link group flex h-full flex-col rounded-[2rem] bg-white p-7 shadow-[var(--shadow-soft)] sm:p-8"
                >
                  <span className="text-lg font-semibold text-slate">
                    {f.who}
                  </span>
                  <span className="display mt-3 text-3xl text-teal-deep">
                    {f.pick}
                  </span>
                  <span className="mt-4 flex-1 leading-relaxed text-ink-soft">
                    {f.why}
                  </span>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-teal-deep">
                    See {f.pick} <Arrow />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Compare() {
  const names = programs.map((p) => p.name);
  return (
    <section
      id="compare"
      aria-labelledby="compare-h"
      className="scroll-mt-24 pb-20 lg:pb-28"
    >
      <div className="wrap">
        <h2
          id="compare-h"
          className="display max-w-3xl text-[2.6rem] sm:text-6xl"
        >
          Side by side
        </h2>

        {/* Desktop: one table. The middle column is the "Most popular" program, so it carries the dark ground. */}
        <div className="mt-10 hidden overflow-hidden rounded-[2rem] bg-white shadow-[var(--shadow-soft)] lg:block">
          <table className="w-full table-fixed text-left">
            <caption className="sr-only">
              Mike Fiddler coaching programs compared
            </caption>
            <thead>
              <tr>
                <td className="w-[19%] p-6" />
                {names.map((n, i) => (
                  <th
                    key={n}
                    scope="col"
                    className={`p-6 display text-2xl ${i === 1 ? "bg-night text-white" : "bg-teal text-white"}`}
                  >
                    {n}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareRows.map((r) => (
                <tr key={r.label} className="border-t border-ink/10">
                  <th
                    scope="row"
                    className="p-6 align-top font-semibold text-slate"
                  >
                    {r.label}
                  </th>
                  {r.values.map((v, i) => (
                    <td
                      key={i}
                      className={`p-6 align-top leading-relaxed ${i === 1 ? "bg-night/[0.04]" : ""} ${
                        r.label === "Price"
                          ? "font-semibold text-ink"
                          : "text-ink-soft"
                      }`}
                    >
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Phones and tablets: one card per program, so nothing scrolls sideways. */}
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:hidden">
          {names.map((n, i) => (
            <article
              key={n}
              className="overflow-hidden rounded-[2rem] bg-white shadow-[var(--shadow-soft)]"
            >
              <h3
                className={`display px-6 py-4 text-2xl text-white ${i === 1 ? "bg-night" : "bg-teal"}`}
              >
                {n}
              </h3>
              <dl className="divide-y divide-ink/10 px-6">
                {compareRows.map((r) => (
                  <div key={r.label} className="py-4">
                    <dt className="text-sm font-semibold text-slate">
                      {r.label}
                    </dt>
                    <dd
                      className={`mt-1 leading-relaxed ${r.label === "Price" ? "font-semibold text-ink" : "text-ink-soft"}`}
                    >
                      {r.values[i]}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section aria-labelledby="pfaq-h" className="pb-20 lg:pb-28">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="pfaq-h" className="display text-[2.6rem] sm:text-6xl">
            Questions about the programs
          </h2>
          <p className="mt-5 text-lg text-ink-soft">
            Still not sure?{" "}
            <a
              href={site.consultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="draw-link font-semibold text-teal-deep"
            >
              Book a free 30-minute consult
            </a>
          </p>
        </div>
        <div className="lg:col-span-8">
          <FaqList items={programFaqs} />
        </div>
      </div>
    </section>
  );
}

const toNumber = (price: string) => price.replace(/[^0-9.]/g, "");

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.mikefiddler.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Coaching programs",
          item: "https://www.mikefiddler.com/coaching-programs",
        },
      ],
    },
    ...programs.map((p) => ({
      "@type": "Service",
      name: p.name,
      description: p.detail,
      provider: { "@id": "https://www.mikefiddler.com/#org" },
      offers: {
        "@type": "Offer",
        price: toNumber(p.price),
        priceCurrency: "USD",
      },
    })),
    {
      "@type": "FAQPage",
      mainEntity: programFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function CoachingPrograms() {
  return (
    <>
      <main id="main">
        <PageHero />
        <Cards />
        <FitGuide />
        <Compare />
        <Faq />
        <PlanBand />
      </main>
      <Footer />
      {/* JSON-LD last: Next.js decides whether to scroll to top from the first element, and a script has no box. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
