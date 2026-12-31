import crypto from "node:crypto";

export const TELEMETRY_KV_KEYS = Object.freeze({
  salviabiot: "salviabiot:telemetry_summary:v1",
  academico: "salviabiot:inbeersa_summary:v1",
});

// Cifras de CSV (regla: hueco <= 2 h cuenta) hasta el 2026-12-19; la fuente es public/data/horas-historicas.json.
export const STATIC_FALLBACK_SUMMARY = Object.freeze({
  ambito: "salviabiot",
  horas_netas: 725.86,
  muestras_validas: 5621,
  campanas_activas: 5,
  ultima_actualizacion_iso: "2026-12-19T08:14:33-05:00",
  fuente: "csv_campo_estatico",
  estado_verificacion: "DECLARADO",
  max_gap_minutes: 120,
});

// Cifras del libro de Estacion_InBeersa (docs/libro_horas.json, regla: hueco <= 2 h cuenta) al 2026-12-31 11:55, todas con dato medido
// (SD hasta el 2026-12-19 08:13 y Ubidots después). Prueba en interior, fuera de colmena; desde el 2026-12-19 el DHT22 no entrega lecturas válidas.
// Fuente: public/data/inbeersa-summary.json.
export const STATIC_INBEERSA_FALLBACK = Object.freeze({
  ambito: "academico",
  estacion: "inbeersa",
  horas_netas: 535.03,
  muestras_validas: 2925,
  campanas_activas: 1,
  ultima_actualizacion_iso: "2026-12-31T11:55:04-05:00",
  fuente: "libro_horas_kilby_utp (SD + Ubidots)",
  estado_verificacion: "DECLARADO",
  max_gap_minutes: 120,
  racha_continua_h: 452.84,
  racha_inicio_iso: "2026-12-12T15:04:43-05:00",
  horas_con_dato: 535.03,
  horas_declaradas: 0,
  continuidad_declarada: false,
  ultimo_dato_medido_iso: "2026-12-31T11:55:04-05:00",
});

// Un resumen con más de este tiempo sin actualizarse se marca `obsoleto`: la web debe decirlo en vez de mostrarlo como «en vivo».
export const OBSOLETO_TRAS_S = 24 * 3600;

// Añade la antigüedad real del dato (no se guarda: se calcula al responder) para que nadie confunda un respaldo viejo con una cifra vigente.
export function anotarFrescura(resumen, ahoraMs = Date.now()) {
  const t = Date.parse(resumen.ultima_actualizacion_iso);
  const edad = Number.isFinite(t) ? Math.max(0, Math.round((ahoraMs - t) / 1000)) : null;
  return { ...resumen, edad_s: edad, obsoleto: edad === null || edad > OBSOLETO_TRAS_S };
}

export function resolveAmbito(rawAmbito) {
  const norm = String(rawAmbito ?? "salviabiot").trim().toLowerCase();
  if (norm === "academico" || norm === "inbeersa") return "academico";
  if (norm === "salviabiot" || norm === "") return "salviabiot";
  return null;
}

function timingSafeBearerMatch(authHeader, expectedToken) {
  if (typeof authHeader !== "string" || typeof expectedToken !== "string" || !expectedToken) {
    return false;
  }
  const prefix = "Bearer ";
  if (!authHeader.startsWith(prefix)) return false;
  const provided = authHeader.slice(prefix.length).trim();
  const a = Buffer.from(provided, "utf-8");
  const b = Buffer.from(expectedToken, "utf-8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function validateTelemetryPayload(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "cuerpo JSON inválido" };
  }
  if (raw.ambito !== "salviabiot" && raw.ambito !== "academico") {
    return { ok: false, error: "ambito debe ser 'salviabiot' o 'academico'" };
  }
  if (typeof raw.horas_netas !== "number" || !Number.isFinite(raw.horas_netas) || raw.horas_netas < 0) {
    return { ok: false, error: "horas_netas inválido" };
  }
  if (!Number.isInteger(raw.muestras_validas) || raw.muestras_validas < 0) {
    return { ok: false, error: "muestras_validas inválido" };
  }
  if (!Number.isInteger(raw.campanas_activas) || raw.campanas_activas < 0) {
    return { ok: false, error: "campanas_activas inválido" };
  }
  if (typeof raw.ultima_actualizacion_iso !== "string" || !raw.ultima_actualizacion_iso.trim()) {
    return { ok: false, error: "ultima_actualizacion_iso requerido" };
  }
  if (typeof raw.fuente !== "string" || !raw.fuente.trim()) {
    return { ok: false, error: "fuente requerida" };
  }
  if (typeof raw.estado_verificacion !== "string" || !raw.estado_verificacion.trim()) {
    return { ok: false, error: "estado_verificacion requerido" };
  }

  const maxGap =
    Number.isInteger(raw.max_gap_minutes) && raw.max_gap_minutes > 0 ? raw.max_gap_minutes : 30;

  const data = {
    ambito: raw.ambito,
    horas_netas: Math.round(raw.horas_netas * 100) / 100,
    muestras_validas: raw.muestras_validas,
    campanas_activas: raw.campanas_activas,
    ultima_actualizacion_iso: raw.ultima_actualizacion_iso.trim(),
    fuente: raw.fuente.trim(),
    estado_verificacion: raw.estado_verificacion.trim(),
    max_gap_minutes: maxGap,
  };
  if (raw.ambito === "academico") {
    data.estacion = typeof raw.estacion === "string" && raw.estacion.trim() ? raw.estacion.trim() : "inbeersa";
    // Campos opcionales de InBeersa (racha continua y desglose medido/declarado). Si vienen mal formados se rechaza el cuerpo.
    for (const k of ["racha_continua_h", "horas_con_dato", "horas_declaradas"]) {
      if (raw[k] === undefined) continue;
      if (typeof raw[k] !== "number" || !Number.isFinite(raw[k]) || raw[k] < 0) return { ok: false, error: `${k} inválido` };
      data[k] = Math.round(raw[k] * 100) / 100;
    }
    if (data.racha_continua_h !== undefined && data.racha_continua_h > data.horas_netas + 0.01) {
      return { ok: false, error: "racha_continua_h no puede superar horas_netas" };
    }
    for (const k of ["racha_inicio_iso", "ultimo_dato_medido_iso"]) {
      if (raw[k] === undefined) continue;
      if (typeof raw[k] !== "string" || !Number.isFinite(Date.parse(raw[k]))) return { ok: false, error: `${k} inválido` };
      data[k] = raw[k].trim();
    }
    if (raw.continuidad_declarada !== undefined) {
      if (typeof raw.continuidad_declarada !== "boolean") return { ok: false, error: "continuidad_declarada inválido" };
      data.continuidad_declarada = raw.continuidad_declarada;
    }
  }

  return { ok: true, data };
}

async function readFromUpstash(env, kvKey, expectedAmbito, fetchImpl) {
  const url = env?.UPSTASH_REDIS_REST_URL;
  const token = env?.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  try {
    const resp = await fetchImpl(`${url.replace(/\/+$/, "")}/get/${encodeURIComponent(kvKey)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!resp.ok) return null;
    const json = await resp.json();
    if (!json || typeof json.result !== "string") return null;
    const parsed = JSON.parse(json.result);
    const checked = validateTelemetryPayload(parsed);
    if (!checked.ok || checked.data.ambito !== expectedAmbito) return null;
    return checked.data;
  } catch {
    return null;
  }
}

async function writeToUpstash(env, kvKey, payload, fetchImpl) {
  const url = env?.UPSTASH_REDIS_REST_URL;
  const token = env?.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    return { ok: false, status: 503, error: "almacenamiento KV no configurado" };
  }
  try {
    const resp = await fetchImpl(`${url.replace(/\/+$/, "")}/set/${encodeURIComponent(kvKey)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(JSON.stringify(payload)),
    });
    if (!resp.ok) {
      return { ok: false, status: 502, error: "error escribiendo en KV" };
    }
    return { ok: true, status: 200 };
  } catch {
    return { ok: false, status: 502, error: "KV no disponible" };
  }
}

async function readStaticAssetFallback(env, requestUrl, ambito) {
  const assetPath = ambito === "academico" ? "/data/inbeersa-summary.json" : "/data/telemetry-summary.json";
  if (env?.ASSETS && typeof env.ASSETS.fetch === "function") {
    try {
      const assetUrl = new URL(assetPath, requestUrl).toString();
      const resp = await env.ASSETS.fetch(new Request(assetUrl));
      if (resp.ok) {
        const parsed = await resp.json();
        const checked = validateTelemetryPayload(parsed);
        if (checked.ok && checked.data.ambito === ambito) return checked.data;
      }
    } catch {
      // Continúa al respaldo estático embebido
    }
  }
  return ambito === "academico" ? { ...STATIC_INBEERSA_FALLBACK } : { ...STATIC_FALLBACK_SUMMARY };
}

export async function handleGetTelemetrySummary({
  env = {},
  requestUrl = "https://salviabiot.com/api/telemetry-summary",
  fetchImpl = fetch,
  ahoraMs = Date.now(),
} = {}) {
  const urlObj = new URL(requestUrl);
  const ambito = resolveAmbito(urlObj.searchParams.get("ambito"));
  if (!ambito) {
    return { status: 400, body: { ok: false, error: "ambito inválido" }, cacheControl: "no-store" };
  }

  const kvKey = TELEMETRY_KV_KEYS[ambito];
  const live = await readFromUpstash(env, kvKey, ambito, fetchImpl);
  if (live) {
    return { status: 200, body: anotarFrescura(live, ahoraMs), cacheControl: "public, max-age=60" };
  }
  const fallback = await readStaticAssetFallback(env, requestUrl, ambito);
  return { status: 200, body: anotarFrescura(fallback, ahoraMs), cacheControl: "public, max-age=300" };
}

export async function handlePostTelemetrySummary({
  env = {},
  headers = {},
  rawBody = "",
  fetchImpl = fetch,
} = {}) {
  const expectedToken = env?.TELEMETRY_SYNC_TOKEN;
  if (!expectedToken) {
    return { status: 503, body: { ok: false, error: "sync no configurado" } };
  }
  const authHeader = headers.authorization ?? headers.Authorization ?? "";
  if (!timingSafeBearerMatch(authHeader, expectedToken)) {
    return { status: 401, body: { ok: false, error: "no autorizado" } };
  }
  const contentType = String(headers["content-type"] ?? headers["Content-Type"] ?? "").toLowerCase();
  if (!contentType.includes("application/json")) {
    return { status: 415, body: { ok: false, error: "Content-Type debe ser application/json" } };
  }

  let parsed;
  try {
    parsed = typeof rawBody === "string" ? JSON.parse(rawBody) : rawBody;
  } catch {
    return { status: 400, body: { ok: false, error: "JSON malformado" } };
  }

  const checked = validateTelemetryPayload(parsed);
  if (!checked.ok) {
    return { status: 400, body: { ok: false, error: checked.error } };
  }

  const kvKey = TELEMETRY_KV_KEYS[checked.data.ambito];
  const saved = await writeToUpstash(env, kvKey, checked.data, fetchImpl);
  if (!saved.ok) {
    return { status: saved.status, body: { ok: false, error: saved.error } };
  }
  return { status: 200, body: { ok: true, summary: checked.data } };
}
