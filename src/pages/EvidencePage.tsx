import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Database,
  Download,
  FlaskConical,
  GraduationCap,
} from "lucide-react";
import { Link } from "react-router-dom";
import { MaturityBadge } from "../components/common/MaturityBadge";
import { SectionHeader } from "../components/common/SectionHeader";
import { FieldGallerySection } from "../components/sections/FieldGallerySection";
import { FieldTelemetryChart } from "../components/sections/FieldTelemetryChart";
import {
  FORENSIC_FINDINGS_CAMPO001,
  HISTORICAL_CAMPAIGNS,
  INBEERSA_ACADEMIC_EVIDENCE,
  TERRABIT_DATASET_SUMMARY,
} from "../data/historicalCampaigns";
import { usePageMeta } from "../hooks/usePageMeta";

export function EvidencePage() {
  usePageMeta({
    title: "Centro de Evidencia Abierta · CAMPO-004 y Datasets | SalviaBIoT",
    description:
      "Series reales de campo (4 despliegues; CAMPO-004 con humedad de suelo A/B, 97,14 h), transparencia forense, CSV descargables bajo CC BY 4.0 y antecedentes académicos.",
    path: "/evidencia",
  });

  return (
    <div
      className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-10"
    >
      {/* Cabecera */}
      <header className="rounded-3xl border border-[#10B981]/35 bg-[#111922]/90 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/40 bg-[#10B981]/12 px-3.5 py-1 font-mono text-xs font-bold tracking-[0.14em] text-[#34D399] uppercase">
            <Database className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Evidencia Abierta · CC BY 4.0</span>
          </span>
          <MaturityBadge
            level="validado"
            note="Datos reales verificables y descargables"
          />
        </div>

        <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Datos Reales de Campo, Fallos y Evolución
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
          Publicamos nuestras series reales sin maquillar: incluyendo humedad de
          suelo A/B, hallazgos forenses reales de la versión v4.5 y los CSV
          originales para que cualquier técnico o investigador pueda auditarlos.
        </p>

        {/* Resumen claro de horas y muestras acumuladas */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#10B981]/35 bg-[#0B1117]/95 p-4">
            <p className="font-mono text-xs font-semibold text-[#94A3B8] uppercase">
              HORAS CONTINUAS EN CAMPO
            </p>
            <p className="mt-1 font-mono text-2xl font-extrabold text-[#34D399] sm:text-3xl">
              {TERRABIT_DATASET_SUMMARY.fieldHoursTotal}
            </p>
            <p className="text-xs text-[#CBD5E1]">
              {TERRABIT_DATASET_SUMMARY.fieldDeploymentsCount} despliegues continuos · 22,2 días (may–nov 2026)
            </p>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 p-4">
            <p className="font-mono text-xs font-semibold text-[#94A3B8] uppercase">
              SESIÓN CONTINUA MÁS LARGA
            </p>
            <p className="mt-1 font-mono text-2xl font-extrabold text-[#FACC15] sm:text-3xl">
              177,03 h
            </p>
            <p className="text-xs text-[#CBD5E1]">
              7,37 días ininterrumpidos · CAMPO-003 (oct 2026)
            </p>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 p-4">
            <p className="font-mono text-xs font-semibold text-[#94A3B8] uppercase">
              REGISTROS TOTALES DE LA ESTACIÓN
            </p>
            <p className="mt-1 font-mono text-2xl font-extrabold text-[#38BDF8] sm:text-3xl">
              {TERRABIT_DATASET_SUMMARY.totalRecordedIncludingLongBench.toLocaleString(
                "es-CO",
              )}
            </p>
            <p className="text-xs text-[#CBD5E1]">
              {TERRABIT_DATASET_SUMMARY.fieldSamplesTotal.toLocaleString("es-CO")} en campo +{" "}
              {(
                TERRABIT_DATASET_SUMMARY.totalRecordedIncludingLongBench -
                TERRABIT_DATASET_SUMMARY.fieldSamplesTotal
              ).toLocaleString("es-CO")}{" "}
              en pruebas de estrés
            </p>
          </div>
        </div>
      </header>

      {/* Investigación académica paralela: InBeersa UTP (en 2da posición) */}
      <section className="rounded-3xl border border-[#FACC15]/35 bg-[#0B1117]/95 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold text-[#FACC15] uppercase">
          <GraduationCap className="h-4 w-4" aria-hidden="true" />
          <span>
            Investigación Académica Paralela · {INBEERSA_ACADEMIC_EVIDENCE.institution}
          </span>
        </div>
        <h2 className="font-display mt-2 text-2xl font-bold text-[#F8FAFC]">
          {INBEERSA_ACADEMIC_EVIDENCE.title}
        </h2>
        <p className="mt-1 font-mono text-xs text-[#94A3B8]">
          Reporte {INBEERSA_ACADEMIC_EVIDENCE.code} · {INBEERSA_ACADEMIC_EVIDENCE.window}
        </p>
        <p className="mt-2 max-w-3xl text-xs leading-relaxed text-[#CBD5E1]">
          {INBEERSA_ACADEMIC_EVIDENCE.disclaimer}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {INBEERSA_ACADEMIC_EVIDENCE.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-white/[0.08] bg-[#111922] p-4"
            >
              <p className="font-mono text-xs text-[#94A3B8] uppercase">
                {m.label}
              </p>
              <p className="mt-1 font-mono text-xl font-extrabold text-[#FACC15]">
                {m.value}
              </p>
              <p className="mt-1 text-xs text-[#CBD5E1]">{m.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gráfica Interactiva Real (4 despliegues CAMPO-001..004) */}
      <section id="evidencia-campo" className="scroll-reveal py-4">
        <SectionHeader
          code="// TELEMETRÍA VERIFICADA"
          title="Series Reales en Campo (CAMPO-001 a CAMPO-004)"
          subtitle="Explora las curvas reales de suelo, temperatura, humedad relativa, presión barométrica y VPD registradas fuera del escritorio."
          accent="emerald"
        />
        <div className="bio-panel-savia rounded-3xl p-6 sm:p-8">
          <FieldTelemetryChart />
        </div>
      </section>

      {/* Transparencia Forense: 4 hallazgos reales */}
      <section className="rounded-3xl border border-[#FACC15]/30 bg-[#111922]/90 p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-[#FACC15] uppercase">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Transparencia Forense · CAMPO-004 (v4.5)</span>
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#F8FAFC]">
              Hallazgos reales v4.5 → v4.6
            </h2>
          </div>
          <Link
            to="/simulador?modo=campo001"
            className="inline-flex min-h-[54px] shrink-0 items-center gap-3 rounded-xl bg-[#F97316] px-4 py-2.5 text-[#0B1117] shadow-lg shadow-[#F97316]/20 transition-colors hover:bg-[#FB923C]"
          >
            <img
              src="/brand/agents/Mandarin_Personaje_Base_Alfa.png"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-lg bg-[#0B1117]/15 object-contain p-0.5"
              aria-hidden="true"
            />
            <span className="flex flex-col text-left leading-tight">
              <span className="font-mono text-xs font-extrabold uppercase">
                Simulador Mandarín
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold">
                <span>Reproducir CAMPO-004 (1.144 reg.)</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </span>
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {FORENSIC_FINDINGS_CAMPO001.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 p-5"
            >
              <span className="font-mono text-xs font-bold text-[#FACC15]">
                HALLAZGO {item.id}
              </span>
              <h3 className="mt-1 font-display text-base font-bold text-[#F8FAFC]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                {item.detail}
              </p>
              <p className="mt-3 flex items-start gap-1.5 text-xs text-[#34D399]">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{item.fix}</span>
              </p>
            </article>
          ))}
        </div>

        {/* Nota metodológica CSV vs Web + Saturación 100 % */}
        <div className="mt-6 rounded-2xl border border-[#FACC15]/30 bg-[#0B1117]/90 p-5 text-xs leading-relaxed text-[#CBD5E1]">
          <p className="font-mono font-bold text-[#FACC15] uppercase">
            Nota Metodológica &amp; Alcance Científico (CSV vs Web · CAMPO-004)
          </p>
          <ul className="mt-2 space-y-1.5">
            <li>
              • <strong className="text-[#F8FAFC]">Criterio de conteo:</strong> los 4 CSV suman{" "}
              <strong className="text-[#F8FAFC]">3.275 filas crudas</strong> (1.146 en CAMPO-004, ventana de 97,54 h). Excluimos{" "}
              <strong className="text-[#F8FAFC]">2 registros iniciales de arranque en frío</strong> en banco, quedando{" "}
              <strong className="text-[#F8FAFC]">3.273 muestras válidas</strong> (1.144 en CAMPO-004; 97,14 h netas; 1.144 / 1.147 ciclos esperados ≈ 99,6 %).
            </li>
            <li>
              • <strong className="text-[#F8FAFC]">Saturación del índice relativo (43,6 % / 32,9 %):</strong> en CAMPO-004,{" "}
              <strong className="text-[#F8FAFC]">43,6 % de Suelo A (500/1.146)</strong> y{" "}
              <strong className="text-[#F8FAFC]">32,9 % de Suelo B (377/1.146)</strong> marcaron exactamente 100 %. Por ello, CAMPO-004 valida{" "}
              <strong className="text-[#34D399]">estabilidad de firmware, energía y bus I²C/1-Wire</strong>, no humedad volumétrica calibrada (meta de v4.6 / CAMPO-005).
            </li>
            <li>
              • <strong className="text-[#F8FAFC]">Centinela de voltaje:</strong> en las 3 campañas recientes a 5 V continuos, la columna{" "}
              <code className="font-mono text-[#FACC15]">Voltaje = -1.00</code> indica canal de batería no medido por diseño.
            </li>
          </ul>
        </div>
      </section>

      {/* 4 Despliegues Reales en Campo TerraBit (May-Nov 2026) */}
      <section className="rounded-3xl border border-white/[0.08] bg-[#111922]/90 p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
          4 Despliegues Reales en Campo · TerraBit (2026)
        </h2>
        <p className="mt-1.5 text-sm text-[#CBD5E1]">
          Nuestros 4 despliegues reales en campo acumulan 3.273 muestras y 532,33 h
          (22,2 días) entre mayo y noviembre de 2026. Publicamos cada serie con
          su ventana, cadencia y brechas reales sin maquillar.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {HISTORICAL_CAMPAIGNS.map((camp) => (
            <article
              key={camp.id}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#34D399]">
                    {camp.code} · {camp.window}
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 font-mono text-xs text-[#CBD5E1]">
                    {camp.stageLabel}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-[#F8FAFC]">
                  {camp.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#FACC15]">
                  {camp.samples.toLocaleString("es-CO")} muestras ·{" "}
                  {camp.durationLabel}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                  {camp.continuityNote}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-3">
                <span className="font-mono text-xs text-[#94A3B8]">
                  {camp.variables}
                </span>
                {camp.csvUrl && (
                  <a
                    href={camp.csvUrl}
                    download
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-bold text-[#34D399] underline underline-offset-4 hover:text-[#6EE7B7]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Descargar CSV</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Protocolo CAMPO-005 */}
      <section className="rounded-3xl border border-[#38BDF8]/30 bg-[#111922]/90 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <FlaskConical className="h-4 w-4 text-[#7DD3FC]" aria-hidden="true" />
          <span className="font-mono text-xs font-bold tracking-wider text-[#7DD3FC] uppercase">
            Próximo Hito · Protocolo CAMPO-005
          </span>
          <MaturityBadge level="diseno" note="Meta: 1.000 h continuas" />
        </div>
        <h2 className="font-display mt-2 text-2xl font-bold text-[#F8FAFC]">
          Validación de 1.000 horas con sensor de referencia
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#CBD5E1]">
          Objetivo del siguiente despliegue: 3 nodos TerraBit v4.6 en paralelo
          durante ≥ 1.000 h (~42 días), calibración gravimétrica semanal de suelo,
          comparación contra sensor comercial calibrado y estación meteorológica
          cercana, más perfilado real de consumo eléctrico (reposo + activo).
        </p>
      </section>

      {/* Galería Territorial (lista para fotos reales del río) */}
      <FieldGallerySection />
    </div>
  );
}

export default EvidencePage;
