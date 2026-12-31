import { Activity, ArrowRight, CheckCircle2, Clock, Cpu, Server } from "lucide-react";
import { Link } from "../components/common/AppLink";
import { HorasOperacion } from "../components/sections/HorasOperacion";
import { MaturityBadge, type MaturityLevel } from "../components/common/MaturityBadge";
import { SITE_CONFIG } from "../data/ecosystem";
import { usePageMeta } from "../hooks/usePageMeta";

interface SystemStatusItem {
  id: string;
  name: string;
  version: string;
  maturity: MaturityLevel;
  /** Etiqueta propia cuando la escala de madurez de hardware no aplica (p. ej. el portal web). */
  customLabel?: string;
  summary: string;
  nextStep: string;
}

const SYSTEM_STATUS: SystemStatusItem[] = [
  {
    id: "web",
    name: "Portal Web Oficial (salviabiot.com)",
    version: SITE_CONFIG.version,
    maturity: "validado",
    customLabel: "Operativo",
    summary:
      "Operativo con pre-renderizado estático (SSG), CSP activa, Modo Campo claro, datasets descargables CC BY 4.0 y versión bilingüe ES/EN.",
    nextStep: "Integración de galería fotográfica real en campo.",
  },
  {
    id: "terrabit",
    name: "Firmware de la estación TRB-MYU-KTR-001 (ESP32)",
    version: "v4.5.2 (Apache-2.0)",
    maturity: "validado",
    summary:
      "Validado en campo (CAMPO-004: 97,14 h, 1.144 muestras, 0 errores de bus I2C/1-Wire, 5 V + Wi-Fi/MQTT + MicroSD).",
    nextStep:
      "Iteración v4.6: escudo Stevenson, eliminación de offset nocturno 3,0 °C, epóxico en sondas y medición real de batería/corriente.",
  },
  {
    id: "platform",
    name: "SalviaBIoT_Platform (Savia & Mandarín)",
    version: "v6.0.0 · Local-First",
    maturity: "banco",
    summary:
      "Operativa en modo Local-First (FastAPI + SQLite WAL + React 19 + Safety Interlock Engine) para dirigir pilotos en territorio sin depender de la nube.",
    nextStep:
      "Despliegue de instancia demo pública y broker MQTT propio salviabiot/v1 con TLS.",
  },
  {
    id: "stations-next",
    name: "Estaciones Yaku, Wayra y Concentrador Apu",
    version: "Especificación ADR-EMP-002",
    maturity: "diseno",
    summary:
      "Arquitectura modular definida sobre placa base común. Aún sin prototipos de campo publicados.",
    nextStep:
      "Validación de CAMPO-006 (1.000 h) con TerraBit v4.6 antes de pasar a fabricación de lote piloto.",
  },
];

export function StatusPage() {
  usePageMeta({
    title: "Estado del Ecosistema y Plataforma | SalviaBIoT",
    description:
      "Estado real y transparente de salviabiot.com, firmware TerraBit, SalviaBIoT_Platform Local-First y próximos hitos de campo.",
    path: "/estado",
  });

  return (
    <div
      className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12"
    >
      <header className="rounded-3xl border border-[#10B981]/35 bg-[#111922]/90 p-6 sm:p-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/40 bg-[#10B981]/12 px-3.5 py-1 font-mono text-xs font-bold tracking-[0.14em] text-[#34D399] uppercase">
          <Activity className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Transparencia Operativa</span>
        </span>
        <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Estado Real del Ecosistema SalviaBIoT
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
          Aquí documentamos sin adornos qué componentes están operativos hoy,
          cuáles funcionan en arquitectura Local-First para pilotos y cuáles
          siguen en desarrollo.
        </p>
        <p className="mt-3 font-mono text-xs text-[#94A3B8]">
          Horas de operación: en vivo desde la estación · estado de componentes verificado el 5 de diciembre de 2026
        </p>
      </header>

      <HorasOperacion />

      <div className="space-y-4">
        {SYSTEM_STATUS.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-white/[0.08] bg-[#111922]/90 p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                {item.id === "platform" ? (
                  <Server className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
                ) : item.id === "terrabit" ? (
                  <Cpu className="h-4 w-4 text-[#D4955E]" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
                )}
                <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                  {item.name}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[#94A3B8]">
                  {item.version}
                </span>
                {item.customLabel ? (
                  <span className="inline-flex items-center whitespace-nowrap rounded-full border border-[#10B981]/45 bg-[#10B981]/14 px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wide text-[#34D399]">
                    {item.customLabel}
                  </span>
                ) : (
                  <MaturityBadge level={item.maturity} />
                )}
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
              {item.summary}
            </p>
            <p className="mt-3 flex items-start gap-2 font-mono text-xs text-[#34D399]">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Siguiente paso: {item.nextStep}</span>
            </p>
          </article>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 p-5">
        <p className="text-xs text-[#CBD5E1]">
          ¿Quieres probar el comportamiento de Mandarín mientras se habilita el
          acceso cloud?
        </p>
        <Link
          to="/simulador"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F97316] px-4 py-2 font-mono text-xs font-bold text-[#0B1117] hover:bg-[#FB923C]"
        >
          <span>Abrir Simulador Mandarín</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export default StatusPage;
