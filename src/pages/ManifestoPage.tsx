import { Sprout } from "lucide-react";
import { FieldEvidenceSection } from "../components/sections/FieldEvidenceSection";
import { FieldGallerySection } from "../components/sections/FieldGallerySection";
import { ManifestoSection } from "../components/sections/ManifestoSection";
import { usePageMeta } from "../hooks/usePageMeta";

export function ManifestoPage() {
  usePageMeta({
    title: "Territorio, Campo & Manifiesto | SalviaBIoT",
    description:
      "Soberanía del Dato Ambiental, validación real CAMPO-001 con gráfica interactiva, galería de despliegues y convocatoria abierta Finca Zero.",
    path: "/manifiesto",
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div
        id="contenido-principal"
        tabIndex={-1}
        className="mb-4 rounded-3xl border border-[#AD703B]/35 bg-[#111922]/85 p-6 outline-none sm:p-8"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#AD703B]/45 bg-[#AD703B]/15 px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#E5B88E] uppercase">
          <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Módulo 04 · Propósito, Territorio &amp; Validación</span>
        </span>
        <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Soberanía del Dato, Campo Real y Galería
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
          El propósito detrás de SalviaBIoT, el programa abierto{" "}
          <strong className="text-[#FACC15]">Finca Zero</strong>, la telemetría
          real recopilada en campo ({`CAMPO-001`}) y nuestra bitácora visual de
          despliegues y presentaciones.
        </p>
      </div>

      <ManifestoSection />
      <FieldEvidenceSection showChart />
      <FieldGallerySection />
    </div>
  );
}

export default ManifestoPage;
