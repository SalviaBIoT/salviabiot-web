import crypto from "node:crypto";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const MIN_FILL_MS = 2200;
// Autorrespuestas: tope por destinatario y tope global diario. Evita usar el
// formulario como relé de correo hacia direcciones de terceros.
const AUTOREPLY_WINDOW_MS = 24 * 60 * 60 * 1000;
const AUTOREPLY_MAX_PER_RECIPIENT = 2;
const AUTOREPLY_MAX_GLOBAL = 40;
const DEFAULT_ALLOWED_ORIGINS = ["https://salviabiot.com"];
const DEFAULT_NOTION_DB_ID = "42cd7d63-ebff-8191-b1a3-c37aedb3ad1c";
// Versión recortada (800x328, sin márgenes transparentes) con el lema
// "De sensores a decisiones": se ve grande y legible sobre el fondo oscuro.
const BRAND_WORDMARK_URL =
  "https://salviabiot.com/brand/SalviaBIoT_Wordmark_Principal_Tight.png";
const SAVIA_AVATAR_URL =
  "https://salviabiot.com/brand/agents/Savia_Personaje_Feliz_Alfa.png";
const AUTOREPLY_COPY_MAX = 2500;
const ipHits = new Map();

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Desactiva enlaces en texto escrito por el visitante antes de devolvérselo
 * por correo: "http://x.com" -> "hxxp://x[.]com". Así la copia de la ficha no
 * puede usarse para enviar enlaces clicables firmados por salviabiot.com.
 * Se respetan el dominio propio y el correo que el visitante escribió.
 */
export function defangText(value, keep = []) {
  const protectedTokens = ["salviabiot.com", ...keep.filter(Boolean)];
  let text = String(value ?? "");
  protectedTokens.forEach((token, i) => {
    text = text.split(token).join(`\u0000${i}\u0000`);
  });
  text = text
    .replace(/\bhttp(s?):\/\//gi, "hxxp$1://")
    .replace(/:\/\//g, "[:]//")
    .replace(/\b(www)\./gi, "$1[.]")
    .replace(/([a-z0-9-])\.([a-z]{2,})(?=$|[^a-z0-9-])/gi, "$1[.]$2");
  protectedTokens.forEach((token, i) => {
    text = text.split(`\u0000${i}\u0000`).join(token);
  });
  return text;
}

function brandHeaderHtml(title, sub, referenceId) {
  return `
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:18px;">
        <tr>
          <td align="center" style="padding:0 0 12px 0;">
            <a href="https://salviabiot.com" style="text-decoration:none;">
              <img src="${BRAND_WORDMARK_URL}" alt="SalviaBIoT · De sensores a decisiones" width="200" style="display:block;width:200px;max-width:70%;height:auto;margin:0 auto;border:0;" />
            </a>
          </td>
        </tr>
        <tr>
          <td style="border-top:1px solid #10B98133;padding-top:14px;">
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td valign="middle">
                  <p style="margin:0;font-size:15px;font-weight:700;color:#F8FAFC;line-height:1.3;">${escapeHtml(title)}</p>
                  ${sub ? `<p style="margin:3px 0 0 0;font-family:ui-monospace,Menlo,monospace;font-size:11px;color:#94A3B8;line-height:1.3;">${escapeHtml(sub)}</p>` : ""}
                </td>
                <td align="right" valign="middle" style="white-space:nowrap;">
                  <span style="display:inline-block;background:#10B9811A;border:1px solid #10B98155;color:#34D399;font-family:ui-monospace,Menlo,monospace;font-size:12px;font-weight:700;padding:5px 12px;border-radius:999px;white-space:nowrap;">${escapeHtml(referenceId)}</span>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    `;
}

function clampText(value, maxLen) {
  return String(value ?? "").trim().slice(0, maxLen);
}

function normalizeWhatsAppDigits(raw) {
  const digits = String(raw ?? "").replace(/\D/g, "");
  if (digits.length === 10 && digits.startsWith("3")) {
    return `57${digits}`;
  }
  return digits.length >= 10 ? digits : "";
}

function parseAltitudeNumber(raw) {
  const cleaned = String(raw ?? "").replace(/[^\d]/g, "");
  if (!cleaned) return null;
  const num = Number.parseInt(cleaned, 10);
  return Number.isFinite(num) && num >= 0 && num <= 6500 ? num : null;
}

function generateReferenceId() {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const rand = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `SB-${y}${m}${d}-${rand}`;
}

export function resetInMemoryRateLimit() {
  ipHits.clear();
}

function incrementInMemory(key, windowMs) {
  const now = Date.now();
  const entry = ipHits.get(key);
  if (!entry || now - entry.windowStart > windowMs) {
    ipHits.set(key, { windowStart: now, count: 1 });
    return 1;
  }
  entry.count += 1;
  return entry.count;
}

/**
 * Incrementa un contador con ventana fija y devuelve el conteo actual.
 * - Con Upstash configurado: si Upstash falla devuelve null (falla cerrado),
 *   porque un Map por isolate de Workers no limita nada en producción.
 * - Sin Upstash (desarrollo/tests): usa el Map en memoria.
 */
export async function incrementWindowCounter(key, windowMs) {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!upstashUrl || !upstashToken) {
    return incrementInMemory(key, windowMs);
  }
  try {
    const ttlSec = Math.ceil(windowMs / 1000);
    const resp = await fetch(`${upstashUrl.replace(/\/+$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${upstashToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, ttlSec, "NX"],
      ]),
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    const count = Number(data?.[0]?.result ?? 0);
    return Number.isFinite(count) && count > 0 ? count : null;
  } catch {
    return null;
  }
}

/** "ok" | "limited" | "unavailable" (Upstash configurado pero sin respuesta). */
export async function checkRateLimit(ip) {
  const count = await incrementWindowCounter(`ratelimit:brief:${ip}`, RATE_WINDOW_MS);
  if (count === null) return "unavailable";
  return count > RATE_MAX_REQUESTS ? "limited" : "ok";
}

export async function isRateLimited(ip) {
  return (await checkRateLimit(ip)) !== "ok";
}

function hashForKey(value) {
  return crypto.createHash("sha256").update(String(value).toLowerCase()).digest("hex").slice(0, 32);
}

/** true si se puede enviar autorrespuesta a este correo (tope por destinatario y global). */
async function canSendAutoReply(email) {
  const perRecipient = await incrementWindowCounter(
    `ratelimit:brief:autoreply:${hashForKey(email)}`,
    AUTOREPLY_WINDOW_MS,
  );
  if (perRecipient === null || perRecipient > AUTOREPLY_MAX_PER_RECIPIENT) return false;
  const global = await incrementWindowCounter(
    "ratelimit:brief:autoreply:global",
    AUTOREPLY_WINDOW_MS,
  );
  return global !== null && global <= AUTOREPLY_MAX_GLOBAL;
}

function allowedOrigins() {
  const extra = String(process.env.BRIEF_ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((o) => o.trim().replace(/\/+$/, ""))
    .filter(Boolean);
  return new Set([...DEFAULT_ALLOWED_ORIGINS, ...extra]);
}

async function sendResendEmail(apiKey, payload) {
  const resp = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!resp.ok) {
    const detail = await resp.text().catch(() => "");
    throw new Error(`Resend HTTP ${resp.status}: ${detail}`);
  }
  return resp.json();
}

async function syncBriefToNotion(record) {
  const notionKey = process.env.NOTION_API_KEY;
  if (!notionKey) return false;

  const databaseId = process.env.NOTION_BRIEFS_DB_ID || DEFAULT_NOTION_DB_ID;
  const titleText = `${record.reference_id}${
    record.organization
      ? ` · ${record.organization}`
      : record.name
        ? ` · ${record.name}`
        : ""
  }`;

  const properties = {
    Radicado: { title: [{ text: { content: titleText.slice(0, 200) } }] },
    Estado: { status: { name: "Nuevo" } },
    Fecha: { date: { start: record.created_at } },
  };

  if (record.project_type) {
    properties.Tipo = { select: { name: record.project_type } };
  }
  if (record.name) {
    properties.Responsable = {
      rich_text: [{ text: { content: record.name } }],
    };
  }
  if (record.organization) {
    properties["Organización"] = {
      rich_text: [{ text: { content: record.organization } }],
    };
  }
  if (record.place || record.location) {
    properties.Territorio = {
      rich_text: [{ text: { content: record.place || record.location } }],
    };
  }
  if (record.altitude_range) {
    properties["Piso Térmico"] = { select: { name: record.altitude_range } };
  }
  if (typeof record.altitude_msnm === "number") {
    properties["Altitud (msnm)"] = { number: record.altitude_msnm };
  }
  if (record.email) {
    properties.Correo = { email: record.email };
  }
  if (record.phone) {
    properties.WhatsApp = { phone_number: record.phone };
  }
  if (record.whatsapp_link) {
    properties["Link WhatsApp"] = { url: record.whatsapp_link };
  }
  if (record.domains.length > 0) {
    properties.Capas = {
      multi_select: record.domains.map((name) => ({ name })),
    };
  }
  if (record.connectivity) {
    properties.Conectividad = { select: { name: record.connectivity } };
  }
  if (record.scale) {
    properties.Escala = { select: { name: record.scale } };
  }
  if (record.notes) {
    properties.Contexto = {
      rich_text: [{ text: { content: record.notes.slice(0, 1900) } }],
    };
  }

  const resp = await fetch("https://api.notion.com/v1/pages", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${notionKey}`,
      "Notion-Version": "2022-06-28",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      parent: { database_id: databaseId },
      properties,
    }),
  });

  return resp.ok;
}

export default async function handler(req, res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, message: "Método no permitido" });
  }

  // 0. Solo peticiones del propio sitio (bloquea envíos cruzados tipo CSRF
  //    con text/plain desde otros dominios). Los navegadores siempre envían
  //    Origin en un POST con fetch.
  const origin = String(req.headers?.origin ?? "").replace(/\/+$/, "");
  if (!origin || !allowedOrigins().has(origin)) {
    return res.status(403).json({ ok: false, message: "Origen no permitido." });
  }
  const contentType = String(req.headers?.["content-type"] ?? "").toLowerCase();
  if (!contentType.startsWith("application/json")) {
    return res.status(415).json({ ok: false, message: "Tipo de contenido no soportado." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      ok: false,
      fallback: true,
      message: "El envío automático no está disponible en este momento.",
    });
  }

  let body;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch {
    return res.status(400).json({ ok: false, message: "Solicitud inválida." });
  }

  try {
    if (!body || typeof body !== "object") {
      return res.status(400).json({ ok: false, message: "Solicitud inválida." });
    }

    // 1. Defensa anti-spam (honeypot invisible + tiempo mínimo de llenado).
    //    elapsedMs es obligatorio: omitirlo ya no salta la verificación.
    const honeypot = clampText(body.companyWebsite, 120);
    const elapsedMs = Number(body.elapsedMs);
    if (honeypot || !Number.isFinite(elapsedMs) || elapsedMs < MIN_FILL_MS) {
      return res.status(200).json({
        ok: true,
        id: null,
        referenceId: generateReferenceId(),
        autoReplySent: false,
        notionSynced: false,
      });
    }

    // 2. Rate-limit ligero por IP en instancia caliente
    const forwarded = String(req.headers["x-forwarded-for"] ?? "")
      .split(",")[0]
      .trim();
    const clientIp = forwarded || req.socket?.remoteAddress || "unknown";
    const rateStatus = await checkRateLimit(clientIp);
    if (rateStatus === "unavailable") {
      return res.status(503).json({
        ok: false,
        fallback: true,
        message: "El envío automático no está disponible en este momento.",
      });
    }
    if (rateStatus === "limited") {
      return res.status(429).json({
        ok: false,
        fallback: true,
        message:
          "Demasiados envíos recientes desde esta red. Intenta nuevamente en unos minutos.",
      });
    }

    // 3. Saneamiento y validación de campos
    const briefText = clampText(body.briefText, 4000);
    if (!briefText) {
      return res.status(400).json({
        ok: false,
        message: "La ficha está vacía. Completa al menos un campo.",
      });
    }

    // Ley 1581 de 2012: sin autorización previa no se trata ningún dato.
    if (body.privacyConsent !== true) {
      return res.status(400).json({
        ok: false,
        message: "Debes aceptar la Política de Privacidad para enviar la ficha.",
      });
    }

    const projectType = clampText(body.projectType, 120);
    const name = clampText(body.name, 120);
    const organization = clampText(body.organization, 160);
    const place = clampText(body.place, 160);
    const altitudeRange = clampText(body.altitudeRange, 80);
    const altitudeMsnm = parseAltitudeNumber(body.exactAltitude);
    const location = clampText(body.location || place, 220);
    const email = clampText(body.email || body.contact, 160);
    const rawPhone = clampText(body.phone, 60);
    const waDigits = normalizeWhatsAppDigits(rawPhone);
    const formattedPhone = waDigits ? `+${waDigits}` : rawPhone;
    const domains = Array.isArray(body.domains)
      ? body.domains
          .slice(0, 8)
          .map((d) => clampText(d, 80))
          .filter(Boolean)
      : [];
    const connectivity = clampText(body.connectivity, 120);
    const scale = clampText(body.scale, 120);
    const notes = clampText(body.notes, 1500);
    const privacyConsent = true;
    const createdAt = new Date().toISOString();
    // La marca de tiempo del consentimiento la fija el servidor, no el cliente.
    const consentTimestamp = createdAt;

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const referenceId = generateReferenceId();

    const toEmail = process.env.BRIEF_TO_EMAIL || "contacto@salviabiot.com";
    const fromEmail =
      process.env.BRIEF_FROM_EMAIL ||
      "Savia · SalviaBIoT <savia@salviabiot.com>";

    // 4. Mensaje cálido, estructurado por párrafos y sin emojis en URL (evita '' en wa.me)
    const orgPhrase = organization ? ` de ${organization}` : "";
    const waReplyMessage = [
      `¡Hola${name ? `, ${name}` : ""}! Qué gusto saludarte.`,
      `Soy Daniel Felipe Duque, fundador de SalviaBIoT. Ya recibimos la solicitud${orgPhrase} y estuvimos revisando los detalles de tu territorio.`,
      "Me encantaría escucharte unos minutos para entender mejor el proyecto y mirar juntos cómo podemos apoyarles.",
      "¿Te queda bien conversar por aquí o prefieres que coordinemos una llamada corta?",
    ].join("\n\n");

    const requesterWaUrl = waDigits
      ? `https://wa.me/${waDigits}?text=${encodeURIComponent(waReplyMessage)}`
      : "";

    const requesterMailtoUrl = isEmail
      ? `mailto:${email}?subject=${encodeURIComponent(
          `Re: [${referenceId}] SalviaBIoT · ${organization || projectType || "Tu solicitud de piloto"}`,
        )}`
      : "";

    const subject = `[${referenceId}]${
      projectType ? ` ${projectType}` : " Nueva solicitud de piloto / alianza"
    }${organization ? ` · ${organization}` : ""}`;

    const headerCenterTitle = organization || projectType || "Solicitud Territorial";
    const headerCenterSub = place || (organization && projectType ? projectType : "");

    const structuredRecord = {
      reference_id: referenceId,
      created_at: createdAt,
      project_type: projectType || null,
      name: name || null,
      organization: organization || null,
      place: place || null,
      altitude_range: altitudeRange || null,
      altitude_msnm: altitudeMsnm,
      location: location || null,
      email: isEmail ? email : null,
      phone: formattedPhone || null,
      whatsapp_link: requesterWaUrl || null,
      domains,
      connectivity: connectivity || null,
      scale: scale || null,
      notes: notes || null,
      privacy_consent: privacyConsent,
      consent_timestamp: privacyConsent ? consentTimestamp : null,
      status: "nuevo",
    };

    const escapedSubject = escapeHtml(subject);
    const escapedBrief = escapeHtml(briefText);
    const escapedJson = escapeHtml(JSON.stringify(structuredRecord, null, 2));
    const displayName = escapeHtml(name || "el solicitante");

    const headerTableHtml = brandHeaderHtml(headerCenterTitle, headerCenterSub, referenceId);

    const actionButtonsHtml =
      requesterWaUrl || requesterMailtoUrl
        ? `
          <div style="margin:0 0 18px 0;">
            ${
              requesterWaUrl
                ? `<a href="${escapeHtml(requesterWaUrl)}" style="display:inline-block;background:#10B981;color:#04130D;font-family:ui-monospace,Menlo,monospace;font-size:12px;font-weight:700;text-decoration:none;padding:11px 16px;border-radius:10px;margin:0 8px 8px 0;">🌱 Abrir WhatsApp con ${displayName} &rarr;</a>`
                : ""
            }
            ${
              requesterMailtoUrl
                ? `<a href="${escapeHtml(requesterMailtoUrl)}" style="display:inline-block;background:#16202B;color:#38BDF8;border:1px solid #38BDF855;font-family:ui-monospace,Menlo,monospace;font-size:12px;font-weight:700;text-decoration:none;padding:11px 16px;border-radius:10px;margin:0 8px 8px 0;">Responder correo a ${displayName}</a>`
                : ""
            }
          </div>
        `
        : "";

    const internalHtml = `
      <div style="background:#0B1117;color:#F8FAFC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;padding:16px 24px 24px 24px;border-radius:16px;border:1px solid #10B98140;max-width:660px;">
        ${headerTableHtml}

        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:16px;">
          <tr>
            <td width="58" valign="middle" style="padding-right:10px;">
              <img src="${SAVIA_AVATAR_URL}" alt="Savia · Inteligencia Ambiental" width="50" height="50" style="display:block;width:50px;height:50px;object-fit:contain;" />
            </td>
            <td valign="middle">
              <p style="font-family:ui-monospace,Menlo,monospace;color:#10B981;font-size:11px;margin:0 0 3px 0;letter-spacing:0.1em;text-transform:uppercase;">
                // Nueva ficha capturada por Savia
              </p>
              <h2 style="margin:0;color:#F8FAFC;font-size:17px;">
                ${escapedSubject}
              </h2>
            </td>
          </tr>
        </table>

        ${actionButtonsHtml}

        <pre style="background:#111922;color:#CBD5E1;padding:16px;border-radius:10px;white-space:pre-wrap;line-height:1.6;font-family:ui-monospace,Menlo,monospace;font-size:12px;border:1px solid #ffffff14;">${escapedBrief}</pre>

        <p style="font-family:ui-monospace,Menlo,monospace;color:#64748B;font-size:11px;margin:18px 0 6px 0;letter-spacing:0.08em;text-transform:uppercase;">
          // Registro estructurado JSON (Notion OS / CRM)
        </p>
        <pre style="background:#090E14;color:#94A3B8;padding:14px;border-radius:10px;white-space:pre-wrap;line-height:1.5;font-family:ui-monospace,Menlo,monospace;font-size:11px;border:1px solid #ffffff0f;">${escapedJson}</pre>
      </div>
    `;

    // 5. Registro en Notion y correo al equipo, independientes entre sí:
    //    si uno de los dos falla, la solicitud no se pierde.
    let notionSynced = false;
    try {
      notionSynced = await syncBriefToNotion(structuredRecord);
    } catch {
      notionSynced = false;
    }

    let teamResult = null;
    try {
      teamResult = await sendResendEmail(apiKey, {
        from: fromEmail,
        to: [toEmail],
        subject,
        text: `${briefText}\n\nRadicado: ${referenceId}${
          requesterWaUrl ? `\nWhatsApp 1-clic: ${requesterWaUrl}` : ""
        }\n\nJSON:\n${JSON.stringify(structuredRecord, null, 2)}`,
        html: internalHtml,
        ...(isEmail ? { reply_to: email } : {}),
      });
    } catch {
      teamResult = null;
    }

    if (!teamResult && !notionSynced) {
      return res.status(502).json({
        ok: false,
        fallback: true,
        message: "No se pudo registrar la solicitud en este momento.",
      });
    }

    // 6. Auto-respuesta personalizada de Savia al solicitante
    //    Seguridad: la autorrespuesta va a una dirección que escribe el visitante,
    //    así que NO incluye ningún texto enviado por él (nombre, organización,
    //    lugar ni ficha). Así no sirve como relé de spam/phishing firmado por el
    //    dominio. Además tiene tope por destinatario y tope global diario.
    let autoReplySent = false;
    if (isEmail && (await canSendAutoReply(email))) {
      try {
        const companyWaDigits = normalizeWhatsAppDigits(
          process.env.BRIEF_WHATSAPP_NUMBER || process.env.VITE_WHATSAPP_NUMBER,
        );
        const companyWaUrl = companyWaDigits
          ? `https://wa.me/${companyWaDigits}?text=${encodeURIComponent(
              `¡Hola SalviaBIoT! Acabo de enviar mi ficha de proyecto (${referenceId}) y quisiera ampliar algunos detalles.`,
            )}`
          : "";
        const bookingUrl = clampText(
          process.env.BRIEF_BOOKING_URL || process.env.VITE_BOOKING_URL,
          300,
        );

        const replyTeamMailto = `mailto:${toEmail}?subject=${encodeURIComponent(
          `Re: [${referenceId}] SalviaBIoT`,
        )}`;

        const autoReplyHeaderHtml = brandHeaderHtml(
          "Solicitud recibida",
          "Savia · Inteligencia Ambiental",
          referenceId,
        );

        const requesterCtaHtml = `
          <div style="margin:0 0 18px 0;">
            ${
              companyWaUrl
                ? `<a href="${escapeHtml(companyWaUrl)}" style="display:inline-block;background:#10B981;color:#04130D;font-family:ui-monospace,Menlo,monospace;font-size:12px;font-weight:700;text-decoration:none;padding:11px 16px;border-radius:10px;margin:0 8px 8px 0;">Escribir por WhatsApp &rarr;</a>`
                : ""
            }
            ${
              bookingUrl
                ? `<a href="${escapeHtml(bookingUrl)}" style="display:inline-block;background:#10B981;color:#04130D;font-family:ui-monospace,Menlo,monospace;font-size:12px;font-weight:700;text-decoration:none;padding:11px 16px;border-radius:10px;margin:0 8px 8px 0;">Agendar llamada (15 min) &rarr;</a>`
                : ""
            }
            <a href="${escapeHtml(replyTeamMailto)}" style="display:inline-block;background:#16202B;color:#38BDF8;border:1px solid #38BDF855;font-family:ui-monospace,Menlo,monospace;font-size:12px;font-weight:700;text-decoration:none;padding:11px 16px;border-radius:10px;margin:0 8px 8px 0;">Escribir al equipo</a>
          </div>
        `;

        // Texto del visitante devuelto con enlaces desactivados (defangText),
        // longitud acotada y aviso para quien no hizo la solicitud.
        const safeName = defangText(clampText(name, 60), [email]);
        const greetingName = safeName ? `¡Hola, ${escapeHtml(safeName)}!` : "¡Hola!";
        const projectMention = "";
        const briefCopy = defangText(
          briefText.length > AUTOREPLY_COPY_MAX
            ? `${briefText.slice(0, AUTOREPLY_COPY_MAX)}\n[…]`
            : briefText,
          [email],
        );
        const notMineNotice =
          "¿No enviaste esta solicitud? Ignora este correo: no volverás a recibir mensajes nuestros.";
        const autoReplySubject = `🌱 Savia recibió tu solicitud · ${referenceId} | SalviaBIoT`;
        const autoReplyHtml = `
          <div style="background:#0B1117;color:#F8FAFC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;padding:18px 28px 28px 28px;border-radius:16px;border:1px solid #10B98140;max-width:620px;">
            ${autoReplyHeaderHtml}

            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:20px;background:#111922;border:1px solid #10B98133;border-radius:14px;padding:16px;">
              <tr>
                <td width="76" valign="top" style="padding-right:14px;">
                  <img src="${SAVIA_AVATAR_URL}" alt="Savia · Inteligencia Ambiental" width="66" height="66" style="display:block;width:66px;height:66px;object-fit:contain;" />
                </td>
                <td valign="middle">
                  <p style="font-family:ui-monospace,Menlo,monospace;color:#34D399;font-size:10px;font-weight:700;margin:0 0 8px 0;letter-spacing:0.12em;text-transform:uppercase;">
                    SAVIA · SABIDURÍA DE LA TIERRA
                  </p>
                  <p style="margin:0 0 10px 0;font-size:15px;font-weight:700;line-height:1.4;color:#F8FAFC;">
                    ${greetingName} 🌱
                  </p>
                  <p style="margin:0 0 6px 0;font-size:14px;line-height:1.55;color:#E2E8F0;">
                    Soy <strong style="color:#34D399;">Savia</strong>, la <strong style="color:#F8FAFC;">Inteligencia Ambiental</strong> de SalviaBIoT.
                  </p>
                  <p style="margin:0;font-size:14px;line-height:1.55;color:#CBD5E1;">
                    Ya recibí la ficha${projectMention} y la dejé registrada para nuestro equipo técnico.
                  </p>
                </td>
              </tr>
            </table>

            <p style="margin:0 0 12px 0;font-size:14px;line-height:1.65;color:#CBD5E1;">
              Revisaremos los detalles de tu territorio y nos pondremos en contacto contigo en
              <strong style="color:#F8FAFC;">menos de 48 horas hábiles</strong> (uno a dos días hábiles).
              Si deseas sumar fotos, coordenadas o cualquier detalle adicional, solo responde directamente a este correo.
            </p>

            <p style="margin:0 0 18px 0;font-size:14px;line-height:1.65;color:#E2E8F0;">
              Gracias por tu interés, tu tiempo y por confiar en SalviaBIoT para cuidar y potenciar tu territorio. Nos alegra mucho poder acompañarte en este camino. 🌿
            </p>

            ${requesterCtaHtml}

            <div style="background:#111922;border:1px solid #ffffff14;border-radius:12px;padding:16px;margin-bottom:20px;">
              <p style="font-family:ui-monospace,Menlo,monospace;font-size:11px;color:#34D399;margin:0 0 8px 0;text-transform:uppercase;letter-spacing:0.1em;">
                Copia de tu ficha territorial
              </p>
              <pre style="margin:0;font-family:ui-monospace,Menlo,monospace;font-size:12px;line-height:1.6;color:#CBD5E1;white-space:pre-wrap;">${escapeHtml(briefCopy)}</pre>
            </div>

            <p style="margin:0 0 14px 0;font-size:12px;line-height:1.5;color:#64748B;">${notMineNotice}</p>

            <p style="margin:0;font-family:ui-monospace,Menlo,monospace;font-size:11px;color:#64748B;">
              SalviaBIoT · De Sensores a Decisiones · Pereira, Colombia ·
              <a href="https://salviabiot.com" style="color:#34D399;text-decoration:none;">salviabiot.com</a>
            </p>
          </div>
        `;

        await sendResendEmail(apiKey, {
          from: fromEmail,
          to: [email],
          reply_to: toEmail,
          subject: autoReplySubject,
          text: `${safeName ? `¡Hola, ${safeName}!` : "¡Hola!"} 🌱\n\nSoy Savia, la Inteligencia Ambiental de SalviaBIoT.\nYa recibí la ficha bajo el radicado ${referenceId} y la dejé registrada para nuestro equipo técnico.\n\nRevisaremos los detalles de tu territorio y nos pondremos en contacto contigo en menos de 48 horas hábiles (uno a dos días hábiles). Si deseas sumar fotos, coordenadas o cualquier detalle adicional, solo responde directamente a este correo.\n\nGracias por tu interés, tu tiempo y por confiar en SalviaBIoT para cuidar y potenciar tu territorio. Nos alegra mucho poder acompañarte en este camino. 🌿\n\nCopia de tu ficha:\n${briefCopy}\n\n${notMineNotice}\n\nSalviaBIoT · https://salviabiot.com`,
          html: autoReplyHtml,
        });
        autoReplySent = true;
      } catch {
        autoReplySent = false;
      }
    }

    return res.status(200).json({
      ok: true,
      id: teamResult?.id ?? null,
      referenceId,
      emailDelivered: Boolean(teamResult),
      autoReplySent,
      notionSynced,
    });
  } catch {
    return res.status(502).json({
      ok: false,
      fallback: true,
      message: "No se pudo procesar la solicitud en este momento.",
    });
  }
}
