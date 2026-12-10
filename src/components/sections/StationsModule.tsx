import { ArrowRight, CheckCircle2, Cpu, MapPin, Shield } from "lucide-react";
import { type KeyboardEvent, useRef, useState } from "react";
import { Link } from "../common/AppLink";
import { STATIONS, type StationId } from "../../data/ecosystem";
import { BrandMark } from "../common/BrandMark";
import { MaturityBadge } from "../common/MaturityBadge";
import { SectionHeader } from "../common/SectionHeader";

interface StationsModuleProps {
  selectedId?: StationId;
  onSelectStation?: (id: StationId) => void;
}

export function StationsModule({
  selectedId: controlledId,
  onSelectStation,
}: StationsModuleProps) {
  const [internalId, setInternalId] = useState<StationId>("trb");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const currentId = controlledId ?? internalId;

  const handleSelect = (id: StationId) => {
    setInternalId(id);
    onSelectStation?.(id);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % STATIONS.length;
    else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + STATIONS.length) % STATIONS.length;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = STATIONS.length - 1;

    if (nextIdx !== null) {
      event.preventDefault();
      handleSelect(STATIONS[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const activeStation =
    STATIONS.find((station) => station.id === currentId) ?? STATIONS[0];

  return (
    <section id="estaciones" className="py-8 sm:py-10">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <SectionHeader
            code="// HARDWARE MODULAR"
            title="Estaciones Modulares de Hardware"
            subtitle="Cuatro estaciones modulares sobre una misma placa base."
            accent="earth"
          />
        </div>

        <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#FACC15]/35 bg-[#111922] px-4 py-2 font-mono text-xs font-semibold text-[#FACC15] sm:mb-8">
          <Cpu className="h-4 w-4" aria-hidden="true" />
          <span>Placa Base Única · Arquitectura Modular</span>
        </div>
      </div>

      {/* Selector Interactivo de 4 Tabs (Bloque B) */}
      <div
        role="tablist"
        aria-label="Estaciones modulares SalviaBIoT"
        className="grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {STATIONS.map((station, idx) => {
          const isActive = station.id === activeStation.id;
          return (
            <button
              key={station.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`tab-station-${station.id}`}
              type="button"
              role="tab"
              aria-label={`${station.name}, ${station.domain.toLowerCase()}. ${
                station.maturity === "validado"
                  ? "Estación validada en campo"
                  : station.maturity === "diseno" || station.maturity === "banco"
                    ? "Estación en diseño"
                    : "Estación en hoja de ruta"
              }`}
              aria-selected={isActive}
              aria-controls={`panel-station-${station.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => handleSelect(station.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className="group flex min-h-[64px] cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all"
              style={{
                backgroundColor: isActive
                  ? "var(--card-bg-active)"
                  : "var(--card-bg-elevated)",
                borderColor: isActive
                  ? station.accentHex
                  : "var(--card-border-subtle)",
                boxShadow: isActive
                  ? `0 0 28px ${station.accentHex}24`
                  : "none",
              }}
            >
              <BrandMark
                name={station.id}
                mode="labelled"
                className="h-10 w-10 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <div className="min-w-0">
                <span
                  aria-hidden="true"
                  className="block font-mono text-xs font-bold tracking-wider"
                  style={{
                    color: isActive ? station.accentBrightHex : "#94A3B8",
                  }}
                >
                  {station.code}
                </span>
                <span className="block truncate font-display text-sm font-bold text-[#F8FAFC]">
                  {station.name}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Ficha Spotlight de la Estación Activa */}
      <div
        key={activeStation.id}
        id={`panel-station-${activeStation.id}`}
        role="tabpanel"
        aria-labelledby={`tab-station-${activeStation.id}`}
        className="mt-5 rounded-3xl border bg-[#111922]/90 p-6 transition-colors duration-300 sm:p-8"
        style={{
          borderColor: `${activeStation.accentHex}55`,
          backgroundImage: `radial-gradient(circle at 12% 20%, ${activeStation.accentHex}16 0%, transparent 52%)`,
        }}
      >
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Identidad Hexagonal + Resumen */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-5">
              <div
                className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border bg-[#0B1117] p-3"
                style={{ borderColor: `${activeStation.accentHex}45` }}
              >
                <BrandMark
                  key={activeStation.id}
                  name={activeStation.id}
                  mode="informative"
                  alt={`Isotipo hexagonal de ${activeStation.name} (${activeStation.code}), ${activeStation.domain.toLowerCase()}`}
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center rounded-md border px-2.5 py-0.5 font-mono text-xs font-bold tracking-wider uppercase"
                    style={{
                      borderColor: `${activeStation.accentHex}50`,
                      backgroundColor: `${activeStation.accentHex}1A`,
                      color: activeStation.accentBrightHex,
                    }}
                  >
                    {activeStation.code} · {activeStation.biomeBadge}
                  </span>
                  <MaturityBadge
                    level={activeStation.maturity}
                    note={activeStation.maturityNote}
                  />
                </div>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-[#F8FAFC] sm:text-3xl">
                  {activeStation.name}
                </h3>
                <p
                  className="font-mono text-xs font-medium"
                  style={{ color: activeStation.accentBrightHex }}
                >
                  {activeStation.domain}
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              {activeStation.summary}
            </p>

            <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#0B1117]/90 p-4">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-[#94A3B8] uppercase">
                <MapPin
                  className="h-3.5 w-3.5"
                  style={{ color: activeStation.accentBrightHex }}
                  aria-hidden="true"
                />
                <span>Aplicación en Territorio</span>
              </p>
              <p className="mt-1.5 text-sm text-[#F8FAFC]">
                {activeStation.application}
              </p>
            </div>

            <div className="mt-5">
              <Link
                to={`/pilotos?estacion=${activeStation.id}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2.5 font-mono text-xs font-bold tracking-wider uppercase transition-all hover:-translate-y-0.5"
                style={{
                  borderColor: `${activeStation.accentHex}60`,
                  backgroundColor: `${activeStation.accentHex}1A`,
                  color: activeStation.accentBrightHex,
                }}
              >
                <span>Solicitar piloto con {activeStation.name}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Especificaciones Técnicas */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/85 p-5">
              <p
                className="font-mono text-xs font-bold tracking-wider uppercase"
                style={{ color: activeStation.accentBrightHex }}
              >
                Variables &amp; Capacidades
              </p>
              <ul className="mt-4 space-y-3">
                {activeStation.variables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: activeStation.accentBrightHex }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/85 p-5">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-[#FACC15] uppercase">
                <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ingeniería de Borde</span>
              </p>
              <ul className="mt-4 space-y-3">
                {activeStation.engineering.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
