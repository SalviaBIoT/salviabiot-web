import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CAMPAIGN_DATASETS } from "../../../data/campaignSeries";
import { trackEvent } from "../../../lib/analytics";
import {
  analyzeWithMandarin,
  buildPresetSeries,
  SENSOR_PRESETS,
  type SensorReading,
  type SimulatorSeriesPoint,
} from "../../../lib/mandarinEngine";
import type { CharacterState } from "../../salviabiot";

/**
 * Hook de estado, series temporales, reproducción diurna y diagnóstico de Mandarín.
 */
export function useMandarinSimulator() {
  const [searchParams] = useSearchParams();
  const initialReplay = searchParams.get("modo") === "campo001";

  const [mode, setMode] = useState<"campo" | "manual">(
    initialReplay ? "campo" : "campo",
  );
  const [selectedCampaignId, setSelectedCampaignId] =
    useState<string>("campo-002-jul");
  const [blockIndex, setBlockIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [manualOverride, setManualOverride] =
    useState<Partial<SensorReading> | null>(null);
  const [hiddenVars, setHiddenVars] = useState<Record<string, boolean>>({});

  const [presetIndex, setPresetIndex] = useState(() => {
    const p = searchParams.get("preset");
    const idx = SENSOR_PRESETS.findIndex((item) => item.biomeType === p);
    return idx >= 0 ? idx : 0;
  });
  const [customAltitude, setCustomAltitude] = useState<string>("1620");
  const [showAltitudeInput, setShowAltitudeInput] = useState<boolean>(false);
  const [manualOffsets, setManualOffsets] = useState<{
    soilMoisturePct?: number;
    airTempC?: number;
    relHumidityPct?: number;
    batteryV?: number;
  }>({});

  const activeCampaign = useMemo(
    () =>
      CAMPAIGN_DATASETS.find((c) => c.id === selectedCampaignId) ??
      CAMPAIGN_DATASETS[CAMPAIGN_DATASETS.length - 1],
    [selectedCampaignId],
  );

  const baseSeries: SimulatorSeriesPoint[] = useMemo(() => {
    if (mode === "campo") {
      return activeCampaign.series.map((pt) => {
        const hourStr = pt.t.split(" ")[1]?.split(":")[0] ?? "12";
        return {
          t: pt.t,
          sueloA: pt.sueloA,
          sueloB: pt.sueloB,
          tempAire: pt.tempAire,
          tempRaiz: pt.tempRaiz,
          humAire: pt.humAire,
          vpd: pt.vpd,
          presion: pt.presion,
          batteryV: 4.1,
          hourOfDay: Number.parseInt(hourStr, 10) || 12,
        };
      });
    }
    return buildPresetSeries(SENSOR_PRESETS[presetIndex] ?? SENSOR_PRESETS[0]);
  }, [mode, activeCampaign, presetIndex]);

  const activeSeries: SimulatorSeriesPoint[] = useMemo(() => {
    if (
      manualOffsets.soilMoisturePct === undefined &&
      manualOffsets.airTempC === undefined &&
      manualOffsets.relHumidityPct === undefined &&
      manualOffsets.batteryV === undefined
    ) {
      return baseSeries;
    }
    return baseSeries.map((pt) => {
      const nextSoil = Math.max(
        0,
        Math.min(100, Math.round(pt.sueloA + (manualOffsets.soilMoisturePct ?? 0))),
      );
      const nextTemp = Math.max(
        0,
        Math.min(46, Number((pt.tempAire + (manualOffsets.airTempC ?? 0)).toFixed(1))),
      );
      const nextRh = Math.max(
        15,
        Math.min(100, Math.round(pt.humAire + (manualOffsets.relHumidityPct ?? 0))),
      );
      const nextBatt = Math.max(
        3.2,
        Math.min(4.2, Number((pt.batteryV + (manualOffsets.batteryV ?? 0)).toFixed(2))),
      );
      const svp = 0.61078 * Math.exp((17.27 * nextTemp) / (nextTemp + 237.3));
      const nextVpd = Number(Math.max(0, svp * (1 - nextRh / 100)).toFixed(2));
      return {
        ...pt,
        sueloA: nextSoil,
        tempAire: nextTemp,
        humAire: nextRh,
        batteryV: nextBatt,
        vpd:
          manualOffsets.airTempC !== undefined ||
          manualOffsets.relHumidityPct !== undefined
            ? nextVpd
            : pt.vpd,
      };
    });
  }, [baseSeries, manualOffsets]);

  const [stepBlocks, setStepBlocks] = useState<number>(1);
  const safeBlockIndex = Math.min(blockIndex, Math.max(activeSeries.length - 1, 0));

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setManualOverride((prev) =>
        prev
          ? {
              rainForecast: prev.rainForecast,
              sensorFault: prev.sensorFault,
            }
          : null,
      );
      setBlockIndex((prev) => (prev + stepBlocks) % activeSeries.length);
    }, 380);
    return () => window.clearInterval(id);
  }, [isPlaying, activeSeries.length, stepBlocks]);

  const [reading, setReading] = useState<SensorReading>(() => {
    const base = SENSOR_PRESETS[presetIndex] ?? SENSOR_PRESETS[0];
    const soil = Number(searchParams.get("soil"));
    const temp = Number(searchParams.get("temp"));
    const rh = Number(searchParams.get("rh"));
    const batt = Number(searchParams.get("batt"));
    return {
      ...base,
      soilMoisturePct:
        Number.isFinite(soil) && soil > 0 ? soil : base.soilMoisturePct,
      airTempC: Number.isFinite(temp) && temp > 0 ? temp : base.airTempC,
      relHumidityPct:
        Number.isFinite(rh) && rh >= 15 ? rh : base.relHumidityPct,
      batteryV: Number.isFinite(batt) && batt >= 3.2 ? batt : base.batteryV,
    };
  });

  const [analyzing, setAnalyzing] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [packetOpen, setPacketOpen] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const timerRef = useRef<number | null>(null);
  const speakTimerRef = useRef<number | null>(null);

  const effectiveReading: SensorReading = useMemo(() => {
    const pt = activeSeries[safeBlockIndex] ?? activeSeries[0];
    if (mode === "campo" && pt) {
      return {
        biomeType: "cafe",
        stationId: `TRB-MYU-KTR-001 · ${activeCampaign.code} Real`,
        biomeLabel: "Pereira · Eje Cafetero (~1.395 m s. n. m.)",
        soilMoisturePct: Math.round(pt.sueloA),
        airTempC: pt.tempAire,
        relHumidityPct: Math.round(pt.humAire),
        batteryV: pt.batteryV,
        hourOfDay: manualOverride?.hourOfDay ?? pt.hourOfDay,
        rainForecast: manualOverride?.rainForecast ?? false,
        sensorFault: manualOverride?.sensorFault ?? "none",
      };
    }
    const base = SENSOR_PRESETS[presetIndex] ?? SENSOR_PRESETS[0];
    const altLabel =
      showAltitudeInput && customAltitude.trim()
        ? `${base.biomeLabel.split("·")[0]?.trim() ?? "Manual"} · ${customAltitude.trim()} m s. n. m.`
        : base.biomeLabel;
    if (pt) {
      return {
        ...base,
        biomeLabel: altLabel,
        soilMoisturePct: pt.sueloA,
        airTempC: pt.tempAire,
        relHumidityPct: pt.humAire,
        batteryV: pt.batteryV,
        hourOfDay: manualOverride?.hourOfDay ?? pt.hourOfDay,
        sensorFault:
          manualOverride?.sensorFault ?? reading.sensorFault ?? "none",
        rainForecast: manualOverride?.rainForecast ?? reading.rainForecast,
      };
    }
    return {
      ...reading,
      ...manualOverride,
      biomeLabel: altLabel,
    };
  }, [
    mode,
    activeSeries,
    safeBlockIndex,
    activeCampaign.code,
    manualOverride,
    presetIndex,
    customAltitude,
    showAltitudeInput,
    reading,
  ]);

  const diagnosis = useMemo(
    () => analyzeWithMandarin(effectiveReading),
    [effectiveReading],
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (speakTimerRef.current !== null) {
        window.clearTimeout(speakTimerRef.current);
      }
    };
  }, []);

  function triggerPulse() {
    setAnalyzing(true);
    setSpeaking(false);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    if (speakTimerRef.current !== null) window.clearTimeout(speakTimerRef.current);
    timerRef.current = window.setTimeout(() => {
      setAnalyzing(false);
      setSpeaking(true);
      speakTimerRef.current = window.setTimeout(() => {
        setSpeaking(false);
      }, 1800);
    }, 650);
  }

  function handleSelectPreset(index: number) {
    setMode("manual");
    setPresetIndex(index);
    setBlockIndex(0);
    setManualOverride(null);
    setManualOffsets({});
    setIsPlaying(false);
    const preset = SENSOR_PRESETS[index] ?? SENSOR_PRESETS[0];
    const altMatch = preset.biomeLabel.match(/(\d[\d.]*)\s*m/);
    if (altMatch?.[1]) setCustomAltitude(altMatch[1].replace(/\./g, ""));
    setReading({ ...preset });
    triggerPulse();
  }

  function handleReset() {
    setBlockIndex(0);
    setManualOverride(null);
    setManualOffsets({});
    setIsPlaying(false);
    setReading({ ...SENSOR_PRESETS[presetIndex] });
    triggerPulse();
  }

  function updateField<K extends keyof SensorReading>(
    key: K,
    value: SensorReading[K],
  ) {
    setIsPlaying(false);
    const basePt = baseSeries[safeBlockIndex];
    if (key === "soilMoisturePct" && basePt) {
      setManualOffsets((prev) => ({
        ...prev,
        soilMoisturePct: Number(value) - basePt.sueloA,
      }));
    } else if (key === "airTempC" && basePt) {
      setManualOffsets((prev) => ({
        ...prev,
        airTempC: Number(value) - basePt.tempAire,
      }));
    } else if (key === "relHumidityPct" && basePt) {
      setManualOffsets((prev) => ({
        ...prev,
        relHumidityPct: Number(value) - basePt.humAire,
      }));
    } else if (key === "batteryV" && basePt) {
      setManualOffsets((prev) => ({
        ...prev,
        batteryV: Number(value) - basePt.batteryV,
      }));
    }
    setManualOverride((prev) => ({ ...(prev ?? {}), [key]: value }));
    if (mode === "manual") {
      setReading((prev) => ({ ...prev, [key]: value }));
    }
    triggerPulse();
  }

  async function handleCopyJson() {
    try {
      await navigator.clipboard.writeText(diagnosis.jsonPacket);
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      setCopiedJson(false);
    }
  }

  async function handleShareScenario() {
    const params = new URLSearchParams({
      preset: effectiveReading.biomeType,
      soil: String(effectiveReading.soilMoisturePct),
      temp: String(effectiveReading.airTempC),
      rh: String(effectiveReading.relHumidityPct),
      batt: String(effectiveReading.batteryV),
    });
    const url = `${window.location.origin}/simulador?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(false);
    }
  }

  const hasManualAlteration = Boolean(
    manualOverride ||
      manualOffsets.soilMoisturePct !== undefined ||
      manualOffsets.airTempC !== undefined ||
      manualOffsets.relHumidityPct !== undefined ||
      manualOffsets.batteryV !== undefined,
  );

  const avatarState: CharacterState = analyzing
    ? "listening"
    : speaking || isPlaying
      ? "speaking"
      : diagnosis.overallSeverity === "optimal"
        ? "happy"
        : "idle";

  return {
    mode,
    selectedCampaignId,
    activeCampaign,
    isPlaying,
    manualOverride,
    hiddenVars,
    presetIndex,
    customAltitude,
    showAltitudeInput,
    stepBlocks,
    safeBlockIndex,
    activeSeries,
    analyzing,
    packetOpen,
    copiedJson,
    copiedLink,
    effectiveReading,
    diagnosis,
    hasManualAlteration,
    avatarState,
    setShowAltitudeInput,
    setStepBlocks,
    setPacketOpen,
    toggleChartVar: (key: string) =>
      setHiddenVars((prev) => ({ ...prev, [key]: !prev[key] })),
    switchToManual: () => {
      setMode("manual");
      setBlockIndex(0);
      setManualOverride(null);
      setManualOffsets({});
      setIsPlaying(false);
      triggerPulse();
    },
    selectCampaign: (id: string, trackCode?: string) => {
      setMode("campo");
      setSelectedCampaignId(id);
      setBlockIndex(0);
      setManualOverride(null);
      setManualOffsets({});
      trackEvent(
        "simulator_campo_replay",
        trackCode ? { code: trackCode } : { id },
      );
      triggerPulse();
    },
    clearManualAlteration: () => {
      setManualOverride(null);
      setManualOffsets({});
    },
    changeAltitude: (raw: string) => {
      const digits = raw.replace(/[^\d]/g, "");
      setCustomAltitude(digits);
      const alt = Number.parseInt(digits, 10);
      if (Number.isFinite(alt) && alt > 0) {
        const targetBiome =
          alt >= 2200 ? "paramo" : alt >= 1100 ? "cafe" : "sequia";
        const nextIdx = SENSOR_PRESETS.findIndex(
          (p) => p.biomeType === targetBiome,
        );
        if (nextIdx >= 0 && nextIdx !== presetIndex) {
          setPresetIndex(nextIdx);
          setManualOverride(null);
          setManualOffsets({});
          setReading({ ...SENSOR_PRESETS[nextIdx] });
          triggerPulse();
        }
      }
    },
    togglePlay: () => {
      setManualOverride(null);
      setIsPlaying((prev) => !prev);
    },
    changeBlockIndex: (idx: number) => {
      setIsPlaying(false);
      setBlockIndex(idx);
      triggerPulse();
    },
    handleSelectPreset,
    handleReset,
    updateField,
    handleCopyJson,
    handleShareScenario,
  };
}
