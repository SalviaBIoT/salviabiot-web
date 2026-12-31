import {
  EN_CURSO_ES,
  HISTORICO_DIAS_ES,
  HISTORICO_TOTAL_ES,
  MUESTRAS_VALIDAS_TOTAL,
  N_CAMPANAS,
  NETAS_DE,
} from "./horasHistoricas";

export interface HistoricalCampaign {
  id: string;
  code: string;
  title: string;
  stageLabel: string;
  window: string;
  durationLabel: string;
  samples: number;
  continuityNote: string;
  variables: string;
  csvUrl?: string;
}

/**
 * Resumen canónico de telemetría TerraBit (Fuente Única de Verdad).
 * Desglose de `totalRecordedIncludingLongBench` (22.933):
 * - `17.435` filas de sesión larga de calibración/ajustes (`terrabit_sesion_larga.csv` a 5 s en SalviaBIoT_Core/03_Validacion_Campo_y_Benchmarks/raw/).
 * - `5.498` muestras curadas en campañas y banco (incluyendo `3.273` muestras válidas en los 4 CSV públicos `CAMPO-001..004`).
 */
export const TERRABIT_DATASET_SUMMARY = {
  curatedFieldAndBenchSamples: 5498,
  longBenchRawSamples: 17435,
  totalRecordedIncludingLongBench: 22933,
  campo001Samples: 1144,
  fieldDeploymentsCount: N_CAMPANAS,
  fieldSamplesTotal: MUESTRAS_VALIDAS_TOTAL,
  fieldHoursTotal: `${HISTORICO_TOTAL_ES} h`,
  fieldDaysTotal: `${HISTORICO_DIAS_ES} días`,
  campaignsCount: 5,
  longestContinuousSession: {
    code: "CAMPO-002",
    hours: "207,66 h",
    days: "8,65 días",
    shortDays: "8,65 d",
    window: "20–28 jul 2026",
  },
} as const;

export const HISTORICAL_CAMPAIGNS: HistoricalCampaign[] = [
  {
    id: "campo-005-dic",
    code: "CAMPO-005",
    title: "Corrida de Patio TRB-MYU-KTR-001 · 5.4.3 → 5.6.0 (Diciembre 2026, en curso)",
    stageLabel: "Validado en campo · v5 (en curso)",
    window: "10–19 dic 2026 (y contando)",
    durationLabel: `${NETAS_DE("CAMPO-005").toLocaleString("es-CO")} h acumuladas · corrida continua de ${EN_CURSO_ES} h`,
    samples: 2348,
    continuityNote:
      "Pasó por tres firmwares (dos actualizaciones OTA) con 0 reinicios por falla; 99,8 % de disponibilidad desde la OTA de la 5.5.0. El contador de horas de la propia estación coincidió con el CSV al 0,01 %. Aire dentro de la caja hasta 62,5 °C al sol. El 18 de diciembre la estación pasó a la sombra y con más ventilación; del 19 al 30, el pico más alto recibido en la nube fue de 33,95 °C, con lecturas faltantes por contrastar con la MicroSD.",
    variables: "Suelo A/B, Temp. Aire, HR, Presión, Temp. Raíz, VPD",
    csvUrl: "/data/CAMPO-005_TerraBit_INTI_Patio_Dic2026.csv",
  },
  {
    id: "campo-003-oct",
    code: "CAMPO-003",
    title: "Despliegue Estable en Campo · Amplitud Térmica (Octubre 2026)",
    stageLabel: "Validado en campo · v4 (Destacado)",
    window: "18–25 oct 2026",
    durationLabel: "172,00 h netas (ventana de 7,37 días)",
    samples: 687,
    continuityNote:
      "Serie estable de referencia con cadencia mediana ~15,2 min (909 s). Solo 1 pausa de 5,03 h el 22 oct (01:22–06:24); resto de la semana continuo.",
    variables: "Humedad A/B, Temp. Aire, HR, Presión, Temp. Raíz, VPD",
    csvUrl: "/data/CAMPO-003_TerraBit_Octubre_2026.csv",
  },
  {
    id: "campo-004-nov",
    code: "CAMPO-004",
    title: "Despliegue Forense TRB-MYU-KTR-001 v4.5 (Noviembre 2026)",
    stageLabel: "Validado en campo · 5 V",
    window: "11–15 nov 2026",
    durationLabel: "97,14 h continuas",
    samples: 1144,
    continuityNote:
      "1 única brecha de instalación (18,95 min al sembrar sondas) y 1 ciclo perdido en 4 días (~99,6 % disponibilidad). 0 errores de bus I2C/1-Wire.",
    variables: "Suelo A/B, Temp. Raíz, Temp. Aire, HR, Presión, VPD",
    csvUrl: "/data/CAMPO-004_TerraBit_INTI_Nov2026.csv",
  },
  {
    id: "campo-002-jul",
    code: "CAMPO-002",
    title: "Despliegue Continuo en Campo TRB-MYU-KTR-001 (Julio 2026)",
    stageLabel: "Validado en campo · v4",
    window: "20–28 jul 2026",
    durationLabel: "207,66 h (8,65 días)",
    samples: 834,
    continuityNote:
      "Muestreo cada ~15 min sin saltos negativos ni cortes mayores (brecha máxima de 24 min). Alimentación fija 5 V.",
    variables: "Humedad A/B, Temp. Aire, HR, Presión, Temp. Raíz, VPD",
    csvUrl: "/data/CAMPO-002_TerraBit_Julio_2026.csv",
  },
  {
    id: "campo-001-may",
    code: "CAMPO-001",
    title: "Despliegue Continuo 2 Días TerraBit Modular (Mayo 2026)",
    stageLabel: "Validado en campo · v3",
    window: "09–11 may 2026",
    durationLabel: "50,50 h continuas",
    samples: 608,
    continuityNote:
      "0 brechas > 15 min y 0 saltos negativos. Primera validación continua en campo de doble sonda de suelo + DS18B20.",
    variables: "Suelo A/B, Temp. Aire, HR, Presión, Temp. Raíz",
    csvUrl: "/data/CAMPO-001_TerraBit_Mayo_2026.csv",
  },
];

export const FORENSIC_FINDINGS_CAMPO001 = [
  {
    id: "F1",
    title: "Comportamiento bimodal en Sonda A",
    detail:
      "Al invertir el filtro EMA (α = 0,2), la señal cruda de HumedadA mostró 23 saltos entre ~76 % y 100 % por condensación en el conector JST sin encapsulado epóxico.",
    fix: "Impermeabilización epóxica + sobremuestreo de 16 lecturas con filtro de mediana + registro de rawA/rawB en v4.6.",
  },
  {
    id: "F2",
    title: "Pico solar diario a las 10:33–10:37 AM",
    detail:
      "Incidencia solar directa sobre la carcasa elevó el aire medido hasta 45,64 °C (VPD 6,87 kPa), distorsionando la lectura diurna.",
    fix: "Escudo de radiación solar tipo Stevenson ventilado y aislamiento del AHT20 en v4.6.",
  },
  {
    id: "F3",
    title: "Sesgo del offset térmico nocturno (3,0 °C)",
    detail:
      "El offset de -3,0 °C pensado para operación continua ya no aplica en Deep Sleep (98 % dormido), enfriando artificialmente la noche ~2,5 °C.",
    fix: "Eliminar OFFSET_TEMP_CARCASA = 3,0 en régimen Deep Sleep en sensors.cpp.",
  },
  {
    id: "F4",
    title: "Saturación de Sonda B tras infiltración",
    detail:
      "Tras un evento real de infiltración el 14/11 11:50 (-0,68 °C en raíz), HumedadB quedó entre 94,2 % y 100 %, perdiendo rango dinámico.",
    fix: "Recalibración en sustrato real saturado vs. aire seco para ampliar el rango útil.",
  },
] as const;

export const INBEERSA_ACADEMIC_EVIDENCE = {
  code: "REP-HW-001",
  institution: "Semillero Kilby · Universidad Tecnológica de Pereira (UTP)",
  title: "Estación InBeersa v2.3.1 (Melipona eburnea / Abejas Angelitas)",
  window: "12–15 nov 2026 · 81,13 h continuas",
  disclaimer:
    "Investigación académica paralela del fundador en Semillero Kilby (UTP). Se mantiene física y jurídicamente separada de los productos comerciales de SalviaBIoT.",
  metrics: [
    { label: "ESTABILIDAD CONTINUA", value: "81,13 h", detail: "0 reinicios · 0 brownouts" },
    { label: "COMPLETITUD DIARIA", value: "100 %", detail: "993/993 registros JSON válidos" },
    { label: "ARCHIVOS BIOACÚSTICOS", value: "500 WAV", detail: "320.556 B exactos · 0 corruptos" },
    { label: "ERROR VPD VS TETENS", value: "≤ 0,005 kPa", detail: "Validado sobre 993 lecturas" },
  ],
} as const;
