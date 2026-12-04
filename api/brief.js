import crypto from "node:crypto";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const MIN_FILL_MS = 2200;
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
    if (honeypot || (Number.isFinite(elapsedMs) && elapsedMs > 0 && elapsedMs < MIN_FILL_MS)) {
      // Respuesta silenciosa 200 para no revelar reglas al bot ni consumir Resend
      return res.status(200).json({
        ok: true,
        id: null,
        referenceId: generateReferenceId(),
        autoReplySent: false,
      });
    }

    // 2. Rate-limit ligero por IP en instancia caliente
    const forwarded = String(req.headers["x-forwarded-for"] ?? "").split(",")[0].trim();
    const clientIp = forwarded || req.socket?.remoteAddress || "unknown";
    if (isRateLimited(clientIp)) {
      return res.status(429).json({
        ok: false,
        fallback: true,
        message: "Demasiados envíos recientes desde esta red. Intenta nuevamente en unos minutos.",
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
    const phone = clampText(body.phone, 60);
    const domains = Array.isArray(body.domains)
      ? body.domains.slice(0, 8).map((d) => clampText(d, 80)).filter(Boolean)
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
      phone: phone || null,
      domains,
      connectivity: connectivity || null,
      scale: scale || null,
      notes: notes || null,
      status: "nuevo",
    };

    const escapedSubject = escapeHtml(subject);
    const escapedBrief = escapeHtml(briefText);
    const escapedJson = escapeHtml(JSON.stringify(structuredRecord, null, 2));

    const internalHtml = `
      <div style="background:#0B1117;color:#F8FAFC;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;padding:24px;border-radius:14px;border:1px solid #10B98133;">
        <p style="color:#10B981;font-size:12px;margin:0 0 8px 0;letter-spacing:0.1em;text-transform:uppercase;">
          // Nuevo Brief Capturado por Savia · ${escapeHtml(referenceId)}
        </p>
        <h2 style="margin:0 0 16px 0;font-family:sans-serif;color:#F8FAFC;font-size:18px;">
          ${escapedSubject}
        </h2>
        <pre style="background:#111922;color:#CBD5E1;padding:16px;border-radius:10px;white-space:pre-wrap;line-height:1.6;font-size:13px;border:1px solid #ffffff14;">${escapedBrief}</pre>
        <p style="color:#64748B;font-size:11px;margin:18px 0 6px 0;letter-spacing:0.08em;text-transform:uppercase;">
          // Registro estructurado JSON (listo para ingesta / webhook)
        </p>
        <pre style="background:#090E14;color:#94A3B8;padding:14px;border-radius:10px;white-space:pre-wrap;line-height:1.5;font-size:11px;border:1px solid #ffffff0f;">${escapedJson}</pre>
      </div>
    `;

    // 4. Envío principal al equipo (fuente de verdad)
    const teamResult = await sendResendEmail(apiKey, {
      from: fromEmail,
      to: [toEmail],
      subject,
      text: `${briefText}\n\nRadicado: ${referenceId}\nJSON:\n${JSON.stringify(structuredRecord, null, 2)}`,
      html: internalHtml,
      ...(isEmail ? { reply_to: email } : {}),
    });

    // 5. Auto-respuesta aislada de Savia al solicitante (no invalida el envío principal si falla)
    let autoReplySent = false;
    if (isEmail) {
      try {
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

    return res.status(200).json({
      ok: true,
      id: teamResult?.id ?? null,
      referenceId,
      autoReplySent,
    });
  } catch {
    return res.status(502).json({
      ok: false,
      fallback: true,
      message: "No se pudo entregar el correo vía Resend en este momento.",
    });
  }
}
