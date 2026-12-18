import { ArrowRight, Camera } from "lucide-react";
import { Link } from "../components/common/AppLink";
import { USE_CASES } from "../data/useCases";
import { usePageMeta } from "../hooks/usePageMeta";
import { useI18n } from "../i18n/useI18n";

const TONE_CLASS = {
  ok: "border-[#10B981]/45 bg-[#10B981]/14 text-[#34D399]",
  wip: "border-[#FACC15]/45 bg-[#FACC15]/12 text-[#FACC15]",
  plan: "border-white/20 bg-white/[0.06] text-[#CBD5E1]",
} as const;

export function UseCasesPage() {
  const { isEn } = useI18n();
  const lang = isEn ? "en" : "es";

  usePageMeta({
    title: isEn
      ? "Use cases: farms, gardens, reserves and research | SalviaBIoT"
      : "Casos de uso: fincas, huertas, reservas e investigación | SalviaBIoT",
    description: isEn
      ? "Where SalviaBIoT helps: highland crops, gardens, reserves and watersheds, and research. Each case shows what is tested today and what is still to be validated."
      : "Dónde ayuda SalviaBIoT: cultivos de altura, huertas, reservas y cuencas, e investigación. Cada caso dice qué está probado hoy y qué falta validar.",
    path: isEn ? "/en/use-cases" : "/casos-de-uso",
  });

  return (
    <div
      id="contenido-principal"
      tabIndex={-1}
      className="mx-auto max-w-6xl space-y-8 px-4 py-10 outline-none sm:px-6"
    >
      <header className="rounded-3xl border border-[#10B981]/35 bg-[#111922]/90 p-6 sm:p-8">
        <p className="font-mono text-xs font-bold tracking-wider text-[#34D399] uppercase">
          {isEn ? "Use cases" : "Casos de uso"}
        </p>
        <h1 className="font-display mt-2 text-3xl font-extrabold text-[#F8FAFC] sm:text-4xl">
          {isEn
            ? "Not only coffee: wherever the soil and the air decide"
            : "No es solo café: donde el suelo y el aire deciden"}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
          {isEn
            ? "Four situations where TerraBit and Mandarín help. For each one we say what is already tested and what is still to be validated."
            : "Cuatro situaciones donde TerraBit y Mandarín ayudan. En cada una decimos qué ya está probado y qué falta validar."}
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {USE_CASES.map((c) => (
          <article
            key={c.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111922]/92"
          >
            {c.photo ? (
              <img
                src={c.photo}
                alt={c.photoAlt?.[lang] ?? ""}
                loading="lazy"
                width={800}
                height={450}
                className="aspect-[16/9] w-full object-cover"
              />
            ) : null}
            <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
                  {c.title[lang]}
                </h2>
                <span
                  className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wide ${TONE_CLASS[c.tone]}`}
                >
                  {c.badge[lang]}
                </span>
              </div>
              <dl className="space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                <div>
                  <dt className="font-semibold text-[#FACC15]">
                    {isEn ? "The problem" : "El problema"}
                  </dt>
                  <dd>{c.problem[lang]}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#34D399]">
                    {isEn ? "What it measures" : "Qué mide"}
                  </dt>
                  <dd>{c.measures[lang]}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#38BDF8]">
                    {isEn ? "The decision it supports" : "La decisión que apoya"}
                  </dt>
                  <dd>{c.decision[lang]}</dd>
                </div>
              </dl>
              <p className="mt-auto flex items-start gap-2 rounded-xl border border-white/[0.08] bg-[#0B1117]/70 p-3 text-xs leading-relaxed text-[#CBD5E1]">
                <Camera className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                <span>{c.status[lang]}</span>
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#10B981]/45 bg-[#10B981]/10 p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
            {isEn ? "Do you have a case that is not here?" : "¿Tienes un caso que no está aquí?"}
          </h2>
          <p className="mt-1 text-sm text-[#CBD5E1]">
            {isEn
              ? "Tell us about your land, reserve or project and we will evaluate it together."
              : "Cuéntanos de tu terreno, reserva o proyecto y lo evaluamos juntos."}
          </p>
        </div>
        <Link
          to={isEn ? "/en/pilots" : "/pilotos"}
          className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-[#10B981] px-6 py-3 font-display text-sm font-bold text-[#04130D] hover:bg-[#34D399]"
        >
          <span>{isEn ? "Request a pilot" : "Solicitar piloto"}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export default UseCasesPage;
