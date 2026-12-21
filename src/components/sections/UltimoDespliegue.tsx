import { Activity } from "lucide-react";
import { useEffect, useState } from "react";
import { EN_CURSO, EN_CURSO_DESDE_ES, HISTORICO_TOTAL_H, N_CAMPANAS, NETAS_DE } from "../../data/horasHistoricas";
import { formatearEdad, formatearHoras } from "../../lib/horasOperacion";

interface Vivo {
  horas: number;
  edad_s: number | null;
  obsoleto: boolean;
  historico?: {
    total_h: number;
    despliegue_en_curso: { campana: string; horas: number };
    despliegue_mas_largo: { campana: string; horas: number; en_curso: boolean };
  };
}

// Bloque del home: horas del despliegue actual y total histórico. Con la estación al día usa el contador vivo (/api/estacion);
// si la lectura falla muestra la última cifra verificada con CSV y lo dice con su fecha, nunca un número viejo sin etiqueta.
export function UltimoDespliegue() {
  const [vivo, setVivo] = useState<Vivo | null>(null);

  useEffect(() => {
    let activo = true;
    fetch("/api/estacion", { headers: { Accept: "application/json" } })
      .then((r) => (r.ok ? (r.json() as Promise<Vivo>) : null))
      .then((d) => activo && d && !d.obsoleto && setVivo(d))
      .catch(() => undefined);
    return () => {
      activo = false;
    };
  }, []);

  // La API puede responder desde caché con la forma anterior: solo se usa en vivo si trae el bloque completo.
  const enVivo = typeof vivo?.historico?.despliegue_en_curso?.horas === "number" && typeof vivo.historico.total_h === "number";
  const horas = enVivo ? vivo.historico!.despliegue_en_curso.horas : NETAS_DE(EN_CURSO.campana);
  const total = enVivo ? vivo.historico!.total_h : HISTORICO_TOTAL_H;
  const pie = enVivo
    ? `Contado por la propia estación · actualizado ${formatearEdad(vivo!.edad_s)}`
    : "Verificado con los CSV de la tarjeta SD · se actualiza en vivo cuando la estación responde";

  return (
    <div className="relative z-10 mx-auto mt-4 max-w-6xl px-4 sm:px-6" aria-live="polite">
      <div className="flex flex-col items-start gap-3 rounded-2xl border border-[#10B981]/35 bg-[#111922]/94 px-5 py-4 shadow-[0_16px_40px_rgba(0,0,0,0.48)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.12em] text-[#34D399] uppercase">
            <Activity className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="pulse-dot-live inline-block h-2 w-2 rounded-full" aria-hidden="true" />
            Último despliegue en Pereira · desde el {EN_CURSO_DESDE_ES} y contando
          </p>
          <p className="tabular-nums font-display mt-1 text-3xl font-extrabold text-[#F8FAFC] sm:text-4xl">
            {formatearHoras(horas)} <span className="text-base font-semibold text-[#CBD5E1]">de funcionamiento</span>
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">{pie}</p>
        </div>
        <div className="sm:text-right">
          <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#94A3B8] uppercase">Histórico total</p>
          <p className="tabular-nums font-display mt-1 text-2xl font-bold text-[#34D399]">{formatearHoras(total)}</p>
          <p className="mt-1 text-xs text-[#CBD5E1]">en {N_CAMPANAS} pruebas de campo</p>
        </div>
      </div>
    </div>
  );
}
