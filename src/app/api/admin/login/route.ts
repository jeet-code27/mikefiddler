import { checkCredentials, createSession } from "@/lib/server/auth"
import { hasDatabase } from "@/lib/server/db"
import { clientKey, rateLimit } from "@/lib/server/rate-limit"

export async function POST(req: Request) {
  const origin = req.headers.get("origin")
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host")
  if (!origin || !host || new URL(origin).host !== host) return Response.json({ error: "Bad origin" }, { status: 403 })

  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD || !process.env.JWT_SECRET) {
    return Response.json({ error: "Admin login is not set up. Add ADMIN_EMAIL, ADMIN_PASSWORD and JWT_SECRET to the environment." }, { status: 503 })
  }

  // Five tries per 15 minutes per visitor slows down password guessing.
  if (hasDatabase() && !(await rateLimit("login", clientKey(req), 5, 15 * 60))) {
    return Response.json({ error: "Too many attempts. Try again in 15 minutes." }, { status: 429 })
  }

  const body = await req.json().catch(() => ({}))
  const email = typeof body.email === "string" ? body.email.slice(0, 200) : ""
  const password = typeof body.password === "string" ? body.password.slice(0, 200) : ""

  if (!checkCredentials(email, password)) {
    await new Promise((r) => setTimeout(r, 400))
    return Response.json({ error: "Wrong email or password." }, { status: 401 })
  }

  await createSession(email.trim().toLowerCase())
  return Response.json({ ok: true })
}
