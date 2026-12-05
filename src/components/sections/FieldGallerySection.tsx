import { Camera, Cpu, MapPin, Presentation } from "lucide-react";
import { useState } from "react";
import {
  FIELD_GALLERY_ITEMS,
  type GalleryCategory,
} from "../../data/ecosystem";
import { SectionHeader } from "../common/SectionHeader";

type FilterValue = "all" | GalleryCategory;

const FILTERS: { id: FilterValue; label: string }[] = [
  { id: "all", label: "Todas" },
  { id: "campo", label: "Despliegues en Campo" },
  { id: "hardware", label: "Hardware & Banco" },
  { id: "presentaciones", label: "Presentaciones & Alianzas" },
];

function CategoryIcon({ category }: { category: GalleryCategory }) {
  if (category === "hardware") {
    return <Cpu className="h-5 w-5" aria-hidden="true" />;
  }
  if (category === "presentaciones") {
    return <Presentation className="h-5 w-5" aria-hidden="true" />;
  }
  return <Camera className="h-5 w-5" aria-hidden="true" />;
}

export function FieldGallerySection() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const visibleItems =
    filter === "all"
      ? FIELD_GALLERY_ITEMS
      : FIELD_GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="galeria" className="py-10">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <SectionHeader
            code="// ARCHIVO VISUAL & TERRITORIO"
            title="Galería de Despliegues, Hardware y Presentaciones"
            subtitle="Bitácora visual en crecimiento: cada captura publicada corresponde a pruebas reales en campo, banco de electrónica y espacios de divulgación."
            accent="mandarin"
          />
        </div>
      </div>

      {/* Filtros táctiles */}
      <div
        role="tablist"
        aria-label="Filtrar galería SalviaBIoT"
        className="mb-6 flex flex-wrap gap-2"
      >
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.id)}
              className={`min-h-[44px] cursor-pointer rounded-xl border px-4 py-2 font-mono text-xs font-semibold transition-all ${
                active
                  ? "border-[#10B981] bg-[#10B981]/15 text-[#34D399]"
                  : "border-white/[0.1] bg-[#111922]/80 text-[#94A3B8] hover:border-white/25 hover:text-[#F8FAFC]"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Grid de tarjetas de galería */}
      <div className="grid gap-5 md:grid-cols-2">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="flex flex-col overflow-hidden rounded-3xl border bg-[#111922]/90 transition-all hover:-translate-y-0.5"
            style={{ borderColor: `${item.accentHex}38` }}
          >
            {/* Espacio fotográfico 16:9 listo para foto real */}
            {item.imageUrl ? (
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#0B1117]">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div
                className="keep-dark relative flex aspect-[16/9] w-full flex-col items-center justify-center gap-3 border-b border-white/[0.06] px-6 text-center"
                style={{
                  background: `radial-gradient(circle at 50% 40%, ${item.accentHex}1A 0%, rgba(11,17,23,0.96) 72%)`,
                }}
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border bg-[#0B1117]/90"
                  style={{
                    borderColor: `${item.accentHex}55`,
                    color: item.accentHex,
                  }}
                >
                  <CategoryIcon category={item.category} />
                </div>
                <span
                  className="rounded-full border px-3 py-1 font-mono text-xs font-bold tracking-wider uppercase"
                  style={{
                    borderColor: `${item.accentHex}45`,
                    backgroundColor: `${item.accentHex}15`,
                    color: item.accentHex,
                  }}
                >
                  {item.stage}
                </span>
                <p className="max-w-xs font-mono text-xs text-[#94A3B8]">
                  Registro fotográfico real en preparación · Noctua Visual Lab
                </p>
              </div>
            )}

            {/* Metadatos del registro */}
            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span style={{ color: "var(--accent-savia)" }} className="font-bold">
                    {item.categoryLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#94A3B8]">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    <span>{item.location}</span>
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-lg font-bold text-[#F8FAFC]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {item.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
