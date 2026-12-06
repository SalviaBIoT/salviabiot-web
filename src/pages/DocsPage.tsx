import { BookOpen, Compass, GitBranch, HeartHandshake } from "lucide-react";
import { MaturityBadge } from "../components/common/MaturityBadge";
import { usePageMeta } from "../hooks/usePageMeta";
import { useSiteTheme } from "../hooks/useSiteTheme";
import { useI18n } from "../i18n/useI18n";

const BLOQUE_F_LAYERS = [
  {
    id: "INT",
    name: "Inti",
    role: "Energía Solar Autónoma",
    darkSrc: "/brand/layers/INTI_Inti_Oscuro.svg",
    lightSrc: "/brand/layers/INTI_Inti_Claro.svg",
    darkTint: "rgba(250, 204, 21, 0.08)",
    darkBorder: "rgba(250, 204, 21, 0.28)",
    lightTint: "rgba(194, 125, 0, 0.08)",
    lightBorder: "rgba(194, 125, 0, 0.28)",
  },
  {
    id: "MYU",
    name: "Mayu",
    role: "Alimentación Continua 5 V",
    darkSrc: "/brand/layers/MAYU_Mayu_Oscuro.svg",
    lightSrc: "/brand/layers/MAYU_Mayu_Claro.svg",
    darkTint: "rgba(56, 189, 248, 0.08)",
    darkBorder: "rgba(56, 189, 248, 0.28)",
    lightTint: "rgba(3, 105, 161, 0.08)",
    lightBorder: "rgba(3, 105, 161, 0.26)",
  },
  {
    id: "CHK",
    name: "Chaski",
    role: "Radio Local LoRa",
    darkSrc: "/brand/layers/CHASKI_Chaski_Oscuro.svg",
    lightSrc: "/brand/layers/CHASKI_Chaski_Claro.svg",
    darkTint: "rgba(16, 185, 129, 0.08)",
    darkBorder: "rgba(16, 185, 129, 0.28)",
    lightTint: "rgba(5, 150, 105, 0.08)",
    lightBorder: "rgba(5, 150, 105, 0.26)",
  },
  {
    id: "KTR",
    name: "Kuntur",
    role: "Enlace Ascendente Cloud",
    darkSrc: "/brand/layers/KUNTUR_Kuntur_Oscuro.svg",
    lightSrc: "/brand/layers/KUNTUR_Kuntur_Claro.svg",
    darkTint: "rgba(148, 163, 184, 0.09)",
    darkBorder: "rgba(148, 163, 184, 0.28)",
    lightTint: "rgba(71, 85, 105, 0.08)",
    lightBorder: "rgba(71, 85, 105, 0.26)",
  },
] as const;

interface GlossaryItem {
  term: string;
  origin: string;
  meaning: string;
  badgeDark?: string;
  badgeLight?: string;
  badgeAlt?: string;
}

const GLOSSARY_ITEMS: readonly GlossaryItem[] = [
  {
    term: "INTI (INT)",
    origin: "Quechua: sol",
    meaning:
      "Perfil de alimentación solar autónoma (panel fotovoltaico + MPPT + batería). Actualmente en diseño; CAMPO-001..004 operaron a 5 V continuos.",
    badgeDark: "/brand/layers/INTI_Inti_Oscuro.svg",
    badgeLight: "/brand/layers/INTI_Inti_Claro.svg",
    badgeAlt: "Insignia octagonal Inti",
  },
  {
    term: "MAYU (MYU)",
    origin: "Quechua: río",
    meaning:
      "Perfil de alimentación continua regulada (AC/DC o 5 V). Validado en campo durante 97,14 h continuas.",
    badgeDark: "/brand/layers/MAYU_Mayu_Oscuro.svg",
    badgeLight: "/brand/layers/MAYU_Mayu_Claro.svg",
    badgeAlt: "Insignia octagonal Mayu",
  },
  {
    term: "CHASKI (CHK)",
    origin: "Quechua: mensajero",
    meaning:
      "Perfil de transmisión por radio local de bajo consumo (LoRa sub-GHz / ESP-NOW) entre nodos satélite y concentrador. En hoja de ruta.",
    badgeDark: "/brand/layers/CHASKI_Chaski_Oscuro.svg",
    badgeLight: "/brand/layers/CHASKI_Chaski_Claro.svg",
    badgeAlt: "Insignia octagonal Chaski",
  },
  {
    term: "KUNTUR (KTR)",
    origin: "Quechua: cóndor",
    meaning:
      "Perfil de enlace ascendente hacia la nube/plataforma. Hoy validado por Wi-Fi + MQTT (puente Ubidots) con respaldo en MicroSD; LTE-M y satélite en desarrollo.",
    badgeDark: "/brand/layers/KUNTUR_Kuntur_Oscuro.svg",
    badgeLight: "/brand/layers/KUNTUR_Kuntur_Claro.svg",
    badgeAlt: "Insignia octagonal Kuntur",
  },
  {
    term: "Savia Link",
    origin: "Protocolo interno",
    meaning:
      "Esquema de mensajería y enrutamiento previsto bajo tópicos salviabiot/v1/... con idempotencia por nodo y secuencia.",
  },
  {
    term: "VPD (Déficit de Presión de Vapor)",
    origin: "Psicrometría (kPa)",
    meaning:
      "Diferencia entre la humedad que el aire podría retener y la que tiene realmente. Indica qué tan rápido transpiran las plantas (ecuación de Tetens).",
  },
  {
    term: "EMA (Media Móvil Exponencial)",
    origin: "Procesamiento de señales",
    meaning:
      "Filtro digital ligero ejecutado en el microcontrolador para suavizar ruido eléctrico en lecturas de humedad del suelo.",
  },
  {
    term: "ADR-EMP-002",
    origin: "Decisión de Arquitectura",
    meaning:
      "Estándar interno que define la nomenclatura [DOMINIO]-[ENERGÍA]-[MENSAJERO]-[ID] para las 4 estaciones modulares.",
  },
] as const;

export function DocsPage() {
  const theme = useSiteTheme();
  const isLight = theme === "light";

  const svgColors = isLight
    ? {
        nodeBg: "#FFFFFF",
        decisionBg: "#FEFCE8",
        noctuaBg: "#FFFBEB",
        title: "#0F172A",
        sub: "#334155",
        earth: "#9A5B25",
        yaku: "#0369A1",
        savia: "#047857",
        mandarin: "#C2410C",
        inti: "#A16207",
      }
    : {
        nodeBg: "#111922",
        decisionBg: "#16202B",
        noctuaBg: "#161E29",
        title: "#F8FAFC",
        sub: "#CBD5E1",
        earth: "#D4955E",
        yaku: "#7DD3FC",
        savia: "#34D399",
        mandarin: "#FB923C",
        inti: "#FACC15",
      };

  const { isEn, t } = useI18n();
  usePageMeta(t.meta.docs);

  if (isEn) {
    const d = t.enViews.docs;
    return (
      <div
        id="contenido-principal"
        tabIndex={-1}
        className="mx-auto max-w-5xl space-y-8 px-4 py-10 outline-none sm:px-6"
      >
        <header className="rounded-3xl border border-[#FACC15]/30 bg-[#111922]/90 p-6 sm:p-8">
          <span className="font-mono text-xs font-bold text-[#FACC15] uppercase">
            {d.eyebrow}
          </span>
          <h1 className="font-display mt-2 text-3xl font-extrabold text-[#F8FAFC] sm:text-4xl">
            {d.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
            {d.subtitle}
          </p>
        </header>

        <section className="rounded-3xl border border-white/[0.08] bg-[#111922]/90 p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
            {d.glossaryTitle}
          </h2>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            {d.glossary.map((item) => (
              <div
                key={item.term}
                className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 p-4"
              >
                <dt className="flex items-center justify-between font-mono text-sm font-bold text-[#F8FAFC]">
                  <span>{item.term}</span>
                  <span className="text-xs font-normal text-[#94A3B8]">
                    {item.origin}
                  </span>
                </dt>
                <dd className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                  {item.meaning}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="rounded-3xl border border-[#10B981]/30 bg-[#111922]/90 p-6">
          <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
            {d.culturalTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
            {d.culturalBody}
          </p>
        </section>
      </div>
    );
  }

  return (
    <div
      className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-12"
    >
      {/* Cabecera */}
      <header className="rounded-3xl border border-[#FACC15]/30 bg-[#111922]/90 p-6 sm:p-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FACC15]/40 bg-[#FACC15]/12 px-3.5 py-1 font-mono text-xs font-bold tracking-[0.14em] text-[#FACC15] uppercase">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Documentación Técnica · Nivel 2</span>
        </span>
        <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Arquitectura, Glosario y Vocabulario
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
          Aquí reunimos los términos técnicos del ecosistema para mantener la
          portada limpia y comprensible, mostrando con honestidad qué está
          validado hoy y qué sigue en diseño.
        </p>
      </header>

      {/* Diagrama SVG Único de Arquitectura */}
      <section className="rounded-3xl border border-white/[0.1] bg-[#111922]/90 p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-[#34D399] uppercase">
              <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Diagrama Único del Sistema</span>
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#F8FAFC]">
              Del Sensor en Tierra a la Decisión Humana
            </h2>
          </div>
        </div>

        <div
          className={`overflow-x-auto rounded-2xl border p-4 ${
            isLight
              ? "border-slate-300/80 bg-[#E8EEF5]"
              : "border-white/[0.08] bg-[#0B1117]"
          }`}
        >
          <svg
            viewBox="0 0 960 265"
            className="h-auto w-full min-w-[740px]"
            role="img"
            aria-label="Diagrama de arquitectura SalviaBIoT y Noctua Visual Lab: Nodo TerraBit (validado en campo) envía por Wi-Fi/MQTT o concentrador Apu hacia Savia Local-First, que alimenta a Mandarín para llegar a Decisión, Campo y Acción en el territorio, en alianza visual con Noctua Visual Lab (los ojos del dato)."
          >
            {/* Flechas principales */}
            <line x1="175" y1="92" x2="205" y2="92" stroke={svgColors.savia} strokeWidth="2.5" strokeDasharray="5 4" />
            <line x1="365" y1="92" x2="395" y2="92" stroke={svgColors.yaku} strokeWidth="2.5" />
            <line x1="555" y1="92" x2="585" y2="92" stroke={svgColors.mandarin} strokeWidth="2.5" />
            <line x1="735" y1="92" x2="765" y2="92" stroke={svgColors.inti} strokeWidth="2.5" />

            {/* Nodo 1: TerraBit */}
            <rect x="15" y="30" width="160" height="124" rx="16" fill={svgColors.nodeBg} stroke="#AD703B" strokeWidth="2" />
            <text x="95" y="60" textAnchor="middle" fill={svgColors.earth} fontSize="12" fontWeight="700" fontFamily="monospace">1. PERCEPCIÓN</text>
            <text x="95" y="84" textAnchor="middle" fill={svgColors.title} fontSize="16" fontWeight="700">TerraBit (TRB)</text>
            <text x="95" y="106" textAnchor="middle" fill={svgColors.sub} fontSize="12">Suelo · Raíz · VPD · SD</text>
            <text x="95" y="134" textAnchor="middle" fill={svgColors.savia} fontSize="12" fontWeight="700" fontFamily="monospace">[4 campos validados]</text>

            {/* Nodo 2: Enlace / Apu */}
            <rect x="205" y="30" width="160" height="124" rx="16" fill={svgColors.nodeBg} stroke="#0284C7" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="285" y="60" textAnchor="middle" fill={svgColors.yaku} fontSize="12" fontWeight="700" fontFamily="monospace">2. TRANSPORTE</text>
            <text x="285" y="84" textAnchor="middle" fill={svgColors.title} fontSize="15" fontWeight="700">Wi-Fi/MQTT · Apu</text>
            <text x="285" y="106" textAnchor="middle" fill={svgColors.sub} fontSize="12">Wi-Fi hoy · LoRa en ruta</text>
            <text x="285" y="134" textAnchor="middle" fill={svgColors.yaku} fontSize="12" fontWeight="700" fontFamily="monospace">[Wi-Fi OK / LoRa ruta]</text>

            {/* Nodo 3: Savia */}
            <rect x="395" y="30" width="160" height="124" rx="16" fill={svgColors.nodeBg} stroke="#10B981" strokeWidth="2" />
            <text x="475" y="60" textAnchor="middle" fill={svgColors.savia} fontSize="12" fontWeight="700" fontFamily="monospace">3. MEMORIA</text>
            <text x="475" y="84" textAnchor="middle" fill={svgColors.title} fontSize="16" fontWeight="700">Savia (Platform)</text>
            <text x="475" y="106" textAnchor="middle" fill={svgColors.sub} fontSize="12">Local-First · SQLite WAL</text>
            <text x="475" y="134" textAnchor="middle" fill={svgColors.inti} fontSize="12" fontWeight="700" fontFamily="monospace">[Prototipo de banco]</text>

            {/* Nodo 4: Mandarín */}
            <rect x="585" y="30" width="150" height="124" rx="16" fill={svgColors.nodeBg} stroke="#F97316" strokeWidth="2" />
            <text x="660" y="60" textAnchor="middle" fill={svgColors.mandarin} fontSize="12" fontWeight="700" fontFamily="monospace">4. TRADUCCIÓN</text>
            <text x="660" y="84" textAnchor="middle" fill={svgColors.title} fontSize="16" fontWeight="700">Mandarín</text>
            <text x="660" y="106" textAnchor="middle" fill={svgColors.sub} fontSize="12">Gajos accionables</text>
            <text x="660" y="134" textAnchor="middle" fill={svgColors.inti} fontSize="12" fontWeight="700" fontFamily="monospace">[Simulador / Banco]</text>

            {/* Nodo 5: Decisión, Campo y Acción (Protagonista) */}
            <rect x="765" y="30" width="180" height="124" rx="16" fill={svgColors.decisionBg} stroke={svgColors.inti} strokeWidth="2.5" />
            <text x="855" y="60" textAnchor="middle" fill={svgColors.inti} fontSize="12" fontWeight="700" fontFamily="monospace">5. DECISIÓN</text>
            <text x="855" y="84" textAnchor="middle" fill={svgColors.title} fontSize="16" fontWeight="700">Campo &amp; Acción</text>
            <text x="855" y="106" textAnchor="middle" fill={svgColors.sub} fontSize="12">Riego · Cuidado · Territorio</text>
            <text x="855" y="134" textAnchor="middle" fill={svgColors.savia} fontSize="12" fontWeight="700" fontFamily="monospace">[Propósito del sistema]</text>

            {/* Conectores inferiores hacia Alianza Noctua Visual Lab */}
            <line x1="475" y1="154" x2="475" y2="188" stroke={svgColors.inti} strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="95" y1="154" x2="95" y2="218" stroke={svgColors.inti} strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="95" y1="218" x2="245" y2="218" stroke={svgColors.inti} strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="855" y1="154" x2="855" y2="218" stroke={svgColors.inti} strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="795" y1="218" x2="855" y2="218" stroke={svgColors.inti} strokeWidth="1.5" strokeDasharray="4 4" />
            <rect x="245" y="188" width="550" height="58" rx="14" fill={svgColors.noctuaBg} stroke={svgColors.inti} strokeWidth="1.5" />
            <text x="520" y="212" textAnchor="middle" fill={svgColors.inti} fontSize="12" fontWeight="700" fontFamily="monospace">
              ALIANZA VISUAL · NOCTUA VISUAL LAB (LOS OJOS DEL DATO)
            </text>
            <text x="520" y="232" textAnchor="middle" fill={svgColors.sub} fontSize="12">
              Documentación de campo y dron RAW · Capas GIS · Gráficas científicas · Narrativa territorial
            </text>
          </svg>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BLOQUE_F_LAYERS.map((layer) => (
            <div
              key={layer.id}
              className="flex items-center gap-3 rounded-2xl border p-3 transition-colors"
              style={{
                backgroundColor: isLight ? layer.lightTint : layer.darkTint,
                borderColor: isLight ? layer.lightBorder : layer.darkBorder,
              }}
            >
              <img
                src={isLight ? layer.lightSrc : layer.darkSrc}
                alt={`Insignia ${layer.name}`}
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 object-contain"
              />
              <div className="min-w-0">
                <p className="font-mono text-xs font-bold text-[#F8FAFC]">
                  {layer.name} ({layer.id})
                </p>
                <p className="text-xs text-[#94A3B8]">{layer.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <MaturityBadge level="validado" />
          <MaturityBadge level="banco" />
          <MaturityBadge level="diseno" />
          <MaturityBadge level="hoja_ruta" />
        </div>
      </section>

      {/* Explicación de Mandarín y Nota Cultural */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl border border-[#F97316]/30 bg-[#111922]/90 p-6">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-[#FB923C] uppercase">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Identidad del Copiloto</span>
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold text-[#F8FAFC]">
            ¿Por qué Mandarín y gajos?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
            El nombre <strong className="text-[#F8FAFC]">Mandarín</strong> une
            dos significados: por un lado, el aprendizaje del idioma chino
            mandarín como puente de precisión y estructura; por otro, la fruta
            de la mandarina, que se entrega naturalmente dividida en{" "}
            <strong className="text-[#FB923C]">gajos</strong>. En lugar de
            abrumar con tablas crudas, Mandarín separa cada diagnóstico en gajos
            claros (agua, microclima, energía y recomendación práctica).
          </p>
        </section>

        <section className="rounded-3xl border border-[#10B981]/30 bg-[#111922]/90 p-6">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-[#34D399] uppercase">
            <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Nota Cultural</span>
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold text-[#F8FAFC]">
            Sobre los nombres andinos del ecosistema
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
            Aunque SalviaBIoT nace en el Eje Cafetero colombiano, los nombres de
            nuestras familias y perfiles (<strong className="text-[#F8FAFC]">Yaku</strong>,{" "}
            <strong className="text-[#F8FAFC]">Wayra</strong>,{" "}
            <strong className="text-[#F8FAFC]">Inti</strong>,{" "}
            <strong className="text-[#F8FAFC]">Mayu</strong>,{" "}
            <strong className="text-[#F8FAFC]">Chaski</strong>,{" "}
            <strong className="text-[#F8FAFC]">Kuntur</strong> y{" "}
            <strong className="text-[#F8FAFC]">Apu</strong>) provienen del
            quechua como homenaje poético a la cordillera de los Andes y sus
            elementos vitales. Reconocemos con profundo respeto su sentido
            sagrado en las cosmovisiones andinas y, en despliegues junto a
            comunidades indígenas, consultamos siempre la pertinencia local de
            esta nomenclatura.
          </p>
        </section>
      </div>

      {/* Glosario */}
      <section className="rounded-3xl border border-white/[0.08] bg-[#111922]/90 p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
          Glosario Técnico (Nivel 2)
        </h2>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {GLOSSARY_ITEMS.map((item) => (
            <div
              key={item.term}
              className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 p-4"
            >
              <dt className="flex flex-wrap items-center justify-between gap-2 font-mono text-sm font-bold text-[#F8FAFC]">
                <span className="inline-flex items-center gap-2.5">
                  {item.badgeDark && item.badgeLight && (
                    <img
                      src={theme === "light" ? item.badgeLight : item.badgeDark}
                      alt={item.badgeAlt ?? ""}
                      width={28}
                      height={28}
                      className="h-7 w-7 shrink-0 object-contain"
                    />
                  )}
                  <span>{item.term}</span>
                </span>
                <span className="text-xs font-normal text-[#94A3B8]">
                  {item.origin}
                </span>
              </dt>
              <dd className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                {item.meaning}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

export default DocsPage;
