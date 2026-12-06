import { CheckCircle2, Compass, Cpu, FlaskConical } from "lucide-react";

export type MaturityLevel = "validado" | "banco" | "diseno" | "hoja_ruta";

interface MaturityMeta {
  label: string;
  description: string;
  classes: string;
  icon: typeof CheckCircle2;
}

const MATURITY_CONFIG: Record<MaturityLevel, MaturityMeta> = {
  validado: {
    label: "Validado en campo",
    description:
      "Operó en condiciones reales con telemetría y registros publicados.",
    classes:
      "border-[#10B981]/45 bg-[#10B981]/14 text-[#34D399]",
    icon: CheckCircle2,
  },
  banco: {
    label: "Prototipo de banco",
    description:
      "Funcional en pruebas de taller/laboratorio; pendiente de validación prolongada en campo.",
    classes:
      "border-[#FACC15]/45 bg-[#FACC15]/12 text-[#FACC15]",
    icon: FlaskConical,
  },
  diseno: {
    label: "En diseño",
    description:
      "Especificación técnica definida; hardware o integración en desarrollo.",
    classes:
      "border-[#38BDF8]/45 bg-[#38BDF8]/12 text-[#7DD3FC]",
    icon: Cpu,
  },
  hoja_ruta: {
    label: "Hoja de ruta",
    description:
      "Capacidad planificada en la evolución del ecosistema (aún no desplegada).",
    classes:
      "border-white/20 bg-white/[0.06] text-[#CBD5E1]",
    icon: Compass,
  },
};

interface MaturityBadgeProps {
  level: MaturityLevel;
  note?: string;
  className?: string;
}

export function MaturityBadge({
  level,
  note,
  className = "",
}: MaturityBadgeProps) {
  const meta = MATURITY_CONFIG[level];
  const Icon = meta.icon;
  const titleText = note ? `${meta.label}: ${note}` : meta.description;

  return (
    <span
      title={titleText}
      aria-label={titleText}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wide ${meta.classes} ${className}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{meta.label}</span>
    </span>
  );
}
