import { ArrowRight } from "lucide-react";
import { Link } from "../common/AppLink";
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
        className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 bg-[#0B1117] sm:h-24 sm:w-24"
        style={{
          borderColor: color,
          boxShadow: `0 0 26px ${color}35`,
        }}
        aria-hidden="true"
      >
        <img
          src="/brand/SalviaBIoT_Isotipo_Principal_Oscuro.svg"
          alt=""
          width={80}
          height={80}
          className="h-16 w-16 object-contain sm:h-20 sm:w-20"
        />
      </div>
    );
  }

  if (id === "savia") {
    return (
      <div
        className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 bg-[#0B1117] sm:h-24 sm:w-24"
        style={{
          borderColor: color,
          boxShadow: `0 0 26px ${color}38`,
        }}
        aria-hidden="true"
      >
        <div className="flex items-center justify-center scale-[1.16] sm:scale-[1.22]">
          <SaviaAvatar state="idle" halo={false} theme={theme} size={96} />
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 bg-[#0B1117] sm:h-24 sm:w-24"
      style={{
        borderColor: color,
        boxShadow: `0 0 26px ${color}38`,
      }}
      aria-hidden="true"
    >
      <div className="flex items-center justify-center scale-[1.12] sm:scale-[1.18]">
        <MandarinAvatar state="idle" halo={false} theme={theme} size={96} />
      </div>
    </div>
  );
}

export function EcosystemOverview() {
  const theme = useSiteTheme();
  return (
    <section id="ecosistema" className="scroll-reveal scroll-mt-24 py-12">
      <SectionHeader
        code="// CÓMO FUNCIONA"
        title="Del suelo a una decisión clara, en 3 pasos"
        subtitle="TerraBit mide en campo, Savia guarda y ordena tus datos, y Mandarín divide cada diagnóstico en gajos (como una mandarina): agua, clima, energía y qué hacer."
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
