// Lead capture endpoint for the homepage forms.
// TODO before launch: connect the email tool (Kit/ConvertKit, ActiveCampaign or similar).
// Set LEAD_WEBHOOK_URL to that tool's form/webhook endpoint and submissions are forwarded there.
// Without it, submissions are only logged on the server (fine for preview, NOT for launch).

const LISTS = new Set(["business-plan", "friday-call"]);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const email = String(body.email ?? "").trim();
  const firstName = String(body.firstName ?? "").trim();
  const list = String(body.list ?? "");

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !firstName || !LISTS.has(list)) {
    return Response.json({ error: "First name and a valid email are required" }, { status: 400 });
  }

  const lead = {
    list,
    firstName,
    lastName: String(body.lastName ?? "").trim() || undefined,
    email,
    mobile: String(body.mobile ?? "").trim() || undefined,
    submittedAt: new Date().toISOString(),
  };

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
    if (!res.ok) return Response.json({ error: "Could not save your details" }, { status: 502 });
  } else {
    console.warn("[lead] LEAD_WEBHOOK_URL not set; lead not forwarded:", lead.list, lead.submittedAt);
  }

  return Response.json({ ok: true });
}
