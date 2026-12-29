import { after } from "next/server"
import { getDb, hasDatabase } from "@/lib/server/db"
import { clientKey, rateLimit } from "@/lib/server/rate-limit"
import { sendLeadEmails, type LeadType } from "@/lib/server/mailer"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TYPES = new Set<LeadType>(["business-plan", "friday-call", "free-consult"])

// Ad tags kept on landing page leads, with the names shown in the admin panel.
const UTM_LABELS: [string, string][] = [
  ["utm_source", "Ad source"],
  ["utm_campaign", "Campaign"],
  ["utm_content", "Ad"],
  ["utm_term", "Ad term"],
]

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "")

/** Public endpoint for the business plan, Friday call and ad landing page forms. Saves the lead, then emails the agent and Mike. */
export async function POST(req: Request) {
  if (!hasDatabase()) {
    return Response.json({ error: "The form isn't connected yet. Please email mike@mikefiddler.com." }, { status: 503 })
  }

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 })
  }

  // Honeypot: real visitors never see or fill this field, bots usually do.
  if (str(body.website, 200)) return Response.json({ ok: true })

  const type = str(body.list, 30) as LeadType
  const firstName = str(body.firstName, 60)
  const lastName = str(body.lastName, 60)
  const email = str(body.email, 200).toLowerCase()
  const phone = str(body.mobile, 40)

  if (!TYPES.has(type) || !firstName || !EMAIL_RE.test(email)) {
    return Response.json({ error: "First name and a valid email are required" }, { status: 400 })
  }

  if (type === "free-consult" && phone.replace(/\D/g, "").length < 7) {
    return Response.json({ error: "Please enter a mobile number Mike can reach you on." }, { status: 400 })
  }

  if (!(await rateLimit("lead", clientKey(req), 6, 15 * 60))) {
    return Response.json({ error: "Too many sign-ups in a short time. Please try again later." }, { status: 429 })
  }

  const name = [firstName, lastName].filter(Boolean).join(" ")
  const utm = (typeof body.utm === "object" && body.utm ? body.utm : {}) as Record<string, unknown>
  const details =
    type === "free-consult"
      ? UTM_LABELS.map(([key, label]): [string, string] => [label, str(utm[key], 150)]).filter(([, value]) => value)
      : []
  // Lets the landing page report the finished Calendly booking for this lead only.
  const bookingToken = type === "free-consult" ? crypto.randomUUID() : undefined
  const db = await getDb()
  const now = new Date()
  const { insertedId } = await db.collection("leads").insertOne({
    type,
    name,
    email,
    phone,
    details,
    ...(bookingToken ? { bookingToken, bookedAt: null } : {}),
    status: "new",
    notes: "",
    source: str(req.headers.get("referer"), 300),
    userAgent: str(req.headers.get("user-agent"), 300),
    createdAt: now,
    updatedAt: now,
  })

  // Send the emails after responding, so the visitor isn't kept waiting on SMTP.
  after(async () => {
    const mail = await sendLeadEmails({ id: insertedId.toHexString(), type, name, email, phone, fields: details })
    await db.collection("leads").updateOne({ _id: insertedId }, { $set: { mail } })
  })

  return Response.json({ ok: true, bookingToken })
}
