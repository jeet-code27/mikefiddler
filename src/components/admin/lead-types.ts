import { FileText, Video, type LucideIcon } from "lucide-react"

export type LeadType = "friday-call" | "business-plan"

/** How each website form shows up in the admin panel. */
export const LEAD_TYPES: Record<LeadType, { label: string; short: string; form: string; icon: LucideIcon; emailSubject: string }> = {
  "friday-call": {
    label: "Friday call sign-up",
    short: "Friday call",
    form: "Friday call form",
    icon: Video,
    emailSubject: "Your seat on Friday's coaching call",
  },
  "business-plan": {
    label: "Business plan request",
    short: "Business plan",
    form: "business plan form",
    icon: FileText,
    emailSubject: "Your business plan",
  },
}

export const leadType = (t: string) => LEAD_TYPES[t as LeadType] ?? LEAD_TYPES["friday-call"]
