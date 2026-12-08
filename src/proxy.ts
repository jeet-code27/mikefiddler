import { NextResponse, type NextRequest } from "next/server"
import { jwtVerify } from "jose"

/**
 * First line of defence for the admin area: no valid session cookie means a
 * redirect to the login page (or a 401 for the admin API). Every admin Route
 * Handler checks the session again itself, so this is not the only guard.
 */
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (pathname === "/admin/login" || pathname === "/api/admin/login") return withSecurityHeaders(NextResponse.next())

  const ok = await hasValidSession(req)
  if (ok) return withSecurityHeaders(NextResponse.next())

  if (pathname.startsWith("/api/")) return Response.json({ error: "Not signed in" }, { status: 401 })
  const url = req.nextUrl.clone()
  url.pathname = "/admin/login"
  url.search = pathname === "/admin" ? "" : `?next=${encodeURIComponent(pathname + req.nextUrl.search)}`
  return NextResponse.redirect(url)
}

async function hasValidSession(req: NextRequest) {
  const token = req.cookies.get("mf_admin")?.value
  const secret = process.env.JWT_SECRET
  if (!token || !secret || secret.length < 32) return false
  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(secret), {
      issuer: "mike-fiddler-admin",
      algorithms: ["HS256"],
    })
    return payload.role === "admin"
  } catch {
    return false
  }
}

function withSecurityHeaders(res: NextResponse) {
  res.headers.set("X-Frame-Options", "DENY")
  res.headers.set("X-Content-Type-Options", "nosniff")
  res.headers.set("Referrer-Policy", "same-origin")
  res.headers.set("X-Robots-Tag", "noindex, nofollow")
  res.headers.set("Cache-Control", "no-store")
  return res
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
}
