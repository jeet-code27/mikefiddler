import type { Filter, Document } from "mongodb"
import { requireAdmin } from "@/lib/server/auth"
import { getDb } from "@/lib/server/db"

const TYPES = ["friday-call", "business-plan", "free-consult"]
const STATUSES = ["new", "contacted", "closed"]
const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

function buildFilter(url: URL) {
  const filter: Filter<Document> = {}
  const type = url.searchParams.get("type")
  const status = url.searchParams.get("status")
  const q = url.searchParams.get("q")?.trim().slice(0, 100)
  if (type && TYPES.includes(type)) filter.type = type
  if (status && STATUSES.includes(status)) filter.status = status
  if (q) {
    const re = { $regex: escapeRegex(q), $options: "i" }
    filter.$or = [{ name: re }, { email: re }, { phone: re }, { details: { $elemMatch: { $elemMatch: re } } }]
  }
  return filter
}

const toLead = (d: Document) => ({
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
  createdAt: d.createdAt,
})

/** GET /api/admin/leads?type=&status=&q=&page=  ·  add &format=csv to download. */
export async function GET(req: Request) {
  const admin = await requireAdmin(req)
  if (admin instanceof Response) return admin

  const url = new URL(req.url)
  const db = await getDb()
  const col = db.collection("leads")
  const filter = buildFilter(url)

  if (url.searchParams.get("format") === "csv") {
    const docs = await col.find(filter).sort({ createdAt: -1 }).limit(5000).toArray()
    // Prefix cells that start with = + - @ so spreadsheets don't run them as formulas.
    const cell = (v: unknown) => {
      let s = String(v ?? "")
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s
      return `"${s.replace(/"/g, '""')}"`
    }
    const lines = [["Date", "Type", "Status", "Name", "Email", "Phone", "Details", "Notes"].map(cell).join(",")]
    for (const d of docs) {
      const booking = d.type === "free-consult" ? [["Booking", d.bookedAt ? "Booked" : "Not booked"]] : []
      const details = [...booking, ...(d.details ?? [])].map(([k, v]) => `${k}: ${v}`).join(" | ")
      lines.push([new Date(d.createdAt).toISOString(), d.type, d.status, d.name, d.email, d.phone, details, d.notes].map(cell).join(","))
    }
    return new Response(lines.join("\r\n"), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="leads-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    })
  }

  const pageSize = 20
  const page = Math.max(1, Number(url.searchParams.get("page")) || 1)
  const [items, total, counts] = await Promise.all([
    col.find(filter).sort({ createdAt: -1 }).skip((page - 1) * pageSize).limit(pageSize).toArray(),
    col.countDocuments(filter),
    col.aggregate<{ _id: { type: string; status: string }; n: number }>([{ $group: { _id: { type: "$type", status: "$status" }, n: { $sum: 1 } } }]).toArray(),
  ])

  const stats = { total: 0, new: 0, friday: 0, plan: 0, ads: 0, last7: 0 }
  for (const c of counts) {
    stats.total += c.n
    if (c._id.status === "new") stats.new += c.n
    if (c._id.type === "friday-call") stats.friday += c.n
    if (c._id.type === "business-plan") stats.plan += c.n
    if (c._id.type === "free-consult") stats.ads += c.n
  }
  stats.last7 = await col.countDocuments({ createdAt: { $gte: new Date(Date.now() - 7 * 864e5) } })

  return Response.json({ items: items.map(toLead), total, page, pages: Math.max(1, Math.ceil(total / pageSize)), stats })
}
