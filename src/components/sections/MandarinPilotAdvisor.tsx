import { Check, Sparkles } from "lucide-react";
import { useMemo } from "react";
import { useSiteTheme } from "../../hooks/useSiteTheme";
import { MandarinAvatar } from "../salviabiot";

const LAYER_BADGES = {
  INT: {
    name: "Inti",
    dark: "/brand/layers/INTI_Inti_Oscuro.svg",
    light: "/brand/layers/INTI_Inti_Claro.svg",
  },
  MYU: {
    name: "Mayu",
    dark: "/brand/layers/MAYU_Mayu_Oscuro.svg",
    light: "/brand/layers/MAYU_Mayu_Claro.svg",
  },
  CHK: {
    name: "Chaski",
    dark: "/brand/layers/CHASKI_Chaski_Oscuro.svg",
    light: "/brand/layers/CHASKI_Chaski_Claro.svg",
  },
  KTR: {
    name: "Kuntur",
    dark: "/brand/layers/KUNTUR_Kuntur_Oscuro.svg",
    light: "/brand/layers/KUNTUR_Kuntur_Claro.svg",
  },
} as const;

export interface PilotRecommendationInput {
  projectType: string;
  altitudeRange: string;
  connectivity: string;
  scale: string;
}

export interface PilotRecommendation {
  headline: string;
  message: string;
  suggestedDomains: string[];
  configBadge: string;
  layerIds: Array<keyof typeof LAYER_BADGES>;
}

export function buildMandarinRecommendation(
  input: PilotRecommendationInput,
): PilotRecommendation | null {
  const { projectType, altitudeRange, connectivity, scale } = input;
  if (!projectType && !altitudeRange && !connectivity && !scale) {
    return null;
  }

  const isOffline = connectivity.includes("Sin señal");
  const isParamo =
    altitudeRange.includes("Páramo") ||
    projectType.includes("Conservación");
  const isResearch = projectType.includes("Investigación");
  const isAlliance = projectType.includes("Alianza");
  const isLarge = scale.includes("+10") || scale.includes("3–10");

  const energyTag = isResearch && !isOffline ? "INT/MYU" : "INT";
  const linkTag = isOffline ? "CHK" : "KTR";
  const linkLabel = isOffline
    ? "enlace local Chaski (LoRa/ESP-NOW) hacia un concentrador Apu sin depender de señal celular"
    : "enlace ascendente Kuntur con respaldo local Store-and-Forward";

  if (isParamo) {
    const domains = [
      "YKU · Yaku (Agua)",
      "WYR · Wayra (Aire)",
      "APU · Apu (Alta Montaña)",
      "Savia & Mandarín (IA)",
    ];
    const energyLayers: Array<keyof typeof LAYER_BADGES> =
      energyTag === "INT/MYU" ? ["INT", "MYU"] : ["INT"];
    return {
      headline: "Arquitectura sugerida para Conservación / Alta Montaña",
      message: `Para este ecosistema te recomiendo combinar estaciones Yaku (cuenca/agua) y Wayra (microclima) junto a un nodo maestro Apu solar (${energyTag}-${linkTag}) con ${linkLabel}.`,
      suggestedDomains: domains,
      configBadge: `YKU + WYR + APU-${energyTag}-${linkTag}`,
      layerIds: [...energyLayers, linkTag],
    };
  }

  if (isResearch) {
    const domains = [
      "TRB · TerraBit (Suelo)",
      "WYR · Wayra (Aire)",
      "Savia & Mandarín (IA)",
    ];
    if (isOffline) domains.push("APU · Apu (Alta Montaña)");
    const energyLayers: Array<keyof typeof LAYER_BADGES> =
      energyTag === "INT/MYU" ? ["INT", "MYU"] : ["INT"];
    return {
      headline: "Arquitectura sugerida para Investigación / Semillero",
      message: `Para tu línea de investigación te sugiero iniciar con TerraBit (suelo/raíz) + Wayra (microclima) con registro continuo en memoria local y ${linkLabel} para análisis histórico en Savia.`,
      suggestedDomains: domains,
      configBadge: `TRB + WYR (${energyTag}-${linkTag})`,
      layerIds: [...energyLayers, linkTag],
    };
  }

  if (isAlliance) {
    const domains = [
      "TRB · TerraBit (Suelo)",
      "WYR · Wayra (Aire)",
      "APU · Apu (Alta Montaña)",
      "Savia & Mandarín (IA)",
    ];
    const energyLayers: Array<keyof typeof LAYER_BADGES> =
      energyTag === "INT/MYU" ? ["INT", "MYU"] : ["INT"];
    return {
      headline: "Arquitectura sugerida para Alianza Territorial",
      message: `Para escalar con varios predios te recomiendo una red modular base (TerraBit + Wayra) articulada con concentradores Apu y diagnósticos automáticos en Savia & Mandarín.`,
      suggestedDomains: domains,
      configBadge: `RED MODULAR · ${energyTag}-${linkTag}`,
      layerIds: [...energyLayers, linkTag],
    };
  }

  // Agricultura Regenerativa / Predio productivo (default inteligente)
  const domains = [
    "TRB · TerraBit (Suelo)",
    "WYR · Wayra (Aire)",
    "Savia & Mandarín (IA)",
  ];
  if (isOffline || isLarge) {
    domains.push("APU · Apu (Alta Montaña)");
  }

  const nodeCount = scale.includes("+10")
    ? "una red de nodos TerraBit solares"
    : scale.includes("3–10")
      ? "3 a 4 nodos TerraBit solares + 1 estación Wayra"
      : "2 nodos TerraBit solares para suelo + 1 estación Wayra";

  const energyLayers: Array<keyof typeof LAYER_BADGES> =
    energyTag === "INT/MYU" ? ["INT", "MYU"] : ["INT"];

  return {
    headline: "Arquitectura sugerida para tu finca o cultivo",
    message: `Para tu predio${altitudeRange && !altitudeRange.includes("No conozco") ? ` en piso ${altitudeRange.toLowerCase()}` : ""} te recomiendo ${nodeCount}${isOffline || isLarge ? " articulados con 1 nodo maestro Apu" : ""} usando ${linkLabel}.`,
    suggestedDomains: domains,
    configBadge: `TRB-${energyTag}-${linkTag}${isOffline || isLarge ? " + APU" : ""}`,
    layerIds: [...energyLayers, linkTag],
  };
}

interface MandarinPilotAdvisorProps {
  input: PilotRecommendationInput;
  selectedDomains: string[];
  onApplyDomains: (domains: string[]) => void;
}

export function MandarinPilotAdvisor({
  input,
  selectedDomains,
  onApplyDomains,
}: MandarinPilotAdvisorProps) {
  const theme = useSiteTheme();
  const rec = useMemo(() => buildMandarinRecommendation(input), [input]);

  if (!rec) {
    return (
      <div className="flex items-center gap-3.5 rounded-2xl border border-[#F97316]/30 bg-[#F97316]/[0.07] p-4">
        <MandarinAvatar size={80} state="idle" halo={true} theme={theme} />
        <p className="text-xs leading-relaxed text-[#CBD5E1]">
          <strong className="font-mono text-[#FB923C]">Mandarín:</strong>{" "}
          selecciona tu tipo de proyecto o piso térmico en el Paso 1 y te
          recomendaré la combinación ideal de estaciones para tu territorio.
        </p>
      </div>
    );
  }

  const alreadyApplied = rec.suggestedDomains.every((d) =>
    selectedDomains.includes(d),
  );

  return (
    <div className="surface-gradient-card rounded-2xl border border-[#F97316]/40 bg-[linear-gradient(125deg,rgba(249,115,22,0.14)_0%,rgba(17,25,34,0.92)_58%,rgba(16,185,129,0.08)_100%)] p-4 sm:p-5">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <div className="shrink-0">
          <MandarinAvatar size={80} state="happy" halo={true} theme={theme} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-[0.14em] text-[#FB923C] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Recomendación de Mandarín</span>
            </span>
            <span className="rounded border border-[#F97316]/40 bg-[#0B1117]/80 px-2 py-0.5 font-mono text-xs font-semibold text-[#FDE047]">
              {rec.configBadge}
            </span>
            <span className="inline-flex items-center gap-1.5" aria-label="Insignias de capa sugeridas">
              {rec.layerIds.map((layerId) => {
                const layer = LAYER_BADGES[layerId];
                return (
                  <img
                    key={layerId}
                    src={theme === "light" ? layer.light : layer.dark}
                    alt={`Insignia ${layer.name}`}
                    title={`Capa ${layer.name} (${layerId})`}
                    width={24}
                    height={24}
                    className="h-6 w-6 object-contain"
                  />
                );
              })}
            </span>
          </div>

          <p className="mt-1.5 text-xs leading-relaxed text-[#E2E8F0] sm:text-sm">
            {rec.message}
          </p>

          <div className="mt-3">
            <button
              type="button"
              disabled={alreadyApplied}
              onClick={() => onApplyDomains(rec.suggestedDomains)}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 py-1.5 font-mono text-xs font-bold transition-all ${
                alreadyApplied
                  ? "cursor-default border-[#10B981]/40 bg-[#10B981]/15 text-[#34D399]"
                  : "cursor-pointer border-[#F97316]/60 bg-[#F97316] text-[#0B1117] hover:-translate-y-0.5 hover:bg-[#FF8C32]"
              }`}
            >
              {alreadyApplied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Capas sugeridas aplicadas</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Aplicar sugerencia de Mandarín</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
