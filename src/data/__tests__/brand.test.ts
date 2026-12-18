import { describe, expect, it } from "vitest";
import { computeTravelTransform, INTRO_TIMELINE } from "../brand";
import { SAMPLING } from "../sampling";

describe("brand: viaje del isotipo hacia la «o» del logo", () => {
  it("devuelve null si algún rectángulo no tiene tamaño", () => {
    expect(
      computeTravelTransform(
        { left: 0, top: 0, width: 0, height: 0 },
        { left: 0, top: 0, width: 600, height: 260 },
      ),
    ).toBeNull();
  });

  it("escala la «o» del isotipo al diámetro de la «o» del logo", () => {
    const t = computeTravelTransform(
      { left: 100, top: 100, width: 240, height: 240 },
      { left: 0, top: 0, width: 2400, height: 1040 },
    );
    expect(t).not.toBeNull();
    // «o» del logo: 0,068 × 2400 = 163,2 px; «o» del isotipo: 64,6 px.
    expect(t!.scale).toBeCloseTo(163.2 / 64.6, 2);
    // Destino: x = 0,694 × 2400 = 1665,6; origen: 100 + 120.
    expect(t!.dx).toBeCloseTo(1665.6 - 220, 1);
  });

  it("la línea de tiempo es creciente", () => {
    const { travelStart, logoReveal, isotipoFade, end } = INTRO_TIMELINE;
    expect(travelStart).toBeLessThan(logoReveal);
    expect(logoReveal).toBeLessThan(isotipoFade);
    expect(isotipoFade).toBeLessThan(end);
  });
});

describe("SAMPLING", () => {
  it("la cadencia vigente es de 5 minutos y las campañas conservan la real", () => {
    expect(SAMPLING.currentMinutes).toBe(5);
    expect(SAMPLING.byCampaign["CAMPO-002"]).toBeGreaterThan(14);
    expect(SAMPLING.byCampaign["CAMPO-004"]).toBeLessThan(6);
  });
});
