import { site } from "@/content/home"

export const SITE_URL = site.url

export type SchemaPost = {
  title: string
  slug: string
  excerpt: string
  metaTitle: string
  metaDescription: string
  featuredImage: string
  author: string
  keywords: string
  tags: string[]
  faqs: { q: string; a: string }[]
  publishedAt: string | null
  updatedAt: string | null
}

const abs = (u: string) => (u.startsWith("/") ? SITE_URL + u : u)

/**
 * The JSON-LD every post gets automatically: BlogPosting, a breadcrumb trail,
 * and an FAQPage whenever the post has FAQs. Used by the blog page and the
 * editor's preview, so what the admin sees is exactly what Google gets.
 */
export function autoSchema(p: SchemaPost) {
  const url = `${SITE_URL}/blog/${p.slug}`
  const graph: Record<string, unknown>[] = [
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: (p.metaTitle || p.title).slice(0, 110),
      description: p.metaDescription || p.excerpt || undefined,
      image: p.featuredImage ? [abs(p.featuredImage)] : undefined,
      datePublished: p.publishedAt ?? undefined,
      dateModified: p.updatedAt ?? p.publishedAt ?? undefined,
      author: { "@type": "Person", name: p.author || "Mike Fiddler", url: `${SITE_URL}/why-mike` },
      publisher: {
        "@type": "RealEstateAgent",
        name: site.name,
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo-full.png` },
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      keywords: [p.keywords, ...p.tags].filter(Boolean).join(", ") || undefined,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: p.title, item: url },
      ],
    },
  ]
  const faqs = p.faqs.filter((f) => f.q.trim() && f.a.trim())
  if (faqs.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    })
  }
  return { "@context": "https://schema.org", "@graph": graph }
}

/** Serialises JSON-LD for a <script> tag; escaping "<" stops a value from closing the tag early. */
export function jsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c")
}
