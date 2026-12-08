"use client"

/** Fetch wrapper for the admin API. Sends the user to the login page if the session has expired. */
export async function adminFetch<T = unknown>(url: string, init?: RequestInit): Promise<{ data?: T; error?: string }> {
  try {
    const res = await fetch(url, {
      ...init,
      headers: init?.body instanceof FormData ? init.headers : { "Content-Type": "application/json", ...init?.headers },
      cache: "no-store",
    })
    if (res.status === 401) {
      window.location.href = `/admin/login?next=${encodeURIComponent(window.location.pathname + window.location.search)}`
      return { error: "Your session has expired." }
    }
    const data = await res.json().catch(() => null)
    if (!res.ok) return { error: data?.error ?? `Request failed (${res.status})` }
    return { data: data as T }
  } catch {
    return { error: "Couldn't reach the server. Check your connection." }
  }
}

export const fmtDate = (iso: string | Date | null | undefined, withTime = false) =>
  iso
    ? new Date(iso).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}),
      })
    : "—"
