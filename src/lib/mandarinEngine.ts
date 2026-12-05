export type BiomeType = "paramo" | "cafe" | "sequia";
export type SensorFaultMode = "none" | "frozen" | "offline";

export interface SensorReading {
  biomeType: BiomeType;
  stationId: string;
  biomeLabel: string;
  soilMoisturePct: number; // 0 - 100 % saturación relativa
  airTempC: number; // 0 - 46 °C
  relHumidityPct: number; // 15 - 100 %
  batteryV: number; // 3.2 - 4.2 V
  hourOfDay?: number; // 0 - 23
  rainForecast?: boolean;
  sensorFault?: SensorFaultMode;
}

export interface MandarinSlice {
  id: string;
  label: string;
  severity: "optimal" | "warning" | "critical" | "info";
  title: string;
  summary: string;
  rationale: string;
  action: string;
}

export interface IrrigationPlan {
  mode: "INMEDIATO" | "PROGRAMADO" | "EN ESPERA" | "SUSPENDIDO" | "BLOQUEADO";
  severity: "optimal" | "warning" | "critical" | "info";
  durationMin: number;
  volumeLitersPerM2: number;
  windowLabel: string;
  baselineComparison: string;
  note: string;
}

export interface MandarinDiagnosis {
  vpdKpa: number;
  overallStatus: "ESTABLE" | "PRECAUCIÓN" | "ALERTA CRÍTICA" | "FALLA DE SENSOR";
  overallSeverity: "optimal" | "warning" | "critical";
  headline: string;
  slices: MandarinSlice[];
  irrigation: IrrigationPlan;
  formattedPacket: string;
  jsonPacket: string;
}

export interface SimulatorSeriesPoint {
  t: string;
  sueloA: number;
  sueloB?: number;
  tempAire: number;
  tempRaiz?: number;
  humAire: number;
  vpd: number;
  presion?: number;
  batteryV: number;
  hourOfDay: number;
}

export function buildPresetSeries(preset: SensorReading): SimulatorSeriesPoint[] {
  const hours = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22];
  return hours.map((h, idx) => {
    const diurnal = Math.sin(((h - 6) / 24) * Math.PI * 2);
    const tempAmp =
      preset.biomeType === "paramo" ? 3.2 : preset.biomeType === "cafe" ? 4.8 : 5.4;
    const rhAmp =
      preset.biomeType === "paramo" ? 7 : preset.biomeType === "cafe" ? 16 : 14;
    const tempAire = Number(
      Math.max(2, Math.min(40, preset.airTempC + diurnal * tempAmp)).toFixed(1),
    );
    const humAire = Math.round(
      Math.max(20, Math.min(99, preset.relHumidityPct - diurnal * rhAmp)),
    );
    const soilDrift =
      preset.biomeType === "paramo"
        ? Math.sin(idx * 0.45) * 3
        : preset.biomeType === "cafe"
          ? -idx * 0.6 + (idx >= 9 ? 6 : 0)
          : -idx * 0.4;
    const sueloA = Math.round(
      Math.max(8, Math.min(100, preset.soilMoisturePct + soilDrift)),
    );
    const batteryV = Number(
      Math.max(
        3.25,
        Math.min(4.2, preset.batteryV + (h >= 8 && h <= 16 ? 0.12 : -0.06)),
      ).toFixed(2),
    );
    return {
      t: `${String(h).padStart(2, "0")}:00`,
      sueloA,
      tempAire,
      humAire,
      vpd: calculateVpdKpa(tempAire, humAire),
      batteryV,
      hourOfDay: h,
    };
  });
}

export const SENSOR_PRESETS: SensorReading[] = [
  {
    biomeType: "paramo",
    stationId: "TRB-INT-CHK-01 · Reserva Altoandina",
    biomeLabel: "Bosque de Niebla · 2.480 m s. n. m.",
    soilMoisturePct: 68,
    airTempC: 13.2,
    relHumidityPct: 91,
    batteryV: 4.08,
    hourOfDay: 7,
    rainForecast: false,
    sensorFault: "none",
  },
  {
    biomeType: "cafe",
    stationId: "TRB-INT-KTR-04 · Lote Cafetero",
    biomeLabel: "Eje Cafetero · 1.620 m s. n. m.",
    soilMoisturePct: 29,
    airTempC: 27.6,
    relHumidityPct: 48,
    batteryV: 3.96,
    hourOfDay: 14,
    rainForecast: false,
    sensorFault: "none",
  },
  {
    biomeType: "sequia",
    stationId: "TRB-INT-CHK-07 · Cuenca Alta",
    biomeLabel: "Zona en Estrés Térmico · 1.950 m s. n. m.",
    soilMoisturePct: 18,
    airTempC: 33.4,
    relHumidityPct: 32,
    batteryV: 3.42,
    hourOfDay: 18,
    rainForecast: false,
    sensorFault: "none",
  },
];

/**
 * Calcula el Déficit de Presión de Vapor (VPD en kPa) con la ecuación de Tetens.
 */
function fmtEs(n: number, decimals = 1): string {
  return n.toLocaleString("es-CO", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function calculateVpdKpa(tempC: number, relHumidityPct: number): number {
  const svp = 0.61078 * Math.exp((17.27 * tempC) / (tempC + 237.3));
  const vpd = svp * (1 - relHumidityPct / 100);
  return Math.max(0, Number(vpd.toFixed(2)));
}

function buildIrrigationRecommendation(
  reading: SensorReading,
  vpdKpa: number,
): IrrigationPlan {
  const fault = reading.sensorFault ?? "none";
  if (fault !== "none") {
    return {
      mode: "BLOQUEADO",
      severity: "critical",
      durationMin: 0,
      volumeLitersPerM2: 0,
      windowLabel: "Enclavamiento por falla de sensor",
      baselineComparison: "Sin recomendación hasta validar sonda",
      note: "Mandarín recomienda no regar ni actuar sin lectura confiable (principio Safety Interlock).",
    };
  }

  if (reading.rainForecast) {
    return {
      mode: "SUSPENDIDO",
      severity: "optimal",
      durationMin: 0,
      volumeLitersPerM2: 0,
      windowLabel: "Lluvia prevista en las próximas horas",
      baselineComparison: "Evita 100 % de riego frente a turno fijo (30 min)",
      note: "Se recomienda diferir el riego para aprovechar la precipitación esperada (actuación automática en hoja de ruta).",
    };
  }

  if (reading.soilMoisturePct > 80) {
    return {
      mode: "SUSPENDIDO",
      severity: "warning",
      durationMin: 0,
      volumeLitersPerM2: 0,
      windowLabel: "Bloqueado por alta saturación (> 80 %)",
      baselineComparison: "Evita exceso hídrico y pérdida de oxígeno radicular",
      note: "Recomendación de suspender riego para proteger raíces (sin actuación automática directa en v4.5).",
    };
  }

  const hour = reading.hourOfDay ?? 17;
  const highRadiationWindow = hour >= 10 && hour <= 15;

  if (reading.soilMoisturePct < 24) {
    const durationMin = vpdKpa >= 1.8 ? 28 : 22;
    const volumeLitersPerM2 = Number((durationMin * 0.24).toFixed(1));
    const diffPct = Math.round(((30 - durationMin) / 30) * 100);
    return {
      mode: "INMEDIATO",
      severity: "critical",
      durationMin,
      volumeLitersPerM2,
      windowLabel: highRadiationWindow
        ? "Esperar baja radiación (17:30–18:10) o pulso corto"
        : "Ventana de baja radiación activa",
      baselineComparison: `${diffPct}% menos tiempo que riego fijo de 30 min (7,2 L/m²)`,
      note: "Recomendación de pulso corto de rescate. Mandarín sugiere; el productor decide.",
    };
  }

  if (reading.soilMoisturePct < 40) {
    const durationMin = vpdKpa >= 1.4 ? 18 : 14;
    const volumeLitersPerM2 = Number((durationMin * 0.21).toFixed(1));
    const diffPct = Math.round(((30 - durationMin) / 30) * 100);
    return {
      mode: "PROGRAMADO",
      severity: "warning",
      durationMin,
      volumeLitersPerM2,
      windowLabel: highRadiationWindow
        ? "Diferir a 17:30 – 18:10 (baja evaporación)"
        : "Ventana favorable actual",
      baselineComparison: `${diffPct}% menos tiempo que riego fijo de 30 min (7,2 L/m²)`,
      note: "Recomendación programada al atardecer para reducir pérdidas por evaporación.",
    };
  }

  return {
    mode: "EN ESPERA",
    severity: "optimal",
    durationMin: 0,
    volumeLitersPerM2: 0,
    windowLabel: "Próxima revisión en 15 min",
    baselineComparison: "Sin riego necesario (0 min vs. 30 min fijos)",
    note: "Saturación suficiente en zona radicular; se recomienda mantener monitoreo pasivo.",
  };
}

export function analyzeWithMandarin(reading: SensorReading): MandarinDiagnosis {
  const vpdKpa = calculateVpdKpa(reading.airTempC, reading.relHumidityPct);
  const slices: MandarinSlice[] = [];
  const fault = reading.sensorFault ?? "none";

  // GAJO 01: Balance Hídrico del Suelo
  if (fault !== "none") {
    slices.push({
      id: "hidrico",
      label: "GAJO 01 · CALIDAD DE DATO",
      severity: "critical",
      title:
        fault === "frozen"
          ? "Sonda de suelo congelada (> 6 h sin variación)"
          : "Sensor de suelo desconectado (riel ADC fuera de rango)",
      summary:
        "Mandarín detectó una anomalía en la serie temporal de la sonda capacitiva y bloqueó las recomendaciones de riego.",
      rationale:
        fault === "frozen"
          ? "Por qué: varianza = 0 durante ventana prolongada (posible falla física)."
          : "Por qué: lectura cruda fuera de rango físico válido.",
      action: "Inspeccionar conector JST y cableado de la sonda en campo.",
    });
  } else if (reading.soilMoisturePct < 24) {
    slices.push({
      id: "hidrico",
      label: "GAJO 01 · BALANCE HÍDRICO",
      severity: "critical",
      title: "Sequía crítica en zona radicular",
      summary: `Saturación relativa del suelo en ${reading.soilMoisturePct} %. Las raíces están por debajo del umbral seguro.`,
      rationale: `Por qué: ${reading.soilMoisturePct} % < umbral crítico de 24 %.`,
      action:
        "Evaluar pulso de recuperación en ventana de baja radiación y verificar caudal disponible.",
    });
  } else if (reading.soilMoisturePct < 40) {
    slices.push({
      id: "hidrico",
      label: "GAJO 01 · BALANCE HÍDRICO",
      severity: "warning",
      title: "Déficit hídrico incipiente",
      summary: `Saturación relativa en ${reading.soilMoisturePct} %. El suelo comienza a perder reserva disponible.`,
      rationale: `Por qué: ${reading.soilMoisturePct} % entre 24 % y umbral preventivo de 40 %.`,
      action:
        "Programar pulso de riego al atardecer si no hay lluvia prevista.",
    });
  } else if (reading.soilMoisturePct <= 80) {
    slices.push({
      id: "hidrico",
      label: "GAJO 01 · BALANCE HÍDRICO",
      severity: "optimal",
      title: "Retención de agua en rango de demostración",
      summary: `Saturación relativa estable en ${reading.soilMoisturePct} %, favoreciendo oxigenación radicular.`,
      rationale: `Por qué: ${reading.soilMoisturePct} % dentro del rango de demostración (40 %–80 %; en turberas puede superar 80 %).`,
      action: "Mantener monitoreo pasivo y conservar registro histórico.",
    });
  } else {
    slices.push({
      id: "hidrico",
      label: "GAJO 01 · BALANCE HÍDRICO",
      severity: "warning",
      title: "Saturación elevada en el suelo",
      summary: `Saturación relativa del ${reading.soilMoisturePct} %. Posible exceso hídrico o infiltración reciente.`,
      rationale: `Por qué: ${reading.soilMoisturePct} % > límite de saturación de 80 %.`,
      action: "Suspender cualquier riego y revisar drenaje natural.",
    });
  }

  // GAJO 02: Microclima y Estrés Atmosférico
  if (reading.airTempC <= 5) {
    slices.push({
      id: "microclima",
      label: "GAJO 02 · MICROCLIMA",
      severity: "critical",
      title: "Riesgo de helada o frío extremo",
      summary: `Temperatura en ${fmtEs(reading.airTempC, 1)} °C con humedad relativa del ${reading.relHumidityPct} %.`,
      rationale: `Por qué: Temp. aire (${fmtEs(reading.airTempC, 1)} °C) ≤ umbral de helada (5,0 °C).`,
      action: "Emitir alerta temprana y activar protección de brotes.",
    });
  } else if (vpdKpa >= 1.8 || reading.airTempC >= 31) {
    slices.push({
      id: "microclima",
      label: "GAJO 02 · MICROCLIMA",
      severity: "critical",
      title: "Estrés térmico y aire seco",
      summary: `Aire a ${fmtEs(reading.airTempC, 1)} °C con alta demanda evaporativa (VPD ${fmtEs(vpdKpa, 2)} kPa).`,
      rationale: `Por qué: VPD (${fmtEs(vpdKpa, 2)} kPa) ≥ 1,8 kPa o Temp ≥ 31 °C.`,
      action: "Evitar labores de poda/fertilización en horas pico.",
    });
  } else if (vpdKpa >= 1.3) {
    slices.push({
      id: "microclima",
      label: "GAJO 02 · MICROCLIMA",
      severity: "warning",
      title: "Evapotranspiración acelerada",
      summary: `Temperatura de ${fmtEs(reading.airTempC, 1)} °C y humedad del ${reading.relHumidityPct} % (VPD ${fmtEs(vpdKpa, 2)} kPa).`,
      rationale: `Por qué: VPD (${fmtEs(vpdKpa, 2)} kPa) entre 1,3 y 1,8 kPa.`,
      action: "Vigilar evolución vespertina antes de decidir riego.",
    });
  } else if (reading.relHumidityPct >= 90 && reading.biomeType === "cafe") {
    slices.push({
      id: "microclima",
      label: "GAJO 02 · MICROCLIMA",
      severity: "warning",
      title: "Alta humedad nocturna en cultivo",
      summary: `Humedad ambiental del ${reading.relHumidityPct} % a ${fmtEs(reading.airTempC, 1)} °C.`,
      rationale: `Por qué: HR (${reading.relHumidityPct} %) ≥ 90 % en lote cafetero.`,
      action: "Inspeccionar ventilación del lote y vigilar hojas jóvenes.",
    });
  } else {
    slices.push({
      id: "microclima",
      label: "GAJO 02 · MICROCLIMA",
      severity: "optimal",
      title: "Microclima en equilibrio saludable",
      summary: `Temperatura de ${fmtEs(reading.airTempC, 1)} °C y humedad del ${reading.relHumidityPct} % (VPD ${fmtEs(vpdKpa, 2)} kPa).`,
      rationale: `Por qué: VPD (${fmtEs(vpdKpa, 2)} kPa) y temperatura dentro de banda confortable.`,
      action: "Sin novedades atmosféricas.",
    });
  }

  // GAJO 03: Energía
  if (reading.batteryV < 3.45) {
    slices.push({
      id: "energia",
      label: "GAJO 03 · ENERGÍA DEL NODO",
      severity: "critical",
      title: "Batería crítica (perfil INTI en diseño)",
      summary: `Voltaje simulado en ${fmtEs(reading.batteryV, 2)} V. El nodo prioriza respaldo en MicroSD y Deep Sleep.`,
      rationale: `Por qué: Voltaje (${fmtEs(reading.batteryV, 2)} V) < umbral crítico 3,45 V.`,
      action: "Revisar panel solar o relevo de batería en sitio.",
    });
  } else if (reading.batteryV < 3.72) {
    slices.push({
      id: "energia",
      label: "GAJO 03 · ENERGÍA DEL NODO",
      severity: "warning",
      title: "Modo ahorro energético",
      summary: `Voltaje en ${fmtEs(reading.batteryV, 2)} V. Se recomienda espaciar transmisiones Wi-Fi.`,
      rationale: `Por qué: Voltaje (${fmtEs(reading.batteryV, 2)} V) entre 3,45 V y 3,72 V.`,
      action: "Monitorear tendencia de carga en los próximos días.",
    });
  } else {
    slices.push({
      id: "energia",
      label: "GAJO 03 · ENERGÍA DEL NODO",
      severity: "info",
      title: "Alimentación nominal",
      summary: `Voltaje saludable en ${fmtEs(reading.batteryV, 2)} V con almacenamiento local íntegro.`,
      rationale: `Por qué: Voltaje (${fmtEs(reading.batteryV, 2)} V) ≥ 3,72 V.`,
      action: "Sin intervención técnica requerida.",
    });
  }

  const irrigation = buildIrrigationRecommendation(reading, vpdKpa);
  const hasCritical = slices.some((s) => s.severity === "critical");
  const hasWarning = slices.some((s) => s.severity === "warning");

  const overallSeverity =
    fault !== "none" || hasCritical
      ? "critical"
      : hasWarning
        ? "warning"
        : "optimal";

  const overallStatus =
    fault !== "none"
      ? "FALLA DE SENSOR"
      : hasCritical
        ? "ALERTA CRÍTICA"
        : hasWarning
          ? "PRECAUCIÓN"
          : "ESTABLE";

  const headline =
    fault !== "none"
      ? "Mandarín detectó una falla de calidad del dato y bloqueó recomendaciones automáticas."
      : hasCritical
        ? "Mandarín detectó condiciones críticas que requieren atención en el territorio."
        : hasWarning
          ? "Mandarín identificó variables fuera del rango ideal y preparó recomendaciones preventivas."
          : "Todos los signos vitales del ecosistema se mantienen dentro de rangos saludables.";

  const qualityFlag =
    fault !== "none"
      ? `SENSOR_FAULT_${fault.toUpperCase()}`
      : hasCritical
        ? "ALERTA_PRIORITARIA"
        : hasWarning
          ? "ATENCION_PREVENTIVA"
          : "LECTURA_CALIBRADA_OK";

  const nodeId = reading.stationId.split(" · ")[0];
  const packetObj = {
    schema: "salviabiot/v1",
    node_id: nodeId,
    soil_saturation_pct: reading.soilMoisturePct,
    air_temp_c: Number(reading.airTempC.toFixed(1)),
    rel_humidity_pct: reading.relHumidityPct,
    vpd_kpa: vpdKpa,
    battery_v: Number(reading.batteryV.toFixed(2)),
    rain_forecast: Boolean(reading.rainForecast),
    quality_flag: qualityFlag,
  };

  const formattedPacket = `schema:          "${packetObj.schema}"
node_id:         "${packetObj.node_id}"
saturacion_suelo: ${packetObj.soil_saturation_pct} %
temp_aire:       ${packetObj.air_temp_c} °C
humedad_aire:    ${packetObj.rel_humidity_pct} %
vpd_kpa:         ${packetObj.vpd_kpa} kPa
bateria_v:       ${packetObj.battery_v} V
quality_flag:    "${packetObj.quality_flag}"`;

  return {
    vpdKpa,
    overallStatus,
    overallSeverity,
    headline,
    slices,
    irrigation,
    formattedPacket,
    jsonPacket: JSON.stringify(packetObj, null, 2),
  };
}
