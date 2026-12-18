import { GraduationCap } from "lucide-react";
import { INBEERSA_ACADEMIC_EVIDENCE } from "../../data/historicalCampaigns";

function BeeIcon({ className = "h-14 w-14" }: { className?: string }) {
  return (
    <svg
      viewBox="8 3 64 74"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Hexágono de panal doble estilo SalviaBIoT */}
      <polygon
        points="40,5 70,22.5 70,57.5 40,75 10,57.5 10,22.5"
        fill="rgba(250, 204, 21, 0.08)"
        stroke="#FACC15"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <polygon
        points="40,11 64.5,25.2 64.5,54.8 40,69 15.5,54.8 15.5,25.2"
        stroke="#FACC15"
        strokeOpacity="0.38"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Alas geométricas */}
      <path
        d="M37 35 C27 25, 21 29, 25 38 C28 42, 34 40, 37 37 Z"
        fill="#E0F2FE"
        fillOpacity="0.88"
        stroke="#38BDF8"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M43 35 C53 25, 59 29, 55 38 C52 42, 46 40, 43 37 Z"
        fill="#E0F2FE"
        fillOpacity="0.88"
        stroke="#38BDF8"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Antenas */}
      <path d="M37 25 L33 19" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M43 25 L47 19" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" />
      {/* Cuerpo de abejita estilizada */}
      <ellipse cx="40" cy="44" rx="8.5" ry="11.5" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" />
      <path d="M32.5 42 H47.5" stroke="#0B1117" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M33.2 47.5 H46.8" stroke="#0B1117" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="40" cy="29.5" r="4.8" fill="#0B1117" stroke="#FACC15" strokeWidth="1.6" />
    </svg>
  );
}

function UtpMark({ isLight }: { isLight: boolean }) {
  return (
    <div
      className="flex items-center rounded-xl px-2.5 py-1.5"
      style={{
        backgroundColor: isLight ? "#FFFFFF" : "rgba(255, 255, 255, 0.98)",
      }}
      title="Universidad Tecnológica de Pereira (UTP)"
    >
      <img
        src="/brand/utp-logo.jpg"
        alt="Universidad Tecnológica de Pereira (UTP)"
        className="h-14 w-auto object-contain sm:h-16"
      />
    </div>
  );
}

export function InBeersaEvidence({ isLight }: { isLight: boolean }) {
  return (
      <section className="rounded-3xl border border-[#FACC15]/35 bg-[#0B1117]/95 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold text-[#FACC15] uppercase">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>
                Investigación Académica Paralela · {INBEERSA_ACADEMIC_EVIDENCE.institution}
              </span>
            </div>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#F8FAFC]">
              {INBEERSA_ACADEMIC_EVIDENCE.title}
            </h2>
            <p className="mt-1 font-mono text-xs text-[#94A3B8]">
              Reporte {INBEERSA_ACADEMIC_EVIDENCE.code} · {INBEERSA_ACADEMIC_EVIDENCE.window}
            </p>
            <p className="mt-2 max-w-3xl text-xs leading-relaxed text-[#CBD5E1]">
              {INBEERSA_ACADEMIC_EVIDENCE.disclaimer}
            </p>
          </div>

          <div className="flex shrink-0 items-center justify-center gap-6 self-center sm:gap-8 sm:px-4">
            <UtpMark isLight={isLight} />
            <span
              className="font-mono text-3xl leading-none font-extrabold text-[#FACC15]"
              aria-hidden="true"
            >
              ×
            </span>
            <BeeIcon className="h-24 w-auto shrink-0 sm:h-28" />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {INBEERSA_ACADEMIC_EVIDENCE.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border p-4"
              style={{
                backgroundColor: isLight
                  ? "rgba(217, 119, 6, 0.08)"
                  : "rgba(250, 204, 21, 0.08)",
                borderColor: isLight
                  ? "rgba(217, 119, 6, 0.28)"
                  : "rgba(250, 204, 21, 0.28)",
              }}
            >
              <p className="font-mono text-xs text-[#94A3B8] uppercase">
                {m.label}
              </p>
              <p className="mt-1 font-mono text-xl font-extrabold text-[#FACC15]">
                {m.value}
              </p>
              <p className="mt-1 text-xs text-[#CBD5E1]">{m.detail}</p>
            </div>
          ))}
        </div>
      </section>
  );
}
