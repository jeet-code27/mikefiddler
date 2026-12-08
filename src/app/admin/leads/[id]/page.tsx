import type { Metadata } from "next"
import { Suspense } from "react"
import { LeadDetail } from "@/components/admin/LeadDetail"

export const metadata: Metadata = { title: "Lead" }

export default function LeadPage() {
  return (
    <Suspense>
      <LeadDetail />
    </Suspense>
  )
}
