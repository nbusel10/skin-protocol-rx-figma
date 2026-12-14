/**
 * Spa partnership application email.
 *
 * POST JSON:
 *   { name, business, email, city, website?, practice, services, license, retail, rooms, years, treatmentUse, retailDisplay, volume, agreed }
 *
 * Env (server-side only — never prefix with VITE_):
 *   RESEND_API_KEY                 re_...
 *   PROTOCOL_EMAIL_FROM            Skin Protocol Rx <hello@yourdomain.com>
 *   SPA_PARTNERSHIP_TO             skinprotocolrx@gmail.com (default)
 *   ALLOWED_ORIGINS                extra CORS origins, comma-separated
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_BODY_BYTES = 30_000
const DEFAULT_TO = "skinprotocolrx@gmail.com"

export class SpaPartnershipError extends Error {
  /**
   * @param {string} message
   * @param {number} [status]
   */
  constructor(message, status = 500) {
    super(message)
    this.name = "SpaPartnershipError"
    this.status = status
  }
}

/**
 * @param {Request} request
 * @param {Record<string, string | undefined>} env
 * @returns {Promise<Response>}
 */
export async function handleSpaPartnershipRequest(request, env = {}) {
  const config = readEnv(env)
  const origin = request.headers.get("Origin") || ""
  const cors = corsHeaders(origin, config)

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: cors })
  }

  if (request.method !== "POST") {
    return json({ error: "Method not allowed" }, 405, cors)
  }

  try {
    const payload = await parsePayload(request)
    assertConfigured(config)
    await sendSpaPartnershipEmail(config, payload)
    return json({ ok: true }, 200, cors)
  } catch (err) {
    const status = err instanceof SpaPartnershipError ? err.status : 500
    const message =
      err instanceof SpaPartnershipError
        ? err.message
        : "Could not send your application. Please try again."
    if (status === 500) console.error("[spa-partnership]", err)
    return json({ error: message }, status, cors)
  }
}

function readEnv(runtime = {}) {
  const fromProcess = typeof process !== "undefined" && process.env ? process.env : {}
  const get = (key) => runtime[key] || fromProcess[key] || ""

  const extraOrigins = get("ALLOWED_ORIGINS")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)

  return {
    resendKey: get("RESEND_API_KEY"),
    emailFrom: get("PROTOCOL_EMAIL_FROM") || get("RESEND_FROM"),
    emailTo: get("SPA_PARTNERSHIP_TO") || DEFAULT_TO,
    extraOrigins,
  }
}

function assertConfigured(config) {
  const missing = []
  if (!config.resendKey) missing.push("RESEND_API_KEY")
  if (!config.emailFrom) missing.push("PROTOCOL_EMAIL_FROM")
  if (missing.length) {
    throw new SpaPartnershipError(`Spa partnership email is not configured (${missing.join(", ")}).`, 503)
  }
}

/**
 * @param {Request} request
 */
async function parsePayload(request) {
  const raw = await request.text()
  if (raw.length > MAX_BODY_BYTES) {
    throw new SpaPartnershipError("Application is too large.", 413)
  }

  let body
  try {
    body = JSON.parse(raw)
  } catch {
    throw new SpaPartnershipError("Invalid JSON body.", 400)
  }

  const name = String(body?.name || "").trim()
  const business = String(body?.business || "").trim()
  const email = String(body?.email || "").trim().toLowerCase()
  const city = String(body?.city || "").trim()
  const website = String(body?.website || "").trim()
  const practice = String(body?.practice || "").trim()
  const services = Array.isArray(body?.services)
    ? body.services.map((item) => String(item).trim()).filter(Boolean).join(", ")
    : String(body?.services || "").trim()
  const license = String(body?.license || "").trim()
  const retail = String(body?.retail || "").trim()
  const rooms = String(body?.rooms || "").trim()
  const years = String(body?.years || "").trim()
  const treatmentUse = String(body?.treatmentUse || "").trim()
  const retailDisplay = String(body?.retailDisplay || "").trim()
  const volume = String(body?.volume || "").trim()

  if (!name || !business || !email || !city) {
    throw new SpaPartnershipError("Name, practice, email, and city are required.", 400)
  }
  if (!EMAIL_RE.test(email)) {
    throw new SpaPartnershipError("Please enter a valid email address.", 400)
  }
  if (!body?.agreed) {
    throw new SpaPartnershipError("Please confirm you understand applications are reviewed.", 400)
  }

  return {
    name,
    business,
    email,
    city,
    website,
    practice,
    services,
    license,
    retail,
    rooms,
    years,
    treatmentUse,
    retailDisplay,
    volume,
    agreed: true,
  }
}

async function sendSpaPartnershipEmail(config, payload) {
  const subject = `Attn: Christina — Spa partnership: ${payload.business}`
  const html = renderSpaPartnershipEmail(payload)

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: config.emailFrom,
      to: [config.emailTo],
      reply_to: payload.email,
      subject,
      html,
    }),
  })

  if (!res.ok) {
    const detail = await res.text().catch(() => "")
    console.error("[spa-partnership] Resend", res.status, detail)
    throw new SpaPartnershipError("Could not send your application. Please try again.", 502)
  }
}

function renderSpaPartnershipEmail(payload) {
  const rows = [
    ["Full name", payload.name],
    ["Practice", payload.business],
    ["Email", payload.email],
    ["City", payload.city],
    ["Website", payload.website || "—"],
    ["Practice type", payload.practice || "—"],
    ["Services offered", payload.services || "—"],
    ["License", payload.license || "—"],
    ["Retail license", payload.retail || "—"],
    ["Treatment rooms", payload.rooms || "—"],
    ["Years open", payload.years || "—"],
    ["Used during treatments", payload.treatmentUse || "—"],
    ["Retail display", payload.retailDisplay || "—"],
    ["Monthly retail volume", payload.volume || "—"],
  ]
    .map(
      ([label, value]) => `<tr>
      <td style="padding:10px 0;border-bottom:1px solid #EEECE5;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#888;width:40%;">${escapeHtml(label)}</td>
      <td style="padding:10px 0;border-bottom:1px solid #EEECE5;font-size:15px;color:#252525;">${escapeHtml(value)}</td>
    </tr>`,
    )
    .join("")

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /></head>
<body style="margin:0;padding:0;background:#F7F6F1;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#252525;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F7F6F1;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="560" cellspacing="0" cellpadding="0" style="max-width:560px;width:100%;background:#ffffff;border:1px solid #E8E8E8;">
        <tr><td style="padding:36px 36px 24px;border-bottom:1px solid #F6EBE8;">
          <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.28em;text-transform:uppercase;color:#BD705F;">Spa Partnership</p>
          <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:26px;line-height:1.25;font-weight:400;">Attn: Christina — new application</h1>
        </td></tr>
        <tr><td style="padding:28px 36px;">
          <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#444;">
            ${escapeHtml(payload.name)} applied for <strong>${escapeHtml(payload.business)}</strong>. Reply directly to reach them at ${escapeHtml(payload.email)}.
          </p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">${rows}</table>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}

function corsHeaders(origin, config) {
  const allowed = new Set([
    "http://localhost:8443",
    "http://127.0.0.1:8443",
    "https://skinprotocolrx.com",
    "https://www.skinprotocolrx.com",
    ...config.extraOrigins,
  ])
  const headers = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept",
    Vary: "Origin",
  }
  if (origin && allowed.has(origin)) {
    headers["Access-Control-Allow-Origin"] = origin
  }
  return headers
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

function json(body, status, cors) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...cors,
      "Content-Type": "application/json; charset=utf-8",
    },
  })
}
