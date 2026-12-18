import { CheckCircle2, HelpCircle, Layers, Sprout } from "lucide-react";
import { SectionHeader } from "../common/SectionHeader";

const OFFER_MODALITIES = [
  {
    id: "finca-zero",
    badge: "NIVEL 0 · ALIADO FUNDADOR",
    title: "Programa Finca Zero",
    availabilityLabel: "Cupos abiertos · Eje Cafetero",
    availabilityClass: "border-[#10B981]/45 bg-[#10B981]/14 text-[#34D399]",
    summary:
      "Piloto técnico sin costo de licencia durante 45–60 días (meta: 1.000 h continuas) en predios del Eje Cafetero (< 45 min de Pereira) con punto de 5 V / Wi-Fi o recolección en SD.",
    includes: [
      "1 nodo TerraBit en comodato + instalación no invasiva",
      "Informe técnico quincenal + datos propios en CSV",
      "Tarifa preferencial de Aliado Fundador al finalizar",
    ],
  },
  {
    id: "piloto-cofinanciado",
    badge: "NIVEL 1 · PILOTO TEMPRANO",
    title: "Piloto Cofinanciado TerraBit",
    availabilityLabel: "Disponible bajo diagnóstico",
    availabilityClass: "border-[#10B981]/45 bg-[#10B981]/14 text-[#34D399]",
    summary:
      "Para fincas cafeteras o reservas que desean validar 1–2 nodos dedicados con esquema comercial a medida (anualidad o mensualidad según alcance).",
    includes: [
      "Configuración, calibración inicial seco/agua y soporte",
      "Acceso a la plataforma Savia & Mandarín (funciona sin depender de la nube)",
      "Acuerdo escrito de Soberanía del Dato",
    ],
  },
  {
    id: "institucional",
    badge: "NIVEL 2 · INVESTIGACIÓN Y ALIANZAS",
    title: "Alianza Institucional / Académica",
    availabilityLabel: "Bajo convenio / cotización",
    availabilityClass: "border-[#FACC15]/45 bg-[#FACC15]/12 text-[#FACC15]",
    summary:
      "Articulación con universidades, centros de investigación, acueductos veredales o programas de conservación para campañas de monitoreo documentadas.",
    includes: [
      "Series históricas trazables con banderas de calidad",
      "Exportación abierta (CSV / .xlsx) y soporte técnico",
      "Separación clara de propiedad intelectual",
    ],
  },
  {
    id: "territorial",
    badge: "NIVEL 3 · EN DESARROLLO 2027",
    title: "Red Territorial Multi-Nodo",
    availabilityLabel: "Pre-registro 2027",
    availabilityClass: "border-[#38BDF8]/45 bg-[#38BDF8]/12 text-[#7DD3FC]",
    summary:
      "Despliegues de múltiples nodos satélite (suelo, agua y atmósfera) enlazados por concentradores Apu hacia SalviaBIoT_Platform.",
    includes: [
      "Pre-registro y diagnóstico de cobertura en parcela",
      "Prioridad en pruebas de campo CAMPO-005+",
      "Cotización sujeta a validación de alcance LoRa/LTE-M",
    ],
  },
] as const;

const FAQ_ITEMS = [
  {
    q: "¿Qué necesita mi finca para postularse a Finca Zero?",
    a: "Estar ubicada en el Eje Cafetero (idealmente a menos de 45 min de Pereira), permitir acceso coordinado para instalación/calibración no invasiva y contar con un punto con alimentación 5 V y Wi-Fi cercano (o aceptar recolección local en tarjeta MicroSD). A cambio pedimos 2 sesiones breves de retroalimentación y permiso para documentar el caso.",
  },
  {
    q: "¿Qué pasa si en el lote no hay señal Wi-Fi o celular?",
    a: "TerraBit registra cada muestra de forma íntegra en su tarjeta MicroSD interna y retiene hasta 30 lecturas en memoria RTC para reenvío automático cuando vuelve el Wi-Fi. La transmisión por radio LoRa (Apu) y celular LTE-M está en diseño.",
  },
  {
    q: "¿De quién son los datos recolectados en mi predio?",
    a: "Tuyos. Bajo nuestro principio de Soberanía del Dato, conservas copia íntegra en formatos abiertos (CSV) y puedes solicitar exportación o borrado. SalviaBIoT solo usa métricas agregadas o anonimizadas para calibración si lo autorizas en el acuerdo piloto.",
  },
  {
    q: "¿Mandarín riega automáticamente mi cultivo?",
    a: "No en esta versión. Mandarín analiza humedad relativa del suelo y VPD para entregar recomendaciones claras en gajos (cuándo regar y cuánto esperar). La actuación automática sobre válvulas forma parte de nuestra hoja de ruta.",
  },
  {
    q: "¿Por qué no publican precios fijos cerrados todavía?",
    a: "Estamos validando el paso de prototipo en campo a lote piloto de placa propia (PCB v2.1). Preferimos evaluar cada terreno, conectividad y cantidad de puntos para entregar una propuesta justa y transparente sin inflar costos.",
  },
  {
    q: "¿Cómo se diferencia SalviaBIoT de los proyectos universitarios de la UTP?",
    a: "SalviaBIoT es una iniciativa independiente del fundador. Los proyectos académicos de semilleros (como InBeersa en Kilby UTP) se mantienen física y jurídicamente separados de la oferta comercial.",
  },
] as const;

export function CommercialOfferSection() {
  return (
    <div className="space-y-10 py-6">
      {/* Reglas medibles Finca Zero + Modalidades */}
      <section className="rounded-3xl border border-white/[0.08] bg-[#111922]/90 p-6 sm:p-8">
        <SectionHeader
          code="// OFERTA COMERCIAL Y FINCA ZERO"
          title="Modalidades de Piloto y Alcance Real"
          subtitle="Sin promesas infladas ni tarifas rígidas prematuras: claridad total sobre qué está disponible hoy y qué entra en desarrollo."
          accent="emerald"
        />

        {/* Regla Finca Zero destacada */}
        <div className="mb-6 rounded-2xl border border-[#FACC15]/35 bg-[#0B1117]/95 p-5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold text-[#FACC15] uppercase">
            <Sprout className="h-4 w-4" aria-hidden="true" />
            <span>Condiciones Cohorte 1 · Finca Zero (45–60 días · 1.000 h)</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
            Entregamos equipo en comodato, instalación sin alterar el cultivo,
            informes quincenales legibles y exportación CSV. Los reportes tienen
            carácter informativo y de apoyo técnico; la decisión agronómica
            siempre permanece en manos del productor.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {OFFER_MODALITIES.map((mod) => (
            <article
              key={mod.id}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#34D399]">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{mod.badge}</span>
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wide ${mod.availabilityClass}`}
                  >
                    {mod.availabilityLabel}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-[#F8FAFC]">
                  {mod.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                  {mod.summary}
                </p>
              </div>

              <ul className="mt-4 space-y-2 border-t border-white/[0.08] pt-3">
                {mod.includes.map((inc) => (
                  <li
                    key={inc}
                    className="flex items-start gap-2 text-xs text-[#CBD5E1]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#34D399]"
                      aria-hidden="true"
                    />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="rounded-3xl border border-white/[0.08] bg-[#111922]/90 p-6 sm:p-8">
        <div className="mb-5 flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-[#38BDF8] uppercase">
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
          <span>Preguntas Frecuentes (FAQ)</span>
        </div>
        <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
          Dudas comunes antes de iniciar un piloto
        </h2>

        <div className="mt-5 space-y-3">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 px-5 py-4"
            >
              <summary className="cursor-pointer list-none font-display text-sm font-bold text-[#F8FAFC] transition-colors group-open:text-[#34D399] sm:text-base">
                {item.q}
              </summary>
              <p className="mt-2.5 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
