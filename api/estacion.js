// Núcleo de GET /api/estacion: horas de funcionamiento que la propia estación TRB-MYU-KTR-001 publica en Ubidots
// (variables extra de la 5.6.0: horas-operacion, ciclos-total, reinicios-falla; llegan una vez por hora, cada 12 ciclos).
// El token de Ubidots vive SOLO en el servidor (UBIDOTS_TOKEN, ideal de solo lectura) y UBIDOTS_DEVICE es el label del dispositivo.
// Endpoint: GET /api/v1.6/devices/{dispositivo}/{variable}/values/?page_size=1 (devuelve valor y marca de tiempo en ms).
// Honestidad de la cifra: es el contador AUTORREPORTADO de la estación (DECLARADO) hasta cruzarlo con el CSV (vida_estacion.py --cruzar).
export const UBIDOTS_BASE = "https://industrial.api.ubidots.com/api/v1.6/devices";
export const VARIABLES_ESTACION = Object.freeze({ horas: "horas-operacion", ciclos: "ciclos-total", reinicios: "reinicios-falla" });
// La estación publica estas variables cada ~1 h: pasadas 3 h sin dato nuevo se considera obsoleto (apagada, sin red, etc.).
export const OBSOLETO_TRAS_S = 3 * 3600;

async function ultimoValor(dispositivo, variable, token, fetchImpl) {
  const r = await fetchImpl(`${UBIDOTS_BASE}/${encodeURIComponent(dispositivo)}/${encodeURIComponent(variable)}/values/?page_size=1`, {
    headers: { "X-Auth-Token": token },
  });
  if (!r.ok) throw new Error(`ubidots ${r.status}`);
  const j = await r.json();
  const punto = Array.isArray(j?.results) ? j.results[0] : null;
  const valor = Number(punto?.value);
  const ts = Number(punto?.timestamp);
  if (!Number.isFinite(valor) || !Number.isFinite(ts)) throw new Error("respuesta sin valor");
  return { valor, ts };
}

export async function leerEstacion(env, fetchImpl = fetch, ahoraMs = Date.now()) {
  if (!env?.UBIDOTS_TOKEN || !env?.UBIDOTS_DEVICE) return { status: 503, cuerpo: { error: "no configurado" } };
  try {
    const [horas, ciclos, reinicios] = await Promise.all(
      Object.values(VARIABLES_ESTACION).map((v) => ultimoValor(env.UBIDOTS_DEVICE, v, env.UBIDOTS_TOKEN, fetchImpl)),
    );
    const edad = Math.max(0, Math.round((ahoraMs - horas.ts) / 1000));
    return {
      status: 200,
      cuerpo: {
        estacion: "TRB-MYU-KTR-001",
        horas: horas.valor,
        ciclos: ciclos.valor,
        reinicios_falla: reinicios.valor,
        ultimo_dato_iso: new Date(horas.ts).toISOString(),
        edad_s: edad,
        obsoleto: edad > OBSOLETO_TRAS_S,
        fuente: "autorreportado por la estación (Ubidots)",
        estado_verificacion: "DECLARADO",
      },
    };
  } catch {
    return { status: 502, cuerpo: { error: "sin datos de la estación" } }; // sin detalles: nunca se filtra el token ni el dispositivo
  }
}
