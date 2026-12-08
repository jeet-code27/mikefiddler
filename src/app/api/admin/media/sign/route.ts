import { createHash } from "node:crypto"
import { requireAdmin } from "@/lib/server/auth"

const FOLDER = `${process.env.CLOUDINARY_FOLDER || "mike-fiddler"}/blog`
const FORMATS = "jpg,jpeg,png,webp,gif,avif"

/**
 * Signs a one-off Cloudinary upload so the browser can send the image straight
 * to Cloudinary. The API secret never leaves the server, and the signature only
 * allows image formats into the blog folder for the next hour.
 * Without Cloudinary settings it tells the editor to store images in MongoDB instead.
 */
export async function POST(req: Request) {
  const admin = await requireAdmin(req)
  if (admin instanceof Response) return admin

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME
  const apiKey = process.env.CLOUDINARY_API_KEY
  const apiSecret = process.env.CLOUDINARY_API_SECRET
  if (!cloudName || !apiKey || !apiSecret) return Response.json({ mode: "database" })

  const timestamp = Math.floor(Date.now() / 1000)
  // Cloudinary signs the parameters sorted by name, joined with "&", followed by the secret.
  const toSign = `allowed_formats=${FORMATS}&folder=${FOLDER}&timestamp=${timestamp}`
  const signature = createHash("sha1").update(toSign + apiSecret).digest("hex")

  return Response.json({
    mode: "cloudinary",
    uploadUrl: `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`,
    fields: { api_key: apiKey, timestamp: String(timestamp), folder: FOLDER, allowed_formats: FORMATS, signature },
  })
}
