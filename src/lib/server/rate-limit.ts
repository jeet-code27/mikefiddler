import "server-only"
import { createHash } from "node:crypto"
import { getDb } from "./db"

/** The caller's IP, hashed so raw addresses are never stored. */
export function clientKey(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown"
  return createHash("sha256").update(ip + (process.env.JWT_SECRET ?? "")).digest("hex").slice(0, 32)
}

/**
 * Fixed-window limiter stored in MongoDB, so it works across serverless instances.
 * Returns true when the call is allowed.
 */
export async function rateLimit(bucket: string, key: string, limit: number, windowSeconds: number) {
  const db = await getDb()
  const now = Date.now()
  const windowStart = Math.floor(now / (windowSeconds * 1000))
  const id = `${bucket}:${key}:${windowStart}`
  const res = await db.collection<{ _id: string; count: number; expiresAt: Date }>("rate_limits").findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date((windowStart + 1) * windowSeconds * 1000) } },
    { upsert: true, returnDocument: "after" }
  )
  return (res?.count ?? 1) <= limit
}
