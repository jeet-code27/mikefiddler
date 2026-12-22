import type { Metadata } from "next"
import Link from "next/link"
import { PostCard } from "@/components/blog/PostCard"
import { Footer, PlanBand, nightGlow } from "@/components/site"
import { getPublishedPosts } from "@/lib/server/blog"

export const metadata: Metadata = {
  title: "Real Estate Coaching Blog | Listing Tips from Mike Fiddler",
  description: "Read real estate coaching tips on getting listings, FSBO and expired scripts, referrals and weekly accountability from Connecticut coach Mike Fiddler. Read now.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "The Mike Fiddler Blog | Real Estate Coaching",
    description: "Scripts, systems and business planning advice for real estate agents.",
    url: "/blog",
  },
}

export default async function BlogPage() {
  const posts = await getPublishedPosts()
  const [first, ...rest] = posts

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
                  Blog
                </li>
              </ol>
            </nav>
            <h1 className="enter display mt-6 max-w-3xl text-[3rem] leading-[0.95] sm:text-7xl" style={{ "--d": "60ms" } as React.CSSProperties}>
              Notes for agents who want a better business
            </h1>
            <p className="enter mt-7 max-w-xl text-lg leading-relaxed text-mist" style={{ "--d": "140ms" } as React.CSSProperties}>
              Scripts, systems and planning ideas from Mike&apos;s coaching sessions and Friday calls.
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="wrap">
            {!first ? (
              <div className="mx-auto max-w-xl py-10 text-center">
                <h2 className="display text-4xl sm:text-5xl">The first posts are on the way</h2>
                <p className="mt-5 text-lg leading-relaxed text-slate">
                  In the meantime, join the free Friday call. It&apos;s where most of these ideas start.
                </p>
                <Link href="/friday-call" className="btn btn-gold mt-8">
                  Save my Friday seat
                </Link>
              </div>
            ) : (
              <>
                <PostCard post={first} featured />
                {rest.length > 0 && (
                  <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
                    {rest.map((p) => (
                      <PostCard key={p.slug} post={p} />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </section>
        <PlanBand />
      </main>
      <Footer />
    </>
  )
}
