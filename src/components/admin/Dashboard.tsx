"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, CalendarDays, FileText, Inbox, Megaphone, PenSquare, Video } from "lucide-react"
import { AdminShell, Card, StatusPill } from "./AdminShell"
import { adminFetch, fmtDate } from "./api"
import type { Lead } from "./LeadsManager"
import { leadType } from "./lead-types"

type Stats = { total: number; new: number; friday: number; plan: number; ads: number; last7: number }
type PostRow = { id: string; title: string; status: string; updatedAt: string | null }

export function Dashboard() {
  const [leads, setLeads] = React.useState<{ items: Lead[]; stats: Stats } | null>(null)
  const [posts, setPosts] = React.useState<PostRow[] | null>(null)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    adminFetch<{ items: Lead[]; stats: Stats }>("/api/admin/leads").then((r) => (r.data ? setLeads(r.data) : setError(r.error!)))
    adminFetch<{ items: PostRow[] }>("/api/admin/posts").then((r) => r.data && setPosts(r.data.items))
  }, [])

  const s = leads?.stats
  const cards = [
    { label: "New leads", value: s?.new, icon: Inbox, href: "/admin/leads?status=new", accent: true },
    { label: "Last 7 days", value: s?.last7, icon: CalendarDays, href: "/admin/leads" },
    { label: "Meta ads", value: s?.ads, icon: Megaphone, href: "/admin/leads?type=free-consult" },
    { label: "Friday call", value: s?.friday, icon: Video, href: "/admin/leads?type=friday-call" },
    { label: "Business plan", value: s?.plan, icon: FileText, href: "/admin/leads?type=business-plan" },
  ]

  return (
    <AdminShell
      title="Dashboard"
      actions={
        <Link href="/admin/blog/editor" className="inline-flex items-center gap-2 rounded-md bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy-soft">
          <PenSquare className="h-4 w-4" aria-hidden /> New post
        </Link>
      }
    >
      {error && <Card className="mb-6 border-[#E8C4C0] bg-[#FDF2F1] p-4 text-sm text-[#B3261E]">{error}</Card>}

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-5">
        {cards.map(({ label, value, icon: Icon, href, accent }) => (
          <Link key={label} href={href} className={accent ? "group col-span-2 xl:col-span-1" : "group"}>
            <Card className={accent ? "border-navy bg-navy p-5 text-white" : "p-5 transition-colors group-hover:border-gold"}>
              <div className="flex items-center justify-between">
                <p className={accent ? "text-xs font-semibold uppercase tracking-wider text-gold-light" : "text-xs font-semibold uppercase tracking-wider text-muted-foreground"}>{label}</p>
                <Icon className={accent ? "h-4 w-4 shrink-0 text-gold-light" : "h-4 w-4 shrink-0 text-gold-dark"} aria-hidden />
              </div>
              <p className="mt-4 font-display text-5xl">{value ?? "–"}</p>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
            <h2 className="font-semibold">Latest leads</h2>
            <Link href="/admin/leads" className="flex items-center gap-1 text-sm font-semibold text-gold-dark hover:text-navy">
              All leads <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          {!leads ? (
            <p className="px-5 py-10 text-center text-sm text-muted-foreground">{error ? "Couldn't load leads." : "Loading..."}</p>
          ) : leads.items.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-muted-foreground">No leads yet. Meta ad leads, Friday call sign-ups and business plan requests will show up here.</p>
          ) : (
            <ul className="divide-y divide-hairline">
              {leads.items.slice(0, 6).map((l) => (
                <li key={l.id}>
                  <Link href={`/admin/leads/${l.id}`} className="flex items-center gap-4 px-5 py-3.5 hover:bg-cream/60">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream text-gold-dark">
                      {React.createElement(leadType(l.type).icon, { className: "h-4 w-4" })}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{l.name}</span>
                      <span className="block truncate text-xs text-muted-foreground">{leadType(l.type).short} · {l.email}</span>
                    </span>
                    <StatusPill status={l.status} />
                    <span className="hidden w-24 text-right text-xs text-muted-foreground sm:block">{fmtDate(l.createdAt)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
            <h2 className="font-semibold">Blog</h2>
            <Link href="/admin/blog" className="flex items-center gap-1 text-sm font-semibold text-gold-dark hover:text-navy">
              Manage <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-px bg-hairline">
            <div className="bg-white p-5">
              <p className="text-xs text-muted-foreground">Published</p>
              <p className="mt-1 font-display text-3xl">{posts ? posts.filter((p) => p.status === "published").length : "–"}</p>
            </div>
            <div className="bg-white p-5">
              <p className="text-xs text-muted-foreground">Drafts</p>
              <p className="mt-1 font-display text-3xl">{posts ? posts.filter((p) => p.status === "draft").length : "–"}</p>
            </div>
          </div>
          <ul className="divide-y divide-hairline border-t border-hairline">
            {posts?.slice(0, 4).map((p) => (
              <li key={p.id}>
                <Link href={`/admin/blog/editor?id=${p.id}`} className="flex items-center gap-3 px-5 py-3 hover:bg-cream/60">
                  <FileText className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden />
                  <span className="min-w-0 flex-1 truncate text-sm">{p.title}</span>
                  <StatusPill status={p.status} />
                </Link>
              </li>
            ))}
            {posts && posts.length === 0 && <li className="px-5 py-6 text-center text-sm text-muted-foreground">No posts yet.</li>}
          </ul>
        </Card>
      </div>
    </AdminShell>
  )
}
