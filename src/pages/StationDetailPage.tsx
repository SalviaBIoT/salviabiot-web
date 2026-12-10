import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  MapPin,
  Printer,
  Shield,
} from "lucide-react";
import { Navigate, useParams } from "react-router-dom";
import { Link } from "../components/common/AppLink";
import { BrandMark } from "../components/common/BrandMark";
import { MaturityBadge } from "../components/common/MaturityBadge";
import { STATIONS, type StationId } from "../data/ecosystem";
import { usePageMeta } from "../hooks/usePageMeta";

const SLUG_TO_ID: Record<string, StationId> = {
  terrabit: "trb",
  yaku: "yku",
  wayra: "wyr",
  apu: "apu",
};

const ID_TO_SLUG: Record<StationId, string> = {
  trb: "terrabit",
  yku: "yaku",
  wyr: "wayra",
  apu: "apu",
};

const STATION_LIMITATIONS: Record<StationId, string[]> = {
  trb: [
    "Los sensores capacitivos entregan humedad relativa del suelo (0–100 %); convertir a contenido volumétrico real requiere calibración gravimétrica por tipo de suelo.",
    "La prueba validada CAMPO-004 operó a 5 V por Wi-Fi/MQTT (puente Ubidots). La autonomía solar MPPT y conductividad eléctrica (EC) están en diseño.",
  ],
  yku: [
    "Aún no cuenta con prototipo de campo publicado ni series históricas.",
    "El caudal requiere levantar una curva nivel-caudal (aforo) por sitio. Las mediciones fisicoquímicas son indicadores de apoyo y no sustituyen análisis de laboratorio.",
  ],
  wyr: [
    "El cálculo de VPD (Tetens) está validado en campo y simulador, pero el conjunto completo de estación Wayra (anemómetro, pluviómetro y CO₂ NDIR) está en diseño.",
    "El CO₂ ambiental aporta contexto microclimático; no mide captura neta de carbono ni certifica créditos.",
  ],
  apu: [
    "Concentrador en fase de diseño / hoja de ruta. Aún no existen pruebas de alcance LoRa sub-GHz ni enlaces satelitales publicados.",
    "La topología final (estrella LoRaWAN vs. malla propia) se definirá tras pruebas de consumo y homologación de espectro en Colombia.",
  ],
};

export function StationDetailPage() {
  const { stationSlug } = useParams<{ stationSlug: string }>();
  const stationId = stationSlug ? SLUG_TO_ID[stationSlug.toLowerCase()] : undefined;
  const station = STATIONS.find((s) => s.id === stationId);

  const canonicalPath = station
    ? `/estaciones/${ID_TO_SLUG[station.id]}`
    : "/estaciones";

  usePageMeta({
    title: station
      ? `${station.name} (${station.code}) · ${station.domain} | SalviaBIoT`
      : "Estaciones Modulares | SalviaBIoT",
    description: station
      ? `${station.summary} Estado actual: ${station.maturityNote}.`
      : "Estaciones modulares de monitoreo ambiental SalviaBIoT.",
    path: canonicalPath,
  });

  if (!station) {
    return <Navigate to="/estaciones" replace />;
  }

  const limitations = STATION_LIMITATIONS[station.id];

  return (
    <article
      className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12"
    >
      {/* Migas de pan */}
      <nav
        aria-label="Ruta de navegación"
        className="mb-6 flex flex-wrap items-center gap-1.5 font-mono text-xs text-[#94A3B8]"
      >
        <Link to="/" className="transition-colors hover:text-[#34D399]">
          Inicio
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link
          to="/estaciones"
          className="transition-colors hover:text-[#34D399]"
        >
          Estaciones
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-semibold text-[#F8FAFC]">{station.name}</span>
      </nav>

      {/* Cabecera de ficha */}
      <header
        className="rounded-3xl border bg-[#111922]/90 p-6 sm:p-8"
        style={{
          borderColor: `${station.accentHex}55`,
          backgroundImage: `radial-gradient(circle at 12% 18%, ${station.accentHex}1A 0%, transparent 55%)`,
        }}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div
            className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border bg-[#0B1117] p-3"
            style={{ borderColor: `${station.accentHex}50` }}
          >
            <BrandMark
              name={station.id}
              mode="informative"
              alt={`Isotipo ${station.code} ${station.name}`}
              width={72}
              height={72}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-md border px-2.5 py-0.5 font-mono text-xs font-bold tracking-wider uppercase"
                style={{
                  borderColor: `${station.accentHex}55`,
                  backgroundColor: `${station.accentHex}1A`,
                  color: station.accentBrightHex,
                }}
              >
                {station.code} · {station.biomeBadge}
              </span>
              <MaturityBadge
                level={station.maturity}
                note={station.maturityNote}
              />
            </div>

            <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Estación {station.name} · {station.domain}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              {station.summary}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
          <Link
            to={`/pilotos?estacion=${station.id}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#10B981] px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-[#04130D] uppercase transition-all hover:-translate-y-0.5 hover:bg-[#34D399]"
          >
            <span>Solicitar piloto con {station.name}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          {station.id === "trb" && (
            <Link
              to="/evidencia"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#10B981]/45 bg-[#10B981]/10 px-4 py-2.5 font-mono text-xs font-semibold text-[#34D399] transition-colors hover:bg-[#10B981]/20"
            >
              <span>Ver evidencia CAMPO-004</span>
            </Link>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-[#0B1117] px-4 py-2.5 font-mono text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#34D399]/60"
          >
            <Printer className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
            <span>Imprimir / PDF</span>
          </button>
          <Link
            to="/estaciones"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Comparar las 4 estaciones</span>
          </Link>
        </div>
      </header>

      {/* Detalle técnico y alcance honesto */}
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-white/[0.08] bg-[#111922]/90 p-6">
          <h2
            className="font-mono text-xs font-bold tracking-wider uppercase"
            style={{ color: station.accentBrightHex }}
          >
            Variables y Capacidades
          </h2>
          <ul className="mt-4 space-y-3">
            {station.variables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: station.accentBrightHex }}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#111922]/90 p-6">
          <h2 className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-[#FACC15] uppercase">
            <Shield className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ingeniería de Borde</span>
          </h2>
          <ul className="mt-4 space-y-3">
            {station.engineering.map((item) => (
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

      {/* Aplicación + Límites conocidos */}
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-white/[0.08] bg-[#111922]/90 p-6">
          <h2 className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-[#38BDF8] uppercase">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Aplicación en Territorio</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
            {station.application}
          </p>
          <p className="mt-3 font-mono text-xs text-[#94A3B8]">
            Estado actual: {station.maturityNote}
          </p>
        </div>

        <div className="rounded-2xl border border-[#FACC15]/25 bg-[#111922]/90 p-6">
          <h2 className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-[#FACC15] uppercase">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Alcance y Límites Transparentes</span>
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
            {limitations.map((lim) => (
              <li key={lim} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FACC15]" />
                <span>{lim}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default StationDetailPage;
