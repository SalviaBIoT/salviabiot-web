import { ArrowRight, Cpu, Layers } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { StationConfiguratorModule } from "../components/sections/StationConfiguratorModule";
import { StationSelectorAndTable } from "../components/sections/StationSelectorAndTable";
import { StationsModule } from "../components/sections/StationsModule";
import { STATIONS, type StationId } from "../data/ecosystem";
import { usePageMeta } from "../hooks/usePageMeta";

const VALID_IDS = new Set<StationId>(STATIONS.map((s) => s.id));

export function StationsPage() {
  usePageMeta({
    title: "Estaciones Modulares (TRB · YKU · WYR · APU) | SalviaBIoT",
    description:
      "Hardware ambiental modular sobre una placa base única: TerraBit (suelo), Yaku (agua), Wayra (aire) y Apu (alta montaña).",
    path: "/estaciones",
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get("tab") as StationId | null;
  const selectedId: StationId =
    tabParam && VALID_IDS.has(tabParam) ? tabParam : "trb";

  const handleSelectStation = (id: StationId) => {
    setSearchParams({ tab: id }, { replace: true });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Cabecera de módulo */}
      <div
        id="contenido-principal"
        tabIndex={-1}
        className="mb-4 rounded-3xl border border-[#AD703B]/35 bg-[#111922]/85 p-6 outline-none sm:p-8"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#AD703B]/45 bg-[#AD703B]/15 px-3.5 py-1 font-mono text-xs font-bold tracking-[0.14em] text-[#D4955E] uppercase">
          <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Módulo 01 · Percepción en Campo</span>
        </span>
        <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Hardware Modular para Territorios Vivos
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
          Una sola arquitectura electrónica base diseñada para desplegarse en
          suelo, cuencas, atmósfera o alta montaña con calibración física y
          respaldo local ante fallas de señal.
        </p>
      </div>

      <StationsModule
        selectedId={selectedId}
        onSelectStation={handleSelectStation}
      />

      <StationSelectorAndTable />

      <StationConfiguratorModule selectedStationId={selectedId} />

      {/* Puente al siguiente módulo del ecosistema */}
      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#111922]/75 p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="flex items-start gap-3">
          <Layers
            className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]"
            aria-hidden="true"
          />
          <div>
            <p className="font-display text-base font-bold text-[#F8FAFC]">
              ¿Qué ocurre cuando las estaciones capturan el dato?
            </p>
            <p className="text-xs text-[#94A3B8]">
              Descubre cómo Savia organiza la memoria territorial y Mandarín la
              traduce en decisiones.
            </p>
          </div>
        </div>

        <Link
          to="/inteligencia"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border border-[#10B981]/45 bg-[#10B981]/12 px-4 py-2 font-mono text-xs font-bold text-[#34D399] transition-colors hover:bg-[#10B981]/20"
        >
          <span>Explorar Inteligencia Ambiental</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export default StationsPage;
