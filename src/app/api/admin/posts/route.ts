import { revalidateTag } from "next/cache"
import { requireAdmin } from "@/lib/server/auth"
import { getDb } from "@/lib/server/db"
import { parsePostInput, toAdminPost, toDocument } from "@/lib/server/posts"

export async function GET(req: Request) {
  const admin = await requireAdmin(req)
  if (admin instanceof Response) return admin
  const db = await getDb()
  const docs = await db
    .collection("posts")
    .find({}, { projection: { content: 0, html: 0 } })
    .sort({ updatedAt: -1 })
    .limit(500)
    .toArray()
  return Response.json({ items: docs.map(toAdminPost) })
}

export async function POST(req: Request) {
  const admin = await requireAdmin(req)
  if (admin instanceof Response) return admin
  const body = await req.json().catch(() => null)
  if (!body) return Response.json({ error: "Invalid request." }, { status: 400 })

  const parsed = parsePostInput(body)
  if ("error" in parsed) return Response.json({ error: parsed.error }, { status: 400 })

  const db = await getDb()
  const col = db.collection("posts")
  if (await col.findOne({ slug: parsed.post.slug }, { projection: { _id: 1 } })) {
    return Response.json({ error: "Another post already uses this URL slug." }, { status: 409 })
  }
  const doc = { ...toDocument(parsed.post), createdAt: new Date() }
  const { insertedId } = await col.insertOne(doc)
  revalidateTag("posts", { expire: 0 })
  return Response.json({ post: toAdminPost({ ...doc, _id: insertedId }) })
}
