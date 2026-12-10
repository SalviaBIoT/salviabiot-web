import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { Link } from "../../common/AppLink";
import { useI18n } from "../../../i18n/useI18n";

interface BriefStepContactProps {
  name: string;
  email: string;
  phone: string;
  emailValid: boolean;
  emailInvalid: boolean;
  normalizedPhone: string;
  phoneInvalid: boolean;
  privacyAccepted: boolean;
  onChangeName: (value: string) => void;
  onChangeEmail: (value: string) => void;
  onChangePhone: (value: string) => void;
  onChangePrivacy: (checked: boolean) => void;
}

/**
 * Paso 3 del wizard de pilotos: datos de contacto y consentimiento Ley 1581.
 */
export function BriefStepContact({
  name,
  email,
  phone,
  emailValid,
  emailInvalid,
  normalizedPhone,
  phoneInvalid,
  privacyAccepted,
  onChangeName,
  onChangeEmail,
  onChangePhone,
  onChangePrivacy,
}: BriefStepContactProps) {
  const { t } = useI18n();
  const s3 = t.brief.step3;

  return (
    <div className="space-y-5">
      <div>
        <label
          htmlFor="brief-name"
          className="block font-mono text-xs font-semibold tracking-wider text-[#94A3B8] uppercase"
        >
          {s3.nameLabel}
        </label>
        <input
          id="brief-name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => onChangeName(e.target.value)}
          placeholder={s3.namePlaceholder}
          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/[0.1] bg-[#0B1117]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#10B981] focus:outline-none"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="brief-email"
            className="block font-mono text-xs font-semibold tracking-wider text-[#34D399] uppercase"
          >
            {s3.emailLabel}
          </label>
          <input
            id="brief-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            aria-invalid={emailInvalid}
            aria-describedby="brief-email-help"
            value={email}
            onChange={(e) => onChangeEmail(e.target.value)}
            placeholder={s3.emailPlaceholder}
            className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-[#0B1117]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none ${
              emailInvalid
                ? "border-rose-500/80 focus:border-rose-400"
                : emailValid
                  ? "border-[#10B981]/70 focus:border-[#34D399]"
                  : "border-white/[0.1] focus:border-[#10B981]"
            }`}
          />
          <p
            id="brief-email-help"
            role={emailInvalid ? "alert" : undefined}
            className={`mt-1.5 flex items-start gap-1.5 text-xs ${
              emailInvalid
                ? "text-rose-300"
                : emailValid
                  ? "text-[#34D399]"
                  : "text-[#94A3B8]"
            }`}
          >
            {emailInvalid ? (
              <>
                <AlertTriangle
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{s3.emailInvalidMsg}</span>
              </>
            ) : emailValid ? (
              <>
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{s3.emailValidMsg}</span>
              </>
            ) : (
              <span>{s3.emailHintMsg}</span>
            )}
          </p>
        </div>

        <div>
          <label
            htmlFor="brief-phone"
            className="block font-mono text-xs font-semibold tracking-wider text-[#94A3B8] uppercase"
          >
            {s3.phoneLabel}
          </label>
          <input
            id="brief-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={phoneInvalid}
            aria-describedby="brief-phone-help"
            value={phone}
            onChange={(e) => onChangePhone(e.target.value)}
            placeholder={s3.phonePlaceholder}
            className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-[#0B1117]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none ${
              phoneInvalid
                ? "border-rose-500/80 focus:border-rose-400"
                : normalizedPhone
                  ? "border-[#10B981]/60 focus:border-[#34D399]"
                  : "border-white/[0.1] focus:border-[#10B981]"
            }`}
          />
          <p
            id="brief-phone-help"
            role={phoneInvalid ? "alert" : undefined}
            className={`mt-1.5 text-xs ${
              phoneInvalid
                ? "text-rose-300"
                : normalizedPhone
                  ? "text-[#34D399]"
                  : "text-[#94A3B8]"
            }`}
          >
            {phoneInvalid
              ? s3.phoneInvalidMsg
              : normalizedPhone
                ? `${s3.phoneReadyPrefix} +${normalizedPhone}`
                : s3.phoneHintMsg}
          </p>
        </div>
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/[0.12] bg-[#0B1117]/90 p-3.5 text-xs leading-relaxed text-[#CBD5E1] transition-colors hover:border-[#10B981]/50">
        <input
          type="checkbox"
          checked={privacyAccepted}
          onChange={(e) => onChangePrivacy(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#10B981]"
        />
        <span>
          <strong className="text-[#F8FAFC]">{s3.privacyStrong}</strong>{" "}
          {s3.privacyBody}{" "}
          <Link
            to={s3.privacyPath}
            className="font-mono font-semibold text-[#34D399] underline underline-offset-2"
          >
            {s3.privacyLinkLabel}
          </Link>
          .
        </span>
      </label>
    </div>
  );
}
