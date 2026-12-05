import {
  AlertCircle,
  Calendar,
  Loader2,
  Mail,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SITE_CONFIG } from "../../data/ecosystem";
import { trackEvent } from "../../lib/analytics";

const PROJECT_TYPES_EN = [
  "Regenerative Agriculture",
  "Conservation / Páramo",
  "Research / Academic Group",
  "Institutional Partnership",
] as const;

const DOMAIN_OPTIONS_EN = [
  "TRB · TerraBit (Soil)",
  "YKU · Yaku (Water · In Design)",
  "WYR · Wayra (Air · In Design)",
  "APU · Apu (LoRa Hub · Roadmap)",
  "Savia & Mandarín (Software)",
] as const;

const CONNECTIVITY_OPTIONS_EN = [
  "Wi-Fi / 4G Cellular",
  "Off-grid (Store & Forward SD)",
  "To be assessed on-site",
] as const;

const SCALE_OPTIONS_EN = [
  "1–2 nodes (Pilot)",
  "3–10 nodes",
  "10+ nodes / Territorial network",
] as const;

type SendState = "idle" | "sending" | "sent" | "fallback";

export function EnBriefBuilderSection() {
  const mountedAtRef = useRef<number>(Date.now());
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [projectType, setProjectType] = useState("");
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [place, setPlace] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [domains, setDomains] = useState<string[]>([]);
  const [connectivity, setConnectivity] = useState("");
  const [scale, setScale] = useState("");
  const [notes, setNotes] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [sendState, setSendState] = useState<SendState>("idle");
  const [sendMessage, setSendMessage] = useState("");
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const emailTrimmed = email.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed);
  const emailInvalid = emailTrimmed.length > 0 && !emailValid;
  const hasContent = Boolean(
    projectType || organization.trim() || place.trim() || domains.length > 0 || name.trim() || emailTrimmed,
  );
  const canSubmit = hasContent && !emailInvalid && privacyAccepted && sendState !== "sending";

  const briefText = useMemo(() => {
    const lines: string[] = ["[SALVIABIOT_PILOT_BRIEF_EN]"];
    if (projectType) lines.push(`• Project type: ${projectType}`);
    if (name.trim()) lines.push(`• Contact: ${name.trim()}`);
    if (organization.trim()) lines.push(`• Farm / Organization: ${organization.trim()}`);
    if (place.trim()) lines.push(`• Location: ${place.trim()}`);
    if (emailTrimmed) lines.push(`• Email: ${emailTrimmed}`);
    if (phone.trim()) lines.push(`• Phone / WhatsApp: ${phone.trim()}`);
    if (domains.length > 0) lines.push(`• Modules of interest: ${domains.join(", ")}`);
    if (connectivity) lines.push(`• Connectivity: ${connectivity}`);
    if (scale) lines.push(`• Estimated scale: ${scale}`);
    if (notes.trim()) lines.push(`• Notes: ${notes.trim()}`);
    lines.push("— Sent from salviabiot.com/en/pilots");
    return lines.join("\n");
  }, [projectType, name, organization, place, emailTrimmed, phone, domains, connectivity, scale, notes]);

  const mailtoHref = useMemo(() => {
    const subject = `[SalviaBIoT Pilot Inquiry]${projectType ? ` ${projectType}` : ""}${organization.trim() ? ` · ${organization.trim()}` : ""}`;
    return `mailto:${SITE_CONFIG.emails.partnerships}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(briefText)}`;
  }, [projectType, organization, briefText]);

  const toggleDomain = (item: string) => {
    setDomains((prev) => (prev.includes(item) ? prev.filter((d) => d !== item) : [...prev, item]));
  };

  const handleReset = () => {
    mountedAtRef.current = Date.now();
    setStep(1);
    setProjectType("");
    setName("");
    setOrganization("");
    setPlace("");
    setEmail("");
    setPhone("");
    setDomains([]);
    setConnectivity("");
    setScale("");
    setNotes("");
    setCompanyWebsite("");
    setPrivacyAccepted(false);
    setSendState("idle");
    setSendMessage("");
    setReferenceId(null);
  };

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setSendState("sending");
    setSendMessage("");

    try {
      const resp = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          briefText,
          projectType,
          name: name.trim(),
          organization: organization.trim(),
          location: place.trim(),
          place: place.trim(),
          email: emailTrimmed,
          phone: phone.trim(),
          contact: emailTrimmed || phone.trim(),
          domains,
          connectivity,
          scale,
          notes: notes.trim(),
          companyWebsite,
          privacyConsent: privacyAccepted,
          consentTimestamp: privacyAccepted ? new Date().toISOString() : null,
          elapsedMs: Date.now() - mountedAtRef.current,
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && data?.ok) {
        trackEvent("pilot_brief_submit_en", {
          projectType: projectType || "unspecified",
          domainsCount: domains.length,
        });
        setSendState("sent");
        setReferenceId(data?.referenceId ?? null);
        return;
      }
      setSendState("fallback");
      setSendMessage(data?.message || "Automatic delivery is currently unavailable; please email your brief directly.");
    } catch {
      setSendState("fallback");
      setSendMessage("Could not reach the brief server; please use the email button below.");
    }
  };

  return (
    <section id="en-brief" className="bio-panel-savia rounded-3xl p-6 sm:p-8">
      <div className="mb-6">
        <p className="font-mono text-xs font-bold tracking-wider text-[#34D399] uppercase">
          // 3-Step Project Brief
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-[#F8FAFC]">
          Submit a Pilot or Research Partnership Brief
        </h2>
        <p className="mt-1 text-xs text-[#CBD5E1] sm:text-sm">
          We reply within 48 business hours with technical feasibility and next steps.
        </p>
      </div>

      {sendState === "sent" ? (
        <div role="status" aria-live="polite" className="rounded-2xl border border-[#10B981]/40 bg-[#0B1117]/90 p-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/45 bg-[#10B981]/12 px-3.5 py-1 font-mono text-xs font-bold text-[#34D399] uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Brief registered{referenceId ? ` · ${referenceId}` : ""}</span>
          </div>
          <h3 className="mt-4 font-display text-2xl font-bold text-[#F8FAFC]">
            Thank you{name.trim() ? `, ${name.trim()}` : ""}!
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#CBD5E1]">
            Your project brief was sent to {SITE_CONFIG.emails.partnerships}. Expect a response within 48 business hours.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {SITE_CONFIG.bookingUrl && (
              <a
                href={SITE_CONFIG.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#10B981] px-5 py-2.5 font-mono text-xs font-bold text-[#04130D]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Schedule 15-min call</span>
              </a>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-[#111922] px-5 py-2.5 font-mono text-xs font-bold text-[#F8FAFC]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Create another brief</span>
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleSubmit();
          }}
          noValidate
          className="space-y-6"
        >
          {/* Honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="en-brief-website">Website</label>
            <input
              id="en-brief-website"
              name="companyWebsite"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={companyWebsite}
              onChange={(e) => setCompanyWebsite(e.target.value)}
            />
          </div>

          <nav aria-label="Brief steps" className="grid grid-cols-3 gap-2">
            {[
              { id: 1 as const, label: "1. Project & Site" },
              { id: 2 as const, label: "2. Hardware & Scale" },
              { id: 3 as const, label: "3. Contact & Send" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                aria-current={step === item.id ? "step" : undefined}
                onClick={() => setStep(item.id)}
                className={`min-h-[44px] cursor-pointer rounded-xl border px-3 py-2 font-mono text-xs font-semibold transition-colors ${
                  step === item.id
                    ? "border-[#10B981] bg-[#10B981]/15 text-[#F8FAFC]"
                    : "border-white/[0.08] bg-[#0B1117]/70 text-[#94A3B8]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {step === 1 && (
            <div className="space-y-5">
              <div>
                <span className="block font-mono text-xs font-semibold text-[#34D399] uppercase">
                  Project Type
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PROJECT_TYPES_EN.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setProjectType(projectType === t ? "" : t)}
                      className={`min-h-[44px] cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-medium ${
                        projectType === t
                          ? "border-[#10B981] bg-[#10B981]/15 text-[#34D399]"
                          : "border-white/[0.1] bg-[#0B1117]/70 text-[#CBD5E1]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="en-org" className="block font-mono text-xs font-semibold text-[#94A3B8] uppercase">
                    Farm / Organization / University
                  </label>
                  <input
                    id="en-org"
                    type="text"
                    autoComplete="organization"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Organization or site name"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/[0.1] bg-[#0B1117]/90 px-3.5 py-2 text-sm text-[#F8FAFC]"
                  />
                </div>
                <div>
                  <label htmlFor="en-place" className="block font-mono text-xs font-semibold text-[#94A3B8] uppercase">
                    Location (City / Region / Country)
                  </label>
                  <input
                    id="en-place"
                    type="text"
                    value={place}
                    onChange={(e) => setPlace(e.target.value)}
                    placeholder="e.g. Pereira, Risaralda, Colombia"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/[0.1] bg-[#0B1117]/90 px-3.5 py-2 text-sm text-[#F8FAFC]"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="min-h-[44px] cursor-pointer rounded-xl bg-[#10B981] px-5 py-2 font-mono text-xs font-bold text-[#04130D]"
                >
                  Next: Hardware &amp; Scale →
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <span className="block font-mono text-xs font-semibold text-[#34D399] uppercase">
                  Modules of Interest
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {DOMAIN_OPTIONS_EN.map((item) => {
                    const active = domains.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleDomain(item)}
                        className={`min-h-[44px] cursor-pointer rounded-xl border px-3.5 py-2 font-mono text-xs ${
                          active
                            ? "border-[#34D399] bg-[#10B981]/15 text-[#F8FAFC]"
                            : "border-white/[0.1] bg-[#0B1117]/70 text-[#94A3B8]"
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
                  <span className="block font-mono text-xs font-semibold text-[#94A3B8] uppercase">
                    Site Connectivity
                  </span>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {CONNECTIVITY_OPTIONS_EN.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setConnectivity(connectivity === opt ? "" : opt)}
                        className={`min-h-[44px] cursor-pointer rounded-lg border px-3 py-2 text-left text-xs ${
                          connectivity === opt
                            ? "border-[#38BDF8] bg-[#38BDF8]/10 text-[#F8FAFC]"
                            : "border-white/[0.08] bg-[#0B1117]/60 text-[#94A3B8]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="block font-mono text-xs font-semibold text-[#94A3B8] uppercase">
                    Estimated Scale
                  </span>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {SCALE_OPTIONS_EN.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setScale(scale === opt ? "" : opt)}
                        className={`min-h-[44px] cursor-pointer rounded-lg border px-3 py-2 text-left text-xs ${
                          scale === opt
                            ? "border-[#F97316] bg-[#F97316]/10 text-[#F8FAFC]"
                            : "border-white/[0.08] bg-[#0B1117]/60 text-[#94A3B8]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="min-h-[44px] cursor-pointer rounded-xl border border-white/15 bg-[#0B1117] px-4 py-2 font-mono text-xs text-[#CBD5E1]"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="min-h-[44px] cursor-pointer rounded-xl bg-[#10B981] px-5 py-2 font-mono text-xs font-bold text-[#04130D]"
                >
                  Next: Contact &amp; Send →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="en-name" className="block font-mono text-xs font-semibold text-[#94A3B8] uppercase">
                    Your Name
                  </label>
                  <input
                    id="en-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/[0.1] bg-[#0B1117]/90 px-3.5 py-2 text-sm text-[#F8FAFC]"
                  />
                </div>
                <div>
                  <label htmlFor="en-email" className="block font-mono text-xs font-semibold text-[#94A3B8] uppercase">
                    Email
                  </label>
                  <input
                    id="en-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    aria-invalid={emailInvalid}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.org"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/[0.1] bg-[#0B1117]/90 px-3.5 py-2 text-sm text-[#F8FAFC]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="en-phone" className="block font-mono text-xs font-semibold text-[#94A3B8] uppercase">
                  Phone / WhatsApp (optional)
                </label>
                <input
                  id="en-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+57 300 000 0000"
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/[0.1] bg-[#0B1117]/90 px-3.5 py-2 text-sm text-[#F8FAFC]"
                />
              </div>

              <div>
                <label htmlFor="en-notes" className="block font-mono text-xs font-semibold text-[#94A3B8] uppercase">
                  Project Context / Goal (optional)
                </label>
                <textarea
                  id="en-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Briefly describe your crop, watershed, or research goal."
                  className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#0B1117]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                />
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-white/[0.08] bg-[#0B1117]/75 p-3 text-xs text-[#CBD5E1]">
                <input
                  type="checkbox"
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-[#10B981]"
                />
                <span>
                  I authorize SalviaBIoT to process my contact details to respond to this inquiry under{" "}
                  <Link to="/en/privacy" className="font-semibold text-[#34D399] underline">
                    Privacy Policy (Colombia Law 1581)
                  </Link>
                  .
                </span>
              </label>

              {sendState === "fallback" && (
                <div className="space-y-2 rounded-xl border border-[#FACC15]/30 bg-[#FACC15]/10 p-3 text-xs text-[#FDE68A]">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{sendMessage}</span>
                  </div>
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-semibold text-[#FACC15] underline"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send via Email ({SITE_CONFIG.emails.partnerships})</span>
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="min-h-[44px] cursor-pointer rounded-xl border border-white/15 bg-[#0B1117] px-4 py-2 font-mono text-xs text-[#CBD5E1]"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  disabled={!canSubmit}
                  className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 py-2.5 font-mono text-xs font-bold uppercase ${
                    canSubmit
                      ? "cursor-pointer bg-[#10B981] text-[#04130D] hover:bg-[#34D399]"
                      : "cursor-not-allowed bg-white/[0.06] text-[#94A3B8]"
                  }`}
                >
                  {sendState === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Pilot Brief</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>
      )}
    </section>
  );
}
