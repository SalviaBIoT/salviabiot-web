// Datos reales agregados (bloques de 2 h) del despliegue CAMPO-001
// Fuente: TerraBit_Noviembre_2026_11_15.csv (1.144 muestras en campo, 97,14 h continuas)
// Nodo: TerraBit INTI v4.5 · Pereira / Eje Cafetero (~1.395 m s. n. m.) · Alimentación 5 V

export interface CampoTelemetryPoint {
  t: string;
  n: number;
  sueloA: number;
  sueloB: number;
  tempRaiz: number;
  presion: number;
  tempAire: number;
  humAire: number;
  vpd: number;
}

export const CAMPO_001_META = {
  code: "CAMPO-004",
  node: "TerraBit INTI v4.5",
  windowLabel: "11–15 nov 2026 · 97,14 h continuas",
  fieldSamples: 1144,
  totalSamples: 1146,
  i2cErrors: 0,
  dutyCyclePct: 2.02,
  availabilityPct: 99.6,
  altitudeEstimateM: 1395,
  infiltrationBucket: "14/11 10:00",
  powerNote: "Alimentación continua 5 V · ciclo real ≈ 306,18 s",
  csvUrl: "/data/CAMPO-001_TerraBit_INTI_Nov2026.csv",
  readmeUrl: "/data/CAMPO-001_README.txt",
} as const;

export const CAMPO_001_SERIES: CampoTelemetryPoint[] = [
  {
    "t": "11/11 22:00",
    "n": 21,
    "sueloA": 76.81,
    "sueloB": 99.59,
    "tempRaiz": 20.71,
    "presion": 856.19,
    "tempAire": 18.84,
    "humAire": 82.4,
    "vpd": 0.39
  },
  {
    "t": "12/11 00:00",
    "n": 24,
    "sueloA": 77.25,
    "sueloB": 99.32,
    "tempRaiz": 19.79,
    "presion": 855.41,
    "tempAire": 17.21,
    "humAire": 83.5,
    "vpd": 0.32
  },
  {
    "t": "12/11 02:00",
    "n": 23,
    "sueloA": 77.31,
    "sueloB": 99.11,
    "tempRaiz": 19.0,
    "presion": 854.83,
    "tempAire": 16.44,
    "humAire": 85.1,
    "vpd": 0.28
  },
  {
    "t": "12/11 04:00",
    "n": 24,
    "sueloA": 76.89,
    "sueloB": 98.78,
    "tempRaiz": 18.21,
    "presion": 855.22,
    "tempAire": 15.68,
    "humAire": 87.5,
    "vpd": 0.22
  },
  {
    "t": "12/11 06:00",
    "n": 23,
    "sueloA": 76.77,
    "sueloB": 98.77,
    "tempRaiz": 18.05,
    "presion": 856.14,
    "tempAire": 16.24,
    "humAire": 89.0,
    "vpd": 0.2
  },
  {
    "t": "12/11 08:00",
    "n": 23,
    "sueloA": 76.21,
    "sueloB": 98.13,
    "tempRaiz": 20.26,
    "presion": 857.37,
    "tempAire": 20.14,
    "humAire": 83.5,
    "vpd": 0.42
  },
  {
    "t": "12/11 10:00",
    "n": 24,
    "sueloA": 91.93,
    "sueloB": 96.95,
    "tempRaiz": 25.8,
    "presion": 856.53,
    "tempAire": 27.75,
    "humAire": 61.1,
    "vpd": 1.51
  },
  {
    "t": "12/11 12:00",
    "n": 24,
    "sueloA": 99.9,
    "sueloB": 96.65,
    "tempRaiz": 27.02,
    "presion": 854.92,
    "tempAire": 25.73,
    "humAire": 64.6,
    "vpd": 1.17
  },
  {
    "t": "12/11 14:00",
    "n": 23,
    "sueloA": 100.0,
    "sueloB": 96.15,
    "tempRaiz": 27.47,
    "presion": 853.33,
    "tempAire": 25.69,
    "humAire": 61.1,
    "vpd": 1.29
  },
  {
    "t": "12/11 16:00",
    "n": 24,
    "sueloA": 100.0,
    "sueloB": 96.21,
    "tempRaiz": 26.25,
    "presion": 853.92,
    "tempAire": 23.27,
    "humAire": 74.9,
    "vpd": 0.73
  },
  {
    "t": "12/11 18:00",
    "n": 24,
    "sueloA": 100.0,
    "sueloB": 95.9,
    "tempRaiz": 23.49,
    "presion": 855.14,
    "tempAire": 20.09,
    "humAire": 88.3,
    "vpd": 0.28
  },
  {
    "t": "12/11 20:00",
    "n": 23,
    "sueloA": 100.0,
    "sueloB": 95.91,
    "tempRaiz": 21.87,
    "presion": 856.33,
    "tempAire": 18.95,
    "humAire": 91.1,
    "vpd": 0.2
  },
  {
    "t": "12/11 22:00",
    "n": 24,
    "sueloA": 100.0,
    "sueloB": 96.51,
    "tempRaiz": 20.82,
    "presion": 856.6,
    "tempAire": 18.06,
    "humAire": 90.7,
    "vpd": 0.19
  },
  {
    "t": "13/11 00:00",
    "n": 23,
    "sueloA": 100.0,
    "sueloB": 96.98,
    "tempRaiz": 19.92,
    "presion": 855.73,
    "tempAire": 17.24,
    "humAire": 90.2,
    "vpd": 0.19
  },
  {
    "t": "13/11 02:00",
    "n": 24,
    "sueloA": 100.0,
    "sueloB": 96.96,
    "tempRaiz": 19.26,
    "presion": 855.33,
    "tempAire": 16.7,
    "humAire": 92.1,
    "vpd": 0.15
  },
  {
    "t": "13/11 04:00",
    "n": 23,
    "sueloA": 100.0,
    "sueloB": 96.84,
    "tempRaiz": 19.0,
    "presion": 856.06,
    "tempAire": 16.54,
    "humAire": 93.5,
    "vpd": 0.12
  },
  {
    "t": "13/11 06:00",
    "n": 24,
    "sueloA": 100.0,
    "sueloB": 96.3,
    "tempRaiz": 18.87,
    "presion": 856.98,
    "tempAire": 16.55,
    "humAire": 94.6,
    "vpd": 0.1
  },
  {
    "t": "13/11 08:00",
    "n": 24,
    "sueloA": 100.0,
    "sueloB": 96.13,
    "tempRaiz": 20.29,
    "presion": 857.62,
    "tempAire": 20.03,
    "humAire": 83.7,
    "vpd": 0.44
  },
  {
    "t": "13/11 10:00",
    "n": 23,
    "sueloA": 96.95,
    "sueloB": 96.06,
    "tempRaiz": 26.69,
    "presion": 856.78,
    "tempAire": 31.63,
    "humAire": 52.3,
    "vpd": 2.36
  },
  {
    "t": "13/11 12:00",
    "n": 24,
    "sueloA": 89.75,
    "sueloB": 96.6,
    "tempRaiz": 27.88,
    "presion": 855.05,
    "tempAire": 26.0,
    "humAire": 69.1,
    "vpd": 1.05
  },
  {
    "t": "13/11 14:00",
    "n": 23,
    "sueloA": 99.69,
    "sueloB": 96.23,
    "tempRaiz": 27.4,
    "presion": 853.37,
    "tempAire": 25.41,
    "humAire": 70.8,
    "vpd": 0.95
  },
  {
    "t": "13/11 16:00",
    "n": 24,
    "sueloA": 93.29,
    "sueloB": 96.6,
    "tempRaiz": 25.96,
    "presion": 853.61,
    "tempAire": 22.9,
    "humAire": 76.2,
    "vpd": 0.67
  },
  {
    "t": "13/11 18:00",
    "n": 24,
    "sueloA": 78.11,
    "sueloB": 97.37,
    "tempRaiz": 23.06,
    "presion": 855.86,
    "tempAire": 19.79,
    "humAire": 87.6,
    "vpd": 0.29
  },
  {
    "t": "13/11 20:00",
    "n": 23,
    "sueloA": 77.42,
    "sueloB": 97.18,
    "tempRaiz": 21.77,
    "presion": 856.98,
    "tempAire": 19.08,
    "humAire": 93.0,
    "vpd": 0.15
  },
  {
    "t": "13/11 22:00",
    "n": 24,
    "sueloA": 76.86,
    "sueloB": 95.55,
    "tempRaiz": 21.29,
    "presion": 857.41,
    "tempAire": 18.67,
    "humAire": 96.4,
    "vpd": 0.08
  },
  {
    "t": "14/11 00:00",
    "n": 23,
    "sueloA": 86.43,
    "sueloB": 94.99,
    "tempRaiz": 20.84,
    "presion": 856.62,
    "tempAire": 18.2,
    "humAire": 97.1,
    "vpd": 0.06
  },
  {
    "t": "14/11 02:00",
    "n": 24,
    "sueloA": 81.83,
    "sueloB": 95.27,
    "tempRaiz": 20.36,
    "presion": 855.75,
    "tempAire": 17.68,
    "humAire": 97.9,
    "vpd": 0.04
  },
  {
    "t": "14/11 04:00",
    "n": 24,
    "sueloA": 76.87,
    "sueloB": 95.72,
    "tempRaiz": 19.78,
    "presion": 856.55,
    "tempAire": 17.07,
    "humAire": 97.5,
    "vpd": 0.05
  },
  {
    "t": "14/11 06:00",
    "n": 23,
    "sueloA": 76.52,
    "sueloB": 95.49,
    "tempRaiz": 19.58,
    "presion": 857.53,
    "tempAire": 17.35,
    "humAire": 97.3,
    "vpd": 0.05
  },
  {
    "t": "14/11 08:00",
    "n": 24,
    "sueloA": 76.83,
    "sueloB": 95.31,
    "tempRaiz": 21.15,
    "presion": 858.85,
    "tempAire": 21.42,
    "humAire": 85.2,
    "vpd": 0.51
  },
  {
    "t": "14/11 10:00",
    "n": 23,
    "sueloA": 89.82,
    "sueloB": 95.36,
    "tempRaiz": 27.59,
    "presion": 858.02,
    "tempAire": 32.13,
    "humAire": 51.3,
    "vpd": 2.47
  },
  {
    "t": "14/11 12:00",
    "n": 24,
    "sueloA": 99.88,
    "sueloB": 99.56,
    "tempRaiz": 27.09,
    "presion": 856.69,
    "tempAire": 24.35,
    "humAire": 72.7,
    "vpd": 0.85
  },
  {
    "t": "14/11 14:00",
    "n": 24,
    "sueloA": 100.0,
    "sueloB": 100.0,
    "tempRaiz": 25.68,
    "presion": 855.41,
    "tempAire": 23.04,
    "humAire": 81.4,
    "vpd": 0.53
  },
  {
    "t": "14/11 16:00",
    "n": 22,
    "sueloA": 100.0,
    "sueloB": 100.0,
    "tempRaiz": 25.63,
    "presion": 855.45,
    "tempAire": 23.02,
    "humAire": 76.1,
    "vpd": 0.68
  },
  {
    "t": "14/11 18:00",
    "n": 24,
    "sueloA": 100.0,
    "sueloB": 100.0,
    "tempRaiz": 24.0,
    "presion": 856.73,
    "tempAire": 20.78,
    "humAire": 86.1,
    "vpd": 0.34
  },
  {
    "t": "14/11 20:00",
    "n": 23,
    "sueloA": 100.0,
    "sueloB": 100.0,
    "tempRaiz": 22.48,
    "presion": 858.31,
    "tempAire": 19.4,
    "humAire": 89.3,
    "vpd": 0.24
  },
  {
    "t": "14/11 22:00",
    "n": 24,
    "sueloA": 100.0,
    "sueloB": 100.0,
    "tempRaiz": 21.27,
    "presion": 858.8,
    "tempAire": 18.38,
    "humAire": 87.7,
    "vpd": 0.26
  },
  {
    "t": "15/11 00:00",
    "n": 24,
    "sueloA": 100.0,
    "sueloB": 100.0,
    "tempRaiz": 20.29,
    "presion": 858.32,
    "tempAire": 17.51,
    "humAire": 86.6,
    "vpd": 0.27
  },
  {
    "t": "15/11 02:00",
    "n": 23,
    "sueloA": 99.99,
    "sueloB": 100.0,
    "tempRaiz": 19.48,
    "presion": 857.61,
    "tempAire": 16.77,
    "humAire": 88.0,
    "vpd": 0.23
  },
  {
    "t": "15/11 04:00",
    "n": 24,
    "sueloA": 100.0,
    "sueloB": 100.0,
    "tempRaiz": 18.8,
    "presion": 858.14,
    "tempAire": 16.15,
    "humAire": 89.8,
    "vpd": 0.19
  },
  {
    "t": "15/11 06:00",
    "n": 24,
    "sueloA": 100.0,
    "sueloB": 100.0,
    "tempRaiz": 18.71,
    "presion": 859.24,
    "tempAire": 16.69,
    "humAire": 91.4,
    "vpd": 0.16
  },
  {
    "t": "15/11 08:00",
    "n": 23,
    "sueloA": 99.98,
    "sueloB": 100.0,
    "tempRaiz": 20.52,
    "presion": 859.68,
    "tempAire": 21.13,
    "humAire": 77.5,
    "vpd": 0.66
  },
  {
    "t": "15/11 10:00",
    "n": 24,
    "sueloA": 99.12,
    "sueloB": 99.9,
    "tempRaiz": 27.43,
    "presion": 858.56,
    "tempAire": 33.14,
    "humAire": 47.6,
    "vpd": 2.9
  },
  {
    "t": "15/11 12:00",
    "n": 23,
    "sueloA": 98.97,
    "sueloB": 100.0,
    "tempRaiz": 28.48,
    "presion": 856.87,
    "tempAire": 27.34,
    "humAire": 57.5,
    "vpd": 1.55
  },
  {
    "t": "15/11 14:00",
    "n": 23,
    "sueloA": 99.29,
    "sueloB": 100.0,
    "tempRaiz": 27.67,
    "presion": 855.58,
    "tempAire": 25.39,
    "humAire": 65.8,
    "vpd": 1.11
  },
  {
    "t": "15/11 16:00",
    "n": 24,
    "sueloA": 99.61,
    "sueloB": 100.0,
    "tempRaiz": 26.64,
    "presion": 855.48,
    "tempAire": 24.05,
    "humAire": 69.1,
    "vpd": 0.93
  },
  {
    "t": "15/11 18:00",
    "n": 23,
    "sueloA": 99.88,
    "sueloB": 100.0,
    "tempRaiz": 24.69,
    "presion": 856.65,
    "tempAire": 21.63,
    "humAire": 77.9,
    "vpd": 0.57
  },
  {
    "t": "15/11 20:00",
    "n": 23,
    "sueloA": 99.58,
    "sueloB": 100.0,
    "tempRaiz": 23.05,
    "presion": 857.88,
    "tempAire": 20.12,
    "humAire": 82.1,
    "vpd": 0.42
  },
  {
    "t": "15/11 22:00",
    "n": 17,
    "sueloA": 99.43,
    "sueloB": 100.0,
    "tempRaiz": 21.96,
    "presion": 858.05,
    "tempAire": 19.12,
    "humAire": 85.4,
    "vpd": 0.32
  }
];
