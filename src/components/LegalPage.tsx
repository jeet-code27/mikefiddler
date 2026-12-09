import Link from "next/link";
import { Arrow, Footer, nightGlow } from "@/components/site";
import { site } from "@/content/home";
import type { LegalDocument } from "@/content/legal";

export function LegalPage({ doc }: { doc: LegalDocument }) {
  return (
    <>
      <main id="main">
        <section
          className="relative -mt-16 overflow-hidden rounded-b-[2.5rem] bg-night pb-16 pt-32 text-white sm:-mt-[72px] sm:rounded-b-[3.5rem] lg:pb-20 lg:pt-40"
          style={nightGlow("85% 10%", "0% 90%")}
        >
          <div className="wrap">
            <nav aria-label="Breadcrumb" className="enter text-sm text-mist">
              <ol className="flex flex-wrap items-center gap-x-2">
                <li>
                  <Link href="/" className="draw-link">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white">
                  {doc.title}
                </li>
              </ol>
            </nav>

            <p className="enter mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
              Effective {doc.effectiveDate}
            </p>

            <h1
              className="enter display mt-6 max-w-4xl text-[3rem] leading-[0.95] sm:text-7xl lg:text-[4.8rem]"
              style={{ "--d": "60ms" } as React.CSSProperties}
            >
              {doc.title}
            </h1>

            <p
              className="enter mt-7 max-w-3xl text-lg leading-relaxed text-mist"
              style={{ "--d": "140ms" } as React.CSSProperties}
            >
              {doc.intro}
            </p>

            <div className="enter mt-8 flex flex-wrap gap-3" style={{ "--d": "200ms" } as React.CSSProperties}>
              <Link href={doc.otherPage.href} className="btn btn-line">
                {doc.otherPage.label} <Arrow />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-14 lg:py-20">
          <div className="wrap grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <div className="rounded-[2rem] bg-white p-6 shadow-[var(--shadow-soft)] sm:p-7">
                <p className="text-xs font-bold uppercase tracking-wider text-teal-deep">On this page</p>
                <nav aria-label={`${doc.title} sections`} className="mt-4">
                  <ol className="space-y-1.5 text-sm">
                    {doc.sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="block rounded-xl px-2.5 py-1.5 font-medium text-ink-soft transition hover:bg-teal-tint hover:text-teal-deep"
                        >
                          {section.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
            </aside>

            <article className="rounded-[2rem] bg-white p-7 shadow-[var(--shadow-soft)] sm:p-10 lg:col-span-8 lg:p-12">
              <p className="text-sm font-medium text-slate">
                Effective date: {doc.effectiveDate} · Last updated: {doc.effectiveDate}
              </p>

              <div className="mt-8 space-y-10">
                {doc.sections.map((section) => (
                  <section key={section.id} id={section.id} aria-labelledby={`${section.id}-h`} className="scroll-mt-28">
                    <h2 id={`${section.id}-h`} className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                      {section.title}
                    </h2>
                    <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-soft">
                      {section.blocks.map((block, idx) => {
                        if (block.type === "h3") {
                          return (
                            <h3 key={idx} className="pt-2 text-base font-bold text-ink">
                              {block.text}
                            </h3>
                          );
                        }
                        if (block.type === "ul") {
                          return (
                            <ul key={idx} className="space-y-2.5 pl-5">
                              {block.items.map((item) => (
                                <li key={item} className="list-disc marker:text-teal-deep">
                                  {item}
                                </li>
                              ))}
                            </ul>
                          );
                        }
                        return <p key={idx}>{block.text}</p>;
                      })}
                    </div>
                  </section>
                ))}
              </div>

              <div className="mt-12 rounded-3xl bg-cloud p-6 sm:p-8">
                <p className="text-sm font-bold uppercase tracking-wider text-teal-deep">Questions?</p>
                <p className="mt-2 text-base leading-relaxed text-ink-soft">
                  Reach Mike Fiddler Coaching directly at{" "}
                  <a href={`mailto:${site.email}`} className="font-semibold text-teal-deep underline underline-offset-4">
                    {site.email}
                  </a>{" "}
                  or{" "}
                  <a href={site.phoneHref} className="font-semibold text-teal-deep underline underline-offset-4">
                    {site.phone}
                  </a>
                  .
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
