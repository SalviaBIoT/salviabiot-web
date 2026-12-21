import { N_CAMPANAS } from "../data/horasHistoricas";
import { Printer } from "lucide-react";
import { SITE_CONFIG } from "../data/ecosystem";
import { TERRABIT_DATASET_SUMMARY } from "../data/historicalCampaigns";
import { SAMPLING } from "../data/sampling";
import { usePageMeta } from "../hooks/usePageMeta";
import { useI18n } from "../i18n/useI18n";

/**
 * Resumen de UNA página (A4) para convocatorias y alianzas. Se imprime o se
 * guarda como PDF desde el navegador. Todas las cifras salen de `src/data/`.
 */
export function SummaryPage() {
  const { isEn } = useI18n();
  const n = TERRABIT_DATASET_SUMMARY;
  const samples = n.fieldSamplesTotal.toLocaleString(isEn ? "en-US" : "es-CO");
  const hours = isEn ? n.fieldHoursTotal.replace(",", ".") : n.fieldHoursTotal;

  usePageMeta({
    title: isEn
      ? "One-page summary | SalviaBIoT"
      : "Resumen de una página | SalviaBIoT",
    description: isEn
      ? "SalviaBIoT in one page: what it is, what it measures, field evidence, what comes next and how to apply for a pilot."
      : "SalviaBIoT en una página: qué es, qué mide, evidencia en campo, qué viene y cómo postular a un piloto.",
    path: isEn ? "/en/summary" : "/resumen",
  });

  const L = isEn
    ? {
        kicker: "Environmental Intelligence · Made in Colombia",
        title: "Measure soil, root and air. Know when to act.",
        what: "What it is",
        whatBody:
          "SalviaBIoT is a field station (TerraBit), a platform that stores and organizes the data (Savia) and an assistant that turns it into plain advice (Mandarín).",
        measures: "What it measures today",
        measuresBody: `TerraBit records soil moisture at two depths, root temperature and air (temperature, humidity, pressure), one reading every ${SAMPLING.currentMinutes} minutes, with a backup on an SD card.`,
        evidence: "Field evidence",
        evidenceBody: `4 field campaigns in Pereira, Risaralda (~1,395 m a.s.l.), published as open data (CC BY 4.0) with the failures found. Parallel academic work (UTP research group): InBeersa, a station for native bees, ran 81.13 continuous hours outside the hive.`,
        stats: [
          ["4", "field campaigns"],
          [samples, "valid samples"],
          [hours, "of readings"],
        ],
        next: "What comes next",
        nextBody:
          "Yaku (water) and Wayra (atmosphere) are in design. Next field test: CAMPO-006, 1,000 hours with a reference sensor.",
        who: "Who it is for",
        whoBody:
          "Agriculture, conservation and research in Colombia: coffee, gardens, reserves and páramo.",
        apply: "How to apply",
        applyBody:
          "Finca Zero is a no-cost pilot of 45–60 days (equipment on loan) for sites within 45 minutes of Pereira with a 5 V point and Wi-Fi, or SD-card collection. Request it at salviabiot.com/en/pilots.",
        contact: "Contact",
        note: "Maturity: TerraBit validated in the field; Savia and Mandarín are bench prototypes; Yaku, Wayra and Apu are in design.",
        print: "Print / Save as PDF",
      }
    : {
        kicker: "Inteligencia Ambiental · Monitoreo hecho en Colombia",
        title: "Mide el suelo, la raíz y el aire. Sabe cuándo actuar.",
        what: "Qué es",
        whatBody:
          "SalviaBIoT es una estación de campo (TerraBit), una plataforma que guarda y ordena los datos (Savia) y un asistente que los convierte en consejos simples (Mandarín).",
        measures: "Qué mide hoy",
        measuresBody: `TerraBit registra la humedad del suelo a dos profundidades, la temperatura de la raíz y el aire (temperatura, humedad, presión), una lectura cada ${SAMPLING.currentMinutes} minutos, con respaldo en tarjeta SD.`,
        evidence: "Evidencia en campo",
        evidenceBody: `${N_CAMPANAS} campañas de campo en Pereira, Risaralda (~1.395 m s. n. m.), publicadas como datos abiertos (CC BY 4.0) con los fallos encontrados. Trabajo académico paralelo (semillero UTP): InBeersa, una estación para abejas nativas, operó 81,13 h continuas fuera de colmena.`,
        stats: [
          ["4", "campañas de campo"],
          [samples, "muestras válidas"],
          [hours, "de lecturas"],
        ],
        next: "Qué viene",
        nextBody:
          "Yaku (agua) y Wayra (atmósfera) están en diseño. Próxima prueba de campo: CAMPO-006, 1.000 horas con un sensor de referencia.",
        who: "Para quién",
        whoBody:
          "Agricultura, conservación e investigación en Colombia: café, huerta, reservas y páramo.",
        apply: "Cómo postular",
        applyBody:
          "Finca Zero es un piloto sin costo de 45–60 días (equipo en préstamo) para predios a menos de 45 minutos de Pereira con un punto de 5 V y Wi-Fi, o recolección en tarjeta SD. Solicítalo en salviabiot.com/pilotos.",
        contact: "Contacto",
        note: "Madurez: TerraBit validado en campo; Savia y Mandarín son prototipos de banco; Yaku, Wayra y Apu están en diseño.",
        print: "Imprimir / Guardar como PDF",
      };

  const blocks: Array<[string, string]> = [
    [L.what, L.whatBody],
    [L.measures, L.measuresBody],
    [L.evidence, L.evidenceBody],
    [L.next, L.nextBody],
    [L.who, L.whoBody],
    [L.apply, L.applyBody],
  ];

  return (
    <div
      id="contenido-principal"
      tabIndex={-1}
      className="mx-auto max-w-4xl px-4 py-8 outline-none sm:px-6 print:max-w-none print:p-0"
    >
      <div className="mb-4 flex flex-wrap justify-end gap-3 print:hidden">
        <a
          href={isEn ? "/descargas/SalviaBIoT_Resumen_EN.pdf" : "/descargas/SalviaBIoT_Resumen_ES.pdf"}
          download
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-5 py-2 font-display text-sm font-bold text-[#F8FAFC] hover:border-[#34D399]"
        >
          <span>{isEn ? "Download PDF" : "Descargar PDF"}</span>
        </a>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#10B981] px-5 py-2 font-display text-sm font-bold text-[#04130D] hover:bg-[#34D399]"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          <span>{L.print}</span>
        </button>
      </div>

      <article className="summary-sheet rounded-2xl bg-white p-8 text-[#0F172A] shadow-xl sm:p-10">
        <img
          src="/brand/SalviaBIoT_Wordmark_Compacto_Claro_Transparente.png"
          alt="SalviaBIoT"
          width={800}
          height={328}
          className="h-16 w-auto"
        />
        <h1 className="sr-only">SalviaBIoT</h1>
        <p className="mt-2 font-mono text-xs font-bold tracking-wider text-[#047857] uppercase">
          {L.kicker}
        </p>
        <p className="font-display mt-1 text-xl font-bold text-[#334155]">{L.title}</p>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {L.stats.map(([v, l]) => (
            <div key={l} className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-2 text-center">
              <p className="font-display text-2xl font-extrabold text-[#047857]">{v}</p>
              <p className="text-xs font-semibold text-[#334155]">{l}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {blocks.map(([h, body]) => (
            <section key={h}>
              <h2 className="font-display text-sm font-extrabold tracking-wide text-[#047857] uppercase">
                {h}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[#1E293B]">{body}</p>
            </section>
          ))}
        </div>

        <p className="mt-6 border-t border-[#CBD5E1] pt-3 text-xs leading-relaxed text-[#475569]">
          {L.note}
        </p>
        <p className="mt-2 text-sm font-semibold">
          {L.contact}: {SITE_CONFIG.emails.partnerships} · salviabiot.com
        </p>
      </article>
    </div>
  );
}

export default SummaryPage;
