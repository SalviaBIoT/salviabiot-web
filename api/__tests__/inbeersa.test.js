import { describe, expect, it, vi } from "vitest";
import { calcularHoras, leerInbeersa } from "../inbeersa.js";
import { STATIC_INBEERSA_FALLBACK, validateTelemetryPayload } from "../telemetry-summary.js";

const H = 3600000;
const MIN = 60000;
// Libro fijo con un tramo declarado, para probar la lógica sin depender de las cifras publicadas.
const libro = {
  ...STATIC_INBEERSA_FALLBACK,
  horas_netas: 299.2,
  racha_continua_h: 217.01,
  horas_declaradas: 55.86,
  continuidad_declarada: true,
  ultima_actualizacion_iso: "2026-12-21T16:05:12-05:00",
  ultimo_dato_medido_iso: "2026-12-19T08:13:42-05:00",
};
const ref = Date.parse(libro.ultimo_dato_medido_iso);
const corte = Date.parse(libro.ultima_actualizacion_iso);
const serie = (desde, hasta, paso = 5 * MIN) => {
  const a = [];
  for (let t = desde; t <= hasta; t += paso) a.push(t);
  return a;
};
const redondear = (x) => Math.round(x * 100) / 100;

describe("calcularHoras (InBeersa)", () => {
  it("libro + Ubidots continuo: confirma y suma lo medido más allá del corte", () => {
    const temp = serie(ref + 5 * MIN, corte + 3 * H);
    const r = calcularHoras({ libro, ahoraMs: corte + 3 * H + 10 * MIN, temp });
    const extra = (temp.at(-1) - corte) / H;
    expect(r.estado).toBe("en_marcha");
    expect(r.horas_netas).toBe(redondear(libro.horas_netas + extra));
    expect(r.racha_continua_h).toBe(redondear(libro.racha_continua_h + extra));
    expect(extra).toBeGreaterThan(2.9);
    expect(r.continuidad).toBe("declarada");
  });

  it("último punto viejo: sin_confirmar y no sigue contando", () => {
    const temp = serie(ref + 5 * MIN, corte + H);
    const r = calcularHoras({ libro, ahoraMs: corte + 5 * H, temp });
    expect(r.estado).toBe("sin_confirmar");
    expect(r.horas_netas).toBe(redondear(libro.horas_netas + (temp.at(-1) - corte) / H));
  });

  it("hueco > 2 h dentro de lo declarado: revisar y cifra del libro congelada", () => {
    const temp = [...serie(ref + 5 * MIN, ref + 10 * H), ...serie(ref + 14 * H, corte + H)];
    const r = calcularHoras({ libro, ahoraMs: corte + H + 5 * MIN, temp });
    expect(r.estado).toBe("revisar");
    expect(r.horas_netas).toBe(libro.horas_netas);
    expect(r.racha_continua_h).toBe(libro.racha_continua_h);
  });

  it("sin puntos nuevos: libro congelado", () => {
    const r = calcularHoras({ libro, ahoraMs: corte + 30 * MIN, temp: [] });
    expect(r).toMatchObject({ estado: "sin_confirmar", fuente: "libro", horas_netas: libro.horas_netas });
  });

  it("firmware v2.5.0 publicando: manda el contador de la estación y suma lo transcurrido", () => {
    const t0 = corte + 100 * H;
    const r = calcularHoras({
      libro,
      ahoraMs: t0 + 40 * MIN,
      ultimoTemp: t0 + 35 * MIN,
      horas: { valor: 400, ts: t0 },
      racha: { valor: 318, ts: t0 },
    });
    expect(r).toMatchObject({ estado: "en_marcha", horas_netas: 400.58, racha_continua_h: 318.58, continuidad: "medida" });
  });

  it("firmware publicando pero la estación dejó de enviar: congelado", () => {
    const t0 = corte + 100 * H;
    const r = calcularHoras({
      libro,
      ahoraMs: t0 + 9 * H,
      ultimoTemp: t0 + 20 * MIN,
      horas: { valor: 400, ts: t0 },
      racha: { valor: 318, ts: t0 },
    });
    expect(r).toMatchObject({ estado: "sin_confirmar", horas_netas: 400 });
  });

  it("nunca baja del libro", () => {
    const r = calcularHoras({ libro, ahoraMs: corte, temp: serie(ref + 5 * MIN, ref + 10 * H) });
    expect(r.horas_netas).toBeGreaterThanOrEqual(libro.horas_netas);
  });
});

describe("leerInbeersa", () => {
  const env = { UBIDOTS_INBEERSA_TOKEN: "tok-secreto", UBIDOTS_INBEERSA_DEVICE: "inbeersa-nodo01" };

  it("sin variables propias reutiliza UBIDOTS_TOKEN y lee el dispositivo de InBeersa, no el de TerraBit", async () => {
    const fetchMock = vi.fn(async () => ({ ok: true, json: async () => ({ results: [{ value: 24, timestamp: corte }], next: null }) }));
    const r = await leerInbeersa({
      env: { UBIDOTS_TOKEN: env.UBIDOTS_INBEERSA_TOKEN, UBIDOTS_DEVICE: "otro-dispositivo" },
      libro,
      fetchImpl: fetchMock,
      ahoraMs: corte + 10 * MIN,
    });
    expect(r.status).toBe(200);
    expect(fetchMock.mock.calls.every(([url]) => url.includes("/inbeersa-nodo01/"))).toBe(true);
    expect(fetchMock.mock.calls[0][1].headers["X-Auth-Token"]).toBe(env.UBIDOTS_INBEERSA_TOKEN);
    expect(JSON.stringify(r.cuerpo)).not.toContain(env.UBIDOTS_INBEERSA_TOKEN);
  });

  it("503 si no está configurado", async () => {
    const r = await leerInbeersa({ env: {}, libro });
    expect(r.status).toBe(503);
  });

  it("sin variables del firmware (404) recorre temperatura_interna y confirma continuidad", async () => {
    const ahora = corte + 2 * H;
    const puntos = serie(ref + 5 * MIN, ahora - 3 * MIN).reverse(); // Ubidots devuelve lo más nuevo primero
    const fetchMock = vi.fn(async (url) => {
      if (url.includes("horas_func") || url.includes("racha_continua_h")) return { ok: false, status: 404 };
      if (url.includes("page_size=1&") || url.endsWith("page_size=1")) {
        return { ok: true, json: async () => ({ results: [{ value: 24.5, timestamp: puntos[0] }] }) };
      }
      return { ok: true, json: async () => ({ results: puntos.map((t) => ({ value: 24, timestamp: t })), next: null }) };
    });
    const r = await leerInbeersa({ env, libro, fetchImpl: fetchMock, ahoraMs: ahora });
    expect(r.status).toBe(200);
    expect(r.cuerpo.estado).toBe("en_marcha");
    expect(r.cuerpo.horas_netas).toBeGreaterThan(libro.horas_netas);
    expect(r.cuerpo.horas_declaradas).toBe(libro.horas_declaradas);
    expect(JSON.stringify(r.cuerpo)).not.toContain("tok-secreto");
    expect(fetchMock.mock.calls[0][1].headers["X-Auth-Token"]).toBe("tok-secreto");
  });

  it("historial más largo que las páginas permitidas: revisar, nunca afirmar continuidad", async () => {
    const fetchMock = vi.fn(async (url) => {
      if (url.includes("horas_func") || url.includes("racha_continua_h")) return { ok: false, status: 404 };
      return { ok: true, json: async () => ({ results: [{ value: 24, timestamp: corte }], next: "https://industrial.api.ubidots.com/siguiente" }) };
    });
    const r = await leerInbeersa({ env, libro, fetchImpl: fetchMock, ahoraMs: corte + 10 * MIN });
    expect(r.cuerpo.estado).toBe("revisar");
    expect(r.cuerpo.horas_netas).toBe(libro.horas_netas);
  });

  it("Ubidots caído: 502 sin filtrar token ni dispositivo", async () => {
    const r = await leerInbeersa({ env, libro, fetchImpl: vi.fn(async () => { throw new Error("red"); }) });
    expect(r.status).toBe(502);
    expect(JSON.stringify(r.cuerpo)).not.toMatch(/tok-secreto|inbeersa-nodo01/);
  });
});

describe("esquema del resumen académico", () => {
  it("acepta los campos de racha y desglose, y el respaldo estático es válido", () => {
    const ok = validateTelemetryPayload(STATIC_INBEERSA_FALLBACK);
    expect(ok.ok).toBe(true);
    expect(ok.data).toMatchObject({ racha_continua_h: 452.84, horas_declaradas: 0, continuidad_declarada: false });
  });
  it("rechaza racha mayor que el total, campos negativos o mal tipados", () => {
    expect(validateTelemetryPayload({ ...STATIC_INBEERSA_FALLBACK, racha_continua_h: 999 }).ok).toBe(false);
    expect(validateTelemetryPayload({ ...STATIC_INBEERSA_FALLBACK, horas_declaradas: -1 }).ok).toBe(false);
    expect(validateTelemetryPayload({ ...STATIC_INBEERSA_FALLBACK, continuidad_declarada: "si" }).ok).toBe(false);
    expect(validateTelemetryPayload({ ...STATIC_INBEERSA_FALLBACK, ultimo_dato_medido_iso: "mañana" }).ok).toBe(false);
  });
});
