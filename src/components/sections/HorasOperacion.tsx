import { Clock, Cpu, Leaf } from "lucide-react";
import { useEffect, useState } from "react";
import { formatearEdad, formatearHoras, notaHorasDeclaradas, rotuloEstadoInbeersa } from "../../lib/horasOperacion";

interface Estacion {
  horas: number;
  ciclos: number;
  reinicios_falla: number | null;
  edad_s: number | null;
  obsoleto: boolean;
  estado_verificacion: string;
  fuente?: string;
  historico?: {
    total_h: number;
    campanas: number;
    despliegue_mas_largo: { campana: string; horas: number; en_curso: boolean };
    despliegue_en_curso: { campana: string; horas: number; supera_el_record: boolean };
    corrida_continua: { campana: string; horas: number };
    fuente_en_curso: string;
    estado_verificacion: string;
  };
  verificado?: {
    horas: number;
    hasta_iso: string;
    diferencia_pct: number | null;
    estado_verificacion: string;
  };
}
interface Resumen {
  horas_netas: number;
  muestras_validas: number;
  edad_s: number | null;
  obsoleto: boolean;
  estado_verificacion: string;
  fuente: string;
  racha_continua_h?: number;
  horas_declaradas?: number;
}
// Lectura en vivo de InBeersa (/api/inbeersa): con Ubidots si está configurado; si no, el libro publicado congelado.
interface InbeersaVivo {
  horas_netas: number;
  racha_continua_h: number | null;
  horas_declaradas: number;
  estado: string;
  edad_s: number | null;
  estado_verificacion: string;
  fuente: string;
}

async function pedir<T>(url: string): Promise<T | null> {
  try {
    const r = await fetch(url);
    return r.ok ? ((await r.json()) as T) : null;
  } catch {
    return null;
  }
}

function Sello({ obsoleto, estado }: { obsoleto: boolean; estado: string }) {
  return (
    <span className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-xs tracking-wide text-[#94A3B8] uppercase">
      {obsoleto ? "dato obsoleto · " : ""}
      {estado}
    </span>
  );
}

// Dos contadores, siempre rotulados y por separado: la estación comercial TRB-MYU-KTR-001 (SalviaBIoT) y la
// estación académica InBeersa (Semillero Kilby, UTP). No se suman entre sí.
export function HorasOperacion() {
  const [est, setEst] = useState<Estacion | null | undefined>(undefined);
  const [inb, setInb] = useState<Resumen | null | undefined>(undefined);
  const [vivo, setVivo] = useState<InbeersaVivo | null | undefined>(undefined);

  useEffect(() => {
    let activo = true;
    void pedir<Estacion>("/api/estacion").then((d) => activo && setEst(d));
    void pedir<Resumen>("/api/telemetry-summary?ambito=academico").then((d) => activo && setInb(d));
    void pedir<InbeersaVivo>("/api/inbeersa").then((d) => activo && setVivo(d));
    return () => {
      activo = false;
    };
  }, []);

  return (
    <section aria-labelledby="horas-titulo" className="space-y-4">
      <h2 id="horas-titulo" className="font-display text-xl font-bold text-[#F8FAFC]">
        Horas de operación
      </h2>
      {est?.historico?.despliegue_mas_largo && est.historico.despliegue_en_curso && est.historico.corrida_continua ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-[#10B981]/35 bg-[#111922]/90 p-6">
            <h3 className="text-sm font-bold text-[#F8FAFC]">Histórico total de funcionamiento</h3>
            <p className="font-display mt-3 text-4xl font-extrabold text-[#34D399]">{formatearHoras(est.historico.total_h)}</p>
            <p className="mt-1 text-xs text-[#CBD5E1]">
              Suma de {est.historico.campanas} campañas de campo en Pereira, con la misma regla de horas y cada CSV verificable.
            </p>
          </article>
          <article className="rounded-2xl border border-[#10B981]/35 bg-[#111922]/90 p-6">
            <h3 className="text-sm font-bold text-[#F8FAFC]">
              Despliegue más largo{est.historico.despliegue_mas_largo.en_curso ? " · y contando" : ""}
            </h3>
            <p className="font-display mt-3 text-4xl font-extrabold text-[#34D399]">
              {formatearHoras(est.historico.despliegue_mas_largo.horas)}
            </p>
            <p className="mt-1 text-xs text-[#CBD5E1]">
              {est.historico.despliegue_mas_largo.campana}
              {est.historico.despliegue_mas_largo.en_curso
                ? " sigue en marcha y ya superó el récord anterior."
                : ` · récord auditado. ${est.historico.despliegue_en_curso.campana} lleva ${formatearHoras(est.historico.despliegue_en_curso.horas)}.`}
              {` Horas netas: no cuenta las interrupciones de más de 2 h. Tramo seguido más largo: ${formatearHoras(est.historico.corrida_continua.horas)}.`}
            </p>
          </article>
        </div>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <article className="rounded-2xl border border-white/[0.08] bg-[#111922]/90 p-6">
          <div className="flex items-center gap-2">
            <Cpu className="h-4 w-4 text-[#D4955E]" aria-hidden="true" />
            <h3 className="text-sm font-bold text-[#F8FAFC]">TerraBit · TRB-MYU-KTR-001</h3>
          </div>
          {est ? (
            <>
              <p className="font-display mt-3 text-4xl font-extrabold text-[#34D399]">{formatearHoras(est.horas)}</p>
              <p className="mt-1 text-xs text-[#CBD5E1]">
                {est.ciclos.toLocaleString("es-CO")} ciclos
                {typeof est.reinicios_falla === "number" ? ` · ${est.reinicios_falla} reinicios por falla` : ""}
              </p>
              <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Contado por la propia estación · {formatearEdad(est.edad_s)}</span>
                <Sello obsoleto={est.obsoleto} estado={est.estado_verificacion} />
              </p>
              {est.verificado ? (
                <p className="mt-2 text-xs text-[#94A3B8]">
                  Contrastado con los CSV de la tarjeta SD: {formatearHoras(est.verificado.horas)} hasta el{" "}
                  {new Date(est.verificado.hasta_iso).toLocaleDateString("es-CO", { day: "numeric", month: "long" })}
                  {est.verificado.diferencia_pct !== null
                    ? ` · el contador de la estación difirió ${est.verificado.diferencia_pct.toLocaleString("es-CO")} %`
                    : ""}
                  .
                </p>
              ) : null}
            </>
          ) : (
            <p className="mt-3 text-sm text-[#94A3B8]">
              {est === undefined ? "Cargando…" : "Sin conexión con la estación por ahora."}
            </p>
          )}
        </article>

        <article className="rounded-2xl border border-white/[0.08] bg-[#111922]/90 p-6">
          <div className="flex items-center gap-2">
            <Leaf className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
            <h3 className="text-sm font-bold text-[#F8FAFC]">InBeersa · proyecto académico UTP</h3>
          </div>
          {inb || vivo ? (
            <>
              <p className="font-display mt-3 text-4xl font-extrabold text-[#34D399]">
                {formatearHoras(vivo?.horas_netas ?? inb?.horas_netas ?? 0)}
              </p>
              {(vivo?.racha_continua_h ?? inb?.racha_continua_h) != null ? (
                <p className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                  {formatearHoras((vivo?.racha_continua_h ?? inb?.racha_continua_h) as number)} en marcha continua
                  {vivo?.estado === "en_marcha" ? " · y contando" : ""}
                </p>
              ) : null}
              <p className="mt-1 text-xs text-[#CBD5E1]">
                {inb ? `${inb.muestras_validas.toLocaleString("es-CO")} muestras válidas · ` : ""}sin interrupciones mayores a 2 h
              </p>
              <p className="mt-2 text-xs text-[#94A3B8]">
                Prueba de estabilidad en interior, fuera de colmena. Desde el 19 de diciembre de 2026 el sensor de temperatura y
                humedad no entrega lecturas válidas.
              </p>
              {notaHorasDeclaradas(vivo?.horas_declaradas ?? inb?.horas_declaradas) ? (
                <p className="mt-2 text-xs text-[#FACC15]">{notaHorasDeclaradas(vivo?.horas_declaradas ?? inb?.horas_declaradas)}</p>
              ) : null}
              <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  Semillero Kilby · {vivo ? `${rotuloEstadoInbeersa(vivo.estado)} ${formatearEdad(vivo.edad_s)}` : formatearEdad(inb?.edad_s)}
                </span>
                <Sello
                  obsoleto={vivo ? vivo.estado === "sin_confirmar" && (vivo.edad_s ?? 0) > 24 * 3600 : (inb?.obsoleto ?? true)}
                  estado={vivo?.estado_verificacion ?? inb?.estado_verificacion ?? "DECLARADO"}
                />
              </p>
            </>
          ) : (
            <p className="mt-3 text-sm text-[#94A3B8]">
              {inb === undefined && vivo === undefined ? "Cargando…" : "Sin datos por ahora."}
            </p>
          )}
        </article>
      </div>
      <p className="text-xs text-[#94A3B8]">
        Una hora cuenta si el hueco entre mediciones es de 2 h o menos. Son contadores independientes: InBeersa es un proyecto
        académico y no se suma a las horas de SalviaBIoT.
      </p>
    </section>
  );
}
