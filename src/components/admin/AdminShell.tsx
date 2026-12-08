"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ExternalLink, FileText, Inbox, LayoutDashboard, LogOut, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/leads", label: "Leads", icon: Inbox },
  { href: "/admin/blog", label: "Blog", icon: FileText },
]

/** Sidebar layout for every signed-in admin page. */
export function AdminShell({ title, actions, children }: { title: string; actions?: React.ReactNode; children: React.ReactNode }) {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)
  const [leaving, setLeaving] = React.useState(false)

  async function logout() {
    setLeaving(true)
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => null)
    window.location.href = "/admin/login"
  }

  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href))

  const nav = (
    <nav className="flex flex-1 flex-col gap-1 px-3" aria-label="Admin">
      {NAV.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          onClick={() => setOpen(false)}
          aria-current={isActive(href) ? "page" : undefined}
          className={cn(
            "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
            isActive(href) ? "bg-white/10 text-gold-light" : "text-white/70 hover:bg-white/5 hover:text-white"
          )}
        >
          <Icon className="h-4 w-4" aria-hidden />
          {label}
        </Link>
      ))}
      <div className="mt-auto flex flex-col gap-1 border-t border-white/10 pt-3 pb-4">
        <a href="/" target="_blank" rel="noopener" className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-white/70 hover:bg-white/5 hover:text-white">
          <ExternalLink className="h-4 w-4" aria-hidden /> View website
        </a>
        <button onClick={logout} disabled={leaving} className="flex items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm text-white/70 hover:bg-white/5 hover:text-white">
          <LogOut className="h-4 w-4" aria-hidden /> {leaving ? "Signing out..." : "Sign out"}
        </button>
      </div>
    </nav>
  )

  const brand = (
    <div className="px-6 pb-6 pt-7">
      <p className="display text-3xl text-white">Mike Fiddler</p>
      <p className="mt-1.5 text-xs text-white/55">Admin panel</p>
    </div>
  )

  return (
    <div className="min-h-screen bg-cream font-body text-navy [&_h2]:font-body [&_h3]:font-body">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col bg-navy lg:flex">
        {brand}
        {nav}
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button aria-label="Close menu" className="absolute inset-0 bg-navy-deep/60" onClick={() => setOpen(false)} />
          <aside className="relative flex h-full w-64 flex-col bg-navy">
            {brand}
            {nav}
          </aside>
        </div>
      )}

      <div className="lg:pl-60">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-hairline bg-cream/90 px-5 py-4 backdrop-blur md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button className="rounded-md border border-hairline p-2 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <h1 className="truncate font-body text-xl font-semibold tracking-tight md:text-2xl">{title}</h1>
          </div>
          <div className="flex shrink-0 items-center gap-2">{actions}</div>
        </header>
        <main className="px-5 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  )
}

/* Small shared building blocks for admin pages. */

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("rounded-lg border border-hairline bg-white", className)}>{children}</div>
}

export function AdminButton({
  variant = "primary",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "danger" | "gold" }) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-navy text-white hover:bg-navy-soft",
        variant === "gold" && "bg-gold text-navy hover:bg-gold-light",
        variant === "ghost" && "border border-hairline bg-white text-navy hover:border-navy/30",
        variant === "danger" && "border border-[#E8C4C0] bg-white text-[#B3261E] hover:bg-[#FDF2F1]",
        className
      )}
    />
  )
}

export const inputCls =
  "w-full rounded-md border border-hairline bg-white px-3 py-2 text-sm text-navy outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-gold-dark focus:ring-2 focus:ring-gold/20"

export function Label({ children, hint, htmlFor }: { children: React.ReactNode; hint?: React.ReactNode; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between gap-3 text-xs font-semibold text-navy">
      <span>{children}</span>
      {hint && <span className="font-normal text-muted-foreground">{hint}</span>}
    </label>
  )
}

export function StatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    new: "bg-gold/20 text-gold-dark",
    contacted: "bg-[#E3ECFA] text-[#2B4C8C]",
    closed: "bg-[#E6F2EA] text-[#2E6B45]",
    published: "bg-[#E6F2EA] text-[#2E6B45]",
    draft: "bg-stone-dark text-muted-foreground",
  }
  return <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize", map[status] ?? "bg-stone-dark")}>{status}</span>
}
