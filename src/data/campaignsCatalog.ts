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
    fileCode: "CAMPO-000A",
    csvFile: "/data/CAMPO-000A_TerraBit_Mayo_2026.csv",
    windowDates: "09–11 may 2026",
    hwFwVersion: "TerraBit v4.1",
    rawCsvRows: 608,
    validSamples: 608,
    netHours: 50.5,
  },
  {
    publicCode: "CAMPO-002",
    fileCode: "CAMPO-000B",
    csvFile: "/data/CAMPO-000B_TerraBit_Julio_2026.csv",
    windowDates: "20–28 jul 2026",
    hwFwVersion: "TerraBit v4.2",
    rawCsvRows: 834,
    validSamples: 834,
    netHours: 207.66,
  },
  {
    publicCode: "CAMPO-003",
    fileCode: "CAMPO-000C",
    csvFile: "/data/CAMPO-000C_TerraBit_Octubre_2026.csv",
    windowDates: "18–25 oct 2026",
    hwFwVersion: "TerraBit v4.4",
    rawCsvRows: 687,
    validSamples: 687,
    netHours: 177.03,
  },
  {
    publicCode: "CAMPO-004",
    fileCode: "CAMPO-001 (archivo)",
    csvFile: "/data/CAMPO-001_TerraBit_INTI_Nov2026.csv",
    windowDates: "11–15 nov 2026",
    hwFwVersion: "TerraBit INTI v4.5",
    rawCsvRows: 1146,
    validSamples: 1144,
    netHours: 97.14,
  },
];

export const CAMPAIGNS_SUMMARY = {
  totalDeployments: 4,
  rawCsvRowsTotal: 3275,
  validSamplesTotal: 3273,
  excludedColdStartRows: 2,
  netHoursTotal: 532.33,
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
  nextMilestoneCode: "CAMPO-005",
  nextMilestoneHours: 1000,
} as const;
