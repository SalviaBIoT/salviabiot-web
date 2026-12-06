import { Mountain } from "lucide-react";
import { useI18n } from "../../../i18n/useI18n";

interface BriefStepProjectProps {
  projectType: string;
  organization: string;
  place: string;
  altitudeRange: string;
  exactAltitude: string;
  onSelectProjectType: (value: string) => void;
  onChangeOrganization: (value: string) => void;
  onChangePlace: (value: string) => void;
  onSelectAltitudeRange: (value: string) => void;
  onChangeExactAltitude: (value: string) => void;
}

/**
 * Paso 1 del wizard de pilotos: tipo de proyecto, ubicación y piso térmico.
 */
export function BriefStepProject({
  projectType,
  organization,
  place,
  altitudeRange,
  exactAltitude,
  onSelectProjectType,
  onChangeOrganization,
  onChangePlace,
  onSelectAltitudeRange,
  onChangeExactAltitude,
}: BriefStepProjectProps) {
  const { t } = useI18n();
  const s1 = t.brief.step1;

  return (
    <div className="space-y-6">
      <div>
        <span className="block font-mono text-xs font-semibold tracking-wider text-[#10B981] uppercase">
          {s1.projectTypeLabel}
        </span>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {t.brief.projectTypes.map((type) => {
            const active = projectType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => onSelectProjectType(type)}
                className={`min-h-[44px] cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-medium transition-all ${
                  active
                    ? "border-[#10B981] bg-[#10B981]/15 text-[#34D399]"
                    : "border-white/[0.1] bg-[#0B1117]/70 text-[#CBD5E1] hover:border-white/25"
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="brief-org"
            className="block font-mono text-xs font-semibold tracking-wider text-[#94A3B8] uppercase"
          >
            {s1.orgLabel}
          </label>
          <input
            id="brief-org"
            type="text"
            autoComplete="organization"
            value={organization}
            onChange={(e) => onChangeOrganization(e.target.value)}
            placeholder={s1.orgPlaceholder}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/[0.1] bg-[#0B1117]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#10B981] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="brief-place"
            className="block font-mono text-xs font-semibold tracking-wider text-[#94A3B8] uppercase"
          >
            {s1.placeLabel}
          </label>
          <input
            id="brief-place"
            type="text"
            value={place}
            onChange={(e) => onChangePlace(e.target.value)}
            placeholder={s1.placePlaceholder}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/[0.1] bg-[#0B1117]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#10B981] focus:outline-none"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/65 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-[#FACC15] uppercase">
            <Mountain className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{s1.altitudeTitle}</span>
          </span>
          <span className="font-mono text-xs text-[#94A3B8]">
            {s1.altitudeHint}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {t.brief.altitudeRanges.map((range) => {
            const active = altitudeRange === range;
            return (
              <button
                key={range}
                type="button"
                onClick={() => onSelectAltitudeRange(range)}
                className={`min-h-[44px] cursor-pointer rounded-xl border px-3 py-2 text-left text-xs transition-all ${
                  active
                    ? "border-[#FACC15] bg-[#FACC15]/15 text-[#FDE047]"
                    : "border-white/[0.08] bg-[#0B1117]/80 text-[#CBD5E1] hover:border-white/25"
                }`}
              >
                {range}
              </button>
            );
          })}
        </div>

        <div className="mt-3.5">
          <label
            htmlFor="brief-exact-altitude"
            className="block font-mono text-xs font-semibold tracking-wider text-[#94A3B8] uppercase"
          >
            {s1.exactAltitudeLabel}
          </label>
          <input
            id="brief-exact-altitude"
            type="text"
            inputMode="numeric"
            value={exactAltitude}
            onChange={(e) => onChangeExactAltitude(e.target.value)}
            placeholder={s1.exactAltitudePlaceholder}
            className="mt-1.5 min-h-[44px] w-full max-w-[220px] rounded-xl border border-white/[0.1] bg-[#0B1117]/95 px-3.5 py-2 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#FACC15] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
