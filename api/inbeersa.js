// Núcleo de GET /api/inbeersa: horas de funcionamiento y racha continua de la estación ACADÉMICA InBeersa (Semillero Kilby, UTP).
// Independiente de SalviaBIoT: no se suma a las horas de TerraBit. Fuente de verdad: el libro del repo Estacion_InBeersa
// (docs/libro_horas.json), publicado aquí como public/data/inbeersa-summary.json, más lo que la estación manda a Ubidots.
// Regla común del ecosistema: hueco entre ciclos <= 2 h = funcionamiento; > 2 h = interrupción (no cuenta). Racha = tiempo desde la última interrupción.
//
// Secretos SOLO en el servidor (ideal: token de solo lectura): UBIDOTS_INBEERSA_TOKEN y UBIDOTS_INBEERSA_DEVICE (label `inbeersa-nodo01`).
// Si no están, se reutiliza UBIDOTS_TOKEN (misma cuenta) con el dispositivo `inbeersa-nodo01`; si ese token no puede leerlo, se sirve el libro.
// Rutas (misma forma que /api/estacion): GET /api/v1.6/devices/{dispositivo}/{variable}/values/?page_size=1 -> results[0].{value,timestamp ms}.
// Los parámetros `start` y `page_size=1000` + `next` del recorrido de continuidad están por VERIFICAR contra una respuesta real de Ubidots.
//
// Estados: "en_marcha" (hay dato reciente que lo confirma), "sin_confirmar" (cifras congeladas: no se sigue contando),
//          "revisar" (Ubidots muestra un hueco > 2 h que contradice la continuidad declarada: se sirve la cifra del libro congelada).
export const UBIDOTS_BASE = "https://industrial.api.ubidots.com/api/v1.6/devices";
export const VARIABLES_INBEERSA = Object.freeze({
  temperatura: "temperatura_interna",
  horas: "horas_func",
  racha: "racha_continua_h",
});
// 40 páginas de 1000 puntos = unos 138 días a un dato cada 5 min; queda bajo el límite de 50 subpeticiones de Cloudflare (plan gratuito).
export const DISPOSITIVO_INBEERSA = "inbeersa-nodo01";
export const MAX_PAGINAS = 40;
const H = 3600000;
const r2 = (x) => Math.round(x * 100) / 100;

/**
 * Lógica pura (sin red). `libro` = contenido de public/data/inbeersa-summary.json.
 * `temp`: timestamps (ms) de temperatura_interna posteriores al último dato medido. `horas`/`racha`: último valor del firmware v2.5.0 (o null).
 */
export function calcularHoras({ libro, ahoraMs, temp = [], horas = null, racha = null, ultimoTemp = null }) {
  const validezMs = (libro.max_gap_minutes ?? 120) * 60000;
  const corte = Date.parse(libro.ultima_actualizacion_iso);
  const ref = Date.parse(libro.ultimo_dato_medido_iso ?? libro.ultima_actualizacion_iso);
  const base = {
    horas_netas: libro.horas_netas,
    racha_continua_h: libro.racha_continua_h ?? null,
    estado: "sin_confirmar",
    continuidad: libro.continuidad_declarada ? "declarada" : "medida",
    ultima_confirmacion_iso: libro.ultima_actualizacion_iso,
    fuente: "libro",
  };

  // 1) Firmware v2.5.0 publicando: manda el contador de la estación (ya parte de la semilla del libro)
  if (horas && racha) {
    const fresco = ultimoTemp != null && ahoraMs - ultimoTemp <= validezMs;
    const delta = fresco ? Math.min(Math.max(ultimoTemp - horas.ts, 0), 2 * H) / H : 0;
    return {
      ...base,
      horas_netas: r2(horas.valor + delta),
      racha_continua_h: r2(racha.valor + delta),
      estado: fresco ? "en_marcha" : "sin_confirmar",
      continuidad: "medida",
      ultima_confirmacion_iso: new Date(fresco ? ultimoTemp : horas.ts).toISOString(),
      fuente: "autorreportado por la estación (Ubidots)",
    };
  }

  // 2) Libro + continuidad comprobada con los puntos de Ubidots desde el último dato medido
  const pts = temp.filter((t) => t > ref).sort((a, b) => a - b);
  if (pts.length === 0) return base;
  let prev = ref;
  for (const p of pts) {
    if (p - prev > validezMs) return { ...base, estado: "revisar" };
    prev = p;
  }
  const extra = Math.max(prev - corte, 0) / H;
  return {
    ...base,
    horas_netas: r2(libro.horas_netas + extra),
    racha_continua_h: libro.racha_continua_h == null ? null : r2(libro.racha_continua_h + extra),
    estado: ahoraMs - prev <= validezMs ? "en_marcha" : "sin_confirmar",
    ultima_confirmacion_iso: new Date(prev).toISOString(),
    fuente: "libro + Ubidots (temperatura_interna)",
  };
}

async function pedir(ruta, token, fetchImpl) {
  const r = await fetchImpl(ruta, { headers: { "X-Auth-Token": token } });
  if (!r.ok) throw new Error(`ubidots ${r.status}`);
  return r.json();
}

async function ultimoValor(dispositivo, variable, token, fetchImpl) {
  const j = await pedir(
    `${UBIDOTS_BASE}/${encodeURIComponent(dispositivo)}/${encodeURIComponent(variable)}/values/?page_size=1`,
    token,
    fetchImpl,
  );
  const p = Array.isArray(j?.results) ? j.results[0] : null;
  const valor = Number(p?.value);
  const ts = Number(p?.timestamp);
  return Number.isFinite(valor) && Number.isFinite(ts) ? { valor, ts } : null;
}

// Las variables del firmware pueden no existir todavía (v2.5.0 sin flashear): un 404 equivale a «sin dato», no a un fallo.
async function ultimoOpcional(dispositivo, variable, token, fetchImpl) {
  try {
    return await ultimoValor(dispositivo, variable, token, fetchImpl);
  } catch {
    return null;
  }
}

export async function leerInbeersa({ env, libro, fetchImpl = fetch, ahoraMs = Date.now() }) {
  const token = env?.UBIDOTS_INBEERSA_TOKEN || env?.UBIDOTS_TOKEN;
  const dev = env?.UBIDOTS_INBEERSA_DEVICE || DISPOSITIVO_INBEERSA;
  if (!token) return { status: 503, cuerpo: { error: "no configurado" } };
  try {
    const [horas, racha, t1] = await Promise.all([
      ultimoOpcional(dev, VARIABLES_INBEERSA.horas, token, fetchImpl),
      ultimoOpcional(dev, VARIABLES_INBEERSA.racha, token, fetchImpl),
      ultimoValor(dev, VARIABLES_INBEERSA.temperatura, token, fetchImpl),
    ]);

    let temp = [];
    let completo = true;
    if (!(horas && racha)) {
      const ref = Date.parse(libro.ultimo_dato_medido_iso ?? libro.ultima_actualizacion_iso);
      let ruta = `${UBIDOTS_BASE}/${encodeURIComponent(dev)}/${VARIABLES_INBEERSA.temperatura}/values/?start=${ref}&page_size=1000`;
      for (let i = 0; ruta && i < MAX_PAGINAS; i++) {
        const j = await pedir(ruta, token, fetchImpl);
        temp.push(...(j.results ?? []).map((x) => Number(x.timestamp)).filter(Number.isFinite));
        ruta = j.next || null;
      }
      completo = !ruta;
    }
    // Si no cupo todo el historial en las páginas permitidas no se puede afirmar continuidad: se congela en `revisar`.
    const r = completo
      ? calcularHoras({ libro, ahoraMs, temp, horas, racha, ultimoTemp: t1?.ts ?? null })
      : { ...calcularHoras({ libro, ahoraMs }), estado: "revisar" };
    const edad = Math.max(0, Math.round((ahoraMs - Date.parse(r.ultima_confirmacion_iso)) / 1000));
    return {
      status: 200,
      cuerpo: {
        estacion: "inbeersa",
        ...r,
        horas_declaradas: libro.horas_declaradas ?? 0,
        edad_s: Number.isFinite(edad) ? edad : null,
        estado_verificacion: "DECLARADO",
        regla: "hueco <= 2 h = funcionamiento; > 2 h = interrupcion (no cuenta)",
      },
    };
  } catch {
    return { status: 502, cuerpo: { error: "sin datos de la estación" } }; // sin detalles: nunca se filtra el token ni el dispositivo
  }
}
