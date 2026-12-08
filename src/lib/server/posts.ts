import "server-only"
import sanitizeHtml from "sanitize-html"
import type { Document } from "mongodb"
import { textToHtml } from "@/lib/blog-format"

export type Faq = { q: string; a: string }

export type PostInput = {
  title: string
  slug: string
  excerpt: string
  contentFormat: "text" | "html"
  content: string
  featuredImage: string
  featuredImageAlt: string
  metaTitle: string
  metaDescription: string
  canonicalUrl: string
  keywords: string
  tags: string[]
  author: string
  faqs: Faq[]
  customSchema: string
  status: "draft" | "published"
  publishedAt: string | null
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90)
}

/** Cleans HTML from the editor: keeps formatting, drops scripts, event handlers and unknown embeds. */
export function cleanHtml(html: string) {
  return sanitizeHtml(html, {
    allowedTags: [
      ...sanitizeHtml.defaults.allowedTags,
      "img", "figure", "figcaption", "h1", "h2", "h3", "h4", "h5", "h6", "iframe", "video", "source", "picture", "span", "del", "ins", "sup", "sub", "mark",
    ],
    allowedAttributes: {
      "*": ["class", "id", "title"],
      a: ["href", "name", "target", "rel"],
      img: ["src", "srcset", "sizes", "alt", "width", "height", "loading"],
      iframe: ["src", "width", "height", "title", "allow", "allowfullscreen", "frameborder"],
      video: ["src", "controls", "poster", "width", "height", "muted", "loop", "playsinline"],
      source: ["src", "srcset", "type", "media"],
      td: ["colspan", "rowspan"],
      th: ["colspan", "rowspan", "scope"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["http", "https", "data"] },
    // Only well-known video players may be embedded.
    allowedIframeHostnames: ["www.youtube.com", "www.youtube-nocookie.com", "player.vimeo.com", "www.google.com"],
    transformTags: {
      a: (tag, attribs) => {
        const external = /^https?:\/\//.test(attribs.href ?? "")
        return { tagName: "a", attribs: external ? { ...attribs, target: "_blank", rel: "noopener noreferrer" } : attribs }
      },
    },
  })
}

export function renderContent(format: "text" | "html", content: string) {
  return format === "html" ? cleanHtml(content) : textToHtml(content)
}

export function readingMinutes(html: string) {
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 220))
}

/** Checks the admin's own JSON-LD. Returns an error message or null. */
export function checkSchema(raw: string): string | null {
  if (!raw.trim()) return null
  try {
    const v = JSON.parse(raw)
    if (typeof v !== "object" || v === null) return "Schema must be a JSON object or an array of objects."
    return null
  } catch (e) {
    return `Custom schema is not valid JSON: ${(e as Error).message}`
  }
}

const s = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "")

/** Validates and normalises the editor's payload. */
export function parsePostInput(body: Record<string, unknown>): { post: PostInput } | { error: string } {
  const title = s(body.title, 200)
  if (!title) return { error: "Please add a title." }
  const slug = slugify(s(body.slug, 120) || title)
  if (!slug) return { error: "Please add a URL slug using letters or numbers." }

  const contentFormat = body.contentFormat === "html" ? "html" : "text"
  const content = typeof body.content === "string" ? body.content.slice(0, 200_000) : ""
  const status = body.status === "published" ? "published" : "draft"
  if (status === "published" && !content.trim()) return { error: "Add some content before publishing." }

  const customSchema = typeof body.customSchema === "string" ? body.customSchema.slice(0, 20_000) : ""
  const schemaErr = checkSchema(customSchema)
  if (schemaErr) return { error: schemaErr }

  const faqs = (Array.isArray(body.faqs) ? body.faqs : [])
    .slice(0, 30)
    .map((f) => ({ q: s((f as Faq)?.q, 300), a: s((f as Faq)?.a, 3000) }))
    .filter((f) => f.q && f.a)

  const featuredImage = s(body.featuredImage, 1000)
  if (featuredImage && !/^(https?:\/\/|\/)/.test(featuredImage)) return { error: "Featured image must be an uploaded image or a full https:// link." }
  const canonicalUrl = s(body.canonicalUrl, 500)
  if (canonicalUrl && !/^https?:\/\//.test(canonicalUrl)) return { error: "Canonical URL must start with https://" }

  const publishedAtRaw = s(body.publishedAt, 40)
  const publishedAt = publishedAtRaw && !Number.isNaN(Date.parse(publishedAtRaw)) ? new Date(publishedAtRaw).toISOString() : null

  return {
    post: {
      title,
      slug,
      excerpt: s(body.excerpt, 400),
      contentFormat,
      content,
      featuredImage,
      featuredImageAlt: s(body.featuredImageAlt, 200),
      metaTitle: s(body.metaTitle, 120),
      metaDescription: s(body.metaDescription, 320),
      canonicalUrl,
      keywords: s(body.keywords, 300),
      tags: (Array.isArray(body.tags) ? body.tags : String(body.tags ?? "").split(","))
        .map((t) => s(t, 40))
        .filter(Boolean)
        .slice(0, 12),
      author: s(body.author, 80) || "Mike Fiddler",
      faqs,
      customSchema,
      status,
      publishedAt,
    },
  }
}

/** Database document for a post, including the cleaned HTML that the blog page renders. */
export function toDocument(p: PostInput, existing?: Document) {
  const html = renderContent(p.contentFormat, p.content)
  const firstPublish = p.status === "published" && !existing?.publishedAt
  return {
    ...p,
    html,
    readingMinutes: readingMinutes(html),
    publishedAt: p.publishedAt ? new Date(p.publishedAt) : firstPublish ? new Date() : (existing?.publishedAt ?? null),
    updatedAt: new Date(),
  }
}

export function toAdminPost(d: Document) {
  return {
    id: String(d._id),
    title: d.title,
    slug: d.slug,
    excerpt: d.excerpt ?? "",
    contentFormat: d.contentFormat ?? "text",
    content: d.content ?? "",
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
    status: d.status ?? "draft",
    publishedAt: d.publishedAt ? new Date(d.publishedAt).toISOString() : null,
    updatedAt: d.updatedAt ? new Date(d.updatedAt).toISOString() : null,
    readingMinutes: d.readingMinutes ?? 1,
  }
}
