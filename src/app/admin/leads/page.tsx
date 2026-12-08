import type { Metadata } from "next"
import { Suspense } from "react"
import { LeadsManager } from "@/components/admin/LeadsManager"

export const metadata: Metadata = { title: "Leads" }

export default function LeadsPage() {
  return (
    <Suspense>
      <LeadsManager />
    </Suspense>
  )
}
