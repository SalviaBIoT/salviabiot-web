import { describe, expect, it, vi } from "vitest";
import { leerEstacion } from "../estacion.js";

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
});
