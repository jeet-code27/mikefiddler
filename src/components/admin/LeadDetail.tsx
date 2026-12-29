"use client"

import * as React from "react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import {
  ArrowLeft,
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Inbox,
  Loader2,
  Mail,
  MailCheck,
  MailX,
  MessageSquareText,
  PenLine,
  Phone,
  Trash2,
  type LucideIcon,
} from "lucide-react"
import { AdminButton, AdminShell, Card, StatusPill, inputCls } from "./AdminShell"
import { adminFetch, fmtDate } from "./api"
import { cn } from "@/lib/utils"
import { leadType, type LeadType } from "./lead-types"

type Status = "new" | "contacted" | "closed"
type LeadEvent = { at: string; kind: "status" | "note" | "booked"; from?: string; to?: string }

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
  bookedAt: string | null
  source: string
  history: LeadEvent[]
  createdAt: string
  updatedAt: string
}

type LeadResponse = { lead: FullLead; newerId: string | null; olderId: string | null }

const STATUS_LABEL: Record<Status, string> = { new: "New", contacted: "Contacted", closed: "Closed" }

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
  const page = lead.source.replace(/^https?:\/\/[^/]+/, "").replace(/[?#].*$/, "") || "/"

  return (
    <AdminShell title="Lead" actions={nav}>
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-4 lg:grid-cols-5">
        {/* Everything about the lead in one small card, so a single screenshot can be sent on. */}
        <Card className="overflow-hidden lg:col-span-3">
          <div className="flex items-center gap-3 bg-navy px-4 py-3.5 text-white sm:px-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold font-display text-lg text-navy">{initials(lead.name)}</span>
            <div className="min-w-0 flex-1">
              <h2 className="break-words text-xl font-semibold leading-tight tracking-tight">{lead.name}</h2>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-gold-light">
                <kind.icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
                {kind.label}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-white">
              <StatusPill status={lead.status} />
            </span>
          </div>

          <dl className="grid grid-cols-1 gap-px bg-hairline sm:grid-cols-2">
            <Fact label="Mobile" copy={lead.phone}>
              {lead.phone || "Not given"}
            </Fact>
            <Fact label="Email" copy={lead.email}>
              {lead.email}
            </Fact>
            <Fact label="Received">{fmtDate(lead.createdAt, true)}</Fact>
            {lead.type === "free-consult" ? (
              <Fact label="Calendly call">
                {lead.bookedAt ? <span className="text-[#2E6B45]">Yes, booked</span> : "Not booked yet"}
              </Fact>
            ) : (
              <Fact label="From page">{page}</Fact>
            )}
            {lead.details.map(([k, v]) => (
              <Fact key={k} label={k} wide={v.length > 60}>
                {v}
              </Fact>
            ))}
            {/* Fills the last cell when the count is odd, so the grid has no grey gap. */}
            {lead.details.filter(([, v]) => v.length <= 60).length % 2 === 1 && <div className="hidden bg-white sm:block" />}
          </dl>

          <div className="flex flex-wrap gap-2 border-t border-hairline p-3 sm:px-5">
            {lead.phone && <QuickAction href={`tel:${digits(lead.phone)}`} icon={Phone} label="Call" primary />}
            {lead.phone && <QuickAction href={`sms:${digits(lead.phone)}`} icon={MessageSquareText} label="Text" />}
            {lead.email && <QuickAction href={`mailto:${lead.email}?subject=${encodeURIComponent(kind.emailSubject)}`} icon={Mail} label="Email" />}
          </div>
        </Card>

        <div className="flex flex-col gap-4 lg:col-span-2">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">Status</h3>
              {busy && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1 rounded-md border border-hairline p-1" role="group" aria-label="Lead status">
              {(Object.keys(STATUS_LABEL) as Status[]).map((s) => {
                const on = lead.status === s
                return (
                  <button
                    key={s}
                    aria-pressed={on}
                    disabled={busy}
                    onClick={() => !on && patch({ status: s })}
                    className={cn("rounded px-2 py-2 text-sm font-semibold transition-colors", on ? "bg-navy text-white" : "text-muted-foreground hover:bg-cream hover:text-navy")}
                  >
                    {STATUS_LABEL[s]}
                  </button>
                )
              })}
            </div>
            <NotesForm key={lead.id} initial={lead.notes} onSave={(notes) => patch({ notes })} />
          </Card>

          <Timeline lead={lead} />

          <button onClick={remove} className="inline-flex items-center gap-1.5 self-start rounded-md px-2 py-1.5 text-xs font-semibold text-[#B3261E] hover:bg-[#FDF2F1]">
            <Trash2 className="h-3.5 w-3.5" aria-hidden /> Delete this lead
          </button>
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

function QuickAction({ href, icon: Icon, label, primary }: { href: string; icon: LucideIcon; label: string; primary?: boolean }) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-semibold transition-colors sm:flex-none sm:px-4",
        primary ? "bg-gold text-navy hover:bg-gold-light" : "border border-hairline text-navy hover:border-navy/30"
      )}
    >
      <Icon className="h-4 w-4" /> {label}
    </a>
  )
}

function Fact({ label, copy, wide, children }: { label: string; copy?: string; wide?: boolean; children: React.ReactNode }) {
  const [copied, setCopied] = React.useState(false)
  return (
    <div className={cn("flex items-center gap-2 bg-white px-4 py-3 sm:px-5", wide && "sm:col-span-2")}>
      <div className="min-w-0 flex-1">
        <dt className="text-xs text-muted-foreground">{label}</dt>
        <dd className="mt-0.5 whitespace-pre-line text-sm font-semibold [overflow-wrap:anywhere]">{children}</dd>
      </div>
      {copy && (
        <button
          onClick={async () => {
            await navigator.clipboard.writeText(copy).catch(() => null)
            setCopied(true)
            window.setTimeout(() => setCopied(false), 1500)
          }}
          className="shrink-0 rounded-md p-1.5 text-muted-foreground hover:bg-cream hover:text-navy"
          aria-label={`Copy ${label.toLowerCase()}`}
        >
          {copied ? <Check className="h-4 w-4 text-[#2E6B45]" /> : <Copy className="h-4 w-4" />}
        </button>
      )}
    </div>
  )
}

function NotesForm({ initial, onSave }: { initial: string; onSave: (notes: string) => Promise<boolean> }) {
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
    <div className="mt-4">
      <label htmlFor="lead-notes" className="text-sm font-semibold">
        Private notes
      </label>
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
        rows={2}
        placeholder="Called Tuesday. Wants help with expireds..."
        className={cn(inputCls, "mt-2")}
      />
      <div className="mt-2 flex items-center justify-between gap-3">
        <span className="text-xs text-muted-foreground">{justSaved ? <span className="text-[#2E6B45]">Saved</span> : dirty ? "Unsaved · Ctrl+S" : ""}</span>
        <AdminButton disabled={!dirty} onClick={save}>
          Save notes
        </AdminButton>
      </div>
    </div>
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
    if (h.kind === "booked") {
      items.push({ at: h.at, icon: CalendarCheck, text: "Booked a call on Calendly", tone: "gold" })
      continue
    }
    items.push(
      h.kind === "status"
        ? { at: h.at, icon: Check, text: <>Status changed from <StatusPill status={h.from ?? "new"} /> to <StatusPill status={h.to ?? "new"} /></> }
        : { at: h.at, icon: PenLine, text: "Private notes updated" }
    )
  }
  items.sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())

  return (
    <Card className="p-4">
      <h3 className="text-sm font-semibold">Activity</h3>
      <ol className="mt-2.5 flex max-h-52 flex-col gap-2.5 overflow-y-auto">
        {items.map((it, i) => (
          <li key={i} className="flex gap-2.5">
            <it.icon className={cn("mt-0.5 h-4 w-4 shrink-0", it.tone === "gold" ? "text-gold-dark" : it.tone === "red" ? "text-[#B3261E]" : "text-muted-foreground")} aria-hidden />
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-1 text-xs [overflow-wrap:anywhere]">{it.text}</p>
              <p className="text-[11px] text-muted-foreground">{fmtDate(it.at, true)}</p>
            </div>
          </li>
        ))}
      </ol>
    </Card>
  )
}
