import { FILAS_CRUDAS_TOTAL, HISTORICO_TOTAL_H, MUESTRAS_VALIDAS_TOTAL, N_CAMPANAS, NETAS_DE, SIGUIENTE_CAMPANA } from "./horasHistoricas";

export interface CampaignCatalogEntry {
  publicCode: string;
  fileCode: string;
  csvFile: string;
  windowDates: string;
  hwFwVersion: string;
  rawCsvRows: number;
  validSamples: number;
  netHours: number;
}

export const CAMPAIGNS_CATALOG: CampaignCatalogEntry[] = [
  {
    publicCode: "CAMPO-001",
    fileCode: "CAMPO-001",
    csvFile: "/data/CAMPO-001_TerraBit_Mayo_2026.csv",
    windowDates: "09–11 may 2026",
    hwFwVersion: "TerraBit v4.1",
    rawCsvRows: 608,
    validSamples: 608,
    netHours: 50.5,
  },
  {
    publicCode: "CAMPO-002",
    fileCode: "CAMPO-002",
    csvFile: "/data/CAMPO-002_TerraBit_Julio_2026.csv",
    windowDates: "20–28 jul 2026",
    hwFwVersion: "TerraBit v4.2",
    rawCsvRows: 834,
    validSamples: 834,
    netHours: 207.66,
  },
  {
    publicCode: "CAMPO-003",
    fileCode: "CAMPO-003",
    csvFile: "/data/CAMPO-003_TerraBit_Octubre_2026.csv",
    windowDates: "18–25 oct 2026",
    hwFwVersion: "TerraBit v4.4",
    rawCsvRows: 687,
    validSamples: 687,
    netHours: NETAS_DE("CAMPO-003"),
  },
  {
    publicCode: "CAMPO-004",
    fileCode: "CAMPO-004",
    csvFile: "/data/CAMPO-004_TerraBit_INTI_Nov2026.csv",
    windowDates: "11–15 nov 2026",
    hwFwVersion: "TRB-MYU-KTR-001 v4.5",
    rawCsvRows: 1146,
    validSamples: 1144,
    netHours: 97.14,
  },
  {
    publicCode: "CAMPO-005",
    fileCode: "CAMPO-005",
    csvFile: "/data/CAMPO-005_TerraBit_INTI_Patio_Dic2026.csv",
    windowDates: "10–19 dic 2026 (en curso)",
    hwFwVersion: "TRB-MYU-KTR-001 · 5.4.3 → 5.6.0",
    rawCsvRows: 2348,
    validSamples: 2348,
    netHours: NETAS_DE("CAMPO-005"),
  },
];

export const CAMPAIGNS_SUMMARY = {
  totalDeployments: N_CAMPANAS,
  rawCsvRowsTotal: FILAS_CRUDAS_TOTAL,
  validSamplesTotal: MUESTRAS_VALIDAS_TOTAL,
  excludedColdStartRows: 2,
  netHoursTotal: HISTORICO_TOTAL_H,
  campo004RawRows: 1146,
  campo004ValidSamples: 1144,
  campo004WindowHours: 97.54,
  campo004NetHours: 97.14,
  campo004ExpectedCycles: 1147,
  campo004AvailabilityPct: 99.6,
  campo004SueloASatCount: 500,
  campo004SueloASatPct: 43.6,
  campo004SueloBSatCount: 377,
  campo004SueloBSatPct: 32.9,
  nextMilestoneCode: SIGUIENTE_CAMPANA,
  nextMilestoneHours: 1000,
} as const;
