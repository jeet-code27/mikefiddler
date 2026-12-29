"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ChevronLeft, ChevronRight, Download, Search } from "lucide-react"
import { AdminButton, AdminShell, Card, StatusPill, inputCls } from "./AdminShell"
import { adminFetch, fmtDate } from "./api"
import { cn } from "@/lib/utils"
import { leadType, type LeadType } from "./lead-types"

export type Lead = {
  id: string
  type: LeadType
  name: string
  email: string
  phone: string
  details: [string, string][]
  status: "new" | "contacted" | "closed"
  notes: string
  mail: { customer: boolean; admin: boolean } | null
  bookedAt: string | null
  createdAt: string
}

type ListResponse = { items: Lead[]; total: number; page: number; pages: number }

export function LeadsManager() {
  const router = useRouter()
  const params = useSearchParams()
  const type = params.get("type") ?? ""
  const status = params.get("status") ?? ""
  const page = Number(params.get("page")) || 1
  const openId = params.get("id")
  const [q, setQ] = React.useState(params.get("q") ?? "")
  const [data, setData] = React.useState<ListResponse | null>(null)
  const [error, setError] = React.useState<string | null>(null)

  const setParam = React.useCallback(
    (changes: Record<string, string | null>) => {
      const next = new URLSearchParams(params.toString())
      for (const [k, v] of Object.entries(changes)) (v ? next.set(k, v) : next.delete(k))
      if (!("page" in changes)) next.delete("page")
      router.replace(`/admin/leads${next.size ? `?${next}` : ""}`, { scroll: false })
    },
    [params, router]
  )

  const query = React.useMemo(() => {
    const s = new URLSearchParams()
    if (type) s.set("type", type)
    if (status) s.set("status", status)
    if (params.get("q")) s.set("q", params.get("q")!)
    if (page > 1) s.set("page", String(page))
    return s.toString()
  }, [type, status, page, params])

  React.useEffect(() => {
    let active = true
    adminFetch<ListResponse>(`/api/admin/leads?${query}`).then((r) => {
      if (!active) return
      if (r.data) {
        setData(r.data)
        setError(null)
      } else setError(r.error!)
    })
    return () => {
      active = false
    }
  }, [query])

  // Old links (?id=...) now open the lead's own page.
  React.useEffect(() => {
    if (openId) router.replace(`/admin/leads/${openId}`)
  }, [openId, router])

  // Debounced search box.
  React.useEffect(() => {
    const t = window.setTimeout(() => {
      if ((params.get("q") ?? "") !== q.trim()) setParam({ q: q.trim() || null })
    }, 350)
    return () => window.clearTimeout(t)
  }, [q, params, setParam])

  const tabs = [
    { v: "", label: "All" },
    { v: "free-consult", label: "Meta ads" },
    { v: "friday-call", label: "Friday call" },
    { v: "business-plan", label: "Business plan" },
  ]

  return (
    <AdminShell
      title="Leads"
      actions={
        <a href={`/api/admin/leads?${query}${query ? "&" : ""}format=csv`} className="inline-flex items-center gap-2 rounded-md border border-hairline bg-white px-4 py-2 text-sm font-semibold hover:border-navy/30">
          <Download className="h-4 w-4" aria-hidden /> <span className="hidden sm:inline">Export CSV</span>
        </a>
      }
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex overflow-x-auto rounded-md border border-hairline bg-white p-1">
          {tabs.map((t) => (
            <button
              key={t.label}
              onClick={() => setParam({ type: t.v || null })}
              className={cn("whitespace-nowrap rounded px-3 py-1.5 text-sm font-semibold sm:px-4", type === t.v ? "bg-navy text-white" : "text-muted-foreground hover:text-navy")}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <div className="relative flex-1 lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email or mobile" className={cn(inputCls, "pl-9")} aria-label="Search leads" />
          </div>
          <select value={status} onChange={(e) => setParam({ status: e.target.value || null })} className={cn(inputCls, "w-36")} aria-label="Filter by status">
            <option value="">Any status</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      {error && <Card className="mt-4 border-[#E8C4C0] bg-[#FDF2F1] p-4 text-sm text-[#B3261E]">{error}</Card>}

      <Card className="mt-4 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-hairline bg-cream/60 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-semibold">Name</th>
                <th className="px-5 py-3 font-semibold">Type</th>
                <th className="px-5 py-3 font-semibold">Mobile</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Received</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {!data && !error && (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center text-muted-foreground">
                    Loading...
                  </td>
                </tr>
              )}
              {data?.items.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center text-muted-foreground">
                    No leads match these filters.
                  </td>
                </tr>
              )}
              {data?.items.map((l) => (
                <tr
                  key={l.id}
                  onClick={() => router.push(`/admin/leads/${l.id}`)}
                  onKeyDown={(e) => e.key === "Enter" && router.push(`/admin/leads/${l.id}`)}
                  tabIndex={0}
                  className={cn("cursor-pointer hover:bg-cream/60 focus-visible:bg-cream/60 focus-visible:outline-none", l.status === "new" && "font-semibold")}
                >
                  <td className="px-5 py-3.5">
                    <span className="block">{l.name}</span>
                    <span className="block text-xs font-normal text-muted-foreground">{l.email}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-normal">
                      {React.createElement(leadType(l.type).icon, { className: "h-3.5 w-3.5 text-gold-dark" })}
                      {leadType(l.type).short}
                    </span>
                    {l.type === "free-consult" && (
                      <span className={cn("mt-0.5 block text-xs font-normal", l.bookedAt ? "text-[#2E6B45]" : "text-muted-foreground")}>{l.bookedAt ? "Call booked" : "Not booked yet"}</span>
                    )}
                  </td>
                  <td className="max-w-xs truncate px-5 py-3.5 font-normal text-muted-foreground">{l.phone || "–"}</td>
                  <td className="px-5 py-3.5">
                    <StatusPill status={l.status} />
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-xs font-normal text-muted-foreground">{fmtDate(l.createdAt, true)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {data && data.pages > 1 && (
          <div className="flex items-center justify-between border-t border-hairline px-5 py-3 text-sm">
            <span className="text-muted-foreground">
              Page {data.page} of {data.pages} · {data.total} leads
            </span>
            <div className="flex gap-2">
              <AdminButton variant="ghost" disabled={page <= 1} onClick={() => setParam({ page: String(page - 1) })} aria-label="Previous page">
                <ChevronLeft className="h-4 w-4" />
              </AdminButton>
              <AdminButton variant="ghost" disabled={page >= data.pages} onClick={() => setParam({ page: String(page + 1) })} aria-label="Next page">
                <ChevronRight className="h-4 w-4" />
              </AdminButton>
            </div>
          </div>
        )}
      </Card>

    </AdminShell>
  )
}
