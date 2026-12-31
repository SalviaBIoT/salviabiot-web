import { useEffect, useState } from "react";
import {
  HISTORICO_TOTAL_H,
  N_CAMPANAS,
  RECORD_AUDITADO,
} from "../data/horasHistoricas";

interface EstacionApiResponse {
  horas?: number;
  ciclos?: number;
  reinicios_falla?: number | null;
  historico?: {
    total_h: number;
    campanas: number;
    despliegue_mas_largo: { campana: string; horas: number; en_curso: boolean };
    despliegue_en_curso: { campana: string; horas: number; supera_el_record: boolean };
    corrida_continua: { campana: string; horas: number };
  };
}

interface InbeersaApiResponse {
  horas_netas?: number;
  racha_continua_h?: number | null;
  estado?: string;
  estado_verificacion?: string;
}

export interface LiveTelemetryState {
  terrabit: {
    totalHours: number;
    totalDays: number;
    campaignsCount: number;
    longestCode: string;
    longestHours: number;
    longestDays: number;
    longestIsLive: boolean;
    liveRunHours: number | null;
    liveCycles: number | null;
    liveFaultResets: number | null;
  };
  inbeersa: {
    totalHours: number;
    continuousHours: number;
    samples: number;
    stateLabel: string;
  };
}

const DEFAULT_INBEERSA_HOURS = 535.03;
const DEFAULT_INBEERSA_CONTINUOUS = 452.84;
const DEFAULT_INBEERSA_SAMPLES = 2925;

const INITIAL_STATE: LiveTelemetryState = {
  terrabit: {
    totalHours: HISTORICO_TOTAL_H,
    totalDays: HISTORICO_TOTAL_H / 24,
    campaignsCount: N_CAMPANAS,
    longestCode: RECORD_AUDITADO.campana,
    longestHours: RECORD_AUDITADO.horas,
    longestDays: RECORD_AUDITADO.horas / 24,
    longestIsLive: false,
    liveRunHours: null,
    liveCycles: null,
    liveFaultResets: null,
  },
  inbeersa: {
    totalHours: DEFAULT_INBEERSA_HOURS,
    continuousHours: DEFAULT_INBEERSA_CONTINUOUS,
    samples: DEFAULT_INBEERSA_SAMPLES,
    stateLabel: "DECLARADO · Ubidots + SD",
  },
};

export function useLiveTelemetry(): LiveTelemetryState {
  const [state, setState] = useState<LiveTelemetryState>(INITIAL_STATE);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const [estRes, inbRes] = await Promise.all([
          fetch("/api/estacion").then((r) => (r.ok ? (r.json() as Promise<EstacionApiResponse>) : null)).catch(() => null),
          fetch("/api/inbeersa").then((r) => (r.ok ? (r.json() as Promise<InbeersaApiResponse>) : null)).catch(() => null),
        ]);

        if (!active) return;

        setState((prev) => {
          const next = { ...prev };

          if (estRes?.historico) {
            const h = estRes.historico;
            const longest = h.despliegue_mas_largo;
            next.terrabit = {
              totalHours: h.total_h,
              totalDays: h.total_h / 24,
              campaignsCount: h.campanas,
              longestCode: longest.campana,
              longestHours: longest.horas,
              longestDays: longest.horas / 24,
              longestIsLive: longest.en_curso,
              liveRunHours: estRes.horas ?? h.despliegue_en_curso?.horas ?? null,
              liveCycles: estRes.ciclos ?? null,
              liveFaultResets: estRes.reinicios_falla ?? null,
            };
          }

          if (inbRes && typeof inbRes.horas_netas === "number") {
            next.inbeersa = {
              totalHours: inbRes.horas_netas,
              continuousHours: inbRes.racha_continua_h ?? prev.inbeersa.continuousHours,
              samples: DEFAULT_INBEERSA_SAMPLES,
              stateLabel: inbRes.estado_verificacion
                ? `${inbRes.estado_verificacion} · Ubidots + SD`
                : prev.inbeersa.stateLabel,
            };
          }

          return next;
        });
      } catch {
        // Mantiene respaldo canónico SSR/SSG
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, []);

  return state;
}
