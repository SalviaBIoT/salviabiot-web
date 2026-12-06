import { useI18n } from "../../../i18n/useI18n";
import { MandarinPilotAdvisor } from "../MandarinPilotAdvisor";

interface BriefStepLayersProps {
  projectType: string;
  altitudeRange: string;
  domains: string[];
  connectivity: string;
  scale: string;
  notes: string;
  onApplyDomains: (suggested: string[]) => void;
  onToggleDomain: (item: string) => void;
  onSelectConnectivity: (value: string) => void;
  onSelectScale: (value: string) => void;
  onChangeNotes: (value: string) => void;
}

/**
 * Paso 2 del wizard de pilotos: asesor Mandarín, capas, conectividad y escala.
 */
export function BriefStepLayers({
  projectType,
  altitudeRange,
  domains,
  connectivity,
  scale,
  notes,
  onApplyDomains,
  onToggleDomain,
  onSelectConnectivity,
  onSelectScale,
  onChangeNotes,
}: BriefStepLayersProps) {
  const { t } = useI18n();
  const s2 = t.brief.step2;

  return (
    <div className="space-y-6">
      <MandarinPilotAdvisor
        input={{ projectType, altitudeRange, connectivity, scale }}
        selectedDomains={domains}
        onApplyDomains={onApplyDomains}
      />

      <div>
        <span className="block font-mono text-xs font-semibold tracking-wider text-[#10B981] uppercase">
          {s2.domainsLabel}
        </span>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {t.brief.domainOptions.map((item) => {
            const active = domains.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => onToggleDomain(item)}
                className={`min-h-[44px] cursor-pointer rounded-xl border px-3.5 py-2 font-mono text-xs transition-all ${
                  active
                    ? "border-[#34D399] bg-[#10B981]/15 text-[#F8FAFC]"
                    : "border-white/[0.1] bg-[#0B1117]/70 text-[#94A3B8] hover:border-white/25"
                }`}
              >
                {active ? "✓ " : "+ "}
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <span className="block font-mono text-xs font-semibold tracking-wider text-[#94A3B8] uppercase">
            {s2.connectivityLabel}
          </span>
          <div className="mt-2 flex flex-col gap-1.5">
            {t.brief.connectivityOptions.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => onSelectConnectivity(opt)}
                className={`min-h-[44px] cursor-pointer rounded-lg border px-3 py-2 text-left text-xs transition-all ${
                  connectivity === opt
                    ? "border-[#38BDF8] bg-[#38BDF8]/10 text-[#F8FAFC]"
                    : "border-white/[0.08] bg-[#0B1117]/60 text-[#94A3B8] hover:border-white/20"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block font-mono text-xs font-semibold tracking-wider text-[#94A3B8] uppercase">
            {s2.scaleLabel}
          </span>
          <div className="mt-2 flex flex-col gap-1.5">
            {t.brief.scaleOptions.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => onSelectScale(opt)}
                className={`min-h-[44px] cursor-pointer rounded-lg border px-3 py-2 text-left text-xs transition-all ${
                  scale === opt
                    ? "border-[#F97316] bg-[#F97316]/10 text-[#F8FAFC]"
                    : "border-white/[0.08] bg-[#0B1117]/60 text-[#94A3B8] hover:border-white/20"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <label
          htmlFor="brief-notes"
          className="block font-mono text-xs font-semibold tracking-wider text-[#94A3B8] uppercase"
        >
          {s2.notesLabel}
        </label>
        <textarea
          id="brief-notes"
          rows={3}
          value={notes}
          onChange={(e) => onChangeNotes(e.target.value)}
          placeholder={s2.notesPlaceholder}
          className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#0B1117]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#10B981] focus:outline-none"
        />
      </div>
    </div>
  );
}
