import { describe, expect, it } from "vitest";
import { CAMPAIGNS_CATALOG, CAMPAIGNS_SUMMARY } from "../campaignsCatalog";
import { HORAS_HISTORICAS } from "../horasHistoricas.generated";
import { HISTORICO_TOTAL_H, N_CAMPANAS, RECORD_AUDITADO } from "../horasHistoricas";
import { TERRABIT_DATASET_SUMMARY } from "../historicalCampaigns";

describe("horas históricas (fuente única)", () => {
  it("el total es la suma de las campañas y todas las cifras de la web coinciden", () => {
    const suma = Math.round(HORAS_HISTORICAS.campanas.reduce((a, c) => a + c.horas, 0) * 100) / 100;
    expect(HISTORICO_TOTAL_H).toBe(suma);
    expect(CAMPAIGNS_SUMMARY.netHoursTotal).toBe(suma);
    expect(CAMPAIGNS_SUMMARY.totalDeployments).toBe(N_CAMPANAS);
    expect(TERRABIT_DATASET_SUMMARY.fieldDeploymentsCount).toBe(N_CAMPANAS);
    const catalogo = Math.round(CAMPAIGNS_CATALOG.reduce((a, c) => a + c.netHours, 0) * 100) / 100;
    expect(catalogo).toBe(suma);
  });

  it("la campaña en curso es CAMPO-005 y la siguiente CAMPO-006", () => {
    expect(HORAS_HISTORICAS.corrida_en_curso.campana).toBe("CAMPO-005");
    expect(HORAS_HISTORICAS.siguiente_campana).toBe("CAMPO-006");
  });

  it("el récord auditado nunca es menor que la corrida más larga de ninguna campaña cerrada", () => {
    const cerradas = HORAS_HISTORICAS.campanas.filter((c) => !c.en_curso);
    expect(RECORD_AUDITADO.horas).toBe(Math.max(...cerradas.map((c) => c.corrida_mas_larga_h)));
  });
});
