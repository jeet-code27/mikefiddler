import { ObjectId, type Document } from "mongodb"
import { requireAdmin } from "@/lib/server/auth"
import { getDb } from "@/lib/server/db"

const STATUSES = ["new", "contacted", "closed"]

function parseId(id: string) {
  return ObjectId.isValid(id) ? new ObjectId(id) : null
}

function toLead(d: Document) {
  return {
    id: String(d._id),
    type: d.type,
    name: d.name,
    email: d.email,
    phone: d.phone,
    details: d.details ?? [],
    status: d.status,
    notes: d.notes ?? "",
    mail: d.mail ?? null,
    bookedAt: d.bookedAt ?? null,
    source: d.source ?? "",
    history: (d.history ?? []).map((h: Document) => ({ ...h, at: new Date(h.at).toISOString() })),
    createdAt: d.createdAt,
    updatedAt: d.updatedAt ?? d.createdAt,
  }
}

/** One lead, plus the ids of the newer and older leads for prev/next buttons. */
export async function GET(req: Request, ctx: RouteContext<"/api/admin/leads/[id]">) {
  const admin = await requireAdmin(req)
  if (admin instanceof Response) return admin
  const _id = parseId((await ctx.params).id)
  const col = (await getDb()).collection("leads")
  const d = _id && (await col.findOne({ _id }))
  if (!d) return Response.json({ error: "Not found" }, { status: 404 })

  const [newer, older] = await Promise.all([
    col.find({ createdAt: { $gt: d.createdAt } }, { projection: { _id: 1 } }).sort({ createdAt: 1 }).limit(1).next(),
    col.find({ createdAt: { $lt: d.createdAt } }, { projection: { _id: 1 } }).sort({ createdAt: -1 }).limit(1).next(),
  ])
  return Response.json({
    lead: toLead(d),
    newerId: newer ? String(newer._id) : null,
    olderId: older ? String(older._id) : null,
  })
}

/** Update a lead's status or private notes; each change is added to its activity history. */
export async function PATCH(req: Request, ctx: RouteContext<"/api/admin/leads/[id]">) {
  const admin = await requireAdmin(req)
  if (admin instanceof Response) return admin
  const _id = parseId((await ctx.params).id)
  if (!_id) return Response.json({ error: "Not found" }, { status: 404 })

  const col = (await getDb()).collection("leads")
  const existing = await col.findOne({ _id }, { projection: { status: 1, notes: 1 } })
  if (!existing) return Response.json({ error: "Not found" }, { status: 404 })

  const body = await req.json().catch(() => ({}))
  const now = new Date()
  const $set: Record<string, unknown> = { updatedAt: now }
  const events: Record<string, unknown>[] = []
  if (typeof body.status === "string" && STATUSES.includes(body.status) && body.status !== existing.status) {
    $set.status = body.status
    events.push({ at: now, kind: "status", from: existing.status, to: body.status })
  }
  if (typeof body.notes === "string" && body.notes.slice(0, 5000) !== (existing.notes ?? "")) {
    $set.notes = body.notes.slice(0, 5000)
    events.push({ at: now, kind: "note" })
  }

  const update: Document = { $set }
  if (events.length) update.$push = { history: { $each: events, $slice: -100 } }
  await col.updateOne({ _id }, update)
  const d = await col.findOne({ _id })
  return Response.json({ lead: d ? toLead(d) : null })
}

export async function DELETE(req: Request, ctx: RouteContext<"/api/admin/leads/[id]">) {
  const admin = await requireAdmin(req)
  if (admin instanceof Response) return admin
  const _id = parseId((await ctx.params).id)
  if (!_id) return Response.json({ error: "Not found" }, { status: 404 })
  await (await getDb()).collection("leads").deleteOne({ _id })
  return Response.json({ ok: true })
}
