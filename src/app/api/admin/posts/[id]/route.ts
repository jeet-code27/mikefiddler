import { ObjectId } from "mongodb"
import { revalidateTag } from "next/cache"
import { requireAdmin } from "@/lib/server/auth"
import { getDb } from "@/lib/server/db"
import { parsePostInput, toAdminPost, toDocument } from "@/lib/server/posts"

const parseId = (id: string) => (ObjectId.isValid(id) ? new ObjectId(id) : null)

export async function GET(req: Request, ctx: RouteContext<"/api/admin/posts/[id]">) {
  const admin = await requireAdmin(req)
  if (admin instanceof Response) return admin
  const _id = parseId((await ctx.params).id)
  const doc = _id && (await (await getDb()).collection("posts").findOne({ _id }))
  if (!doc) return Response.json({ error: "Not found" }, { status: 404 })
  return Response.json({ post: toAdminPost(doc) })
}

export async function PUT(req: Request, ctx: RouteContext<"/api/admin/posts/[id]">) {
  const admin = await requireAdmin(req)
  if (admin instanceof Response) return admin
  const _id = parseId((await ctx.params).id)
  if (!_id) return Response.json({ error: "Not found" }, { status: 404 })

  const body = await req.json().catch(() => null)
  if (!body) return Response.json({ error: "Invalid request." }, { status: 400 })
  const parsed = parsePostInput(body)
  if ("error" in parsed) return Response.json({ error: parsed.error }, { status: 400 })

  const col = (await getDb()).collection("posts")
  const existing = await col.findOne({ _id })
  if (!existing) return Response.json({ error: "Not found" }, { status: 404 })
  if (await col.findOne({ slug: parsed.post.slug, _id: { $ne: _id } }, { projection: { _id: 1 } })) {
    return Response.json({ error: "Another post already uses this URL slug." }, { status: 409 })
  }

  const doc = toDocument(parsed.post, existing)
  await col.updateOne({ _id }, { $set: doc })
  revalidateTag("posts", { expire: 0 })
  return Response.json({ post: toAdminPost({ ...existing, ...doc }) })
}

export async function DELETE(req: Request, ctx: RouteContext<"/api/admin/posts/[id]">) {
  const admin = await requireAdmin(req)
  if (admin instanceof Response) return admin
  const _id = parseId((await ctx.params).id)
  if (!_id) return Response.json({ error: "Not found" }, { status: 404 })
  await (await getDb()).collection("posts").deleteOne({ _id })
  revalidateTag("posts", { expire: 0 })
  return Response.json({ ok: true })
}
