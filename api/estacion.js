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

// Último valor verificado contra los CSV de la SD (public/data/estacion-snapshot.json). Acompaña siempre a la cifra en vivo y la reemplaza,
// marcada como respaldo, si Ubidots no responde: la web nunca queda en blanco ni presenta como «en vivo» un número viejo.
export function aplicarSnapshot(cuerpo, snapshot, ahoraMs = Date.now()) {
  if (!snapshot || typeof snapshot.horas_csv !== "number") return cuerpo;
  const verificado = {
    horas: snapshot.horas_csv,
    hasta_iso: snapshot.hasta_iso,
    contador_estacion_horas: snapshot.contador_estacion?.horas ?? null,
    diferencia_pct: snapshot.contador_estacion?.diferencia_pct ?? null,
    estado_verificacion: snapshot.estado_verificacion,
    regla: snapshot.regla,
  };
  if (cuerpo && !cuerpo.error) return { ...cuerpo, verificado };
  const t = Date.parse(snapshot.hasta_iso);
  const edad = Number.isFinite(t) ? Math.max(0, Math.round((ahoraMs - t) / 1000)) : null;
  return {
    estacion: snapshot.estacion,
    horas: snapshot.horas_csv,
    ciclos: snapshot.ciclos_csv,
    reinicios_falla: null,
    ultimo_dato_iso: snapshot.hasta_iso,
    edad_s: edad,
    obsoleto: true,
    fuente: "respaldo: CSV de la SD (la lectura en vivo no está disponible)",
    estado_verificacion: snapshot.estado_verificacion,
    verificado,
  };
}

// Histórico total de funcionamiento y corrida continua más larga, transversales a todas las fuentes (JSON generado desde los CSV:
// public/data/horas-historicas.json). Las campañas cerradas salen del CSV; la campaña en curso usa el contador vivo de la estación
// si es coherente con el CSV (nunca baja, y no crece más que el tiempo real transcurrido); si no, usa el último CSV.
export function calcularHistorico(hh, vivo, ahoraMs = Date.now()) {
  if (!hh || !Array.isArray(hh.campanas)) return null;
  const cerradas = hh.campanas.filter((c) => !c.en_curso).reduce((a, c) => a + c.horas, 0);
  const curso = hh.campanas.find((c) => c.en_curso);
  const enCurso = hh.corrida_en_curso;
  if (!curso || !enCurso) return null;
  const tCsv = Date.parse(enCurso.hasta);
  const transcurridas = Number.isFinite(tCsv) ? Math.max(0, (ahoraMs - tCsv) / 3600000) : 0;
  let horas = curso.horas;
  let fuente = "csv";
  if (vivo && typeof vivo.horas === "number" && !vivo.error) {
    const coherente = vivo.horas >= curso.horas - 0.5 && vivo.horas <= curso.horas + transcurridas + 1;
    if (coherente) {
      horas = Math.max(vivo.horas, curso.horas);
      fuente = "contador_estacion";
    } else {
      fuente = "en_revision";
    }
  }
  const corridaActual = Math.round((horas - enCurso.horas_previas_a_la_corrida) * 100) / 100;
  const record = hh.despliegue_mas_largo_auditado;
  const dep = hh.despliegue_en_curso;
  const redondeo = Math.round(horas * 100) / 100;
  const supera = redondeo > record.horas;
  return {
    total_h: Math.round((cerradas + horas) * 100) / 100,
    campanas: hh.historico_total_campanas,
    // Despliegue más largo = horas netas de una campaña (la regla de 2 h ya descarta las interrupciones; puede ser fraccionado).
    despliegue_mas_largo: supera
      ? { campana: dep.campana, horas: redondeo, en_curso: true, desde: dep.desde }
      : { campana: record.campana, horas: record.horas, en_curso: false },
    despliegue_en_curso: { campana: dep.campana, horas: redondeo, desde: dep.desde, interrupciones: dep.interrupciones, supera_el_record: supera },
    // Detalle estricto: tramo sin ninguna interrupción > 2 h.
    corrida_continua: { campana: enCurso.campana, horas: corridaActual },
    fuente_en_curso: fuente,
    estado_verificacion: fuente === "contador_estacion" ? "DECLARADO" : "VALIDADO",
    regla: hh.regla,
  };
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
