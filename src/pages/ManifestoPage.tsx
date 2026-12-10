import { ArrowRight, Database, Sprout } from "lucide-react";
import { Link } from "../components/common/AppLink";
import { FieldGallerySection } from "../components/sections/FieldGallerySection";
import { ManifestoSection } from "../components/sections/ManifestoSection";
import { TERRABIT_DATASET_SUMMARY } from "../data/historicalCampaigns";
import { usePageMeta } from "../hooks/usePageMeta";

export function ManifestoPage() {
  usePageMeta({
    title: "Territorio, Campo & Manifiesto | SalviaBIoT",
    description:
      "Soberanía del Dato Ambiental, validación real CAMPO-004 con gráfica interactiva, galería de despliegues y convocatoria abierta Finca Zero.",
    path: "/manifiesto",
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div
        className="mb-4 rounded-3xl border border-[#AD703B]/35 bg-[#111922]/85 p-6 sm:p-8"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#AD703B]/45 bg-[#AD703B]/15 px-3.5 py-1 font-mono text-xs font-bold tracking-[0.14em] text-[#E5B88E] uppercase">
          <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Módulo 04 · Propósito, Territorio &amp; Validación</span>
        </span>
        <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Soberanía del Dato, Campo Real y Galería
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
          El propósito detrás de SalviaBIoT, el programa abierto{" "}
          <strong className="text-[#FACC15]">Finca Zero</strong>, la telemetría
          real recopilada en campo ({`CAMPO-004`}) y nuestra bitácora visual de
          despliegues y presentaciones.
        </p>
      </div>

      <ManifestoSection />

      {/* Puente limpio hacia /evidencia (sin duplicar el bloque forense) */}
      <section className="my-8 rounded-3xl border border-[#10B981]/35 bg-[#111922]/90 p-6 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs font-bold tracking-wider text-[#34D399] uppercase">
              // Evidencia Abierta · CAMPO-001..004
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F8FAFC]">
              Series reales y transparencia forense
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#CBD5E1]">
              Explora los {TERRABIT_DATASET_SUMMARY.fieldDeploymentsCount} despliegues reales (
              {TERRABIT_DATASET_SUMMARY.fieldSamplesTotal.toLocaleString("es-CO")} muestras válidas,{" "}
              {TERRABIT_DATASET_SUMMARY.fieldHoursTotal}), descarga los CSV bajo CC BY 4.0 y revisa los hallazgos de laboratorio y campo.
            </p>
          </div>
          <Link
            to="/evidencia"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[#10B981] px-5 py-2.5 font-mono text-xs font-bold text-[#04130D] transition-colors hover:bg-[#34D399]"
          >
            <Database className="h-4 w-4" aria-hidden="true" />
            <span>Ir al Centro de Evidencia</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <FieldGallerySection />
    </div>
  );
}

export default ManifestoPage;
