import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "../components/common/AppLink";
import { MaturityBadge } from "../components/common/MaturityBadge";
import { AIEcosystemModule } from "../components/sections/AIEcosystemModule";
import { DataCycleSection } from "../components/sections/DataCycleSection";
import { usePageMeta } from "../hooks/usePageMeta";
import { useI18n } from "../i18n/useI18n";

interface AIPageProps {
  motionPaused: boolean;
  onToggleMotion: () => void;
}

export function AIPage({ motionPaused, onToggleMotion }: AIPageProps) {
  const { isEn, t } = useI18n();
  usePageMeta(t.meta.intelligence);

  if (isEn) {
    const intel = t.enViews.intelligence;
    return (
      <div
        id="contenido-principal"
        tabIndex={-1}
        className="mx-auto max-w-5xl space-y-8 px-4 py-10 outline-none sm:px-6"
      >
        <header className="rounded-3xl border border-[#10B981]/35 bg-[#111922]/90 p-6 sm:p-8">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#34D399] uppercase">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{intel.eyebrow}</span>
          </span>
          <h1 className="font-display mt-2 text-3xl font-extrabold text-[#F8FAFC] sm:text-4xl">
            {intel.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
            {intel.subtitle}
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-[#10B981]/35 bg-[#111922]/90 p-6">
            <span className="font-mono text-xs font-bold text-[#34D399] uppercase">
              {intel.savia.tag}
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC]">
              {intel.savia.title}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
              {intel.savia.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-[#F97316]/35 bg-[#111922]/90 p-6">
            <span className="font-mono text-xs font-bold text-[#FB923C] uppercase">
              {intel.mandarin.tag}
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC]">
              {intel.mandarin.title}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
              {intel.mandarin.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <Link
              to="/simulador"
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F97316] px-4 py-2 font-mono text-xs font-bold text-[#0B1117] transition-colors hover:bg-[#FB923C]"
            >
              <span>{intel.mandarin.cta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div
        className="mb-4 rounded-3xl border border-[#10B981]/30 bg-[#111922]/85 p-6 sm:p-8"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/40 bg-[#10B981]/12 px-3.5 py-1 font-mono text-xs font-bold tracking-[0.14em] text-[#34D399] uppercase">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Inteligencia Ambiental</span>
        </span>
        <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Inteligencia Ambiental en Dos Capas
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
          Separamos la memoria analítica, el cálculo del aire y la seguridad física en
          una plataforma que funciona sin nube (<strong className="text-[#34D399]">Savia</strong>)
          de la traducción clara en gajos para quien trabaja la tierra (
          <strong className="text-[#FB923C]">Mandarín</strong>).
        </p>
      </div>

      <AIEcosystemModule
        motionPaused={motionPaused}
        onToggleMotion={onToggleMotion}
      />

      {/* Diagrama de Flujo con Niveles de Madurez (§7) */}
      <section className="my-8 rounded-3xl border border-white/[0.08] bg-[#111922]/90 p-6 sm:p-8">
        <p className="font-mono text-xs font-bold tracking-wider text-[#34D399] uppercase">
          // Flujo de Datos &amp; Madurez
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-[#F8FAFC]">
          Del Sensor en Campo a la Decisión en Territorio
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { step: "01", title: "Sensor TerraBit", detail: "Suelo, raíz, clima y MicroSD", level: "validado" as const },
            { step: "02", title: "Envío · Apu", detail: "Wi-Fi hoy · LoRa en ruta", level: "diseno" as const },
            { step: "03", title: "Savia (memoria)", detail: "Guarda el historial y aplica candados de seguridad", level: "banco" as const },
            { step: "04", title: "Mandarín (Gajos)", detail: "Simulador operativo + copiloto", level: "banco" as const },
            { step: "05", title: "Decisión & Acción", detail: "Recomendación hoy en el simulador; actuación automática en hoja de ruta", level: "hoja_ruta" as const },
          ].map((node, idx, arr) => (
            <div key={node.step} className="relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B1117]/85 p-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#94A3B8]">{node.step}</span>
                  {idx < arr.length - 1 && (
                    <ArrowRight className="hidden h-3.5 w-3.5 text-[#34D399] lg:block" aria-hidden="true" />
                  )}
                </div>
                <h3 className="mt-1.5 font-display text-base font-bold text-[#F8FAFC]">
                  {node.title}
                </h3>
                <p className="mt-1 text-xs text-[#CBD5E1]">{node.detail}</p>
              </div>
              <div className="mt-3">
                <MaturityBadge level={node.level} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <DataCycleSection />
    </div>
  );
}

export default AIPage;
