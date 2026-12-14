"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Bold,
  Code2,
  ExternalLink,
  Eye,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  Plus,
  Quote,
  Trash2,
  Type,
  Upload,
  X,
} from "lucide-react"
import { AdminButton, AdminShell, Card, Label, StatusPill, inputCls } from "./AdminShell"
import { adminFetch, fmtDate } from "./api"
import { textToHtml } from "@/lib/blog-format"
import { SITE_URL, autoSchema } from "@/lib/blog-schema"
import { cn } from "@/lib/utils"

type Faq = { q: string; a: string }

type Post = {
  id?: string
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
  updatedAt?: string | null
}

const BLANK: Post = {
  title: "",
  slug: "",
  excerpt: "",
  contentFormat: "text",
  content: "",
  featuredImage: "",
  featuredImageAlt: "",
  metaTitle: "",
  metaDescription: "",
  canonicalUrl: "",
  keywords: "",
  tags: [],
  author: "Mike Fiddler",
  faqs: [],
  customSchema: "",
  status: "draft",
  publishedAt: null,
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90)

/** Preview-only clean-up of the admin's own HTML. The server sanitises it properly on save. */
function previewHtml(html: string) {
  const doc = new DOMParser().parseFromString(html, "text/html")
  doc.querySelectorAll("script, style, object, embed, form").forEach((n) => n.remove())
  doc.querySelectorAll("*").forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      if (attr.name.startsWith("on") || /^\s*javascript:/i.test(attr.value)) el.removeAttribute(attr.name)
    }
  })
  return doc.body.innerHTML
}

const TOOLS = [
  { icon: Heading2, label: "Heading" },
  { icon: Heading3, label: "Subheading" },
  { icon: Bold, label: "Bold" },
  { icon: Italic, label: "Italic" },
  { icon: Link2, label: "Link" },
  { icon: List, label: "Bullet list" },
  { icon: ListOrdered, label: "Numbered list" },
  { icon: Quote, label: "Quote" },
]

const SCHEMA_TEMPLATES: Record<string, object> = {
  HowTo: {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to prepare your home for sale",
    step: [
      { "@type": "HowToStep", name: "Declutter", text: "Clear counters and closets." },
      { "@type": "HowToStep", name: "Fix small repairs", text: "Patch, paint and replace bulbs." },
    ],
  },
  VideoObject: {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Video title",
    description: "What the video covers",
    thumbnailUrl: "https://example.com/thumbnail.jpg",
    uploadDate: new Date().toISOString().slice(0, 10),
    embedUrl: "https://www.youtube.com/embed/VIDEO_ID",
  },
  Event: {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "Friday coaching call with Mike Fiddler",
    startDate: "2027-01-08T09:00-05:00",
    endDate: "2027-01-08T09:45-05:00",
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    location: { "@type": "VirtualLocation", url: "https://www.mikefiddler.com/friday-call" },
  },
}

export function PostEditor() {
  const params = useSearchParams()
  const router = useRouter()
  const id = params.get("id")
  const [post, setPost] = React.useState<Post>(BLANK)
  const [saved, setSaved] = React.useState<Post>(BLANK)
  const [loading, setLoading] = React.useState(Boolean(id))
  const [saving, setSaving] = React.useState(false)
  const [message, setMessage] = React.useState<{ kind: "ok" | "error"; text: string } | null>(null)
  const [slugTouched, setSlugTouched] = React.useState(false)
  const [tab, setTab] = React.useState<"write" | "preview">("write")
  const contentRef = React.useRef<HTMLTextAreaElement>(null)

  React.useEffect(() => {
    if (!id) return
    adminFetch<{ post: Post }>(`/api/admin/posts/${id}`).then((r) => {
      if (r.data) {
        setPost(r.data.post)
        setSaved(r.data.post)
        setSlugTouched(true)
      } else setMessage({ kind: "error", text: r.error! })
      setLoading(false)
    })
  }, [id])

  const dirty = JSON.stringify(post) !== JSON.stringify(saved)

  // Warn before leaving with unsaved changes.
  React.useEffect(() => {
    if (!dirty) return
    const onLeave = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener("beforeunload", onLeave)
    return () => window.removeEventListener("beforeunload", onLeave)
  }, [dirty])

  const set = <K extends keyof Post>(k: K, v: Post[K]) => setPost((p) => ({ ...p, [k]: v }))

  const save = React.useCallback(
    async (status: "draft" | "published") => {
      setSaving(true)
      setMessage(null)
      const body = JSON.stringify({ ...post, status })
      const r = post.id
        ? await adminFetch<{ post: Post }>(`/api/admin/posts/${post.id}`, { method: "PUT", body })
        : await adminFetch<{ post: Post }>("/api/admin/posts", { method: "POST", body })
      setSaving(false)
      if (!r.data) return setMessage({ kind: "error", text: r.error! })
      setPost(r.data.post)
      setSaved(r.data.post)
      setSlugTouched(true)
      setMessage({ kind: "ok", text: status === "published" ? "Published. It's live on the blog." : "Draft saved." })
      if (!post.id) router.replace(`/admin/blog/editor?id=${r.data.post.id}`, { scroll: false })
    },
    [post, router]
  )

  // Ctrl/Cmd + S saves without changing the status.
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault()
        if (!saving) save(post.status)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [save, saving, post.status])

  /** Wraps the selection (or inserts at the cursor) in the content box. */
  function wrap(before: string, after = "", placeholder = "") {
    const el = contentRef.current
    if (!el) return
    const { selectionStart: s, selectionEnd: e, value } = el
    const selected = value.slice(s, e) || placeholder
    const next = value.slice(0, s) + before + selected + after + value.slice(e)
    set("content", next)
    requestAnimationFrame(() => {
      el.focus()
      el.setSelectionRange(s + before.length, s + before.length + selected.length)
    })
  }

  /** Adds a block on its own line(s). */
  function block(text: string) {
    const el = contentRef.current
    if (!el) return
    const { selectionStart: s, value } = el
    const pre = value.slice(0, s)
    const sep = pre && !pre.endsWith("\n\n") ? (pre.endsWith("\n") ? "\n" : "\n\n") : ""
    const next = pre + sep + text + "\n\n" + value.slice(s)
    set("content", next)
    requestAnimationFrame(() => {
      el.focus()
      const pos = (pre + sep + text).length
      el.setSelectionRange(pos, pos)
    })
  }

  const isHtml = post.contentFormat === "html"
  function applyTool(label: string) {
    switch (label) {
      case "Heading":
        return isHtml ? wrap("<h2>", "</h2>", "Heading") : block("## Heading")
      case "Subheading":
        return isHtml ? wrap("<h3>", "</h3>", "Subheading") : block("### Subheading")
      case "Bold":
        return isHtml ? wrap("<strong>", "</strong>", "bold text") : wrap("**", "**", "bold text")
      case "Italic":
        return isHtml ? wrap("<em>", "</em>", "italic text") : wrap("*", "*", "italic text")
      case "Link": {
        const url = prompt("Link address (https://... or /page)")
        if (!url) return
        return isHtml ? wrap(`<a href="${url}">`, "</a>", "link text") : wrap("[", `](${url})`, "link text")
      }
      case "Bullet list":
        return isHtml ? block("<ul>\n  <li>First point</li>\n  <li>Second point</li>\n</ul>") : block("- First point\n- Second point")
      case "Numbered list":
        return isHtml ? block("<ol>\n  <li>First step</li>\n  <li>Second step</li>\n</ol>") : block("1. First step\n2. Second step")
      case "Quote":
        return isHtml ? block("<blockquote><p>Quote</p></blockquote>") : block("> Quote")
    }
  }

  async function insertImage(file: File) {
    const url = await upload(file, (e) => setMessage({ kind: "error", text: e }))
    if (!url) return
    const alt = prompt("Describe the image (used as alt text and caption)") || "Image"
    isHtml ? block(`<figure>\n  <img src="${url}" alt="${alt}" loading="lazy">\n  <figcaption>${alt}</figcaption>\n</figure>`) : block(`![${alt}](${url})`)
  }

  const html = React.useMemo(() => (tab === "preview" ? (isHtml ? previewHtml(post.content) : textToHtml(post.content)) : ""), [tab, isHtml, post.content])

  if (loading) {
    return (
      <AdminShell title="Loading post...">
        <p className="py-20 text-center text-muted-foreground">Loading...</p>
      </AdminShell>
    )
  }

  const publishedUrl = post.id && saved.status === "published" ? `/blog/${saved.slug}` : null

  return (
    <AdminShell
      title={post.id ? "Edit post" : "New post"}
      actions={
        <>
          <Link href="/admin/blog" className="hidden items-center gap-1 px-2 text-sm font-semibold text-muted-foreground hover:text-navy sm:inline-flex">
            <ArrowLeft className="h-4 w-4" /> All posts
          </Link>
          <AdminButton variant="ghost" disabled={saving} onClick={() => save("draft")}>
            {post.status === "published" ? "Unpublish" : "Save draft"}
          </AdminButton>
          <AdminButton variant="gold" disabled={saving} onClick={() => save("published")}>
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {saved.status === "published" ? "Update" : "Publish"}
          </AdminButton>
        </>
      }
    >
      {message && (
        <div
          role="status"
          className={cn(
            "mb-5 flex items-center justify-between gap-4 rounded-lg border px-4 py-3 text-sm",
            message.kind === "ok" ? "border-[#BFDCC9] bg-[#EEF7F1] text-[#2E6B45]" : "border-[#E8C4C0] bg-[#FDF2F1] text-[#B3261E]"
          )}
        >
          <span>
            {message.text}{" "}
            {message.kind === "ok" && publishedUrl && (
              <a href={publishedUrl} target="_blank" rel="noopener" className="font-semibold underline">
                View post
              </a>
            )}
          </span>
          <button onClick={() => setMessage(null)} aria-label="Dismiss">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_340px]">
        {/* Main column */}
        <div className="flex min-w-0 flex-col gap-6">
          <Card className="p-5 md:p-6">
            <input
              value={post.title}
              onChange={(e) => {
                set("title", e.target.value)
                if (!slugTouched) set("slug", slugify(e.target.value))
              }}
              placeholder="Post title"
              aria-label="Post title"
              className="w-full border-0 bg-transparent font-body text-3xl font-semibold tracking-tight text-navy outline-none placeholder:text-muted-foreground/40"
            />
            <div className="mt-3 flex items-center gap-1 text-sm text-muted-foreground">
              <span className="shrink-0">/blog/</span>
              <input
                value={post.slug}
                onChange={(e) => {
                  setSlugTouched(true)
                  set("slug", e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))
                }}
                onBlur={() => set("slug", slugify(post.slug || post.title))}
                placeholder="url-slug"
                aria-label="URL slug"
                className="min-w-0 flex-1 rounded border border-transparent bg-cream/70 px-2 py-1 text-navy outline-none focus:border-gold-dark"
              />
            </div>
          </Card>

          <Card className="overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-4 py-3">
              <div className="flex rounded-md border border-hairline p-0.5" role="radiogroup" aria-label="Content format">
                {(
                  [
                    { v: "text", label: "Normal text", icon: Type },
                    { v: "html", label: "HTML", icon: Code2 },
                  ] as const
                ).map(({ v, label, icon: Icon }) => (
                  <button
                    key={v}
                    role="radio"
                    aria-checked={post.contentFormat === v}
                    onClick={() => {
                      if (v === post.contentFormat) return
                      if (v === "html" && post.content.trim() && confirm("Convert your text to HTML? (Recommended, keeps your formatting)")) {
                        setPost((p) => ({ ...p, contentFormat: "html", content: textToHtml(p.content) }))
                      } else set("contentFormat", v)
                    }}
                    className={cn("flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold", post.contentFormat === v ? "bg-navy text-white" : "text-muted-foreground hover:text-navy")}
                  >
                    <Icon className="h-3.5 w-3.5" /> {label}
                  </button>
                ))}
              </div>
              <div className="flex rounded-md border border-hairline p-0.5">
                {(["write", "preview"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={cn("flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold capitalize", tab === t ? "bg-cream text-navy" : "text-muted-foreground hover:text-navy")}
                  >
                    {t === "preview" && <Eye className="h-3.5 w-3.5" />} {t}
                  </button>
                ))}
              </div>
            </div>

            {tab === "write" ? (
              <>
                <div className="flex flex-wrap items-center gap-0.5 border-b border-hairline bg-cream/40 px-2 py-1.5">
                  {TOOLS.map(({ icon: Icon, label }) => (
                    <button key={label} type="button" onClick={() => applyTool(label)} title={label} aria-label={label} className="rounded p-2 text-muted-foreground hover:bg-white hover:text-navy">
                      <Icon className="h-4 w-4" />
                    </button>
                  ))}
                  <label title="Insert image" className="cursor-pointer rounded p-2 text-muted-foreground hover:bg-white hover:text-navy">
                    <ImagePlus className="h-4 w-4" />
                    <span className="sr-only">Insert image</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const f = e.target.files?.[0]
                        if (f) insertImage(f)
                        e.target.value = ""
                      }}
                    />
                  </label>
                </div>
                <textarea
                  ref={contentRef}
                  value={post.content}
                  onChange={(e) => set("content", e.target.value)}
                  aria-label="Post content"
                  spellCheck={!isHtml}
                  placeholder={
                    isHtml
                      ? "<p>Write or paste your HTML here...</p>"
                      : "Start writing...\n\nLeave a blank line between paragraphs.\n\n## A heading\n\n- A bullet point\n\n**Bold**, *italic* and [a link](https://example.com) work too."
                  }
                  className={cn("block min-h-[480px] w-full resize-y border-0 bg-white p-5 text-navy outline-none", isHtml ? "font-mono text-[13px] leading-relaxed" : "text-[15px] leading-7")}
                />
                <p className="border-t border-hairline px-5 py-2.5 text-xs text-muted-foreground">
                  {isHtml
                    ? "Scripts and unsafe code are removed when you save. YouTube and Vimeo embeds are allowed."
                    : "Blank line = new paragraph · ## Heading · - bullet · 1. numbered · > quote · **bold** · *italic* · [text](link)"}
                  {" · "}
                  {post.content.trim() ? post.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length : 0} words
                </p>
              </>
            ) : (
              <div className="min-h-[480px] p-6 md:p-10">
                {post.featuredImage && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={post.featuredImage} alt={post.featuredImageAlt} className="mb-8 aspect-[16/9] w-full rounded-md object-cover" />
                )}
                <h1 className="mood-heading text-4xl text-navy">{post.title || "Untitled post"}</h1>
                {post.content.trim() ? (
                  <div className="mf-prose mt-8" dangerouslySetInnerHTML={{ __html: html }} />
                ) : (
                  <p className="mt-8 text-muted-foreground">Nothing to preview yet.</p>
                )}
                {post.faqs.length > 0 && (
                  <div className="mt-12 border-t border-hairline pt-8">
                    <h2 className="text-2xl font-semibold">Frequently asked questions</h2>
                    {post.faqs.map((f, i) => (
                      <div key={i} className="mt-5">
                        <p className="font-semibold">{f.q}</p>
                        <p className="mt-1 text-muted-foreground">{f.a}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </Card>

          <Card className="p-5 md:p-6">
            <Label hint="Shown on the blog list and used if no meta description is set">Excerpt</Label>
            <textarea value={post.excerpt} onChange={(e) => set("excerpt", e.target.value)} rows={2} maxLength={400} className={inputCls} placeholder="A one or two sentence summary." />
          </Card>

          <SeoCard post={post} set={set} />
          <FaqCard faqs={post.faqs} onChange={(faqs) => set("faqs", faqs)} />
          <SchemaCard post={post} set={set} />
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-6">
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Publishing</h2>
              <StatusPill status={saved.status} />
            </div>
            <div className="mt-4 flex flex-col gap-4">
              <div>
                <Label htmlFor="pub-date" hint="Optional">
                  Publish date
                </Label>
                <input
                  id="pub-date"
                  type="date"
                  value={post.publishedAt ? post.publishedAt.slice(0, 10) : ""}
                  onChange={(e) => set("publishedAt", e.target.value ? new Date(e.target.value + "T12:00:00").toISOString() : null)}
                  className={inputCls}
                />
              </div>
              <div>
                <Label htmlFor="author">Author</Label>
                <input id="author" value={post.author} onChange={(e) => set("author", e.target.value)} className={inputCls} />
              </div>
              <div>
                <Label htmlFor="tags" hint="Comma separated">
                  Tags
                </Label>
                <input
                  id="tags"
                  defaultValue={post.tags.join(", ")}
                  key={post.id ?? "new"}
                  onChange={(e) =>
                    set(
                      "tags",
                      e.target.value
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean)
                    )
                  }
                  placeholder="Selling, Taunton, Market update"
                  className={inputCls}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                {dirty ? "Unsaved changes · Ctrl+S to save" : post.updatedAt ? `Saved ${fmtDate(post.updatedAt, true)}` : "Not saved yet"}
              </p>
              {publishedUrl && (
                <a href={publishedUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark hover:text-navy">
                  View live post <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </Card>

          <FeaturedImageCard post={post} set={set} onError={(t) => setMessage({ kind: "error", text: t })} />
        </div>
      </div>
    </AdminShell>
  )
}

/* ------------------------------------------------------------------ */

type SignResponse =
  | { mode: "database" }
  | { mode: "cloudinary"; uploadUrl: string; fields: Record<string, string> }

const MAX_UPLOAD_MB = 10

/**
 * Uploads an image and returns its URL. Goes straight to Cloudinary when it's
 * set up (optimised with f_auto/q_auto and capped at 1600px wide); otherwise
 * falls back to storing the image in MongoDB.
 */
async function upload(file: File, onError: (msg: string) => void): Promise<string | null> {
  if (!file.type.startsWith("image/")) {
    onError("Please choose an image file (JPG, PNG, WebP, GIF or AVIF).")
    return null
  }
  if (file.size > MAX_UPLOAD_MB * 1024 * 1024) {
    onError(`Image is larger than ${MAX_UPLOAD_MB} MB. Please compress it first.`)
    return null
  }

  const sign = await adminFetch<SignResponse>("/api/admin/media/sign", { method: "POST" })
  if (!sign.data) {
    onError(sign.error!)
    return null
  }

  if (sign.data.mode === "cloudinary") {
    const fd = new FormData()
    for (const [k, v] of Object.entries(sign.data.fields)) fd.append(k, v)
    fd.append("file", file)
    try {
      const res = await fetch(sign.data.uploadUrl, { method: "POST", body: fd })
      const data = await res.json()
      if (!res.ok || !data.secure_url) {
        onError(data?.error?.message ? `Cloudinary: ${data.error.message}` : "Image upload failed. Please try again.")
        return null
      }
      return String(data.secure_url).replace("/image/upload/", "/image/upload/f_auto,q_auto,c_limit,w_1600/")
    } catch {
      onError("Couldn't reach Cloudinary. Check your connection and try again.")
      return null
    }
  }

  // No Cloudinary settings: keep the image in MongoDB (4 MB limit on the server).
  const fd = new FormData()
  fd.append("file", file)
  const r = await adminFetch<{ url: string }>("/api/admin/media", { method: "POST", body: fd })
  if (!r.data) {
    onError(r.error!)
    return null
  }
  return r.data.url
}

type SetFn = <K extends keyof Post>(k: K, v: Post[K]) => void

function FeaturedImageCard({ post, set, onError }: { post: Post; set: SetFn; onError: (t: string) => void }) {
  const [busy, setBusy] = React.useState(false)
  const [drag, setDrag] = React.useState(false)

  async function handle(file?: File | null) {
    if (!file) return
    setBusy(true)
    const url = await upload(file, onError)
    setBusy(false)
    if (url) set("featuredImage", url)
  }

  return (
    <Card className="p-5">
      <h2 className="font-semibold">Featured image</h2>
      <p className="mt-1 text-xs text-muted-foreground">Shown at the top of the post and when it&apos;s shared. Best size 1200 × 630.</p>
      {post.featuredImage ? (
        <div className="relative mt-4 overflow-hidden rounded-md border border-hairline">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.featuredImage} alt={post.featuredImageAlt} className="aspect-[1.91/1] w-full object-cover" />
          <button onClick={() => set("featuredImage", "")} className="absolute right-2 top-2 rounded-full bg-white/90 p-1.5 text-navy shadow hover:bg-white" aria-label="Remove image">
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <label
          onDragOver={(e) => {
            e.preventDefault()
            setDrag(true)
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDrag(false)
            handle(e.dataTransfer.files[0])
          }}
          className={cn(
            "mt-4 flex aspect-[1.91/1] cursor-pointer flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed text-sm transition-colors",
            drag ? "border-gold bg-gold/10" : "border-hairline text-muted-foreground hover:border-gold-dark hover:text-navy"
          )}
        >
          {busy ? <Loader2 className="h-6 w-6 animate-spin" /> : <Upload className="h-6 w-6" />}
          {busy ? "Uploading..." : "Click or drop an image"}
          <span className="text-xs">JPG, PNG or WebP up to 10 MB</span>
          <input type="file" accept="image/*" className="sr-only" onChange={(e) => handle(e.target.files?.[0])} />
        </label>
      )}
      <div className="mt-4 flex flex-col gap-3">
        <div>
          <Label htmlFor="img-url">Or image URL</Label>
          <input id="img-url" value={post.featuredImage} onChange={(e) => set("featuredImage", e.target.value.trim())} placeholder="https://..." className={inputCls} />
        </div>
        <div>
          <Label htmlFor="img-alt" hint="For Google and screen readers">
            Alt text
          </Label>
          <input id="img-alt" value={post.featuredImageAlt} onChange={(e) => set("featuredImageAlt", e.target.value)} placeholder="Front of a colonial home in Taunton" className={inputCls} />
        </div>
      </div>
    </Card>
  )
}

function Counter({ value, ideal, max }: { value: string; ideal: [number, number]; max: number }) {
  const n = value.length
  const tone = n === 0 ? "text-muted-foreground" : n > max ? "text-[#B3261E]" : n >= ideal[0] && n <= ideal[1] ? "text-[#2E6B45]" : "text-gold-dark"
  return (
    <span className={tone}>
      {n} / {ideal[1]}
    </span>
  )
}

function SeoCard({ post, set }: { post: Post; set: SetFn }) {
  const title = post.metaTitle || post.title || "Post title"
  const desc = post.metaDescription || post.excerpt || "Add a meta description so Google shows a helpful summary of this post."
  return (
    <Card className="p-5 md:p-6">
      <h2 className="font-semibold">SEO</h2>
      <p className="mt-1 text-xs text-muted-foreground">How this post appears on Google and when shared.</p>

      <div className="mt-5 rounded-lg border border-hairline bg-white p-4">
        <p className="text-xs text-[#4D5156]">{SITE_URL.replace("https://", "")} › blog › {post.slug || "url-slug"}</p>
        <p className="mt-1 truncate text-lg text-[#1A0DAB]">{title.length > 60 ? title.slice(0, 60) + "..." : title}</p>
        <p className="mt-1 line-clamp-2 text-sm text-[#4D5156]">{desc}</p>
      </div>

      <div className="mt-5 flex flex-col gap-4">
        <div>
          <Label htmlFor="meta-title" hint={<Counter value={post.metaTitle} ideal={[30, 60]} max={70} />}>
            Meta title
          </Label>
          <input id="meta-title" value={post.metaTitle} onChange={(e) => set("metaTitle", e.target.value)} placeholder={post.title || "Defaults to the post title"} className={inputCls} />
        </div>
        <div>
          <Label htmlFor="meta-desc" hint={<Counter value={post.metaDescription} ideal={[120, 160]} max={170} />}>
            Meta description
          </Label>
          <textarea id="meta-desc" value={post.metaDescription} onChange={(e) => set("metaDescription", e.target.value)} rows={3} className={inputCls} placeholder="One or two sentences that make people want to click." />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="keywords" hint="Comma separated">
              Focus keywords
            </Label>
            <input id="keywords" value={post.keywords} onChange={(e) => set("keywords", e.target.value)} placeholder="sell my house Taunton MA" className={inputCls} />
          </div>
          <div>
            <Label htmlFor="canonical" hint="Optional">
              Canonical URL
            </Label>
            <input id="canonical" value={post.canonicalUrl} onChange={(e) => set("canonicalUrl", e.target.value.trim())} placeholder={`${SITE_URL}/blog/${post.slug || "..."}`} className={inputCls} />
          </div>
        </div>
      </div>
    </Card>
  )
}

function FaqCard({ faqs, onChange }: { faqs: Faq[]; onChange: (f: Faq[]) => void }) {
  const update = (i: number, k: keyof Faq, v: string) => onChange(faqs.map((f, j) => (j === i ? { ...f, [k]: v } : f)))
  const move = (i: number, d: -1 | 1) => {
    const next = [...faqs]
    ;[next[i], next[i + d]] = [next[i + d], next[i]]
    onChange(next)
  }
  return (
    <Card className="p-5 md:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-semibold">FAQs</h2>
          <p className="mt-1 text-xs text-muted-foreground">Shown at the end of the post. FAQ schema for Google is created automatically.</p>
        </div>
        <AdminButton variant="ghost" onClick={() => onChange([...faqs, { q: "", a: "" }])}>
          <Plus className="h-4 w-4" /> Add FAQ
        </AdminButton>
      </div>
      {faqs.length === 0 ? (
        <p className="mt-5 rounded-md border border-dashed border-hairline px-4 py-6 text-center text-sm text-muted-foreground">No FAQs yet.</p>
      ) : (
        <ol className="mt-5 flex flex-col gap-4">
          {faqs.map((f, i) => (
            <li key={i} className="rounded-md border border-hairline p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gold-dark">Question {i + 1}</span>
                <div className="flex gap-1">
                  <button disabled={i === 0} onClick={() => move(i, -1)} className="rounded p-1.5 text-muted-foreground hover:bg-cream disabled:opacity-30" aria-label="Move up">
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button disabled={i === faqs.length - 1} onClick={() => move(i, 1)} className="rounded p-1.5 text-muted-foreground hover:bg-cream disabled:opacity-30" aria-label="Move down">
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={() => onChange(faqs.filter((_, j) => j !== i))} className="rounded p-1.5 text-muted-foreground hover:bg-[#FDF2F1] hover:text-[#B3261E]" aria-label="Remove FAQ">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <input value={f.q} onChange={(e) => update(i, "q", e.target.value)} placeholder="How long does it take to sell a house in Taunton?" className={cn(inputCls, "mt-2 font-semibold")} aria-label={`Question ${i + 1}`} />
              <textarea value={f.a} onChange={(e) => update(i, "a", e.target.value)} rows={3} placeholder="Answer" className={cn(inputCls, "mt-2")} aria-label={`Answer ${i + 1}`} />
            </li>
          ))}
        </ol>
      )}
    </Card>
  )
}

function SchemaCard({ post, set }: { post: Post; set: SetFn }) {
  const [showAuto, setShowAuto] = React.useState(false)
  const auto = React.useMemo(
    () =>
      JSON.stringify(
        autoSchema({
          ...post,
          publishedAt: post.publishedAt,
          updatedAt: post.updatedAt ?? null,
        }),
        null,
        2
      ),
    [post]
  )
  const error = React.useMemo(() => {
    if (!post.customSchema.trim()) return null
    try {
      const v = JSON.parse(post.customSchema)
      return typeof v === "object" && v ? null : "Must be a JSON object or array."
    } catch (e) {
      return (e as Error).message
    }
  }, [post.customSchema])

  return (
    <Card className="p-5 md:p-6">
      <h2 className="font-semibold">Schema (structured data)</h2>
      <p className="mt-1 text-xs text-muted-foreground">
        BlogPosting, Breadcrumb{post.faqs.some((f) => f.q && f.a) ? " and FAQPage" : ""} schema are added automatically. Add your own JSON-LD below for anything extra.
      </p>

      <button onClick={() => setShowAuto((v) => !v)} className="mt-4 text-sm font-semibold text-gold-dark hover:text-navy">
        {showAuto ? "Hide" : "Show"} automatic schema
      </button>
      {showAuto && <pre className="mt-3 max-h-80 overflow-auto rounded-md bg-navy p-4 text-xs leading-relaxed text-gold-light">{auto}</pre>}

      <div className="mt-5">
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold">Custom JSON-LD</span>
          <div className="flex flex-wrap gap-1.5">
            <span className="text-xs text-muted-foreground">Templates:</span>
            {Object.keys(SCHEMA_TEMPLATES).map((k) => (
              <button
                key={k}
                onClick={() => {
                  if (post.customSchema.trim() && !confirm("Replace your custom schema with this template?")) return
                  set("customSchema", JSON.stringify(SCHEMA_TEMPLATES[k], null, 2))
                }}
                className="rounded border border-hairline px-2 py-0.5 text-xs font-semibold hover:border-gold-dark"
              >
                {k}
              </button>
            ))}
          </div>
        </div>
        <textarea
          value={post.customSchema}
          onChange={(e) => set("customSchema", e.target.value)}
          rows={8}
          spellCheck={false}
          placeholder={'{\n  "@context": "https://schema.org",\n  "@type": "HowTo",\n  ...\n}'}
          className={cn(inputCls, "font-mono text-xs leading-relaxed", error && "border-[#B3261E] focus:border-[#B3261E] focus:ring-[#B3261E]/20")}
          aria-label="Custom JSON-LD schema"
        />
        <p className={cn("mt-1.5 text-xs", error ? "text-[#B3261E]" : "text-muted-foreground")}>
          {error ? `Invalid JSON: ${error}` : post.customSchema.trim() ? "Valid JSON. It will be added to the page as-is." : "Paste JSON only, without the <script> tag."}
        </p>
        {post.customSchema.trim() && !error && (
          <a
            href="https://validator.schema.org/"
            target="_blank"
            rel="noopener"
            className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-gold-dark hover:text-navy"
          >
            Test on validator.schema.org <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>
    </Card>
  )
}
