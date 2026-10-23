const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Newsletter sign-up. Forwards the address to the mailing service configured in
 * NEWSLETTER_WEBHOOK_URL (e.g. a Mailchimp/Brevo/Zapier/Google Sheets webhook).
 */
export async function POST(request: Request) {
  let email = "";
  try {
    ({ email = "" } = await request.json());
  } catch {
    return Response.json({ ok: false, error: "bad-request" }, { status: 400 });
  }

  email = String(email).trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 254) {
    return Response.json({ ok: false, error: "invalid-email" }, { status: 422 });
  }

  const webhook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!webhook) {
    return Response.json({ ok: false, error: "not-configured" }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, source: "yogaumahshakti.com", subscribedAt: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
  } catch {
    return Response.json({ ok: false, error: "upstream" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
