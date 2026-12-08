import "server-only"
import { cacheLife, cacheTag } from "next/cache"
import { getDb, hasDatabase } from "./db"

export type PublicPost = {
  title: string
  slug: string
  excerpt: string
  html: string
  featuredImage: string
  featuredImageAlt: string
  metaTitle: string
  metaDescription: string
  canonicalUrl: string
  keywords: string
  tags: string[]
  author: string
  faqs: { q: string; a: string }[]
  customSchema: string
  readingMinutes: number
  publishedAt: string | null
  updatedAt: string | null
}

export type PostSummary = Pick<PublicPost, "title" | "slug" | "excerpt" | "featuredImage" | "featuredImageAlt" | "tags" | "readingMinutes" | "publishedAt">

const iso = (d: unknown) => (d ? new Date(d as string).toISOString() : null)

/** Published posts, newest first. Cached until a post is saved in the admin panel. */
export async function getPublishedPosts(): Promise<PostSummary[]> {
  "use cache"
  cacheTag("posts")
  cacheLife("hours")
  if (!hasDatabase()) return []
  const db = await getDb()
  const docs = await db
    .collection("posts")
    .find({ status: "published" }, { projection: { title: 1, slug: 1, excerpt: 1, featuredImage: 1, featuredImageAlt: 1, tags: 1, readingMinutes: 1, publishedAt: 1 } })
    .sort({ publishedAt: -1 })
    .limit(200)
    .toArray()
  return docs.map((d) => ({
    title: d.title,
    slug: d.slug,
    excerpt: d.excerpt ?? "",
    featuredImage: d.featuredImage ?? "",
    featuredImageAlt: d.featuredImageAlt ?? "",
    tags: d.tags ?? [],
    readingMinutes: d.readingMinutes ?? 1,
    publishedAt: iso(d.publishedAt),
  }))
}

export async function getPost(slug: string): Promise<PublicPost | null> {
  "use cache"
  cacheTag("posts")
  cacheLife("hours")
  if (!hasDatabase() || !/^[a-z0-9-]{1,120}$/.test(slug)) return null
  const db = await getDb()
  const d = await db.collection("posts").findOne({ slug, status: "published" })
  if (!d) return null
  return {
    title: d.title,
    slug: d.slug,
    excerpt: d.excerpt ?? "",
    html: d.html ?? "",
    featuredImage: d.featuredImage ?? "",
    featuredImageAlt: d.featuredImageAlt ?? "",
    metaTitle: d.metaTitle ?? "",
    metaDescription: d.metaDescription ?? "",
    canonicalUrl: d.canonicalUrl ?? "",
    keywords: d.keywords ?? "",
    tags: d.tags ?? [],
    author: d.author ?? "Mike Fiddler",
    faqs: d.faqs ?? [],
    customSchema: d.customSchema ?? "",
    readingMinutes: d.readingMinutes ?? 1,
    publishedAt: iso(d.publishedAt),
    updatedAt: iso(d.updatedAt),
  }
}
