import { NextRequest, NextResponse } from "next/server";
import { settings } from "@/lib/settings";
import { transporter } from "@/lib/mailer";

async function sha256(value: string) {
  const data = new TextEncoder().encode(value.trim().toLowerCase());
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// Meta expects phone digits only, no +, spaces, dashes — but including
// country code (e.g. "237676828121" not "+237 676 828 121").
function normalizePhone(raw: string): string {
  return raw.replace(/[^\d]/g, "");
}

// Meta expects first/last name lowercased and trimmed before hashing — same
// treatment as email/phone.
function normalizeName(raw: string): string {
  return raw.trim().toLowerCase();
}

function getClientIp(req: NextRequest): string | undefined {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? undefined;
}

function escapeHtml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function sendLeadNotification(params: {
  name?: string;
  phone?: string;
  email?: string;
  projectType?: string;
}) {
  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASSWORD;
  if (!gmailUser || !gmailPass) return;

  const { name, phone, email, projectType } = params;
  if (!name || !phone || !email) return;

  const notifyTo = process.env.LEAD_NOTIFICATION_EMAIL || settings.email;

  try {
    await transporter.sendMail({
      from: `"Portfolio Leads" <${gmailUser}>`,
      to: notifyTo,
      replyTo: email,
      subject: `New lead: ${name} — ${projectType || "Unspecified project"}`,
      html: `
        <div style="font-family: sans-serif; font-size: 15px; color: #222;">
          <h2 style="margin-bottom: 12px;">New lead from your portfolio</h2>
          <table style="border-collapse: collapse;">
            <tr><td style="padding: 4px 12px 4px 0; color: #666;">Name</td><td><strong>${escapeHtml(name)}</strong></td></tr>
            <tr><td style="padding: 4px 12px 4px 0; color: #666;">WhatsApp</td><td>${escapeHtml(phone)}</td></tr>
            <tr><td style="padding: 4px 12px 4px 0; color: #666;">Email</td><td>${escapeHtml(email)}</td></tr>
            <tr><td style="padding: 4px 12px 4px 0; color: #666;">Project type</td><td>${escapeHtml(projectType || "Not specified")}</td></tr>
          </table>
          <p style="margin-top: 16px; color: #888; font-size: 13px;">
            Reply directly to this email to reach them, or message on WhatsApp: ${escapeHtml(phone)}
          </p>
        </div>
      `,
    });
  } catch (err) {
    console.error("Lead notification email failed:", err);
  }
}

/**
 * Relays browser events to Meta's Conversions API server-side, and — for
 * completed Lead events specifically — fires an internal notification email.
 *
 * Sends the fullest practical set of advanced-matching fields: em, ph, fn,
 * ln, external_id, client_ip_address, client_user_agent, fbc, fbp, country.
 *
 * If FB_TEST_EVENT_CODE is set in env, events include test_event_code so
 * they show up live in Events Manager > Test Events for verification.
 * Leave that env var unset in production.
 */
export async function POST(req: NextRequest) {
  const token = settings.facebookConversionsApiToken;
  const pixelId = settings.facebookPixelId;
  const testEventCode = process.env.FB_TEST_EVENT_CODE;

  try {
    const body = await req.json();
    const {
      eventName,
      eventId,
      eventSourceUrl,
      phone,
      email,
      name,
      firstName,
      lastName,
      projectType,
      fbc,
      fbp,
      externalId,
      country,
    } = body;

    const emailPromise =
      eventName === "Lead" ? sendLeadNotification({ name, phone, email, projectType }) : Promise.resolve();

    if (!token || !pixelId) {
      await emailPromise;
      return NextResponse.json({ skipped: true, reason: "No CAPI token or Pixel ID configured" });
    }

    const userData: Record<string, unknown> = {
      client_user_agent: req.headers.get("user-agent") ?? "",
    };

    const ip = getClientIp(req);
    if (ip) userData.client_ip_address = ip;
    if (fbc) userData.fbc = fbc;
    if (fbp) userData.fbp = fbp;
    if (externalId) userData.external_id = [await sha256(externalId)];
    if (phone) userData.ph = [await sha256(normalizePhone(phone))];
    if (email) userData.em = [await sha256(email)];
    if (firstName) userData.fn = [await sha256(normalizeName(firstName))];
    if (lastName) userData.ln = [await sha256(normalizeName(lastName))];
    if (country) userData.country = [await sha256(normalizeName(country))];

    const payload: Record<string, unknown> = {
      data: [
        {
          event_name: eventName,
          event_time: Math.floor(Date.now() / 1000),
          event_id: eventId,
          event_source_url: eventSourceUrl,
          action_source: "website",
          user_data: userData,
        },
      ],
    };

    if (testEventCode) {
      payload.test_event_code = testEventCode;
    }

    const [res] = await Promise.all([
      fetch(`https://graph.facebook.com/v20.0/${pixelId}/events?access_token=${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }),
      emailPromise,
    ]);

    const result = await res.json();
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}