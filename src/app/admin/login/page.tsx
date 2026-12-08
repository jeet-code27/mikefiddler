import type { Metadata } from "next"
import { Suspense } from "react"
import { LoginForm } from "@/components/admin/LoginForm"

export const metadata: Metadata = { title: "Sign in" }

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy px-5 py-16">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgb(0_155_193/0.32),transparent_60%)]" />
      <div aria-hidden className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full border border-gold/40" />
      <div aria-hidden className="absolute -bottom-60 -left-48 h-[30rem] w-[30rem] rounded-full border border-gold/25" />
      <div className="relative w-full max-w-sm">
        <p className="display text-center text-5xl text-white">Mike Fiddler</p>
        <p className="mt-2 text-center text-sm text-white/55">Admin panel</p>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  )
}
