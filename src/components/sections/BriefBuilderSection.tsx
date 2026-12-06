import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useSiteTheme } from "../../hooks/useSiteTheme";
import { useI18n } from "../../i18n/useI18n";
import { SectionHeader } from "../common/SectionHeader";
import { BriefConfirmationCard } from "./brief/BriefConfirmationCard";
import { BriefStepContact } from "./brief/BriefStepContact";
import { BriefStepLayers } from "./brief/BriefStepLayers";
import { BriefStepProject } from "./brief/BriefStepProject";
import { BriefSummarySidebar } from "./brief/BriefSummarySidebar";
import { type StepId, useBriefForm } from "./brief/useBriefForm";

export interface BriefBuilderSectionProps {
  initialProjectType?: string;
  initialDomains?: string[];
  initialNotes?: string;
}

/**
 * Orquestador del constructor de ficha de piloto en 3 pasos (/pilotos).
 */
export function BriefBuilderSection({
  initialProjectType = "",
  initialDomains = [],
  initialNotes = "",
}: BriefBuilderSectionProps = {}) {
  const theme = useSiteTheme();
  const { t } = useI18n();
  const form = useBriefForm({
    initialProjectType,
    initialDomains,
    initialNotes,
  });

  return (
    <section id="brief" className="scroll-mt-24 py-8 sm:py-10">
      <SectionHeader
        code={t.brief.sectionCode}
        title={t.brief.sectionTitle}
        subtitle={t.brief.sectionSubtitle}
      />

      <div className="bio-panel-savia rounded-3xl p-5 sm:p-8">
        {form.sendState === "sent" ? (
          <BriefConfirmationCard
            theme={theme}
            name={form.name}
            emailTrimmed={form.emailTrimmed}
            referenceId={form.referenceId}
            autoReplySent={form.autoReplySent}
            whatsappHref={form.whatsappHref}
            briefText={form.briefText}
            summaryOpen={form.summaryOpen}
            copied={form.copied}
            onToggleSummary={() => form.setSummaryOpen((prev) => !prev)}
            onCopy={() => void form.handleCopy()}
            onReset={form.handleResetAll}
          />
        ) : (
          <>
            <nav
              aria-label={t.brief.stepperAriaLabel}
              className="mb-6 grid grid-cols-3 gap-2 border-b border-white/[0.08] pb-5"
            >
              {t.brief.steps.map((item) => {
                const active = form.step === item.id;
                const completed = form.stepCompleted[item.id];
                const hasStepError = item.id === 3 && form.hasValidationError;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={active ? "step" : undefined}
                    onClick={() => form.setStep(item.id)}
                    className={`flex min-h-[54px] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border px-1.5 py-2 text-center transition-all sm:min-h-[48px] sm:flex-row sm:justify-start sm:gap-2 sm:px-3 sm:text-left ${
                      hasStepError
                        ? "border-rose-500/70 bg-rose-500/12 text-rose-200"
                        : active
                          ? "border-[#10B981] bg-[#10B981]/15 text-[#F8FAFC]"
                          : completed
                            ? "border-[#10B981]/35 bg-[#0B1117]/80 text-[#34D399]"
                            : "border-white/[0.08] bg-[#0B1117]/60 text-[#94A3B8] hover:border-white/25"
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${
                        hasStepError
                          ? "bg-rose-500/25 text-rose-200"
                          : active
                            ? "bg-[#10B981] text-[#04130D]"
                            : completed
                              ? "bg-[#10B981]/20 text-[#34D399]"
                              : "bg-white/[0.08] text-[#94A3B8]"
                      }`}
                    >
                      {completed && !active && !hasStepError ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        item.id
                      )}
                    </span>
                    <span className="font-mono text-xs font-semibold sm:truncate sm:text-xs">
                      <span className="sm:hidden">{item.short}</span>
                      <span className="hidden sm:inline">{item.title}</span>
                    </span>
                  </button>
                );
              })}
            </nav>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void form.handleAutomatedSend();
              }}
              noValidate
              className="grid gap-8 lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="brief-company-website">Sitio web</label>
                  <input
                    id="brief-company-website"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.companyWebsite}
                    onChange={(e) => form.setCompanyWebsite(e.target.value)}
                  />
                </div>

                {form.step === 1 && (
                  <BriefStepProject
                    projectType={form.projectType}
                    organization={form.organization}
                    place={form.place}
                    altitudeRange={form.altitudeRange}
                    exactAltitude={form.exactAltitude}
                    onSelectProjectType={(type) =>
                      form.toggleSingle(form.projectType, type, form.setProjectType)
                    }
                    onChangeOrganization={(val) => {
                      form.setOrganization(val);
                      form.resetSendNotice();
                    }}
                    onChangePlace={(val) => {
                      form.setPlace(val);
                      form.resetSendNotice();
                    }}
                    onSelectAltitudeRange={(range) =>
                      form.toggleSingle(
                        form.altitudeRange,
                        range,
                        form.setAltitudeRange,
                      )
                    }
                    onChangeExactAltitude={(val) => {
                      form.setExactAltitude(val);
                      form.resetSendNotice();
                    }}
                  />
                )}

                {form.step === 2 && (
                  <BriefStepLayers
                    projectType={form.projectType}
                    altitudeRange={form.altitudeRange}
                    domains={form.domains}
                    connectivity={form.connectivity}
                    scale={form.scale}
                    notes={form.notes}
                    onApplyDomains={form.applySuggestedDomains}
                    onToggleDomain={form.toggleDomain}
                    onSelectConnectivity={(opt) =>
                      form.toggleSingle(
                        form.connectivity,
                        opt,
                        form.setConnectivity,
                      )
                    }
                    onSelectScale={(opt) =>
                      form.toggleSingle(form.scale, opt, form.setScale)
                    }
                    onChangeNotes={(val) => {
                      form.setNotes(val);
                      form.resetSendNotice();
                    }}
                  />
                )}

                {form.step === 3 && (
                  <BriefStepContact
                    name={form.name}
                    email={form.email}
                    phone={form.phone}
                    emailValid={form.emailValid}
                    emailInvalid={form.emailInvalid}
                    normalizedPhone={form.normalizedPhone}
                    phoneInvalid={form.phoneInvalid}
                    privacyAccepted={form.privacyAccepted}
                    onChangeName={(val) => {
                      form.setName(val);
                      form.resetSendNotice();
                    }}
                    onChangeEmail={(val) => {
                      form.setEmail(val);
                      form.resetSendNotice();
                    }}
                    onChangePhone={(val) => {
                      form.setPhone(val);
                      form.resetSendNotice();
                    }}
                    onChangePrivacy={(checked) => {
                      form.setPrivacyAccepted(checked);
                      form.resetSendNotice();
                    }}
                  />
                )}

                <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                  <button
                    type="button"
                    disabled={form.step === 1}
                    onClick={() =>
                      form.setStep((prev) =>
                        prev > 1 ? ((prev - 1) as StepId) : prev,
                      )
                    }
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                      form.step > 1
                        ? "cursor-pointer border-white/15 bg-[#0B1117] text-[#CBD5E1] hover:border-white/30 hover:text-white"
                        : "cursor-not-allowed border-white/[0.06] bg-transparent text-[#475569]"
                    }`}
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.brief.nav.prev}</span>
                  </button>

                  <span className="whitespace-nowrap font-mono text-xs text-[#94A3B8]">
                    {t.brief.nav.stepOf.replace("{step}", String(form.step))}
                  </span>

                  {form.step < 3 ? (
                    <button
                      type="button"
                      onClick={() =>
                        form.setStep((prev) =>
                          prev < 3 ? ((prev + 1) as StepId) : prev,
                        )
                      }
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#10B981]/50 bg-[#10B981]/15 px-4 py-2 font-mono text-xs font-bold text-[#34D399] transition-colors hover:bg-[#10B981]/25"
                    >
                      <span>{t.brief.nav.next}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <span className="whitespace-nowrap font-mono text-xs font-semibold text-[#34D399]">
                      {t.brief.nav.readyToSend}
                    </span>
                  )}
                </div>
              </div>

              <BriefSummarySidebar
                step={form.step}
                hasContent={form.hasContent}
                hasValidationError={form.hasValidationError}
                emailInvalid={form.emailInvalid}
                hasReturnChannel={form.hasReturnChannel}
                privacyAccepted={form.privacyAccepted}
                canSubmit={form.canSubmit}
                sendState={form.sendState}
                sendMessage={form.sendMessage}
                briefText={form.briefText}
                mailtoHref={form.mailtoHref}
                whatsappHref={form.whatsappHref}
                copied={form.copied}
                onGoToStep={form.setStep}
                onCopy={() => void form.handleCopy()}
              />
            </form>
          </>
        )}
      </div>
    </section>
  );
}
