import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ECOSYSTEM_PILLARS, type EcosystemPillar } from "../../data/ecosystem";
import { useSiteTheme } from "../../hooks/useSiteTheme";
import { MandarinAvatar, SaviaAvatar } from "../salviabiot";
import { SectionHeader } from "../common/SectionHeader";

function PillarEmblem({
  id,
  color,
  theme,
}: {
  id: EcosystemPillar["id"];
  color: string;
  theme: "dark" | "light";
}) {
  if (id === "hardware") {
    return (
      <div
        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border bg-[#0B1117]"
        style={{
          borderColor: `${color}55`,
          boxShadow: `0 0 24px ${color}28`,
        }}
        aria-hidden="true"
      >
        <div
          className="h-12 w-12"
          style={{
            backgroundColor: color,
            maskImage: "url(/brand/SalviaBIoT_Isotipo_Principal_Oscuro.svg)",
            WebkitMaskImage: "url(/brand/SalviaBIoT_Isotipo_Principal_Oscuro.svg)",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
            maskSize: "contain",
            WebkitMaskSize: "contain",
          }}
        />
      </div>
    );
  }

  if (id === "savia") {
    return (
      <div
        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border bg-[#0B1117] p-1"
        style={{
          borderColor: `${color}60`,
          boxShadow: `0 0 26px ${color}30`,
        }}
        aria-hidden="true"
      >
        <SaviaAvatar state="idle" halo={false} theme={theme} size={54} />
      </div>
    );
  }

  return (
    <div
      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border bg-[#0B1117] p-1"
      style={{
        borderColor: `${color}60`,
        boxShadow: `0 0 26px ${color}32`,
      }}
      aria-hidden="true"
    >
      <MandarinAvatar state="idle" halo={false} theme={theme} size={54} />
    </div>
  );
}

export function EcosystemOverview() {
  const theme = useSiteTheme();
  return (
    <section id="ecosistema" className="scroll-reveal scroll-mt-24 py-12">
      <SectionHeader
        code="// 01"
        title="Arquitectura del Ecosistema"
        subtitle="Tres capas integradas: percepción en campo, memoria ambiental y decisiones claras."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {ECOSYSTEM_PILLARS.map((pillar) => {
          const panelClass =
            pillar.id === "savia"
              ? "bio-panel-savia"
              : pillar.id === "mandarin"
                ? "bio-panel-mandarin"
                : "bio-panel-earth";

          return (
            <article
              key={pillar.id}
              className={`${panelClass} flex flex-col justify-between rounded-2xl border p-6 backdrop-blur-md transition-transform duration-200 hover:-translate-y-1`}
              style={{
                borderColor: `${pillar.accentHex}55`,
              }}
            >
              <div>
                <div className="mb-5 flex items-start justify-between gap-3">
                  <span
                    className="font-mono text-xs font-bold tracking-[0.12em]"
                    style={{ color: pillar.accentBrightHex }}
                  >
                    {pillar.code}
                  </span>
                  <PillarEmblem id={pillar.id} color={pillar.accentBrightHex} theme={theme} />
                </div>

                <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                  {pillar.title}
                </h3>
                <p
                  className="mt-1 font-mono text-xs font-medium"
                  style={{ color: pillar.accentBrightHex }}
                >
                  {pillar.subtitle}
                </p>

                <p className="mt-3.5 text-sm leading-relaxed text-[#CBD5E1]">
                  {pillar.summary}
                </p>
              </div>

              <div className="mt-5 border-t border-white/[0.08] pt-2">
                <Link
                  to={pillar.href}
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-bold transition-colors hover:underline"
                  style={{ color: pillar.accentBrightHex }}
                >
                  <span>{pillar.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
