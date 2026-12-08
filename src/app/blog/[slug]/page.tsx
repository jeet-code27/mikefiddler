import type { Metadata } from "next"
import { Suspense } from "react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PostCard, fmtPostDate } from "@/components/blog/PostCard"
import { FaqList } from "@/components/motion"
import { Footer, PlanBand, nightGlow } from "@/components/site"
import { site } from "@/content/home"
import { getPost, getPublishedPosts } from "@/lib/server/blog"
import { autoSchema, jsonLd } from "@/lib/blog-schema"

/** Prerender every published post; any post published later renders on its first visit. */
export async function generateStaticParams() {
  const posts = await getPublishedPosts()
  // Cache Components needs at least one entry; this placeholder simply 404s.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "coming-soon" }]
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { title: "Post not found", robots: { index: false } }
  const title = post.metaTitle || post.title
  const description = post.metaDescription || post.excerpt || undefined
  const image = post.featuredImage ? [{ url: post.featuredImage, alt: post.featuredImageAlt || post.title }] : undefined
  return {
    title: post.metaTitle ? { absolute: post.metaTitle } : `${title} | Mike Fiddler`,
    description,
    keywords: [post.keywords, ...post.tags].filter(Boolean).join(", ") || undefined,
    authors: [{ name: post.author }],
    alternates: { canonical: post.canonicalUrl || `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/blog/${post.slug}`,
      images: image,
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt ?? undefined,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: { card: post.featuredImage ? "summary_large_image" : "summary", title, description, images: post.featuredImage ? [post.featuredImage] : undefined },
  }
}

export default function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <>
      <main id="main">
        <Suspense fallback={<ArticleSkeleton />}>
          <Article params={params} />
        </Suspense>
        <PlanBand />
      </main>
      <Footer />
    </>
  )
}

async function Article({ params }: { params: PageProps<"/blog/[slug]">["params"] }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const related = (await getPublishedPosts()).filter((p) => p.slug !== post.slug).slice(0, 3)

  let custom: unknown = null
  try {
    custom = post.customSchema.trim() ? JSON.parse(post.customSchema) : null
  } catch {}

  return (
    <>
      <section
        className="relative -mt-16 overflow-hidden rounded-b-[2.5rem] bg-night pb-16 pt-32 text-white sm:-mt-[72px] sm:rounded-b-[3.5rem] lg:pb-20 lg:pt-40"
        style={nightGlow("85% 10%", "0% 90%")}
      >
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-mist">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link href="/" className="draw-link">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blog" className="draw-link">
                  Blog
                </Link>
              </li>
            </ol>
          </nav>
          {post.tags.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
              {post.tags.slice(0, 3).map((t) => (
                <li key={t} className="rounded-full px-3 py-1 ring-1 ring-white/25">
                  {t}
                </li>
              ))}
            </ul>
          )}
          <h1 className="display mt-6 text-[2.6rem] leading-[0.98] sm:text-6xl">{post.title}</h1>
          <div className="mt-8 flex items-center gap-4">
            <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-gold">
              <Image src="/images/mike-portrait.webp" alt="" fill sizes="48px" className="object-cover object-top" />
            </span>
            <p className="text-sm leading-snug text-mist">
              <span className="font-semibold text-white">{post.author}</span>
              <br />
              <time dateTime={post.publishedAt ?? undefined}>{fmtPostDate(post.publishedAt)}</time> · {post.readingMinutes} min read
            </p>
          </div>
        </div>
      </section>

      <article className="pb-16 pt-12 lg:pb-24 lg:pt-16">
        {post.featuredImage && (
          <div className="mx-auto max-w-5xl px-5 md:px-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.featuredImage}
              alt={post.featuredImageAlt || post.title}
              fetchPriority="high"
              className="aspect-[16/9] w-full rounded-3xl object-cover shadow-lift"
            />
          </div>
        )}
        <div className="mx-auto max-w-3xl px-5 pt-12 md:px-8">
          <div className="mf-prose" dangerouslySetInnerHTML={{ __html: post.html }} />

          {post.faqs.length > 0 && (
            <section className="mt-16" aria-labelledby="faq-heading">
              <h2 id="faq-heading" className="display text-4xl sm:text-5xl">
                Questions agents ask
              </h2>
              <div className="mt-8">
                <FaqList items={post.faqs} />
              </div>
            </section>
          )}

          <aside className="mt-16 overflow-hidden rounded-3xl bg-night p-8 text-white md:p-10" style={nightGlow("100% 0%", "0% 100%")}>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full ring-2 ring-gold">
                <Image src="/images/mike-portrait.webp" alt="Mike Fiddler" fill sizes="80px" className="object-cover object-top" />
              </span>
              <div>
                <p className="text-sm text-gold">Written by</p>
                <p className="mt-1 text-2xl font-semibold">Mike Fiddler</p>
                <p className="mt-1 text-mist">Real estate coach helping agents build a business on systems, not hope.</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/friday-call" className="btn btn-gold">
                Join the free Friday call
              </Link>
              <a href={site.phoneHref} className="btn btn-ghost">
                Call {site.phone}
              </a>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="pb-16 lg:pb-24">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="display text-4xl sm:text-5xl">Keep reading</h2>
              <Link href="/blog" className="draw-link font-semibold text-teal-deep">
                All posts
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* JSON-LD last: Next.js decides whether to scroll to top from the first element, and a script has no box. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(autoSchema(post)) }} />
      {custom ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(custom) }} /> : null}
    </>
  )
}

function ArticleSkeleton() {
  return (
    <section className="-mt-16 rounded-b-[2.5rem] bg-night pb-16 pt-32 sm:-mt-[72px] sm:rounded-b-[3.5rem] lg:pt-40" aria-busy="true">
      <div className="mx-auto max-w-4xl animate-pulse px-5 md:px-8">
        <div className="h-4 w-32 rounded bg-white/10" />
        <div className="mt-8 h-14 w-3/4 rounded bg-white/10" />
        <div className="mt-4 h-14 w-1/2 rounded bg-white/10" />
      </div>
    </section>
  )
}
