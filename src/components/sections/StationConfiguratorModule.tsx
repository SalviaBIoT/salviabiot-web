import {
  ArrowRight,
  PlugZap,
  Radio,
  SatelliteDish,
  Sun,
  Terminal,
} from "lucide-react";
import { useState } from "react";
import { Link } from "../common/AppLink";
import {
  ENERGY_PROFILES,
  MESSENGER_PROFILES,
  STATIONS,
  type EnergyProfileId,
  type MessengerProfileId,
  type StationId,
} from "../../data/ecosystem";
import { MaturityBadge } from "../common/MaturityBadge";
import { SectionHeader } from "../common/SectionHeader";

interface StationConfiguratorModuleProps {
  selectedStationId: StationId;
}

export function StationConfiguratorModule({
  selectedStationId,
}: StationConfiguratorModuleProps) {
  const [energyId, setEnergyId] = useState<EnergyProfileId>("INT");
  const [messengerId, setMessengerId] = useState<MessengerProfileId>("CHK");

  const station =
    STATIONS.find((s) => s.id === selectedStationId) ?? STATIONS[0];
  const energy =
    ENERGY_PROFILES.find((e) => e.id === energyId) ?? ENERGY_PROFILES[0];
  const messenger =
    MESSENGER_PROFILES.find((m) => m.id === messengerId) ??
    MESSENGER_PROFILES[0];

  const nodeCode = `${station.code}-${energy.id}-${messenger.id}-01`;
  const saviaLinkRoute =
    messenger.id === "CHK"
      ? `Savia Link Binario (LoRa/ESP-NOW) → Nodo APU → salviabiot/v1/${nodeCode.toLowerCase()}/telemetry`
      : `Savia Link Directo (MQTT/TLS) → salviabiot/v1/${nodeCode.toLowerCase()}/telemetry`;

  return (
    <section id="arquitectura-modular" className="py-10">
      <SectionHeader
        code="// ARQUITECTURA DE ESTACIONES"
        title="Perfiles de Energía y Transmisión Modular"
        subtitle="Combina el dominio activo con su perfil energético y su canal de comunicación bajo el estándar oficial [DOMINIO]-[ENERGÍA]-[MENSAJERO]-[ID]."
        accent="yaku"
      />

      <div className="bio-panel rounded-3xl p-6 sm:p-8">
        {/* Identificador compuesto en vivo */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.1] bg-[#0B1117]/95 p-5 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#94A3B8] uppercase">
              IDENTIFICADOR DE NODO GENERADO EN VIVO
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-2xl font-extrabold tracking-tight sm:text-3xl">
              <span style={{ color: station.accentBrightHex }}>
                {station.code}
              </span>
              <span className="text-[#475569]">-</span>
              <span style={{ color: energy.accentBrightHex }}>{energy.id}</span>
              <span className="text-[#475569]">-</span>
              <span style={{ color: messenger.accentBrightHex }}>
                {messenger.id}
              </span>
              <span className="text-[#475569]">-</span>
              <span className="text-[#F8FAFC]">01</span>
            </div>
            <p className="mt-1.5 text-xs text-[#94A3B8]">
              {station.name} ({station.domain}) · {energy.name} ·{" "}
              {messenger.name}
            </p>
          </div>

          <Link
            to={`/pilotos?estacion=${station.id}&nodo=${encodeURIComponent(nodeCode)}`}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#10B981] px-5 py-3 font-mono text-xs font-bold tracking-wider text-[#04130D] uppercase transition-all hover:-translate-y-0.5 hover:bg-[#34D399]"
          >
            <span>Solicitar piloto con {nodeCode}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Selectores de Energía y Mensajero */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:items-stretch">
          {/* Columna 1: Energía (INTI vs MAYU) */}
          <div className="flex flex-col">
            <p className="font-mono text-xs font-bold tracking-[0.14em] text-[#FACC15] uppercase">
              1. Perfil de Energía
            </p>
            <div className="mt-3 grid flex-1 gap-3 lg:grid-rows-2">
              {ENERGY_PROFILES.map((item) => {
                const active = item.id === energy.id;
                const Icon = item.id === "INT" ? Sun : PlugZap;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setEnergyId(item.id)}
                    className="flex h-full min-h-[44px] cursor-pointer items-start gap-4 rounded-2xl border p-4 text-left transition-all"
                    style={{
                      backgroundColor: active
                        ? "var(--card-bg-active)"
                        : "var(--card-bg)",
                      borderColor: active
                        ? item.accentHex
                        : "var(--card-border-subtle)",
                      boxShadow: active
                        ? `0 0 24px ${item.accentHex}20`
                        : "none",
                    }}
                  >
                    {/* Espacio modular para futura insignia vectorial */}
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border bg-[#0B1117]"
                      style={{ borderColor: `${item.accentHex}55` }}
                    >
                      <Icon
                        className="h-5 w-5"
                        style={{ color: item.accentBrightHex }}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-display text-sm font-bold text-[#F8FAFC]">
                          {item.name}
                        </span>
                        <span
                          className="shrink-0 rounded border px-2 py-0.5 font-mono text-xs font-bold"
                          style={{
                            borderColor: `${item.accentHex}50`,
                            backgroundColor: `${item.accentHex}15`,
                            color: item.accentBrightHex,
                          }}
                        >
                          {item.id}
                        </span>
                      </div>
                      <div className="mt-1.5">
                        <MaturityBadge level={item.maturity} note={item.maturityNote} />
                      </div>
                      <p className="mt-2 font-mono text-xs text-[#94A3B8]">
                        {item.subtitle}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                        {item.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Columna 2: Mensajero / Transmisión (CHASKI vs KUNTUR) */}
          <div className="flex flex-col">
            <p className="font-mono text-xs font-bold tracking-[0.14em] text-[#34D399] uppercase">
              2. Perfil de Transmisión · Savia Link
            </p>
            <div className="mt-3 grid flex-1 gap-3 lg:grid-rows-2">
              {MESSENGER_PROFILES.map((item) => {
                const active = item.id === messenger.id;
                const Icon = item.id === "CHK" ? Radio : SatelliteDish;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setMessengerId(item.id)}
                    className="flex h-full min-h-[44px] cursor-pointer items-start gap-4 rounded-2xl border p-4 text-left transition-all"
                    style={{
                      backgroundColor: active
                        ? "var(--card-bg-active)"
                        : "var(--card-bg)",
                      borderColor: active
                        ? item.accentHex
                        : "var(--card-border-subtle)",
                      boxShadow: active
                        ? `0 0 24px ${item.accentHex}20`
                        : "none",
                    }}
                  >
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border bg-[#0B1117]"
                      style={{ borderColor: `${item.accentHex}55` }}
                    >
                      <Icon
                        className="h-5 w-5"
                        style={{ color: item.accentBrightHex }}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-display text-sm font-bold text-[#F8FAFC]">
                          {item.name}
                        </span>
                        <span
                          className="shrink-0 rounded border px-2 py-0.5 font-mono text-xs font-bold"
                          style={{
                            borderColor: `${item.accentHex}50`,
                            backgroundColor: `${item.accentHex}15`,
                            color: item.accentBrightHex,
                          }}
                        >
                          {item.id}
                        </span>
                      </div>
                      <div className="mt-1.5">
                        <MaturityBadge level={item.maturity} note={item.maturityNote} />
                      </div>
                      <p className="mt-2 font-mono text-xs text-[#94A3B8]">
                        {item.subtitle}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                        {item.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Ruta técnica Savia Link y estado de conectividad */}
        <div className="surface-gradient-card mt-6 rounded-2xl border border-[#10B981]/35 bg-[linear-gradient(135deg,rgba(16,185,129,0.1)_0%,rgba(11,17,23,0.96)_60%)] p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-[#34D399] uppercase">
              <Terminal className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Ruta objetivo &middot; Protocolo Savia Link (En diseño)</span>
            </span>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="rounded-lg border border-[#10B981]/45 bg-[#10B981]/14 px-2.5 py-1 font-semibold text-[#34D399]">
                Envío por Wi-Fi + respaldo MicroSD: validado hoy
              </span>
              <span className="rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[#CBD5E1]">
                LTE-M / Satelital: Hoja de ruta
              </span>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-white/[0.08] bg-[#090E14]/90 px-3.5 py-2.5">
            <p className="overflow-x-auto font-mono text-xs font-medium text-[#F8FAFC]">
              {saviaLinkRoute}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
