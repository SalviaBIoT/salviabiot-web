import { describe, expect, it } from "vitest";
import { buildMandarinRecommendation } from "../MandarinPilotAdvisor";

describe("buildMandarinRecommendation", () => {
  it("returns null when all inputs are empty", () => {
    expect(
      buildMandarinRecommendation({
        projectType: "",
        altitudeRange: "",
        connectivity: "",
        scale: "",
      }),
    ).toBeNull();
  });

  it("recommends YKU + WYR + APU for Páramo / Conservation with offline Chaski link", () => {
    const rec = buildMandarinRecommendation({
      projectType: "Conservación / Páramo",
      altitudeRange: "Páramo / Alta Montaña (> 2.800 msnm)",
      connectivity: "Sin señal (Store & Forward)",
      scale: "3–10 nodos",
    });
    expect(rec).not.toBeNull();
    expect(rec?.configBadge).toContain("APU-INT-CHK");
    expect(rec?.layerIds).toEqual(["INT", "CHK"]);
    expect(rec?.suggestedDomains).toContain("APU · Apu (Alta Montaña)");
  });

  it("recommends TRB + WYR with INT/MYU for Research with Wi-Fi/4G", () => {
    const rec = buildMandarinRecommendation({
      projectType: "Investigación / Semillero",
      altitudeRange: "Templado (1.000 – 1.800 msnm)",
      connectivity: "Wi-Fi / Celular 4G",
      scale: "1–2 nodos (Piloto)",
    });
    expect(rec).not.toBeNull();
    expect(rec?.configBadge).toContain("TRB + WYR (INT/MYU-KTR)");
    expect(rec?.layerIds).toEqual(["INT", "MYU", "KTR"]);
  });

  it("recommends Alliance and Regenerative Agriculture architectures", () => {
    const alliance = buildMandarinRecommendation({
      projectType: "Alianza Institucional",
      altitudeRange: "",
      connectivity: "Wi-Fi / Celular 4G",
      scale: "+10 nodos / Red territorial",
    });
    expect(alliance?.suggestedDomains).toContain("TRB · TerraBit (Suelo)");
    expect(alliance?.suggestedDomains).toContain("APU · Apu (Alta Montaña)");

    const agro = buildMandarinRecommendation({
      projectType: "Agricultura Regenerativa",
      altitudeRange: "Templado (1.000 – 1.800 msnm)",
      connectivity: "Wi-Fi / Celular 4G",
      scale: "1–2 nodos (Piloto)",
    });
    expect(agro?.suggestedDomains).toContain("TRB · TerraBit (Suelo)");
    expect(agro?.layerIds).toContain("KTR");
  });
});
