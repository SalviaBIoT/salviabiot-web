import { ArrowRight, Compass, Table2 } from "lucide-react";
import { useState } from "react";
import { Link } from "../common/AppLink";
import { STATIONS, type StationId } from "../../data/ecosystem";
import { MaturityBadge } from "../common/MaturityBadge";
import { SectionHeader } from "../common/SectionHeader";

const SLUGS: Record<StationId, string> = {
  trb: "terrabit",
  yku: "yaku",
  wyr: "wayra",
  apu: "apu",
};

type TerrainNeed = "cultivo" | "cuenca" | "montana";
type SignalNeed = "wifi" | "sin_senal";
type PowerNeed = "red_5v" | "solar";

export function StationSelectorAndTable() {
  const [terrain, setTerrain] = useState<TerrainNeed>("cultivo");
  const [signal, setSignal] = useState<SignalNeed>("wifi");
  const [power, setPower] = useState<PowerNeed>("red_5v");

  const getRecommendation = () => {
    if (terrain === "cuenca") {
      return {
        primary: "Yaku (YKU) + TerraBit (TRB)",
        stationId: "yku" as StationId,
        projectType: "Conservación / Páramo",
        note:
          signal === "sin_senal"
            ? "Yaku está en diseño para cuencas; si requieres validar ya en campo con respaldo SD, podemos iniciar con TerraBit + nodo maestro Apu en hoja de ruta."
            : "Yaku está en diseño; para iniciar pruebas tempranas en ribera hoy contamos con TerraBit validado en campo.",
      };
    }
    if (terrain === "montana" || signal === "sin_senal") {
      return {
        primary: "TerraBit (TRB) + Concentrador Apu (en diseño)",
        stationId: "trb" as StationId,
        projectType:
          terrain === "montana"
            ? "Conservación / Páramo"
            : "Agricultura Regenerativa",
        note:
          power === "solar"
            ? "TerraBit ya registra en MicroSD sin señal. La etapa solar MPPT y enlace LoRa/Apu están en diseño hacia v4.6+."
            : "TerraBit ya está validado a 5 V con registro íntegro en MicroSD ante caídas de señal.",
      };
    }
    return {
      primary: "TerraBit (TRB) · Validado en campo",
      stationId: "trb" as StationId,
      projectType: "Agricultura Regenerativa",
      note:
        power === "solar"
          ? "La lectura de suelo/microclima de TerraBit está validada; el perfil solar autónomo INTI está en diseño para CAMPO-005."
          : "Configuración lista para piloto inmediato: TerraBit v4.5 a 5 V por Wi-Fi + MQTT y respaldo MicroSD.",
    };
  };

  const rec = getRecommendation();

  return (
    <div className="space-y-10 py-6">
      {/* Selector ¿Qué estación necesito? */}
      <section className="rounded-3xl border border-[#10B981]/30 bg-[#111922]/90 p-6 sm:p-8">
        <SectionHeader
          code="// SELECTOR RÁPIDO"
          title="¿Qué estación necesito?"
          subtitle="Responde 3 preguntas sobre tu territorio para recomendarte el punto de partida más realista."
          accent="emerald"
        />

        <div className="grid gap-5 md:grid-cols-3">
          <div>
            <p className="font-mono text-xs font-bold tracking-wider text-[#34D399] uppercase">
              1. ¿Qué quieres vigilar?
            </p>
            <div className="mt-2.5 flex flex-col gap-2">
              {(
                [
                  ["cultivo", "Suelo y cultivo (café, huerta)"],
                  ["cuenca", "Quebrada, bocatoma o agua"],
                  ["montana", "Alta montaña, bosque o páramo"],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setTerrain(val)}
                  className={`min-h-[44px] cursor-pointer rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-colors ${
                    terrain === val
                      ? "border-[#10B981] bg-[#10B981]/15 text-[#F8FAFC]"
                      : "border-white/10 bg-[#0B1117]/80 text-[#CBD5E1] hover:border-white/25"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-xs font-bold tracking-wider text-[#38BDF8] uppercase">
              2. Conectividad en el punto
            </p>
            <div className="mt-2.5 flex flex-col gap-2">
              {(
                [
                  ["wifi", "Hay Wi-Fi o cobertura cercana"],
                  ["sin_senal", "Sin señal (solo registro local / radio)"],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setSignal(val)}
                  className={`min-h-[44px] cursor-pointer rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-colors ${
                    signal === val
                      ? "border-[#38BDF8] bg-[#38BDF8]/15 text-[#F8FAFC]"
                      : "border-white/10 bg-[#0B1117]/80 text-[#CBD5E1] hover:border-white/25"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-xs font-bold tracking-wider text-[#FACC15] uppercase">
              3. Energía disponible
            </p>
            <div className="mt-2.5 flex flex-col gap-2">
              {(
                [
                  ["red_5v", "Punto con energía 5 V / red cercana"],
                  ["solar", "Remoto (requiere panel solar)"],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setPower(val)}
                  className={`min-h-[44px] cursor-pointer rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-colors ${
                    power === val
                      ? "border-[#FACC15] bg-[#FACC15]/15 text-[#F8FAFC]"
                      : "border-white/10 bg-[#0B1117]/80 text-[#CBD5E1] hover:border-white/25"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.1] bg-[#0B1117]/95 p-5 sm:flex-row sm:items-center">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#34D399] uppercase">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Recomendación Honesta</span>
            </p>
            <p className="mt-1 font-display text-lg font-bold text-[#F8FAFC]">
              {rec.primary}
            </p>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#CBD5E1]">
              {rec.note}
            </p>
          </div>
          <Link
            to={`/pilotos?estacion=${rec.stationId}&tipo=${encodeURIComponent(rec.projectType)}`}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[#10B981] px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-[#04130D] uppercase transition-colors hover:bg-[#34D399]"
          >
            <span>Llevar a Ficha de Piloto</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Tabla Comparativa Única */}
      <section className="rounded-3xl border border-white/[0.08] bg-[#111922]/90 p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-[#D4955E] uppercase">
              <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Comparativa Técnica</span>
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#F8FAFC]">
              Las 4 Estaciones en una Vista
            </h2>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.1] font-mono text-[#94A3B8] uppercase">
                <th className="py-3 pr-4">Estación</th>
                <th className="py-3 pr-4">Estado</th>
                <th className="py-3 pr-4">Dominio</th>
                <th className="py-3 pr-4">Variables Clave</th>
                <th className="py-3 pr-4">Esquema / Inversión</th>
                <th className="py-3 text-right">Ficha Técnica</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {STATIONS.map((s) => (
                <tr key={s.id} className="align-middle text-[#CBD5E1] transition-colors hover:bg-white/[0.02]">
                  <td className="whitespace-nowrap py-4 pr-4 font-display text-sm font-bold text-[#F8FAFC]">
                    {s.name}{" "}
                    <span className="font-mono text-xs text-[#94A3B8]">
                      ({s.code})
                    </span>
                  </td>
                  <td className="whitespace-nowrap py-4 pr-4">
                    <MaturityBadge
                      level={s.maturity}
                      note={s.maturityNote}
                      className="whitespace-nowrap"
                    />
                  </td>
                  <td className="py-4 pr-4">{s.domain}</td>
                  <td className="py-4 pr-4">{s.variables[0]}</td>
                  <td className="py-4 pr-4 font-mono text-xs">
                    {s.id === "trb"
                      ? "Finca Zero sin costo · Bajo cotización"
                      : "En diseño · Pre-registro 2027"}
                  </td>
                  <td className="whitespace-nowrap py-4 text-right">
                    <Link
                      to={`/estaciones/${SLUGS[s.id]}`}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#10B981]/45 bg-[#10B981]/12 px-3.5 py-2 font-mono text-xs font-bold text-[#34D399] transition-colors hover:border-[#34D399] hover:bg-[#10B981]/22 hover:text-[#F8FAFC]"
                    >
                      <span>Ver ficha</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
