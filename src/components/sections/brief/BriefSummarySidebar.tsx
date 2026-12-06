import {
  AlertCircle,
  AlertTriangle,
  Check,
  Copy,
  Loader2,
  Mail,
  MessageSquare,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "../../../data/ecosystem";
import { useI18n } from "../../../i18n/useI18n";
import type { SendState, StepId } from "./useBriefForm";

interface BriefSummarySidebarProps {
  step: StepId;
  hasContent: boolean;
  hasValidationError: boolean;
  emailInvalid: boolean;
  hasReturnChannel: boolean;
  privacyAccepted: boolean;
  canSubmit: boolean;
  sendState: SendState;
  sendMessage: string;
  briefText: string;
  mailtoHref: string;
  whatsappHref: string;
  copied: boolean;
  onGoToStep: (step: StepId) => void;
  onCopy: () => void;
}

/**
 * Columna derecha del constructor de pilotos: vista previa en vivo y envío.
 */
export function BriefSummarySidebar({
  step,
  hasContent,
  hasValidationError,
  emailInvalid,
  hasReturnChannel,
  privacyAccepted,
  canSubmit,
  sendState,
  sendMessage,
  briefText,
  mailtoHref,
  whatsappHref,
  copied,
  onGoToStep,
  onCopy,
}: BriefSummarySidebarProps) {
  const { t } = useI18n();
  const sb = t.brief.sidebar;

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B1117]/95 p-5 lg:col-span-5">
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#10B981]">
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{sb.title}</span>
          </span>
          <span className="rounded bg-[#10B981]/15 px-2 py-0.5 font-mono text-xs text-[#34D399]">
            {hasValidationError
              ? sb.statusError
              : hasContent
                ? sb.statusReady
                : sb.statusWaiting}
          </span>
        </div>

        {hasContent ? (
          <pre className="mt-4 overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#CBD5E1]">
            {briefText}
          </pre>
        ) : (
          <div className="mt-6 rounded-xl border border-dashed border-white/[0.1] bg-white/[0.02] p-4 text-center">
            <p className="font-mono text-xs text-[#94A3B8]">{sb.emptyTitle}</p>
            <p className="mt-1.5 text-xs text-[#94A3B8]">{sb.emptySubtitle}</p>
          </div>
        )}
      </div>

      <div className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-4">
        {hasValidationError && (
          <div className="flex items-start justify-between gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-200">
            <div className="flex items-start gap-2">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>
                {sb.fixErrorPrefix}{" "}
                {emailInvalid ? sb.fixEmailField : sb.fixPhoneField}{" "}
                {sb.fixErrorSuffix}
              </span>
            </div>
            {step !== 3 && (
              <button
                type="button"
                onClick={() => onGoToStep(3)}
                className="shrink-0 cursor-pointer font-mono text-xs font-bold text-rose-100 underline"
              >
                {sb.goToStep3}
              </button>
            )}
          </div>
        )}

        {hasContent && !hasValidationError && !hasReturnChannel && (
          <p className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs text-[#94A3B8]">
            {sb.returnChannelHintPrefix}{" "}
            <button
              type="button"
              onClick={() => onGoToStep(3)}
              className="cursor-pointer font-mono font-semibold text-[#34D399] underline"
            >
              {sb.returnChannelStep3}
            </button>{" "}
            {sb.returnChannelHintSuffix}
          </p>
        )}

        {hasContent && !hasValidationError && !privacyAccepted && (
          <p className="rounded-xl border border-[#FACC15]/30 bg-[#FACC15]/10 px-3 py-2 text-xs text-[#FDE68A]">
            {sb.privacyHintPrefix}{" "}
            <button
              type="button"
              onClick={() => onGoToStep(3)}
              className="cursor-pointer font-mono font-semibold text-[#FACC15] underline"
            >
              {sb.returnChannelStep3}
            </button>{" "}
            {sb.privacyHintSuffix}
          </p>
        )}

        <button
          type="submit"
          disabled={!canSubmit}
          className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs font-bold tracking-wider uppercase transition-all ${
            canSubmit
              ? "cursor-pointer bg-[#10B981] text-[#04130D] hover:-translate-y-0.5 hover:bg-[#34D399]"
              : "cursor-not-allowed bg-white/[0.06] text-[#94A3B8]"
          }`}
        >
          {sendState === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>{sb.sendingLabel}</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{sb.submitLabel}</span>
            </>
          )}
        </button>

        {sendState === "fallback" && (
          <div className="space-y-2 rounded-xl border border-[#FACC15]/30 bg-[#FACC15]/10 p-3 text-xs text-[#FDE68A]">
            <div className="flex items-start gap-2">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{sendMessage}</span>
            </div>
            <a
              href={mailtoHref}
              className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-semibold text-[#FACC15] underline underline-offset-2"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {sb.openEmailClient} ({SITE_CONFIG.emails.partnerships})
              </span>
            </a>
          </div>
        )}

        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#10B981]/40 bg-[#10B981]/10 px-4 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#34D399] uppercase transition-colors hover:bg-[#10B981]/20"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>{sb.sendWhatsApp}</span>
          </a>
        )}

        <button
          type="button"
          disabled={!hasContent}
          onClick={onCopy}
          className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-4 py-2 font-mono text-xs font-semibold transition-colors ${
            hasContent
              ? "cursor-pointer border-white/[0.12] bg-white/[0.03] text-[#CBD5E1] hover:border-white/25 hover:text-white"
              : "cursor-not-allowed border-white/[0.06] bg-transparent text-[#94A3B8]"
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
              <span className="text-[#34D399]">{sb.copiedLabel}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{sb.copyLabel}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
