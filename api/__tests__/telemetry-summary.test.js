import { describe, expect, it, vi } from "vitest";
import {
  STATIC_FALLBACK_SUMMARY,
  STATIC_INBEERSA_FALLBACK,
  handleGetTelemetrySummary,
  handlePostTelemetrySummary,
  validateTelemetryPayload,
} from "../telemetry-summary.js";

describe("/api/telemetry-summary", () => {
  it("falls back to static summary for salviabiot and academico (InBeersa)", async () => {
    const resSalvia = await handleGetTelemetrySummary({ env: {} });
    expect(resSalvia.status).toBe(200);
    expect(resSalvia.body).toEqual(STATIC_FALLBACK_SUMMARY);

    const resInBeersa = await handleGetTelemetrySummary({
      env: {},
      requestUrl: "https://salviabiot.com/api/telemetry-summary?ambito=academico",
    });
    expect(resInBeersa.status).toBe(200);
    expect(resInBeersa.body).toEqual(STATIC_INBEERSA_FALLBACK);
  });

  it("reads live summary from Upstash KV when configured and valid", async () => {
    const livePayload = {
      ambito: "salviabiot",
      horas_netas: 600.5,
      muestras_validas: 3800,
      campanas_activas: 5,
      ultima_actualizacion_iso: "2026-12-17T15:00:00-05:00",
      fuente: "sqlite_platform",
      estado_verificacion: "VALIDADO",
      max_gap_minutes: 30,
    };
    const fetchMock = vi.fn(async () => ({
      ok: true,
      json: async () => ({ result: JSON.stringify(livePayload) }),
    }));

    const res = await handleGetTelemetrySummary({
      env: { UPSTASH_REDIS_REST_URL: "https://kv.example", UPSTASH_REDIS_REST_TOKEN: "tok" },
      fetchImpl: fetchMock,
    });
    expect(res.status).toBe(200);
    expect(res.body).toEqual(livePayload);
  });

  it("rejects POST without valid Bearer token or invalid ambito", async () => {
    const unauth = await handlePostTelemetrySummary({
      env: { TELEMETRY_SYNC_TOKEN: "secret-123" },
      headers: { authorization: "Bearer wrong", "content-type": "application/json" },
      rawBody: "{}",
    });
    expect(unauth.status).toBe(401);

    const badAmbito = await handlePostTelemetrySummary({
      env: { TELEMETRY_SYNC_TOKEN: "secret-123" },
      headers: { authorization: "Bearer secret-123", "content-type": "application/json" },
      rawBody: JSON.stringify({ ...STATIC_FALLBACK_SUMMARY, ambito: "otro" }),
    });
    expect(badAmbito.status).toBe(400);
    expect(validateTelemetryPayload({ ...STATIC_FALLBACK_SUMMARY, horas_netas: -1 }).ok).toBe(false);
  });

  it("persists valid salviabiot and academico summaries to separate KV keys", async () => {
    const fetchMock = vi.fn(async () => ({ ok: true }));
    const resSalvia = await handlePostTelemetrySummary({
      env: {
        TELEMETRY_SYNC_TOKEN: "secret-123",
        UPSTASH_REDIS_REST_URL: "https://kv.example",
        UPSTASH_REDIS_REST_TOKEN: "tok",
      },
      headers: { authorization: "Bearer secret-123", "content-type": "application/json" },
      rawBody: JSON.stringify(STATIC_FALLBACK_SUMMARY),
      fetchImpl: fetchMock,
    });
    expect(resSalvia.status).toBe(200);

    const resInBeersa = await handlePostTelemetrySummary({
      env: {
        TELEMETRY_SYNC_TOKEN: "secret-123",
        UPSTASH_REDIS_REST_URL: "https://kv.example",
        UPSTASH_REDIS_REST_TOKEN: "tok",
      },
      headers: { authorization: "Bearer secret-123", "content-type": "application/json" },
      rawBody: JSON.stringify(STATIC_INBEERSA_FALLBACK),
      fetchImpl: fetchMock,
    });
    expect(resInBeersa.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[0][0]).toContain("salviabiot%3Atelemetry_summary%3Av1");
    expect(fetchMock.mock.calls[1][0]).toContain("salviabiot%3Ainbeersa_summary%3Av1");
  });
});
