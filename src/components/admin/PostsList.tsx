"use client"

import * as React from "react"
import Link from "next/link"
import { ExternalLink, FileText, PenSquare, Search, Trash2 } from "lucide-react"
import { AdminButton, AdminShell, Card, StatusPill, inputCls } from "./AdminShell"
import { adminFetch, fmtDate } from "./api"
import { cn } from "@/lib/utils"

type PostRow = {
  id: string
  title: string
  slug: string
  status: "draft" | "published"
  featuredImage: string
  tags: string[]
  faqs: unknown[]
  publishedAt: string | null
  updatedAt: string | null
}

export function PostsList() {
  const [posts, setPosts] = React.useState<PostRow[] | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const [q, setQ] = React.useState("")
  const [filter, setFilter] = React.useState<"" | "published" | "draft">("")

  const load = React.useCallback(() => {
    adminFetch<{ items: PostRow[] }>("/api/admin/posts").then((r) => (r.data ? setPosts(r.data.items) : setError(r.error!)))
  }, [])
  React.useEffect(load, [load])

  async function remove(p: PostRow) {
    if (!confirm(`Delete "${p.title}"? This can't be undone.`)) return
    const r = await adminFetch(`/api/admin/posts/${p.id}`, { method: "DELETE" })
    if (r.error) return alert(r.error)
    load()
  }

  const shown = (posts ?? []).filter(
    (p) => (!filter || p.status === filter) && (!q || p.title.toLowerCase().includes(q.toLowerCase()) || p.slug.includes(q.toLowerCase()))
  )

  return (
    <AdminShell
      title="Blog posts"
      actions={
        <Link href="/admin/blog/editor" className="inline-flex items-center gap-2 rounded-md bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy-soft">
          <PenSquare className="h-4 w-4" aria-hidden /> New post
        </Link>
      }
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex rounded-md border border-hairline bg-white p-1">
          {(["", "published", "draft"] as const).map((v) => (
            <button
              key={v || "all"}
              onClick={() => setFilter(v)}
              className={cn("rounded px-4 py-1.5 text-sm font-semibold capitalize", filter === v ? "bg-navy text-white" : "text-muted-foreground hover:text-navy")}
            >
              {v || "All"}
            </button>
          ))}
        </div>
        <div className="relative sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search posts" className={cn(inputCls, "pl-9")} aria-label="Search posts" />
        </div>
      </div>

      {error && <Card className="mt-4 border-[#E8C4C0] bg-[#FDF2F1] p-4 text-sm text-[#B3261E]">{error}</Card>}

      {posts && posts.length === 0 ? (
        <Card className="mt-6 flex flex-col items-center px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream text-gold-dark">
            <FileText className="h-6 w-6" />
          </span>
          <h2 className="mt-5 text-xl font-semibold">Write your first post</h2>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">Coaching tips, scripts and Friday call recaps help agents find Mike on Google.</p>
          <Link href="/admin/blog/editor" className="mt-6 inline-flex items-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-soft">
            <PenSquare className="h-4 w-4" /> New post
          </Link>
        </Card>
      ) : (
        <Card className="mt-4 divide-y divide-hairline">
          {!posts && !error && <p className="px-5 py-12 text-center text-sm text-muted-foreground">Loading...</p>}
          {posts && shown.length === 0 && <p className="px-5 py-12 text-center text-sm text-muted-foreground">No posts match.</p>}
          {shown.map((p) => (
            <div key={p.id} className="flex items-center gap-4 px-5 py-4">
              <div className="relative hidden h-14 w-20 shrink-0 overflow-hidden rounded-md bg-cream sm:block">
                {p.featuredImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.featuredImage} alt="" className="h-full w-full object-cover" />
                ) : (
                  <FileText className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 text-gold-dark/60" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <Link href={`/admin/blog/editor?id=${p.id}`} className="block truncate font-semibold hover:text-gold-dark">
                  {p.title}
                </Link>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  /blog/{p.slug} · {p.status === "published" ? `Published ${fmtDate(p.publishedAt)}` : `Edited ${fmtDate(p.updatedAt)}`}
                  {p.faqs.length > 0 && ` · ${p.faqs.length} FAQs`}
                </p>
              </div>
              <StatusPill status={p.status} />
              <div className="flex shrink-0 items-center gap-1">
                {p.status === "published" && (
                  <a href={`/blog/${p.slug}`} target="_blank" rel="noopener" className="rounded-md p-2 text-muted-foreground hover:bg-cream hover:text-navy" aria-label={`View ${p.title}`}>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <Link href={`/admin/blog/editor?id=${p.id}`} className="rounded-md p-2 text-muted-foreground hover:bg-cream hover:text-navy" aria-label={`Edit ${p.title}`}>
                  <PenSquare className="h-4 w-4" />
                </Link>
                <AdminButton variant="ghost" className="border-0 p-2 text-muted-foreground hover:text-[#B3261E]" onClick={() => remove(p)} aria-label={`Delete ${p.title}`}>
                  <Trash2 className="h-4 w-4" />
                </AdminButton>
              </div>
            </div>
          ))}
        </Card>
      )}
    </AdminShell>
  )
}
