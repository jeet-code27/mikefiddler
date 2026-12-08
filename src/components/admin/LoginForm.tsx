"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import { Eye, EyeOff, Lock } from "lucide-react"

export function LoginForm() {
  const params = useSearchParams()
  const [error, setError] = React.useState<string | null>(null)
  const [busy, setBusy] = React.useState(false)
  const [show, setShow] = React.useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    setBusy(true)
    setError(null)
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: d.get("email"), password: d.get("password") }),
    }).catch(() => null)
    if (res?.ok) {
      // Only follow redirects inside the admin area.
      const next = params.get("next")
      window.location.href = next && next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin"
      return
    }
    const data = await res?.json().catch(() => null)
    setError(data?.error ?? "Couldn't sign in. Please try again.")
    setBusy(false)
  }

  const field =
    "w-full rounded-md border border-white/15 bg-white/5 px-4 py-3 text-white outline-none transition-colors placeholder:text-white/30 focus:border-gold focus:bg-white/10"

  return (
    <form onSubmit={onSubmit} className="mt-10 flex flex-col gap-5 rounded-xl border border-white/10 bg-navy-deep/60 p-7 shadow-2xl backdrop-blur">
      <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
        Email
        <input name="email" type="email" required autoComplete="username" className={field} />
      </label>
      <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
        Password
        <span className="relative">
          <input name="password" type={show ? "text" : "password"} required autoComplete="current-password" className={`${field} pr-14`} />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            className="absolute right-1.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md text-gold-light transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label={show ? "Hide password" : "Show password"}
            aria-pressed={show}
            title={show ? "Hide password" : "Show password"}
          >
            {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </span>
      </label>
      <p aria-live="polite" className="min-h-5 text-sm text-[#FF9C8F]">
        {error}
      </p>
      <button
        type="submit"
        disabled={busy}
        className="flex items-center justify-center gap-2 rounded-md bg-gold py-3 text-sm font-semibold uppercase tracking-[0.2em] text-navy transition-colors hover:bg-gold-light disabled:opacity-60"
      >
        <Lock className="h-4 w-4" aria-hidden />
        {busy ? "Signing in..." : "Sign in"}
      </button>
    </form>
  )
}
