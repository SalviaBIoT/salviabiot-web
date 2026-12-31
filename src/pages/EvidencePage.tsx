import { FILAS_CRUDAS_TOTAL } from "../data/horasHistoricas";
import { SAMPLING } from "../data/sampling";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Database,
  Download,
  FlaskConical,
} from "lucide-react";
import { Link } from "../components/common/AppLink";
import { MaturityBadge } from "../components/common/MaturityBadge";
import { SectionHeader } from "../components/common/SectionHeader";
import { FieldGallerySection } from "../components/sections/FieldGallerySection";
import { InBeersaEvidence } from "../components/sections/InBeersaEvidence";
import { FieldTelemetryChart } from "../components/sections/FieldTelemetryChart";
import { CAMPO_001_META } from "../data/campo001Telemetry";
import {
  FORENSIC_FINDINGS_CAMPO001,
  HISTORICAL_CAMPAIGNS,
  TERRABIT_DATASET_SUMMARY,
} from "../data/historicalCampaigns";
import { usePageMeta } from "../hooks/usePageMeta";
import { useLiveTelemetry } from "../hooks/useLiveTelemetry";
import { useSiteTheme } from "../hooks/useSiteTheme";
import { useI18n } from "../i18n/useI18n";

export function EvidencePage() {
  const theme = useSiteTheme();
  const isLight = theme === "light";
  const { isEn, t } = useI18n();
  const { terrabit } = useLiveTelemetry();
  usePageMeta(t.meta.evidence);

  const liveTotalHours = terrabit.totalHours.toLocaleString("es-CO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const liveTotalDays = terrabit.totalDays.toLocaleString("es-CO", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  const liveLongestHours = terrabit.longestHours.toLocaleString("es-CO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const liveLongestDays = terrabit.longestDays.toLocaleString("es-CO", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  if (isEn) {
    const ev = t.enViews.evidence;
    return (
      <div
        id="contenido-principal"
        tabIndex={-1}
        className="mx-auto max-w-5xl space-y-8 px-4 py-10 outline-none sm:px-6"
      >
        <header className="rounded-3xl border border-[#10B981]/35 bg-[#111922]/90 p-6 sm:p-8">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#34D399] uppercase">
            <Database className="h-4 w-4" aria-hidden="true" />
            <span>{ev.eyebrow}</span>
          </span>
          <h1 className="font-display mt-2 text-3xl font-extrabold text-[#F8FAFC] sm:text-4xl">
            {ev.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
            {ev.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={CAMPO_001_META.csvUrl}
              download
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#10B981] px-5 py-2.5 font-mono text-xs font-bold text-[#04130D] hover:bg-[#34D399]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{ev.downloadCta}</span>
            </a>
            <Link
              to="/evidencia"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#0B1117] px-4 py-2.5 font-mono text-xs text-[#F8FAFC]"
            >
              <span>{ev.interactiveCta}</span>
            </Link>
          </div>
        </header>

        <section className="rounded-3xl border border-white/[0.08] bg-[#111922]/90 p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
            {ev.forensicTitle}
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-[#CBD5E1]">
            {ev.findings.map((f) => (
              <li key={f.label} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]"
                  aria-hidden="true"
                />
                <span>
                  <strong>{f.label}</strong> {f.detail}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    );
  }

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
          Probamos el sensor TerraBit 4 veces en Pereira (22 días en total). La
          estabilidad del equipo y del registro funcionó; aún no medimos humedad
          calibrada del suelo (eso llega con CAMPO-006). Publicamos los CSV
          originales y los fallos reales sin maquillar.
        </p>

        {/* Resumen claro de horas y muestras acumuladas */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div
            className="rounded-2xl border p-4"
            style={{
              backgroundColor: isLight
                ? "rgba(5, 150, 105, 0.08)"
                : "rgba(16, 185, 129, 0.08)",
              borderColor: isLight
                ? "rgba(5, 150, 105, 0.30)"
                : "rgba(16, 185, 129, 0.35)",
            }}
          >
            <p className="font-mono text-xs font-semibold text-[#94A3B8] uppercase">
              HORAS CONTINUAS EN CAMPO
            </p>
            <p className="mt-1 font-mono text-2xl font-extrabold text-[#34D399] sm:text-3xl">
              {liveTotalHours} h
            </p>
            <p className="text-xs text-[#CBD5E1]">
              {terrabit.campaignsCount} despliegues continuos · {liveTotalDays} días (may–dic 2026)
            </p>
          </div>
          <div
            className="rounded-2xl border p-4"
            style={{
              backgroundColor: isLight
                ? "rgba(194, 125, 0, 0.08)"
                : "rgba(250, 204, 21, 0.08)",
              borderColor: isLight
                ? "rgba(194, 125, 0, 0.28)"
                : "rgba(250, 204, 21, 0.32)",
            }}
          >
            <p className="font-mono text-xs font-semibold text-[#94A3B8] uppercase">
              DESPLIEGUE MÁS LARGO{terrabit.longestIsLive ? " · EN CURSO" : ""}
            </p>
            <p className="mt-1 font-mono text-2xl font-extrabold text-[#FACC15] sm:text-3xl">
              {liveLongestHours} h
            </p>
            <p className="text-xs text-[#CBD5E1]">
              {liveLongestDays} días · {terrabit.longestCode}{terrabit.longestIsLive ? " (en curso)" : ""}
            </p>
          </div>
          <div
            className="rounded-2xl border p-4"
            style={{
              backgroundColor: isLight
                ? "rgba(3, 105, 161, 0.08)"
                : "rgba(56, 189, 248, 0.08)",
              borderColor: isLight
                ? "rgba(3, 105, 161, 0.28)"
                : "rgba(56, 189, 248, 0.32)",
            }}
          >
            <p className="font-mono text-xs font-semibold text-[#94A3B8] uppercase">
              REGISTROS TOTALES DE LA ESTACIÓN
            </p>
            <p className="mt-1 font-mono text-2xl font-extrabold text-[#38BDF8] sm:text-3xl">
              {TERRABIT_DATASET_SUMMARY.totalRecordedIncludingLongBench.toLocaleString(
                "es-CO",
              )}
            </p>
            <p className="text-xs text-[#CBD5E1]">
              Total acumulado registrado · incluye{" "}
              {TERRABIT_DATASET_SUMMARY.fieldSamplesTotal.toLocaleString("es-CO")}{" "}
              muestras en 4 CSV públicos
            </p>
          </div>
        </div>
      </header>

      <InBeersaEvidence isLight={isLight} />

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

      {/* Galería Real en Campo */}
      <FieldGallerySection />

      {/* 4 Despliegues Reales en Campo TerraBit (May-Nov 2026) */}
      <section className="rounded-3xl border border-[#10B981]/25 bg-[#111922]/90 p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
          {TERRABIT_DATASET_SUMMARY.fieldDeploymentsCount} Despliegues Reales en Campo · TerraBit (2026)
        </h2>
        <p className="mt-1.5 text-sm text-[#CBD5E1]">
          Nuestros {TERRABIT_DATASET_SUMMARY.fieldDeploymentsCount} despliegues reales en campo acumulan{" "}
          {TERRABIT_DATASET_SUMMARY.fieldSamplesTotal.toLocaleString("es-CO")} muestras y{" "}
          {TERRABIT_DATASET_SUMMARY.fieldHoursTotal} ({TERRABIT_DATASET_SUMMARY.fieldDaysTotal}) entre mayo y diciembre de 2026 (la campaña CAMPO-005 sigue en curso). Publicamos cada serie con su ventana, cadencia y brechas reales sin maquillar. Hoy la estación toma una lectura cada {SAMPLING.currentMinutes} minutos; CAMPO-002 y CAMPO-003 se corrieron con una lectura cada ~15 minutos (un intervalo estándar) y así quedó registrado; con 5 minutos se audita mejor el comportamiento del clima.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {HISTORICAL_CAMPAIGNS.map((camp, idx) => {
            const palette = [
              {
                darkBg: "rgba(16, 185, 129, 0.09)",
                darkBorder: "rgba(16, 185, 129, 0.32)",
                lightBg: "rgba(5, 150, 105, 0.08)",
                lightBorder: "rgba(5, 150, 105, 0.28)",
              },
              {
                darkBg: "rgba(249, 115, 22, 0.09)",
                darkBorder: "rgba(249, 115, 22, 0.32)",
                lightBg: "rgba(234, 88, 12, 0.08)",
                lightBorder: "rgba(234, 88, 12, 0.28)",
              },
              {
                darkBg: "rgba(56, 189, 248, 0.09)",
                darkBorder: "rgba(56, 189, 248, 0.32)",
                lightBg: "rgba(3, 105, 161, 0.08)",
                lightBorder: "rgba(3, 105, 161, 0.28)",
              },
              {
                darkBg: "rgba(250, 204, 21, 0.09)",
                darkBorder: "rgba(250, 204, 21, 0.32)",
                lightBg: "rgba(194, 125, 0, 0.08)",
                lightBorder: "rgba(194, 125, 0, 0.28)",
              },
            ][idx % 4];
            return (
              <article
                key={camp.id}
                className="flex flex-col justify-between rounded-2xl border p-5"
                style={{
                  backgroundColor: isLight ? palette.lightBg : palette.darkBg,
                  borderColor: isLight ? palette.lightBorder : palette.darkBorder,
                }}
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
            );
          })}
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
              src="/media/salviabiot/Mandarin_Personaje_Base_Alfa.png"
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
              className="rounded-2xl border p-5"
              style={{
                backgroundColor: isLight
                  ? "rgba(194, 125, 0, 0.07)"
                  : "rgba(250, 204, 21, 0.06)",
                borderColor: isLight
                  ? "rgba(194, 125, 0, 0.28)"
                  : "rgba(250, 204, 21, 0.28)",
              }}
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
        <div
          className="mt-6 rounded-2xl border p-5 text-xs leading-relaxed text-[#CBD5E1]"
          style={{
            backgroundColor: isLight
              ? "rgba(5, 150, 105, 0.06)"
              : "rgba(11, 17, 23, 0.90)",
            borderColor: isLight
              ? "rgba(5, 150, 105, 0.26)"
              : "rgba(250, 204, 21, 0.30)",
          }}
        >
          <p className="font-mono font-bold text-[#FACC15] uppercase">
            Nota Metodológica &amp; Alcance Científico (CSV vs Web · CAMPO-004)
          </p>
          <ul className="mt-2 space-y-1.5">
            <li>
              • <strong className="text-[#F8FAFC]">Criterio de conteo:</strong> los {TERRABIT_DATASET_SUMMARY.fieldDeploymentsCount} CSV suman{" "}
              <strong className="text-[#F8FAFC]">{FILAS_CRUDAS_TOTAL.toLocaleString("es-CO")} filas crudas</strong> (1.146 en CAMPO-004, ventana de 97,54 h). Excluimos{" "}
              <strong className="text-[#F8FAFC]">2 registros iniciales de arranque en frío</strong>, quedando{" "}
              <strong className="text-[#F8FAFC]">{TERRABIT_DATASET_SUMMARY.fieldSamplesTotal.toLocaleString("es-CO")} muestras válidas</strong> (1.144 en CAMPO-004; 97,14 h netas; 1.144 / 1.148 ciclos esperados = 99,65 %, publicado como 99,6 %).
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

      {/* Protocolo CAMPO-006 (Meta 1.000 h al final) */}
      <section
        className="rounded-3xl border p-6 sm:p-8"
        style={{
          backgroundColor: isLight
            ? "rgba(3, 105, 161, 0.06)"
            : "rgba(17, 25, 34, 0.90)",
          borderColor: isLight
            ? "rgba(3, 105, 161, 0.28)"
            : "rgba(56, 189, 248, 0.30)",
        }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <FlaskConical className="h-4 w-4 text-[#7DD3FC]" aria-hidden="true" />
          <span className="font-mono text-xs font-bold tracking-wider text-[#7DD3FC] uppercase">
            Próximo Hito · Protocolo CAMPO-006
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
    </div>
  );
}

export default EvidencePage;
