import { ObjectId, type Binary } from "mongodb"
import { connection } from "next/server"
import { getDb } from "@/lib/server/db"

/** Serves an uploaded image. Files never change once uploaded, so browsers and the CDN can keep them for a year. */
export async function GET(_req: Request, ctx: RouteContext<"/api/media/[id]">) {
  await connection()
  const { id } = await ctx.params
  if (!ObjectId.isValid(id)) return new Response("Not found", { status: 404 })
  const doc = await (await getDb()).collection("media").findOne({ _id: new ObjectId(id) })
  if (!doc) return new Response("Not found", { status: 404 })
  const data = (doc.data as Binary).buffer
  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": doc.contentType,
      "Content-Length": String(data.length),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'",
    },
  })
}
