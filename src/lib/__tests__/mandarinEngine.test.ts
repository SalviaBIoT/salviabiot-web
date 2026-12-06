import { describe, expect, it } from "vitest";
import {
  analyzeWithMandarin,
  calculateVpdKpa,
  SENSOR_PRESETS,
  type SensorReading,
} from "../mandarinEngine";

function makeReading(overrides: Partial<SensorReading> = {}): SensorReading {
  return {
    ...SENSOR_PRESETS[1],
    ...overrides,
  };
}

describe("mandarinEngine", () => {
  it("computes VPD using Tetens equation with realistic psychrometric values", () => {
    const vpd = calculateVpdKpa(20, 50);
    // e_s(20 °C) ≈ 2.338 kPa → VPD at 50% RH ≈ 1.17 kPa
    expect(vpd).toBeGreaterThan(1.1);
    expect(vpd).toBeLessThan(1.25);

    expect(calculateVpdKpa(25, 100)).toBe(0);
  });

  it("returns optimal diagnosis for balanced coffee farm reading", () => {
    const diag = analyzeWithMandarin(
      makeReading({
        soilMoisturePct: 62,
        airTempC: 22,
        relHumidityPct: 70,
        batteryV: 4.1,
      }),
    );
    expect(diag.overallSeverity).toBe("optimal");
    expect(diag.overallStatus).toBe("ESTABLE");
    expect(diag.slices.length).toBeGreaterThanOrEqual(3);
  });

  it("flags critical battery and sensor fault modes cleanly", () => {
    const lowBatt = analyzeWithMandarin(makeReading({ batteryV: 3.35 }));
    expect(lowBatt.overallSeverity).toBe("critical");

    const frozen = analyzeWithMandarin(makeReading({ sensorFault: "frozen" }));
    expect(frozen.overallSeverity).toBe("critical");
    expect(frozen.overallStatus).toBe("FALLA DE SENSOR");

    const offline = analyzeWithMandarin(makeReading({ sensorFault: "offline" }));
    expect(offline.overallSeverity).toBe("critical");
    expect(offline.overallStatus).toBe("FALLA DE SENSOR");
  });

  it("handles extreme dry soil and rain forecast interlock", () => {
    const dry = analyzeWithMandarin(
      makeReading({
        soilMoisturePct: 18,
        airTempC: 31,
        relHumidityPct: 32,
        rainForecast: false,
      }),
    );
    expect(dry.overallSeverity).toBe("critical");

    const rainDeferred = analyzeWithMandarin(
      makeReading({
        biomeType: "cafe",
        soilMoisturePct: 38,
        rainForecast: true,
      }),
    );
    expect(rainDeferred.irrigation.mode).toBe("SUSPENDIDO");

    const paramo = analyzeWithMandarin({ ...SENSOR_PRESETS[0], rainForecast: true });
    expect(paramo.irrigation.mode).toBe("CONSERVACIÓN");
  });
});
