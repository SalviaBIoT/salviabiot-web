import {
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  MessageSquare,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG } from "../../../data/ecosystem";
import type { SiteTheme } from "../../../hooks/useSiteTheme";
import { useI18n } from "../../../i18n/useI18n";
import { SaviaAvatar } from "../../salviabiot";

interface BriefConfirmationCardProps {
  theme: SiteTheme;
  name: string;
  emailTrimmed: string;
  referenceId: string | null;
  autoReplySent: boolean;
  whatsappHref: string;
  briefText: string;
  summaryOpen: boolean;
  copied: boolean;
  onToggleSummary: () => void;
  onCopy: () => void;
  onReset: () => void;
}

/**
 * Tarjeta de confirmación post-radicado con avatar Savia feliz y acciones.
 */
export function BriefConfirmationCard({
  theme,
  name,
  emailTrimmed,
  referenceId,
  autoReplySent,
  whatsappHref,
  briefText,
  summaryOpen,
  copied,
  onToggleSummary,
  onCopy,
  onReset,
}: BriefConfirmationCardProps) {
  const { t } = useI18n();
  const c = t.brief.confirmation;

  return (
    <div
      role="status"
      aria-live="polite"
      className="surface-gradient-card savia-celebrate-card relative overflow-hidden rounded-2xl border border-[#10B981]/40 bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(16,185,129,0.18)_0%,rgba(11,17,23,0.96)_72%)] px-5 py-8 text-center sm:px-10 sm:py-10"
    >
      <div className="mx-auto flex max-w-xl flex-col items-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/45 bg-[#10B981]/12 px-3.5 py-1 font-mono text-xs font-bold tracking-[0.14em] text-[#34D399] uppercase">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {c.badgePrefix}
            {referenceId ? ` · ${referenceId}` : ""}
          </span>
        </div>

        <div className="mt-5">
          <SaviaAvatar state="happy" halo={true} theme={theme} size={192} />
        </div>

        <h3 className="font-display mt-5 text-2xl leading-tight font-extrabold text-[#F8FAFC] sm:text-3xl">
          <span className="block">
            {name.trim()
              ? c.thanksNamed.replace("{name}", name.trim())
              : c.thanksAnon}
          </span>
          <span className="mt-1 block text-xl font-bold text-[#CBD5E1] sm:text-2xl">
            <span className="text-[#34D399]">{c.registeredLead}</span>{" "}
            {c.registeredTrail}
          </span>
        </h3>

        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#94A3B8]">
          {autoReplySent && emailTrimmed ? (
            <>
              {c.replyWithCopyPrefix}{" "}
              <strong className="text-[#F8FAFC]">{emailTrimmed}</strong>
              {c.replyWithCopyMiddle}{" "}
              <strong className="text-[#34D399]">{c.slaHighlight}</strong>.
            </>
          ) : (
            <>
              {c.replyNoCopyPrefix}{" "}
              <strong className="text-[#34D399]">{c.slaHighlight}</strong>.
            </>
          )}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {SITE_CONFIG.bookingUrl && (
            <a
              href={SITE_CONFIG.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#10B981] px-5 py-3 font-mono text-xs font-bold tracking-wider text-[#04130D] uppercase transition-all hover:-translate-y-0.5 hover:bg-[#34D399]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>{c.scheduleCall}</span>
            </a>
          )}

          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#10B981]/45 bg-[#10B981]/12 px-5 py-3 font-mono text-xs font-bold text-[#34D399] uppercase transition-colors hover:bg-[#10B981]/20"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>{c.continueWhatsApp}</span>
            </a>
          )}

          <button
            type="button"
            onClick={onReset}
            className={`inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl px-5 py-3 font-mono text-xs font-bold tracking-wider uppercase transition-all ${
              SITE_CONFIG.bookingUrl
                ? "border border-white/15 bg-[#0B1117] text-[#F8FAFC] hover:border-[#10B981]"
                : "bg-[#10B981] text-[#04130D] hover:-translate-y-0.5 hover:bg-[#34D399]"
            }`}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{c.createAnother}</span>
          </button>
        </div>

        <div className="mt-6 w-full border-t border-white/[0.08] pt-4">
          <button
            type="button"
            aria-expanded={summaryOpen}
            onClick={onToggleSummary}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-3 py-2 font-mono text-xs font-semibold text-[#94A3B8] transition-colors hover:text-[#34D399]"
          >
            <span>{summaryOpen ? c.hideSummary : c.showSummary}</span>
            {summaryOpen ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {summaryOpen && (
            <div className="mt-3 rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 p-4 text-left sm:p-5">
              <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-white/[0.08] pb-2">
                <span className="font-mono text-xs font-semibold text-[#34D399]">
                  {c.summaryTitle}
                  {referenceId ? ` · ${referenceId}` : ""}
                </span>
                <button
                  type="button"
                  onClick={onCopy}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-[#10B981] hover:text-[#34D399]"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#10B981]"
                        aria-hidden="true"
                      />
                      <span className="text-[#34D399]">{c.copiedShort}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{c.copyShort}</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#CBD5E1]">
                {briefText}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
