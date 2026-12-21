import { describe, expect, it, vi } from "vitest";
import { aplicarSnapshot, calcularHistorico, leerEstacion } from "../estacion.js";

const AHORA = Date.parse("2026-12-17T20:00:00Z");
const respuesta = (valor, ts) => ({ ok: true, json: async () => ({ results: [{ value: valor, timestamp: ts }] }) });

describe("/api/estacion", () => {
  it("responde 503 si falta el token o el dispositivo", async () => {
    expect((await leerEstacion({})).status).toBe(503);
    expect((await leerEstacion({ UBIDOTS_TOKEN: "t" })).status).toBe(503);
  });

  it("lee las tres variables, marca DECLARADO y calcula la antigüedad", async () => {
    const ts = AHORA - 40 * 60_000;
    const f = vi.fn(async (url) => {
      if (url.includes("/horas-operacion/")) return respuesta(160.5, ts);
      if (url.includes("/ciclos-total/")) return respuesta(1900, ts);
      return respuesta(0, ts);
    });
    const r = await leerEstacion({ UBIDOTS_TOKEN: "tok", UBIDOTS_DEVICE: "dev" }, f, AHORA);
    expect(r.status).toBe(200);
    expect(r.cuerpo).toMatchObject({ horas: 160.5, ciclos: 1900, reinicios_falla: 0, edad_s: 2400, obsoleto: false, estado_verificacion: "DECLARADO" });
    expect(f.mock.calls[0][1].headers["X-Auth-Token"]).toBe("tok");
    expect(JSON.stringify(r.cuerpo)).not.toContain("tok");
  });

  it("marca obsoleto pasadas 3 h sin dato", async () => {
    const f = async () => respuesta(10, AHORA - 4 * 3600_000);
    const r = await leerEstacion({ UBIDOTS_TOKEN: "t", UBIDOTS_DEVICE: "d" }, f, AHORA);
    expect(r.cuerpo.obsoleto).toBe(true);
  });

  it("502 genérico si Ubidots falla o responde sin valor (sin filtrar detalles)", async () => {
    const mal = await leerEstacion({ UBIDOTS_TOKEN: "t", UBIDOTS_DEVICE: "d" }, async () => ({ ok: false, status: 401 }), AHORA);
    expect(mal.status).toBe(502);
    expect(JSON.stringify(mal.cuerpo)).not.toContain("401");
    const vacio = await leerEstacion({ UBIDOTS_TOKEN: "t", UBIDOTS_DEVICE: "d" }, async () => ({ ok: true, json: async () => ({ results: [] }) }), AHORA);
    expect(vacio.status).toBe(502);
  });

  it("aplicarSnapshot añade el valor verificado y, sin lectura en vivo, responde con el respaldo marcado obsoleto", () => {
    const snap = {
      estacion: "TRB-MYU-KTR-001", horas_csv: 198.56, ciclos_csv: 2348, hasta_iso: "2026-12-19T08:14:33-05:00",
      contador_estacion: { horas: 190.4, diferencia_pct: 0.01 }, estado_verificacion: "VALIDADO", regla: "r",
    };
    const vivo = aplicarSnapshot({ horas: 200, obsoleto: false }, snap);
    expect(vivo.horas).toBe(200);
    expect(vivo.verificado).toMatchObject({ horas: 198.56, diferencia_pct: 0.01 });
    const resp = aplicarSnapshot({ error: "no configurado" }, snap, Date.parse("2026-12-21T20:14:33Z"));
    expect(resp).toMatchObject({ horas: 198.56, obsoleto: true, reinicios_falla: null });
    expect(resp.edad_s).toBeGreaterThan(48 * 3600);
    expect(aplicarSnapshot({ error: "x" }, null)).toEqual({ error: "x" });
  });

  const HH = {
    regla: "r",
    historico_total_campanas: 5,
    corrida_mas_larga_auditada: { campana: "CAMPO-002", horas: 207.66 },
    despliegue_mas_largo_auditado: { campana: "CAMPO-002", horas: 207.66 },
    despliegue_en_curso: { campana: "CAMPO-005", desde: "2026-12-10T19:07:36-05:00", interrupciones: 2 },
    corrida_en_curso: { campana: "CAMPO-005", horas_al_ultimo_csv: 181.58, hasta: "2026-12-19T08:14:33-05:00", horas_previas_a_la_corrida: 16.98 },
    campanas: [
      { codigo: "CAMPO-001", horas: 50.5, en_curso: false },
      { codigo: "CAMPO-002", horas: 207.66, en_curso: false },
      { codigo: "CAMPO-003", horas: 172.0, en_curso: false },
      { codigo: "CAMPO-004", horas: 97.14, en_curso: false },
      { codigo: "CAMPO-005", horas: 198.56, en_curso: true },
    ],
  };

  it("calcularHistorico: sin lectura viva usa el CSV; con contador coherente suma y supera el récord", () => {
    const hasta = Date.parse("2026-12-19T08:14:33-05:00");
    const csv = calcularHistorico(HH, null, hasta + 3600_000);
    expect(csv.total_h).toBeCloseTo(725.86, 2);
    expect(csv.despliegue_mas_largo).toMatchObject({ campana: "CAMPO-002", en_curso: false });
    expect(csv.fuente_en_curso).toBe("csv");
    const vivo = calcularHistorico(HH, { horas: 198.56 + 55.3 }, hasta + 55.3 * 3600_000);
    expect(vivo.total_h).toBeCloseTo(527.3 + 253.86, 2);
    expect(vivo.corrida_continua.horas).toBeCloseTo(236.88, 2);
    expect(vivo.despliegue_en_curso.horas).toBeCloseTo(253.86, 2);
    expect(vivo.despliegue_mas_largo).toMatchObject({ campana: "CAMPO-005", en_curso: true });
    expect(vivo.fuente_en_curso).toBe("contador_estacion");
  });

  it("calcularHistorico: un contador incoherente (baja o crece más que el tiempo real) queda en revisión y no se usa", () => {
    const hasta = Date.parse("2026-12-19T08:14:33-05:00");
    const baja = calcularHistorico(HH, { horas: 40 }, hasta + 3600_000);
    expect(baja.fuente_en_curso).toBe("en_revision");
    expect(baja.total_h).toBeCloseTo(725.86, 2);
    const salta = calcularHistorico(HH, { horas: 900 }, hasta + 3600_000);
    expect(salta.fuente_en_curso).toBe("en_revision");
    expect(calcularHistorico(null, null)).toBeNull();
  });
});
