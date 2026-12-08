"use client"

import * as React from "react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import {
  ArrowLeft,
  CalendarClock,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Inbox,
  Loader2,
  Mail,
  MailCheck,
  MailX,
  MapPin,
  MessageSquareText,
  PenLine,
  Phone,
  Sparkles,
  Target,
  Trash2,
  type LucideIcon,
} from "lucide-react"
import { AdminButton, AdminShell, Card, StatusPill, inputCls } from "./AdminShell"
import { adminFetch, fmtDate } from "./api"
import { cn } from "@/lib/utils"
import { leadType, type LeadType } from "./lead-types"

type Status = "new" | "contacted" | "closed"
type LeadEvent = { at: string; kind: "status" | "note"; from?: string; to?: string }

type FullLead = {
  id: string
  type: LeadType
  name: string
  email: string
  phone: string
  details: [string, string][]
  status: Status
  notes: string
  mail: { customer: boolean; admin: boolean } | null
  source: string
  history: LeadEvent[]
  createdAt: string
  updatedAt: string
}

type LeadResponse = { lead: FullLead; newerId: string | null; olderId: string | null }

const STATUS_INFO: Record<Status, { label: string; hint: string }> = {
  new: { label: "New", hint: "Not contacted yet" },
  contacted: { label: "Contacted", hint: "In conversation" },
  closed: { label: "Closed", hint: "Done or not a fit" },
}

/** Icons for extra form answers, by label. The current forms send none, so this is for later fields. */
const DETAIL_ICONS: Record<string, LucideIcon> = {
  Timeline: CalendarClock,
  "Preferred contact": Phone,
  Goal: Target,
}

function ago(iso: string) {
  const s = Math.round((Date.now() - new Date(iso).getTime()) / 1000)
  if (s < 60) return "just now"
  const m = Math.round(s / 60)
  if (m < 60) return `${m} min ago`
  const h = Math.round(m / 60)
  if (h < 24) return `${h} hour${h === 1 ? "" : "s"} ago`
  const d = Math.round(h / 24)
  if (d < 30) return `${d} day${d === 1 ? "" : "s"} ago`
  return fmtDate(iso)
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("")

const digits = (p: string) => p.replace(/[^\d+]/g, "")

export function LeadDetail() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [data, setData] = React.useState<LeadResponse | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const [busy, setBusy] = React.useState(false)

  React.useEffect(() => {
    let active = true
    adminFetch<LeadResponse>(`/api/admin/leads/${id}`).then((r) => {
      if (!active) return
      if (r.data) setData(r.data)
      else setError(r.error!)
    })
    return () => {
      active = false
    }
  }, [id])

  async function patch(changes: Partial<Pick<FullLead, "status" | "notes">>) {
    setBusy(true)
    const r = await adminFetch<{ lead: FullLead }>(`/api/admin/leads/${id}`, { method: "PATCH", body: JSON.stringify(changes) })
    setBusy(false)
    if (!r.data?.lead) {
      alert(r.error ?? "Couldn't save.")
      return false
    }
    setData((d) => d && { ...d, lead: r.data!.lead })
    return true
  }

  async function remove() {
    if (!data || !confirm(`Delete the lead from ${data.lead.name}? This can't be undone.`)) return
    const r = await adminFetch(`/api/admin/leads/${id}`, { method: "DELETE" })
    if (r.error) return alert(r.error)
    router.push("/admin/leads")
  }

  // Arrow keys move between leads, unless you're typing.
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t.closest("input, textarea, select, [contenteditable]")) return
      if (e.key === "ArrowLeft" && data?.newerId) router.push(`/admin/leads/${data.newerId}`)
      if (e.key === "ArrowRight" && data?.olderId) router.push(`/admin/leads/${data.olderId}`)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [data, router])

  const nav = (
    <>
      <Link href="/admin/leads" className="hidden items-center gap-1 px-2 text-sm font-semibold text-muted-foreground hover:text-navy sm:inline-flex">
        <ArrowLeft className="h-4 w-4" /> All leads
      </Link>
      <div className="flex overflow-hidden rounded-md border border-hairline bg-white">
        <NavArrow href={data?.newerId} label="Newer lead" icon={ChevronLeft} />
        <span className="w-px bg-hairline" />
        <NavArrow href={data?.olderId} label="Older lead" icon={ChevronRight} />
      </div>
    </>
  )

  if (error) {
    return (
      <AdminShell title="Lead" actions={nav}>
        <Card className="mx-auto mt-10 max-w-md p-10 text-center">
          <Inbox className="mx-auto h-8 w-8 text-gold-dark" />
          <p className="mt-4 font-semibold">{error === "Not found" ? "This lead doesn't exist or was deleted." : error}</p>
          <Link href="/admin/leads" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-dark hover:text-navy">
            <ArrowLeft className="h-4 w-4" /> Back to leads
          </Link>
        </Card>
      </AdminShell>
    )
  }

  if (!data) {
    return (
      <AdminShell title="Lead" actions={nav}>
        <div className="flex items-center justify-center py-32 text-muted-foreground">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading lead...
        </div>
      </AdminShell>
    )
  }

  const lead = data.lead
  const kind = leadType(lead.type)
  const get = (label: string) => lead.details.find(([k]) => k === label)?.[1] ?? ""
  const address = get("Property")
  const message = get("Message")
  const ownerNotes = get("Notes")
  const highlights = lead.details.filter(([k]) => !["Property", "Message", "Notes"].includes(k))
  const emailSubject = kind.emailSubject

  return (
    <AdminShell title={lead.name} actions={nav}>
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        {/* Header */}
        <Card className="relative overflow-hidden border-navy bg-navy text-white">
          <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-gold/40" />
          <div aria-hidden className="absolute -right-10 top-24 h-40 w-40 rounded-full border border-gold/20" />
          <div className="relative flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div className="flex items-center gap-5">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gold font-display text-2xl text-navy">{initials(lead.name)}</span>
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-light">
                  <kind.icon className="h-3.5 w-3.5" />
                  {kind.label}
                </p>
                <h2 className="mt-1.5 truncate text-3xl font-semibold tracking-tight">{lead.name}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-white/60" title={fmtDate(lead.createdAt, true)}>
                  <Clock className="h-3.5 w-3.5" /> Received {ago(lead.createdAt)} · {fmtDate(lead.createdAt, true)}
                </p>
              </div>
            </div>
            <div className="grid auto-cols-fr grid-flow-col gap-2 md:flex md:flex-wrap">
              {lead.phone && <QuickAction href={`tel:${digits(lead.phone)}`} icon={Phone} label="Call" primary />}
              {lead.phone && <QuickAction href={`sms:${digits(lead.phone)}`} icon={MessageSquareText} label="Text" />}
              {lead.email && <QuickAction href={`mailto:${lead.email}?subject=${encodeURIComponent(emailSubject)}`} icon={Mail} label="Email" />}
              {address && <QuickAction href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} icon={MapPin} label="Map" external />}
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main column */}
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">
            {address && (
              <Card className="p-6 md:p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-dark">Property</p>
                <div className="mt-3 flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-dark" />
                  <p className="text-2xl font-semibold leading-snug">{address}</p>
                </div>
              </Card>
            )}

            {message && (
              <Card className="p-6 md:p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-dark">Message</p>
                <blockquote className="mt-4 border-l-2 border-gold pl-5 text-lg leading-relaxed whitespace-pre-line">{message}</blockquote>
              </Card>
            )}

            {highlights.length > 0 && (
              <Card className="p-6 md:p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-dark">Details</p>
                <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {highlights.map(([k, v]) => {
                    const Icon = DETAIL_ICONS[k] ?? Sparkles
                    return (
                      <div key={k} className="flex gap-3 rounded-lg border border-hairline bg-cream/40 p-4">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-gold-light">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <dt className="text-xs text-muted-foreground">{k}</dt>
                          <dd className="mt-0.5 break-words font-semibold">{v}</dd>
                        </div>
                      </div>
                    )
                  })}
                </dl>
              </Card>
            )}

            {ownerNotes && (
              <Card className="p-6 md:p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-dark">Notes from {lead.name.split(" ")[0]}</p>
                <p className="mt-3 leading-relaxed whitespace-pre-line">{ownerNotes}</p>
              </Card>
            )}

            <Timeline lead={lead} />
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-6">
            <Card className="p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Status</h3>
                {busy ? <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" /> : <StatusPill status={lead.status} />}
              </div>
              <div className="mt-4 flex flex-col gap-2" role="radiogroup" aria-label="Lead status">
                {(Object.keys(STATUS_INFO) as Status[]).map((s) => {
                  const on = lead.status === s
                  return (
                    <button
                      key={s}
                      role="radio"
                      aria-checked={on}
                      disabled={busy}
                      onClick={() => !on && patch({ status: s })}
                      className={cn(
                        "flex items-center gap-3 rounded-lg border px-4 py-3 text-left transition-colors",
                        on ? "border-navy bg-navy text-white" : "border-hairline hover:border-navy/30"
                      )}
                    >
                      <span className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-full border", on ? "border-gold bg-gold text-navy" : "border-hairline")}>
                        {on && <Check className="h-3 w-3" strokeWidth={3} />}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold">{STATUS_INFO[s].label}</span>
                        <span className={cn("block text-xs", on ? "text-white/60" : "text-muted-foreground")}>{STATUS_INFO[s].hint}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </Card>

            <NotesCard key={lead.id} initial={lead.notes} onSave={(notes) => patch({ notes })} />

            <Card className="p-5">
              <h3 className="font-semibold">Contact</h3>
              <ul className="mt-3 flex flex-col divide-y divide-hairline text-sm">
                <CopyRow icon={Phone} label="Phone" value={lead.phone} />
                <CopyRow icon={Mail} label="Email" value={lead.email} />
              </ul>
              {lead.source && (
                <p className="mt-4 break-all text-xs text-muted-foreground">
                  Sent from: <span className="text-navy">{lead.source.replace(/^https?:\/\/[^/]+/, "") || "/"}</span>
                </p>
              )}
            </Card>

            <Card className="border-[#F0D9D6] p-5">
              <h3 className="font-semibold">Delete lead</h3>
              <p className="mt-1 text-xs text-muted-foreground">Removes it from the panel for good.</p>
              <AdminButton variant="danger" className="mt-4 w-full" onClick={remove}>
                <Trash2 className="h-4 w-4" /> Delete
              </AdminButton>
            </Card>
          </div>
        </div>
      </div>
    </AdminShell>
  )
}

function NavArrow({ href, label, icon: Icon }: { href?: string | null; label: string; icon: LucideIcon }) {
  if (!href) {
    return (
      <span className="p-2 text-muted-foreground/40" aria-hidden>
        <Icon className="h-4 w-4" />
      </span>
    )
  }
  return (
    <Link href={`/admin/leads/${href}`} className="p-2 text-navy hover:bg-cream" aria-label={label} title={`${label} (${label.startsWith("Newer") ? "←" : "→"})`}>
      <Icon className="h-4 w-4" />
    </Link>
  )
}

function QuickAction({ href, icon: Icon, label, primary, external }: { href: string; icon: LucideIcon; label: string; primary?: boolean; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "inline-flex flex-col items-center justify-center gap-1 rounded-md px-3 py-2.5 text-xs font-semibold transition-colors sm:flex-row sm:gap-2 sm:px-4 sm:text-sm",
        primary ? "bg-gold text-navy hover:bg-gold-light" : "border border-white/20 text-white hover:bg-white/10"
      )}
    >
      <Icon className="h-4 w-4" /> {label}
    </a>
  )
}

function CopyRow({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  const [copied, setCopied] = React.useState(false)
  return (
    <li className="flex items-center gap-3 py-3">
      <Icon className="h-4 w-4 shrink-0 text-gold-dark" />
      <span className="min-w-0 flex-1">
        <span className="block text-xs text-muted-foreground">{label}</span>
        <span className={cn("block truncate", !value && "text-muted-foreground")}>{value || "Not given"}</span>
      </span>
      {value && (
        <button
          onClick={async () => {
            await navigator.clipboard.writeText(value).catch(() => null)
            setCopied(true)
            window.setTimeout(() => setCopied(false), 1500)
          }}
          className="rounded-md p-2 text-muted-foreground hover:bg-cream hover:text-navy"
          aria-label={`Copy ${label.toLowerCase()}`}
        >
          {copied ? <Check className="h-4 w-4 text-[#2E6B45]" /> : <Copy className="h-4 w-4" />}
        </button>
      )}
    </li>
  )
}

function NotesCard({ initial, onSave }: { initial: string; onSave: (notes: string) => Promise<boolean> }) {
  const [notes, setNotes] = React.useState(initial)
  const [savedText, setSavedText] = React.useState(initial)
  const [justSaved, setJustSaved] = React.useState(false)
  const dirty = notes !== savedText

  async function save() {
    if (!dirty) return
    if (await onSave(notes)) {
      setSavedText(notes)
      setJustSaved(true)
      window.setTimeout(() => setJustSaved(false), 2000)
    }
  }

  return (
    <Card className="p-5">
      <label htmlFor="lead-notes" className="font-semibold">
        Private notes
      </label>
      <p className="mt-1 text-xs text-muted-foreground">Only you see these.</p>
      <textarea
        id="lead-notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        onKeyDown={(e) => {
          if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
            e.preventDefault()
            save()
          }
        }}
        rows={6}
        placeholder="Called Tuesday. Wants to list in spring, needs a roof quote first..."
        className={cn(inputCls, "mt-3")}
      />
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="text-xs text-muted-foreground">{justSaved ? <span className="text-[#2E6B45]">Saved</span> : dirty ? "Unsaved · Ctrl+S" : ""}</span>
        <AdminButton disabled={!dirty} onClick={save}>
          Save notes
        </AdminButton>
      </div>
    </Card>
  )
}

function Timeline({ lead }: { lead: FullLead }) {
  type Item = { at: string; icon: LucideIcon; text: React.ReactNode; tone?: "gold" | "muted" | "red" }
  const items: Item[] = [{ at: lead.createdAt, icon: Inbox, text: <>Lead received from the {leadType(lead.type).form}</>, tone: "gold" }]
  if (lead.mail) {
    items.push({
      at: lead.createdAt,
      icon: lead.mail.admin ? MailCheck : MailX,
      text: lead.mail.admin ? "Notification email sent to you" : "Notification email could not be sent",
      tone: lead.mail.admin ? "muted" : "red",
    })
    if (lead.email) {
      items.push({
        at: lead.createdAt,
        icon: lead.mail.customer ? MailCheck : MailX,
        text: lead.mail.customer ? `Thank-you email sent to ${lead.email}` : "Thank-you email could not be sent",
        tone: lead.mail.customer ? "muted" : "red",
      })
    }
  }
  for (const h of lead.history) {
    items.push(
      h.kind === "status"
        ? { at: h.at, icon: Check, text: <>Status changed from <StatusPill status={h.from ?? "new"} /> to <StatusPill status={h.to ?? "new"} /></> }
        : { at: h.at, icon: PenLine, text: "Private notes updated" }
    )
  }
  items.sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())

  return (
    <Card className="p-6 md:p-7">
      <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-dark">Activity</p>
      <ol className="relative mt-5 flex flex-col gap-5 before:absolute before:bottom-2 before:left-[15px] before:top-2 before:w-px before:bg-hairline">
        {items.map((it, i) => (
          <li key={i} className="relative flex gap-4">
            <span
              className={cn(
                "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border bg-white",
                it.tone === "gold" ? "border-gold text-gold-dark" : it.tone === "red" ? "border-[#E8C4C0] text-[#B3261E]" : "border-hairline text-muted-foreground"
              )}
            >
              <it.icon className="h-4 w-4" />
            </span>
            <div className="pt-1">
              <p className="flex flex-wrap items-center gap-1.5 text-sm">{it.text}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{fmtDate(it.at, true)}</p>
            </div>
          </li>
        ))}
      </ol>
    </Card>
  )
}
