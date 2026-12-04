import crypto from "node:crypto";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const MIN_FILL_MS = 2200;
const DEFAULT_NOTION_DB_ID = "42cd7d63-ebff-8191-b1a3-c37aedb3ad1c";
const ipHits = new Map();

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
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

function generateReferenceId() {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const rand = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `SB-${y}${m}${d}-${rand}`;
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now - entry.windowStart > RATE_WINDOW_MS) {
    ipHits.set(ip, { windowStart: now, count: 1 });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX_REQUESTS;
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
  if (record.location) {
    properties.Territorio = {
      rich_text: [{ text: { content: record.location } }],
    };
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
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, message: "Método no permitido" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      ok: false,
      fallback: true,
      message: "Envío automático en espera de configuración (RESEND_API_KEY).",
    });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    if (!body || typeof body !== "object") {
      return res.status(400).json({ ok: false, message: "Solicitud inválida." });
    }

    // 1. Defensa anti-spam (honeypot invisible + tiempo mínimo de llenado)
    const honeypot = clampText(body.companyWebsite, 120);
    const elapsedMs = Number(body.elapsedMs ?? 0);
    if (
      honeypot ||
      (Number.isFinite(elapsedMs) && elapsedMs > 0 && elapsedMs < MIN_FILL_MS)
    ) {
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
    if (isRateLimited(clientIp)) {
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
        message: "El brief está vacío. Completa al menos un campo.",
      });
    }

    const projectType = clampText(body.projectType, 120);
    const name = clampText(body.name, 120);
    const organization = clampText(body.organization, 160);
    const location = clampText(body.location, 160);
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

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const referenceId = generateReferenceId();
    const createdAt = new Date().toISOString();

    const toEmail = process.env.BRIEF_TO_EMAIL || "contacto@salviabiot.com";
    const fromEmail =
      process.env.BRIEF_FROM_EMAIL ||
      "Savia · SalviaBIoT <savia@salviabiot.com>";

    // 4. Enlaces de acción en 1 clic (WhatsApp + Correo)
    const waReplyMessage = `Hola${name ? ` ${name}` : ""}, soy Daniel de SalviaBIoT. Recibimos tu brief ${referenceId}${
      organization ? ` (${organization})` : ""
    } y ya estamos revisando los detalles de tu territorio. ¿Cómo prefieres coordinar el siguiente paso?`;

    const requesterWaUrl = waDigits
      ? `https://wa.me/${waDigits}?text=${encodeURIComponent(waReplyMessage)}`
      : "";

    const requesterMailtoUrl = isEmail
      ? `mailto:${email}?subject=${encodeURIComponent(
          `Re: [${referenceId}] SalviaBIoT · ${organization || projectType || "Tu solicitud de piloto"}`,
        )}`
      : "";

    const subject = `[${referenceId}]${
      projectType ? ` ${projectType}` : " Solicitud de piloto / alianza"
    }${organization ? ` · ${organization}` : ""}`;

    const structuredRecord = {
      reference_id: referenceId,
      created_at: createdAt,
      project_type: projectType || null,
      name: name || null,
      organization: organization || null,
      location: location || null,
      email: isEmail ? email : null,
      phone: formattedPhone || null,
      whatsapp_link: requesterWaUrl || null,
      domains,
      connectivity: connectivity || null,
      scale: scale || null,
      notes: notes || null,
      status: "nuevo",
    };

    const escapedSubject = escapeHtml(subject);
    const escapedBrief = escapeHtml(briefText);
    const escapedJson = escapeHtml(JSON.stringify(structuredRecord, null, 2));
    const displayName = escapeHtml(name || "el solicitante");

    const actionButtonsHtml =
      requesterWaUrl || requesterMailtoUrl
        ? `
          <div style="margin:0 0 18px 0;">
            ${
              requesterWaUrl
                ? `<a href="${escapeHtml(requesterWaUrl)}" style="display:inline-block;background:#10B981;color:#04130D;font-family:ui-monospace,Menlo,monospace;font-size:12px;font-weight:700;text-decoration:none;padding:10px 16px;border-radius:10px;margin:0 8px 8px 0;">Abrir WhatsApp con ${displayName} &rarr;</a>`
                : ""
            }
            ${
              requesterMailtoUrl
                ? `<a href="${escapeHtml(requesterMailtoUrl)}" style="display:inline-block;background:#16202B;color:#38BDF8;border:1px solid #38BDF855;font-family:ui-monospace,Menlo,monospace;font-size:12px;font-weight:700;text-decoration:none;padding:10px 16px;border-radius:10px;margin:0 8px 8px 0;">Responder correo a ${displayName}</a>`
                : ""
            }
          </div>
        `
        : "";

    const internalHtml = `
      <div style="background:#0B1117;color:#F8FAFC;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;padding:24px;border-radius:14px;border:1px solid #10B98133;">
        <p style="color:#10B981;font-size:12px;margin:0 0 8px 0;letter-spacing:0.1em;text-transform:uppercase;">
          // Nuevo Brief Capturado por Savia · ${escapeHtml(referenceId)}
        </p>
        <h2 style="margin:0 0 16px 0;font-family:sans-serif;color:#F8FAFC;font-size:18px;">
          ${escapedSubject}
        </h2>
        ${actionButtonsHtml}
        <pre style="background:#111922;color:#CBD5E1;padding:16px;border-radius:10px;white-space:pre-wrap;line-height:1.6;font-size:13px;border:1px solid #ffffff14;">${escapedBrief}</pre>
        <p style="color:#64748B;font-size:11px;margin:18px 0 6px 0;letter-spacing:0.08em;text-transform:uppercase;">
          // Registro estructurado JSON (listo para ingesta / CRM)
        </p>
        <pre style="background:#090E14;color:#94A3B8;padding:14px;border-radius:10px;white-space:pre-wrap;line-height:1.5;font-size:11px;border:1px solid #ffffff0f;">${escapedJson}</pre>
      </div>
    `;

    // 5. Envío principal al equipo (fuente de verdad)
    const teamResult = await sendResendEmail(apiKey, {
      from: fromEmail,
      to: [toEmail],
      subject,
      text: `${briefText}\n\nRadicado: ${referenceId}${
        requesterWaUrl ? `\nWhatsApp 1-clic: ${requesterWaUrl}` : ""
      }\n\nJSON:\n${JSON.stringify(structuredRecord, null, 2)}`,
      html: internalHtml,
      ...(isEmail ? { reply_to: email } : {}),
    });

    // 6. Auto-respuesta aislada de Savia al solicitante + botones opcionales WA/Agenda
    let autoReplySent = false;
    if (isEmail) {
      try {
        const companyWaDigits = normalizeWhatsAppDigits(
          process.env.BRIEF_WHATSAPP_NUMBER || process.env.VITE_WHATSAPP_NUMBER,
        );
        const companyWaUrl = companyWaDigits
          ? `https://wa.me/${companyWaDigits}?text=${encodeURIComponent(
              `Hola SalviaBIoT, acabo de radicar el brief ${referenceId} y quisiera ampliar detalles.`,
            )}`
          : "";
        const bookingUrl = clampText(process.env.BRIEF_BOOKING_URL, 300);

        const requesterCtaHtml =
          companyWaUrl || bookingUrl
            ? `
              <div style="margin:0 0 18px 0;">
                ${
                  companyWaUrl
                    ? `<a href="${escapeHtml(companyWaUrl)}" style="display:inline-block;background:#10B981;color:#04130D;font-family:ui-monospace,Menlo,monospace;font-size:12px;font-weight:700;text-decoration:none;padding:10px 16px;border-radius:10px;margin:0 8px 8px 0;">Escribir por WhatsApp &rarr;</a>`
                    : ""
                }
                ${
                  bookingUrl
                    ? `<a href="${escapeHtml(bookingUrl)}" style="display:inline-block;background:#16202B;color:#38BDF8;border:1px solid #38BDF855;font-family:ui-monospace,Menlo,monospace;font-size:12px;font-weight:700;text-decoration:none;padding:10px 16px;border-radius:10px;margin:0 8px 8px 0;">Agendar llamada (15 min)</a>`
                    : ""
                }
              </div>
            `
            : "";

        const greetingName = name ? `Hola ${escapeHtml(name)},` : "Hola,";
        const autoReplySubject = `Confirmación de recibido · ${referenceId} | SalviaBIoT`;
        const autoReplyHtml = `
          <div style="background:#0B1117;color:#F8FAFC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;padding:28px;border-radius:14px;border:1px solid #10B98140;max-width:620px;">
            <p style="font-family:ui-monospace,Menlo,monospace;color:#10B981;font-size:11px;margin:0 0 10px 0;letter-spacing:0.14em;text-transform:uppercase;">
              // SAVIA · SALVIABIOT · CONFIRMACIÓN AUTOMÁTICA
            </p>
            <h1 style="margin:0 0 14px 0;font-size:20px;color:#F8FAFC;">
              Recibimos tu brief territorial
            </h1>
            <p style="margin:0 0 12px 0;font-size:14px;line-height:1.6;color:#CBD5E1;">
              ${greetingName} hemos registrado tu solicitud bajo el radicado
              <strong style="font-family:ui-monospace,Menlo,monospace;color:#34D399;">${escapeHtml(referenceId)}</strong>.
            </p>
            <p style="margin:0 0 18px 0;font-size:14px;line-height:1.6;color:#CBD5E1;">
              Nuestro equipo técnico revisará los detalles de tu territorio y te responderá en un plazo estimado de
              <strong style="color:#F8FAFC;">24 a 48 horas hábiles</strong>. Si deseas agregar contexto adicional,
              puedes responder directamente a este correo.
            </p>
            ${requesterCtaHtml}
            <div style="background:#111922;border:1px solid #ffffff14;border-radius:10px;padding:16px;margin-bottom:18px;">
              <p style="font-family:ui-monospace,Menlo,monospace;font-size:11px;color:#34D399;margin:0 0 8px 0;text-transform:uppercase;letter-spacing:0.1em;">
                Copia de tu brief
              </p>
              <pre style="margin:0;font-family:ui-monospace,Menlo,monospace;font-size:12px;line-height:1.6;color:#CBD5E1;white-space:pre-wrap;">${escapedBrief}</pre>
            </div>
            <p style="margin:0;font-family:ui-monospace,Menlo,monospace;font-size:11px;color:#64748B;">
              SalviaBIoT · De Sensores a Decisiones · Pereira, Colombia · https://salviabiot.com
            </p>
          </div>
        `;

        await sendResendEmail(apiKey, {
          from: fromEmail,
          to: [email],
          reply_to: toEmail,
          subject: autoReplySubject,
          text: `${name ? `Hola ${name},` : "Hola,"}\n\nRecibimos tu brief territorial bajo el radicado ${referenceId}.\nNuestro equipo técnico te responderá en un plazo estimado de 24 a 48 horas hábiles.\n\nCopia de tu brief:\n${briefText}\n\nSalviaBIoT · https://salviabiot.com`,
          html: autoReplyHtml,
        });
        autoReplySent = true;
      } catch {
        autoReplySent = false;
      }
    }

    // 7. Sincronización aislada al Mini-CRM en Notion OS (no bloquea el flujo si falta token)
    let notionSynced = false;
    try {
      notionSynced = await syncBriefToNotion(structuredRecord);
    } catch {
      notionSynced = false;
    }

    return res.status(200).json({
      ok: true,
      id: teamResult?.id ?? null,
      referenceId,
      autoReplySent,
      notionSynced,
    });
  } catch {
    return res.status(502).json({
      ok: false,
      fallback: true,
      message: "No se pudo entregar el correo vía Resend en este momento.",
    });
  }
}
