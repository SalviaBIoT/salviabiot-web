import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Database,
  Download,
  FlaskConical,
  GraduationCap,
} from "lucide-react";
import { Link } from "../components/common/AppLink";
import { MaturityBadge } from "../components/common/MaturityBadge";
import { SectionHeader } from "../components/common/SectionHeader";
import { FieldGallerySection } from "../components/sections/FieldGallerySection";
import { FieldTelemetryChart } from "../components/sections/FieldTelemetryChart";
import { CAMPO_001_META } from "../data/campo001Telemetry";
import {
  FORENSIC_FINDINGS_CAMPO001,
  HISTORICAL_CAMPAIGNS,
  INBEERSA_ACADEMIC_EVIDENCE,
  TERRABIT_DATASET_SUMMARY,
} from "../data/historicalCampaigns";
import { usePageMeta } from "../hooks/usePageMeta";
import { useSiteTheme } from "../hooks/useSiteTheme";
import { useI18n } from "../i18n/useI18n";

function BeeIcon({ className = "h-14 w-14" }: { className?: string }) {
  return (
    <svg
      viewBox="8 3 64 74"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Hexágono de panal doble estilo SalviaBIoT */}
      <polygon
        points="40,5 70,22.5 70,57.5 40,75 10,57.5 10,22.5"
        fill="rgba(250, 204, 21, 0.08)"
        stroke="#FACC15"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <polygon
        points="40,11 64.5,25.2 64.5,54.8 40,69 15.5,54.8 15.5,25.2"
        stroke="#FACC15"
        strokeOpacity="0.38"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Alas geométricas */}
      <path
        d="M37 35 C27 25, 21 29, 25 38 C28 42, 34 40, 37 37 Z"
        fill="#E0F2FE"
        fillOpacity="0.88"
        stroke="#38BDF8"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M43 35 C53 25, 59 29, 55 38 C52 42, 46 40, 43 37 Z"
        fill="#E0F2FE"
        fillOpacity="0.88"
        stroke="#38BDF8"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Antenas */}
      <path d="M37 25 L33 19" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M43 25 L47 19" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" />
      {/* Cuerpo de abejita estilizada */}
      <ellipse cx="40" cy="44" rx="8.5" ry="11.5" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" />
      <path d="M32.5 42 H47.5" stroke="#0B1117" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M33.2 47.5 H46.8" stroke="#0B1117" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="40" cy="29.5" r="4.8" fill="#0B1117" stroke="#FACC15" strokeWidth="1.6" />
    </svg>
  );
}

function UtpMark({ isLight }: { isLight: boolean }) {
  return (
    <div
      className="flex items-center rounded-xl px-2.5 py-1.5"
      style={{
        backgroundColor: isLight ? "#FFFFFF" : "rgba(255, 255, 255, 0.98)",
      }}
      title="Universidad Tecnológica de Pereira (UTP)"
    >
      <img
        src="/brand/utp-logo.jpg"
        alt="Universidad Tecnológica de Pereira (UTP)"
        className="h-14 w-auto object-contain sm:h-16"
      />
    </div>
  );
}

export function EvidencePage() {
  const theme = useSiteTheme();
  const isLight = theme === "light";
  const { isEn, t } = useI18n();
  usePageMeta(t.meta.evidence);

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
          Publicamos nuestras series reales sin maquillar: incluyendo humedad de
          suelo A/B, hallazgos forenses reales de la versión v4.5 y los CSV
          originales para que cualquier técnico o investigador pueda auditarlos.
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
              {TERRABIT_DATASET_SUMMARY.fieldHoursTotal}
            </p>
            <p className="text-xs text-[#CBD5E1]">
              {TERRABIT_DATASET_SUMMARY.fieldDeploymentsCount} despliegues continuos · {TERRABIT_DATASET_SUMMARY.fieldDaysTotal} (may–nov 2026)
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
              SESIÓN CONTINUA MÁS LARGA
            </p>
            <p className="mt-1 font-mono text-2xl font-extrabold text-[#FACC15] sm:text-3xl">
              {TERRABIT_DATASET_SUMMARY.longestContinuousSession.hours}
            </p>
            <p className="text-xs text-[#CBD5E1]">
              {TERRABIT_DATASET_SUMMARY.longestContinuousSession.days} ininterrumpidos ·{" "}
              {TERRABIT_DATASET_SUMMARY.longestContinuousSession.code} (
              {TERRABIT_DATASET_SUMMARY.longestContinuousSession.window})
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

      {/* Investigación académica paralela: InBeersa UTP (en 2da posición) */}
      <section className="rounded-3xl border border-[#FACC15]/35 bg-[#0B1117]/95 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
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
          </div>

          <div className="flex shrink-0 items-center justify-center gap-6 self-center sm:gap-8 sm:px-4">
            <UtpMark isLight={isLight} />
            <span
              className="font-mono text-3xl leading-none font-extrabold text-[#FACC15]"
              aria-hidden="true"
            >
              ×
            </span>
            <BeeIcon className="h-24 w-auto shrink-0 sm:h-28" />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {INBEERSA_ACADEMIC_EVIDENCE.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border p-4"
              style={{
                backgroundColor: isLight
                  ? "rgba(217, 119, 6, 0.08)"
                  : "rgba(250, 204, 21, 0.08)",
                borderColor: isLight
                  ? "rgba(217, 119, 6, 0.28)"
                  : "rgba(250, 204, 21, 0.28)",
              }}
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

      {/* Galería Territorial (debajo de Series Reales) */}
      <FieldGallerySection />

      {/* 4 Despliegues Reales en Campo TerraBit (May-Nov 2026) */}
      <section className="rounded-3xl border border-[#10B981]/25 bg-[#111922]/90 p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
          4 Despliegues Reales en Campo · TerraBit (2026)
        </h2>
        <p className="mt-1.5 text-sm text-[#CBD5E1]">
          Nuestros {TERRABIT_DATASET_SUMMARY.fieldDeploymentsCount} despliegues reales en campo acumulan{" "}
          {TERRABIT_DATASET_SUMMARY.fieldSamplesTotal.toLocaleString("es-CO")} muestras y{" "}
          {TERRABIT_DATASET_SUMMARY.fieldHoursTotal} ({TERRABIT_DATASET_SUMMARY.fieldDaysTotal}) entre mayo y noviembre de 2026. Publicamos cada serie con su ventana, cadencia y brechas reales sin maquillar.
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
              • <strong className="text-[#F8FAFC]">Criterio de conteo:</strong> los 4 CSV suman{" "}
              <strong className="text-[#F8FAFC]">3.275 filas crudas</strong> (1.146 en CAMPO-004, ventana de 97,54 h). Excluimos{" "}
              <strong className="text-[#F8FAFC]">2 registros iniciales de arranque en frío</strong>, quedando{" "}
              <strong className="text-[#F8FAFC]">3.273 muestras válidas</strong> (1.144 en CAMPO-004; 97,14 h netas; 1.144 / 1.148 ciclos esperados = 99,65 %, publicado como 99,6 %).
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

      {/* Protocolo CAMPO-005 (Meta 1.000 h al final) */}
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
    </div>
  );
}

export default EvidencePage;
