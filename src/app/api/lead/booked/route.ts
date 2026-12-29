import { getDb, hasDatabase } from "@/lib/server/db"
import { clientKey, rateLimit } from "@/lib/server/rate-limit"

const TOKEN_RE = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/

/**
 * Called by the ad landing page when Calendly reports a finished booking. The one-time token was handed out by
 * /api/lead, so a visitor can only mark their own lead. It is a hint for Mike; Calendly holds the real booking.
 */
export async function POST(req: Request) {
  if (!hasDatabase()) return Response.json({ error: "Not available" }, { status: 503 })
  const body = await req.json().catch(() => null)
  const token = body?.token
  if (typeof token !== "string" || !TOKEN_RE.test(token)) return Response.json({ error: "Invalid request" }, { status: 400 })
  if (!(await rateLimit("lead-booked", clientKey(req), 12, 15 * 60))) {
    return Response.json({ error: "Too many requests" }, { status: 429 })
  }

  const now = new Date()
  await (await getDb()).collection("leads").updateOne(
    { bookingToken: token, bookedAt: null },
    { $set: { bookedAt: now, updatedAt: now }, $push: { history: { at: now, kind: "booked" } } } as object
  )
  return Response.json({ ok: true })
}
