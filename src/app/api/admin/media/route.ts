import { Binary } from "mongodb"
import { requireAdmin } from "@/lib/server/auth"
import { getDb } from "@/lib/server/db"

const MAX_BYTES = 4 * 1024 * 1024

/** Works out the image type from the file's first bytes rather than trusting its name. */
function sniff(b: Uint8Array): string | null {
  const ascii = (from: number, to: number) => String.fromCharCode(...b.slice(from, to))
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg"
  if (b[0] === 0x89 && ascii(1, 4) === "PNG") return "image/png"
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "image/webp"
  if (ascii(0, 4) === "GIF8") return "image/gif"
  if (ascii(4, 8) === "ftyp" && /avif|avis/.test(ascii(8, 12))) return "image/avif"
  return null
}

/** Upload an image (featured image or inline) and get back its public URL. */
export async function POST(req: Request) {
  const admin = await requireAdmin(req)
  if (admin instanceof Response) return admin

  const form = await req.formData().catch(() => null)
  const file = form?.get("file")
  if (!(file instanceof File)) return Response.json({ error: "No file received." }, { status: 400 })
  if (file.size > MAX_BYTES) return Response.json({ error: "Image is larger than 4 MB. Please compress it first." }, { status: 413 })

  const bytes = new Uint8Array(await file.arrayBuffer())
  const contentType = sniff(bytes)
  if (!contentType) return Response.json({ error: "Only JPG, PNG, WebP, GIF or AVIF images are allowed." }, { status: 415 })

  const db = await getDb()
  const { insertedId } = await db.collection("media").insertOne({
    data: new Binary(bytes),
    contentType,
    size: bytes.length,
    filename: file.name.slice(0, 200),
    createdAt: new Date(),
  })
  return Response.json({ url: `/api/media/${insertedId.toHexString()}` })
}
