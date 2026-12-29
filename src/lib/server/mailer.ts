import "server-only"
import nodemailer, { type Transporter } from "nodemailer"
import { site } from "@/content/home"

const g = globalThis as unknown as { _mfMailer?: Transporter }

export function siteUrl() {
  return (process.env.SITE_URL || site.url).replace(/\/$/, "")
}

function transporter() {
  if (!g._mfMailer) {
    const port = Number(process.env.SMTP_PORT || 465)
    g._mfMailer = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
  }
  return g._mfMailer
}

export function hasMailer() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS)
}

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

// Brand colours from globals.css: night, gold, gold-deep, cloud, slate, teal-deep.
const C = { night: "#0c2431", gold: "#e8b54a", goldDeep: "#8f6716", cloud: "#f8f4ee", slate: "#45525f", line: "#e6ded2", teal: "#005f78" }

/** Branded wrapper shared by every email. Table layout so it renders in Outlook too. */
function layout(title: string, inner: string) {
  return `<!doctype html><html><body style="margin:0;background:${C.cloud};font-family:Helvetica,Arial,sans-serif;color:#0b1b2b">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.cloud};padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff">
<tr><td style="background:${C.night};padding:26px 36px;border-bottom:4px solid ${C.gold}">
<div style="font-family:Impact,'Arial Narrow',sans-serif;font-size:26px;letter-spacing:1px;color:#ffffff">MIKE FIDDLER</div>
<div style="font-size:12px;color:${C.gold};margin-top:4px">Real estate training &amp; coaching</div>
</td></tr>
<tr><td style="padding:36px">
<h1 style="margin:0 0 18px;font-size:22px;line-height:1.3;color:#0b1b2b">${esc(title)}</h1>
${inner}
</td></tr>
<tr><td style="background:${C.cloud};padding:20px 36px;font-size:12px;color:${C.slate};line-height:1.6">
${esc(site.name)} · ${esc(site.location)}<br>
<a href="${esc(site.phoneHref)}" style="color:${C.teal}">${esc(site.phone)}</a> · <a href="mailto:${esc(site.email)}" style="color:${C.teal}">${esc(site.email)}</a>
</td></tr></table></td></tr></table></body></html>`
}

function rows(fields: [string, unknown][]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${C.line};font-size:14px">${fields
    .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== "")
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 12px 10px 0;border-bottom:1px solid ${C.line};color:${C.slate};width:38%;vertical-align:top">${esc(k)}</td><td style="padding:10px 0;border-bottom:1px solid ${C.line};white-space:pre-line">${esc(v)}</td></tr>`
    )
    .join("")}</table>`
}

export type LeadType = "friday-call" | "business-plan" | "free-consult"

/** Written to follow "New ", so only names keep their capital. */
export const LEAD_LABEL: Record<LeadType, string> = {
  "friday-call": "Friday call sign-up",
  "business-plan": "business plan request",
  "free-consult": "Meta ad lead (free consult)",
}

export type LeadForMail = {
  id: string
  type: LeadType
  name: string
  email: string
  phone?: string
  fields: [string, unknown][]
}

const sign = `<p style="font-size:15px;line-height:1.7;margin-top:26px">Talk soon,<br><strong>Mike Fiddler</strong></p>`

/** Thank-you email to the agent who filled in the form. */
function customerMail(lead: LeadForMail) {
  const first = lead.name.split(" ")[0]
  if (lead.type === "friday-call") {
    return {
      subject: "You're in for the Friday call | Mike Fiddler",
      html: layout(
        `You're in, ${first}.`,
        `<p style="font-size:15px;line-height:1.7">Thanks for saving your seat on the free Friday coaching call. It runs every Friday at 9:00 AM Eastern on Zoom, for about 45 minutes.</p>
<p style="font-size:15px;line-height:1.7">I'll send you the Zoom link before Friday's call. Bring one question about your business and we'll work on it together.</p>${sign}`
      ),
    }
  }
  if (lead.type === "free-consult") {
    return {
      subject: "Your free consult with Mike Fiddler",
      html: layout(
        `Thanks, ${first}.`,
        `<p style="font-size:15px;line-height:1.7">Thanks for asking for a free 30-minute consult. If you've already picked a time, you're all set, and the details are in a separate email from Calendly.</p>
<p style="font-size:15px;line-height:1.7">If you haven't picked one yet, choose the time that suits you here:</p>
<p style="margin:22px 0"><a href="${esc(site.consultUrl)}" style="display:inline-block;background:${C.gold};color:#0b1b2b;padding:13px 24px;text-decoration:none;font-size:14px;font-weight:bold">Pick a time</a></p>
<p style="font-size:15px;line-height:1.7">Before the call, have your numbers from the last 12 months and your goal for the year ready. Questions? Call me at <a href="${esc(site.phoneHref)}" style="color:${C.teal}">${esc(site.phone)}</a>.</p>${sign}`
      ),
    }
  }
  const pdf = process.env.PLAN_PDF_URL
  return {
    subject: "Your business plan | Mike Fiddler",
    html: layout(
      `Here's your plan, ${first}.`,
      `${
        pdf
          ? `<p style="font-size:15px;line-height:1.7">Thanks for asking for the business plan. You can download it here:</p>
<p style="margin:22px 0"><a href="${esc(pdf)}" style="display:inline-block;background:${C.gold};color:#0b1b2b;padding:13px 24px;text-decoration:none;font-size:14px;font-weight:bold">Download the business plan</a></p>`
          : `<p style="font-size:15px;line-height:1.7">Thanks for asking for the business plan. I'll email it to you personally within one business day.</p>`
      }
<p style="font-size:15px;line-height:1.7">If you'd like help putting it to work, reply to this email or call me at <a href="${esc(site.phoneHref)}" style="color:${C.teal}">${esc(site.phone)}</a>.</p>${sign}`
    ),
  }
}

/** Notification to Mike with every detail and a link to the admin panel. */
function adminMail(lead: LeadForMail) {
  const label = `New ${LEAD_LABEL[lead.type]}`
  return {
    subject: `${label}: ${lead.name}`,
    html: layout(
      label,
      `${rows([["Name", lead.name], ["Email", lead.email], ["Mobile", lead.phone], ...lead.fields])}
<p style="margin-top:28px"><a href="${siteUrl()}/admin/leads/${esc(lead.id)}" style="display:inline-block;background:${C.night};color:${C.gold};padding:13px 24px;text-decoration:none;font-size:14px;font-weight:bold">Open in admin panel</a></p>`
    ),
  }
}

/** Sends both emails. Never throws: a mail outage must not lose the lead, which is already saved. */
export async function sendLeadEmails(lead: LeadForMail) {
  if (!hasMailer()) return { customer: false, admin: false }
  const from = process.env.MAIL_FROM || `Mike Fiddler <${process.env.SMTP_USER}>`
  const adminTo = process.env.ADMIN_NOTIFY_EMAIL || process.env.ADMIN_EMAIL || site.email
  const c = customerMail(lead)
  const a = adminMail(lead)
  const [customer, admin] = await Promise.allSettled([
    transporter().sendMail({ from, to: lead.email, replyTo: adminTo, subject: c.subject, html: c.html }),
    transporter().sendMail({ from, to: adminTo, replyTo: lead.email, subject: a.subject, html: a.html }),
  ])
  if (customer.status === "rejected") console.error("Customer email failed:", customer.reason)
  if (admin.status === "rejected") console.error("Admin email failed:", admin.reason)
  return { customer: customer.status === "fulfilled", admin: admin.status === "fulfilled" }
}
