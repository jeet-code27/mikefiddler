import "server-only"
import { createHash, timingSafeEqual } from "node:crypto"
import { cookies } from "next/headers"
import { SignJWT, jwtVerify } from "jose"

export const SESSION_COOKIE = "mf_admin"
const SESSION_HOURS = 8
const ISSUER = "mike-fiddler-admin"

function secret() {
  const s = process.env.JWT_SECRET
  if (!s || s.length < 32) throw new Error("JWT_SECRET must be set and at least 32 characters long")
  return new TextEncoder().encode(s)
}

/** Compares two strings in constant time so the login can't leak how much of a password matched. */
function safeEqual(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest()
  const hb = createHash("sha256").update(b).digest()
  return timingSafeEqual(ha, hb)
}

export function checkCredentials(email: string, password: string) {
  const adminEmail = process.env.ADMIN_EMAIL
  const adminPassword = process.env.ADMIN_PASSWORD
  if (!adminEmail || !adminPassword) throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set")
  // Evaluate both so a wrong email and a wrong password take the same time.
  const emailOk = safeEqual(email.trim().toLowerCase(), adminEmail.trim().toLowerCase())
  const passOk = safeEqual(password, adminPassword)
  return emailOk && passOk
}

export async function createSession(email: string) {
  const token = await new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(email)
    .setIssuer(ISSUER)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_HOURS}h`)
    .sign(secret())
  const jar = await cookies()
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_HOURS * 60 * 60,
  })
}

export async function destroySession() {
  const jar = await cookies()
  jar.delete(SESSION_COOKIE)
}

export async function verifyToken(token: string | undefined) {
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, secret(), { issuer: ISSUER, algorithms: ["HS256"] })
    return payload.role === "admin" && payload.sub ? { email: payload.sub } : null
  } catch {
    return null
  }
}

/**
 * Guard for every admin Route Handler. Checks the session cookie and, for
 * requests that change data, that the request came from this site (CSRF).
 * Returns a Response to send back when the caller is not allowed.
 */
export async function requireAdmin(req: Request): Promise<{ email: string } | Response> {
  if (req.method !== "GET" && req.method !== "HEAD") {
    const origin = req.headers.get("origin")
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host")
    if (!origin || !host || new URL(origin).host !== host) {
      return Response.json({ error: "Bad origin" }, { status: 403 })
    }
  }
  const jar = await cookies()
  const admin = await verifyToken(jar.get(SESSION_COOKIE)?.value)
  if (!admin) return Response.json({ error: "Not signed in" }, { status: 401 })
  if (!process.env.MONGODB_URI) {
    return Response.json({ error: "The database isn’t connected yet. Add MONGODB_URI to the environment." }, { status: 503 })
  }
  return admin
}
