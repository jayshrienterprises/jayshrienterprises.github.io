const ALLOWED_HOSTS = new Set([
  "jayshrienterprises.in",
  "www.jayshrienterprises.in",
  "jayshrienterprises.pages.dev",
  "localhost",
  "127.0.0.1",
]);

function jsonResponse(payload, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders,
    },
  });
}

function isAllowedOrigin(originHeader) {
  if (!originHeader) return true;
  try {
    const parsed = new URL(originHeader);
    const host = parsed.hostname.toLowerCase();
    return (
      ALLOWED_HOSTS.has(host) ||
      host.endsWith(".jayshrienterprises.pages.dev")
    );
  } catch {
    return false;
  }
}

function normalizeIndianPhone(raw) {
  let digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return digits;
}

async function sha256Hex(value) {
  if (!value) return "";
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) =>
    b.toString(16).padStart(2, "0")
  ).join("");
}

function cleanText(value, maxLen) {
  return String(value || "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim()
    .slice(0, maxLen);
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function forwardLeadEmail(env, lead) {
  if (!env.RESEND_API_KEY) return;

  const subject = `New Rental Enquiry [JCE-${lead.referenceId}]: ${lead.equipment} (${lead.name})`;
  const textBody = [
    `Reference ID: JCE-${lead.referenceId}`,
    `Submitted At (UTC): ${lead.createdAt}`,
    `Source Page: ${lead.sourcePage}`,
    `Equipment / Service: ${lead.equipment}`,
    `Customer Name: ${lead.name}`,
    `Mobile / WhatsApp: +91 ${lead.phone}`,
    lead.email ? `Email: ${lead.email}` : "Email: Not provided",
    lead.siteLocation ? `Site Location: ${lead.siteLocation}` : "Site Location: Not specified",
    "",
    "Requirement Details:",
    lead.details,
  ].join("\n");

  const htmlBody = `
<div style="font-family: Arial, Helvetica, sans-serif; color: #0f172a; max-width: 600px; line-height: 1.5;">
  <h2 style="margin: 0 0 12px; color: #14426b; border-bottom: 2px solid #ce1203; padding-bottom: 8px;">
    New Rental Enquiry &mdash; JCE-${escapeHtml(lead.referenceId)}
  </h2>
  <table cellpadding="8" cellspacing="0" border="1" style="border-collapse: collapse; width: 100%; border-color: #d8e2ec; font-size: 14px;">
    <tr><th align="left" style="background: #f8fafc; width: 170px;">Equipment / Service</th><td><strong>${escapeHtml(lead.equipment)}</strong></td></tr>
    <tr><th align="left" style="background: #f8fafc;">Customer Name</th><td>${escapeHtml(lead.name)}</td></tr>
    <tr><th align="left" style="background: #f8fafc;">Mobile / WhatsApp</th><td><a href="tel:+91${escapeHtml(lead.phone)}">+91 ${escapeHtml(lead.phone)}</a></td></tr>
    <tr><th align="left" style="background: #f8fafc;">Email</th><td>${lead.email ? `<a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a>` : "Not provided"}</td></tr>
    <tr><th align="left" style="background: #f8fafc;">Site Location</th><td>${lead.siteLocation ? escapeHtml(lead.siteLocation) : "Not specified"}</td></tr>
    <tr><th align="left" style="background: #f8fafc;">Requirement Details</th><td style="white-space: pre-wrap;">${escapeHtml(lead.details)}</td></tr>
    <tr><th align="left" style="background: #f8fafc;">Source Page</th><td>${escapeHtml(lead.sourcePage)}</td></tr>
    <tr><th align="left" style="background: #f8fafc;">Timestamp (UTC)</th><td>${escapeHtml(lead.createdAt)}</td></tr>
  </table>
</div>`.trim();

  const payload = {
    from: "Jayshri Enterprises Website <noreply@jayshrienterprises.in>",
    to: ["info@jayshrienterprises.in"],
    subject,
    text: textBody,
    html: htmlBody,
  };
  if (lead.email) {
    payload.reply_to = lead.email;
  }

  try {
    const resp = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!resp.ok) {
      const errText = await resp.text();
      console.error("Resend forwarding failed:", resp.status, errText);
    }
  } catch (err) {
    console.error("Resend forwarding exception:", err);
  }
}

export async function onRequestPost(ctx) {
  const { request, env } = ctx;

  const origin = request.headers.get("Origin");
  if (!isAllowedOrigin(origin)) {
    return jsonResponse({ ok: false, error: "Forbidden origin." }, 403);
  }

  const contentType = request.headers.get("Content-Type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse(
      { ok: false, error: "Expected application/json payload." },
      415
    );
  }

  let rawBody;
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse({ ok: false, error: "Unable to read request body." }, 400);
  }

  if (!rawBody || rawBody.length > 4096) {
    return jsonResponse({ ok: false, error: "Request body size invalid." }, 400);
  }

  let body;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ ok: false, error: "Malformed JSON body." }, 400);
  }

  const name = cleanText(body.name, 80);
  const phone = normalizeIndianPhone(body.phone);
  const email = cleanText(body.email, 120);
  const equipment = cleanText(body.item || "Rope Suspended Platform Rental", 120);
  const siteLocation = cleanText(body.location, 120);
  const details = cleanText(body.details, 600);
  const sourcePage = cleanText(body.sourcePage || "/", 80);
  const consent = body.consent === true;
  const turnstileToken = cleanText(body.turnstileToken, 2048);

  if (name.length < 2) {
    return jsonResponse(
      { ok: false, field: "name", error: "Please enter a valid contact name." },
      400
    );
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    return jsonResponse(
      {
        ok: false,
        field: "phone",
        error: "Please enter a valid 10-digit Indian mobile number.",
      },
      400
    );
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return jsonResponse(
      { ok: false, field: "email", error: "Please enter a valid email address." },
      400
    );
  }
  if (details.length < 5) {
    return jsonResponse(
      {
        ok: false,
        field: "details",
        error: "Please provide project height, duration, or requirement details.",
      },
      400
    );
  }
  if (!consent) {
    return jsonResponse(
      {
        ok: false,
        field: "consent",
        error: "Please accept the Privacy Policy & Rental Terms before submitting.",
      },
      400
    );
  }
  if (!turnstileToken) {
    return jsonResponse(
      {
        ok: false,
        field: "turnstile",
        error: "Please complete the human verification check.",
      },
      400
    );
  }

  if (!env.TURNSTILE_SECRET_KEY || !env.DB) {
    return jsonResponse(
      { ok: false, error: "Backend service configuration incomplete." },
      500
    );
  }

  const clientIp = request.headers.get("CF-Connecting-IP") || "";
  const verifyForm = new URLSearchParams();
  verifyForm.set("secret", env.TURNSTILE_SECRET_KEY);
  verifyForm.set("response", turnstileToken);
  if (clientIp) {
    verifyForm.set("remoteip", clientIp);
  }

  let verifyResult;
  try {
    const verifyResp = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: verifyForm.toString(),
      }
    );
    verifyResult = await verifyResp.json();
  } catch {
    return jsonResponse(
      { ok: false, error: "Security verification service unreachable." },
      502
    );
  }

  if (!verifyResult || verifyResult.success !== true) {
    return jsonResponse(
      {
        ok: false,
        field: "turnstile",
        error: "Human verification failed or expired. Please retry.",
      },
      403
    );
  }

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const ipHash = await sha256Hex(clientIp);
  const userAgent = cleanText(request.headers.get("User-Agent"), 200);

  try {
    await env.DB.prepare(
      `INSERT INTO leads (
        id, created_at, source_page, equipment, name, phone, email,
        site_location, details, consent_dpdp, turnstile_verified, ip_hash, user_agent
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        id,
        createdAt,
        sourcePage,
        equipment,
        name,
        `+91${phone}`,
        email || null,
        siteLocation || null,
        details,
        1,
        1,
        ipHash || null,
        userAgent || null
      )
      .run();
  } catch {
    return jsonResponse(
      { ok: false, error: "Unable to record enquiry right now. Please use WhatsApp or Call." },
      500
    );
  }

  const referenceId = id.slice(0, 8).toUpperCase();
  ctx.waitUntil(
    forwardLeadEmail(env, {
      referenceId,
      createdAt,
      sourcePage,
      equipment,
      name,
      phone,
      email,
      siteLocation,
      details,
    })
  );

  return jsonResponse(
    {
      ok: true,
      referenceId,
      createdAt,
      emailQueued: Boolean(env.RESEND_API_KEY),
    },
    201
  );
}

export async function onRequest() {
  return jsonResponse(
    { ok: false, error: "Method not allowed." },
    405,
    { Allow: "POST" }
  );
}
