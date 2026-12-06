import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Loader2,
  Mail,
  MessageSquare,
  Mountain,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SITE_CONFIG } from "../../data/ecosystem";
import { trackEvent } from "../../lib/analytics";
import { useSiteTheme } from "../../hooks/useSiteTheme";
import { SaviaAvatar } from "../salviabiot";
import { SectionHeader } from "../common/SectionHeader";
import { MandarinPilotAdvisor } from "./MandarinPilotAdvisor";

const PROJECT_TYPES = [
  "Agricultura Regenerativa",
  "Conservación / Páramo",
  "Investigación / Semillero",
  "Alianza Institucional",
] as const;

const ALTITUDE_RANGES = [
  "Cálido (< 1.000 msnm)",
  "Templado (1.000 – 1.800 msnm)",
  "Frío / Andino (1.800 – 2.800 msnm)",
  "Páramo / Alta Montaña (> 2.800 msnm)",
  "No conozco la altitud",
] as const;

const DOMAIN_OPTIONS = [
  "TRB · TerraBit (Suelo)",
  "YKU · Yaku (Agua)",
  "WYR · Wayra (Aire)",
  "APU · Apu (Alta Montaña)",
  "Savia & Mandarín (IA)",
] as const;

const CONNECTIVITY_OPTIONS = [
  "Wi-Fi / Celular 4G",
  "Sin señal (Store & Forward)",
  "Por evaluar en campo",
] as const;

const SCALE_OPTIONS = [
  "1–2 nodos (Piloto)",
  "3–10 nodos",
  "+10 nodos / Red territorial",
] as const;

const STEPS = [
  { id: 1, short: "Territorio", title: "1. Proyecto y Territorio" },
  { id: 2, short: "Estaciones", title: "2. Estaciones y Conectividad" },
  { id: 3, short: "Contacto", title: "3. Contacto y Envío" },
] as const;

type StepId = 1 | 2 | 3;
type SendState = "idle" | "sending" | "sent" | "fallback";

function normalizeWhatsAppDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10 && digits.startsWith("3")) {
    return `57${digits}`;
  }
  return digits.length >= 10 ? digits : "";
}

export interface BriefBuilderSectionProps {
  initialProjectType?: string;
  initialDomains?: string[];
  initialNotes?: string;
}

export function BriefBuilderSection({
  initialProjectType = "",
  initialDomains = [],
  initialNotes = "",
}: BriefBuilderSectionProps = {}) {
  const theme = useSiteTheme();
  const mountedAtRef = useRef<number>(Date.now());
  const [step, setStep] = useState<StepId>(1);
  const [projectType, setProjectType] = useState<string>(initialProjectType);
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [place, setPlace] = useState("");
  const [altitudeRange, setAltitudeRange] = useState("");
  const [exactAltitude, setExactAltitude] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [domains, setDomains] = useState<string[]>(initialDomains);
  const [connectivity, setConnectivity] = useState<string>("");
  const [scale, setScale] = useState<string>("");
  const [notes, setNotes] = useState(initialNotes);
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [copied, setCopied] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [sendState, setSendState] = useState<SendState>("idle");
  const [sendMessage, setSendMessage] = useState("");
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [autoReplySent, setAutoReplySent] = useState(false);

  const resetSendNotice = () => {
    if (sendState !== "idle") {
      setSendState("idle");
      setSendMessage("");
    }
  };

  const toggleDomain = (item: string) => {
    setDomains((prev) =>
      prev.includes(item) ? prev.filter((d) => d !== item) : [...prev, item],
    );
    resetSendNotice();
  };

  const toggleSingle = (
    current: string,
    next: string,
    setter: (value: string) => void,
  ) => {
    setter(current === next ? "" : next);
    resetSendNotice();
  };

  const emailTrimmed = email.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed);
  const emailInvalid = emailTrimmed.length > 0 && !emailValid;

  const phoneTrimmed = phone.trim();
  const normalizedPhone = normalizeWhatsAppDigits(phoneTrimmed);
  const phoneInvalid = phoneTrimmed.length > 0 && !normalizedPhone;
  const hasReturnChannel = emailValid || Boolean(normalizedPhone);

  const altitudeSummary = useMemo(() => {
    const cleanExact = exactAltitude.trim().replace(/[^\d.,]/g, "");
    const parts: string[] = [];
    if (altitudeRange) parts.push(altitudeRange);
    if (cleanExact) parts.push(`${cleanExact} msnm`);
    return parts.join(" · ");
  }, [altitudeRange, exactAltitude]);

  const combinedLocation = useMemo(() => {
    const parts: string[] = [];
    if (place.trim()) parts.push(place.trim());
    if (altitudeSummary) parts.push(altitudeSummary);
    return parts.join(" · ");
  }, [place, altitudeSummary]);

  const briefLines = useMemo(() => {
    const lines: string[] = [];
    if (projectType) lines.push(`• Tipo de proyecto: ${projectType}`);
    if (name.trim()) lines.push(`• Responsable: ${name.trim()}`);
    if (organization.trim())
      lines.push(`• Finca / Organización: ${organization.trim()}`);
    if (place.trim()) lines.push(`• Municipio / Vereda: ${place.trim()}`);
    if (altitudeSummary) lines.push(`• Piso térmico / Altitud: ${altitudeSummary}`);
    if (emailTrimmed) lines.push(`• Correo electrónico: ${emailTrimmed}`);
    if (phoneTrimmed) {
      lines.push(
        `• WhatsApp / Teléfono: ${normalizedPhone ? `+${normalizedPhone}` : phoneTrimmed}`,
      );
    }
    if (domains.length > 0)
      lines.push(`• Capas de interés: ${domains.join(", ")}`);
    if (connectivity) lines.push(`• Conectividad en zona: ${connectivity}`);
    if (scale) lines.push(`• Escala estimada: ${scale}`);
    if (notes.trim()) lines.push(`• Contexto / Reto: ${notes.trim()}`);
    return lines;
  }, [
    projectType,
    name,
    organization,
    place,
    altitudeSummary,
    emailTrimmed,
    phoneTrimmed,
    normalizedPhone,
    domains,
    connectivity,
    scale,
    notes,
  ]);

  const hasContent = briefLines.length > 0;
  const hasValidationError = emailInvalid || phoneInvalid;
  const canSubmit =
    hasContent && !hasValidationError && privacyAccepted && sendState !== "sending";

  const briefText = useMemo(() => {
    if (!hasContent) return "";
    return [
      "[FICHA_PROYECTO_SALVIABIOT]",
      ...briefLines,
      "— Enviada desde salviabiot.com/pilotos",
    ].join("\n");
  }, [hasContent, briefLines]);

  const mailtoHref = useMemo(() => {
    const subject = `[Solicitud Piloto SalviaBIoT]${
      projectType ? ` ${projectType}` : ""
    }${organization.trim() ? ` · ${organization.trim()}` : ""}`;
    return `mailto:${SITE_CONFIG.emails.partnerships}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(briefText)}`;
  }, [projectType, organization, briefText]);

  const whatsappHref = useMemo(() => {
    const cleanNum = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
    if (!cleanNum || !hasContent) return "";
    const text = referenceId
      ? `¡Hola SalviaBIoT! Acabo de enviar mi ficha de proyecto (${referenceId}):\n\n${briefText}`
      : briefText;
    return `https://wa.me/${cleanNum}?text=${encodeURIComponent(text)}`;
  }, [hasContent, briefText, referenceId]);

  const stepCompleted: Record<StepId, boolean> = {
    1: Boolean(projectType || organization.trim() || place.trim() || altitudeSummary),
    2: Boolean(domains.length > 0 || connectivity || scale || notes.trim()),
    3: Boolean(name.trim() || emailValid || normalizedPhone),
  };

  const handleCopy = async () => {
    if (!hasContent) return;
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleResetAll = () => {
    mountedAtRef.current = Date.now();
    setStep(1);
    setProjectType("");
    setName("");
    setOrganization("");
    setPlace("");
    setAltitudeRange("");
    setExactAltitude("");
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
    setAutoReplySent(false);
    setSummaryOpen(false);
  };

  const handleAutomatedSend = async () => {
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
          location: combinedLocation,
          place: place.trim(),
          altitudeRange,
          exactAltitude: exactAltitude.trim(),
          email: emailTrimmed,
          phone: normalizedPhone ? `+${normalizedPhone}` : phoneTrimmed,
          contact:
            emailTrimmed ||
            (normalizedPhone ? `+${normalizedPhone}` : phoneTrimmed),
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
        trackEvent("pilot_brief_submit", {
          projectType: projectType || "unspecified",
          domainsCount: domains.length,
        });
        setSendState("sent");
        setReferenceId(data?.referenceId ?? null);
        setAutoReplySent(Boolean(data?.autoReplySent));
        setSendMessage(
          data?.autoReplySent
            ? `Solicitud enviada a ${SITE_CONFIG.emails.partnerships}. Savia te envió confirmación con copia a ${emailTrimmed}.`
            : `Solicitud enviada automáticamente por Savia a ${SITE_CONFIG.emails.partnerships}.`,
        );
        return;
      }

      setSendState("fallback");
      setSendMessage(
        data?.message ||
          "El envío automático está pendiente de activar; puedes copiar tu ficha o enviarla desde tu correo.",
      );
    } catch {
      setSendState("fallback");
      setSendMessage(
        "No se pudo conectar con el servidor de envío; copia tu ficha o usa tu cliente de correo.",
      );
    }
  };

  return (
    <section id="brief" className="scroll-mt-24 py-8 sm:py-10">
      <SectionHeader
        code="// FICHA DE PROYECTO"
        title="Solicitar Piloto o Alianza"
        subtitle="Cuéntanos en 3 pasos cortos sobre tu finca, cuenca o proyecto: Savia arma tu ficha, genera el radicado y la envía directo a nuestro equipo."
      />

      <div className="bio-panel-savia rounded-3xl p-5 sm:p-8">
        {sendState === "sent" ? (
          /* Confirmación limpia, balanceada y desplegable con Savia */
          <div
            role="status"
            aria-live="polite"
            className="surface-gradient-card savia-celebrate-card relative overflow-hidden rounded-2xl border border-[#10B981]/40 bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(16,185,129,0.18)_0%,rgba(11,17,23,0.96)_72%)] px-5 py-8 text-center sm:px-10 sm:py-10"
          >
            <div className="mx-auto flex max-w-xl flex-col items-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/45 bg-[#10B981]/12 px-3.5 py-1 font-mono text-xs font-bold tracking-[0.14em] text-[#34D399] uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  Ficha radicada{referenceId ? ` · ${referenceId}` : ""}
                </span>
              </div>

              <div className="mt-5">
                <SaviaAvatar state="happy" halo={true} theme={theme} size={192} />
              </div>

              <h3 className="font-display mt-5 text-2xl leading-tight font-extrabold text-[#F8FAFC] sm:text-3xl">
                {name.trim() ? (
                  <>
                    <span className="block">¡Gracias, {name.trim()}!</span>
                    <span className="mt-1 block text-xl font-bold text-[#CBD5E1] sm:text-2xl">
                      <span className="text-[#34D399]">Savia</span> ya registró
                      tu territorio
                    </span>
                  </>
                ) : (
                  <>
                    <span className="block">¡Gracias por escribirnos!</span>
                    <span className="mt-1 block text-xl font-bold text-[#CBD5E1] sm:text-2xl">
                      <span className="text-[#34D399]">Savia</span> ya registró
                      tu territorio
                    </span>
                  </>
                )}
              </h3>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#94A3B8]">
                {autoReplySent && emailTrimmed ? (
                  <>
                    Enviamos copia de confirmación a{" "}
                    <strong className="text-[#F8FAFC]">{emailTrimmed}</strong>.
                    Nuestro equipo te responderá en{" "}
                    <strong className="text-[#34D399]">
                      menos de 48 horas hábiles
                    </strong>
                    .
                  </>
                ) : (
                  <>
                    Tu ficha llegó a nuestro equipo técnico. Te responderemos en{" "}
                    <strong className="text-[#34D399]">
                      menos de 48 horas hábiles
                    </strong>
                    .
                  </>
                )}
              </p>

              {/* Acciones principales */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                {SITE_CONFIG.bookingUrl && (
                  <a
                    href={SITE_CONFIG.bookingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#10B981] px-5 py-3 font-mono text-xs font-bold tracking-wider text-[#04130D] uppercase transition-all hover:-translate-y-0.5 hover:bg-[#34D399]"
                  >
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    <span>Agendar llamada (15 min)</span>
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
                    <span>Continuar por WhatsApp</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleResetAll}
                  className={`inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl px-5 py-3 font-mono text-xs font-bold tracking-wider uppercase transition-all ${
                    SITE_CONFIG.bookingUrl
                      ? "border border-white/15 bg-[#0B1117] text-[#F8FAFC] hover:border-[#10B981]"
                      : "bg-[#10B981] text-[#04130D] hover:-translate-y-0.5 hover:bg-[#34D399]"
                  }`}
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Crear nueva solicitud</span>
                </button>
              </div>

              {/* Resumen desplegable para mantener la pantalla limpia */}
              <div className="mt-6 w-full border-t border-white/[0.08] pt-4">
                <button
                  type="button"
                  aria-expanded={summaryOpen}
                  onClick={() => setSummaryOpen((prev) => !prev)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-3 py-2 font-mono text-xs font-semibold text-[#94A3B8] transition-colors hover:text-[#34D399]"
                >
                  <span>
                    {summaryOpen
                      ? "Ocultar resumen de mi ficha"
                      : "Ver resumen de mi ficha"}
                  </span>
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
                        RESUMEN RADICADO{referenceId ? ` · ${referenceId}` : ""}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-[#10B981] hover:text-[#34D399]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                            <span className="text-[#34D399]">Copiada</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copiar</span>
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
        ) : (
          <>
        {/* Barra de pasos (Stepper progresivo con salto libre) */}
        <nav
          aria-label="Pasos de la solicitud de piloto"
          className="mb-6 grid grid-cols-3 gap-2 border-b border-white/[0.08] pb-5"
        >
          {STEPS.map((item) => {
            const active = step === item.id;
            const completed = stepCompleted[item.id];
            const hasStepError = item.id === 3 && hasValidationError;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? "step" : undefined}
                onClick={() => setStep(item.id)}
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
            void handleAutomatedSend();
          }}
          noValidate
          className="grid gap-8 lg:grid-cols-12"
        >
          {/* Columna izquierda: paso activo */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
            {/* Honeypot invisible anti-spam */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="brief-company-website">Sitio web</label>
              <input
                id="brief-company-website"
                name="companyWebsite"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={companyWebsite}
                onChange={(e) => setCompanyWebsite(e.target.value)}
              />
            </div>

            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <span className="block font-mono text-xs font-semibold tracking-wider text-[#10B981] uppercase">
                    Tipo de proyecto
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((type) => {
                      const active = projectType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() =>
                            toggleSingle(projectType, type, setProjectType)
                          }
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
                      Finca / Organización / Entidad
                    </label>
                    <input
                      id="brief-org"
                      type="text"
                      autoComplete="organization"
                      value={organization}
                      onChange={(e) => {
                        setOrganization(e.target.value);
                        resetSendNotice();
                      }}
                      placeholder="Finca, reserva, universidad o empresa"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/[0.1] bg-[#0B1117]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#10B981] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="brief-place"
                      className="block font-mono text-xs font-semibold tracking-wider text-[#94A3B8] uppercase"
                    >
                      Municipio / Vereda / Departamento
                    </label>
                    <input
                      id="brief-place"
                      type="text"
                      value={place}
                      onChange={(e) => {
                        setPlace(e.target.value);
                        resetSendNotice();
                      }}
                      placeholder="Municipio, vereda y departamento"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/[0.1] bg-[#0B1117]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#10B981] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Altitud separada: Pisos térmicos de Colombia + dato exacto opcional */}
                <div className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/65 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-[#FACC15] uppercase">
                      <Mountain className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Piso térmico / Altitud estimada</span>
                    </span>
                    <span className="font-mono text-xs text-[#94A3B8]">
                      Elige un rango si no sabes el dato exacto
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {ALTITUDE_RANGES.map((range) => {
                      const active = altitudeRange === range;
                      return (
                        <button
                          key={range}
                          type="button"
                          onClick={() =>
                            toggleSingle(altitudeRange, range, setAltitudeRange)
                          }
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
                      Altitud exacta en metros · msnm (opcional)
                    </label>
                    <input
                      id="brief-exact-altitude"
                      type="text"
                      inputMode="numeric"
                      value={exactAltitude}
                      onChange={(e) => {
                        setExactAltitude(e.target.value);
                        resetSendNotice();
                      }}
                      placeholder="Ej. 1650"
                      className="mt-1.5 min-h-[44px] w-full max-w-[220px] rounded-xl border border-white/[0.1] bg-[#0B1117]/95 px-3.5 py-2 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#FACC15] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <MandarinPilotAdvisor
                  input={{ projectType, altitudeRange, connectivity, scale }}
                  selectedDomains={domains}
                  onApplyDomains={(suggested) => {
                    setDomains((prev) =>
                      Array.from(new Set([...prev, ...suggested])),
                    );
                    resetSendNotice();
                  }}
                />

                <div>
                  <span className="block font-mono text-xs font-semibold tracking-wider text-[#10B981] uppercase">
                    Estaciones y capas de interés
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {DOMAIN_OPTIONS.map((item) => {
                      const active = domains.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleDomain(item)}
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
                      Conectividad en sitio
                    </span>
                    <div className="mt-2 flex flex-col gap-1.5">
                      {CONNECTIVITY_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            toggleSingle(connectivity, opt, setConnectivity)
                          }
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
                      Escala estimada
                    </span>
                    <div className="mt-2 flex flex-col gap-1.5">
                      {SCALE_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => toggleSingle(scale, opt, setScale)}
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
                    Contexto adicional o reto principal (opcional)
                  </label>
                  <textarea
                    id="brief-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      resetSendNotice();
                    }}
                    placeholder="Ej. Queremos vigilar humedad del suelo en café o aguacate en época seca y recibir alertas tempranas."
                    className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#0B1117]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#10B981] focus:outline-none"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="brief-name"
                    className="block font-mono text-xs font-semibold tracking-wider text-[#94A3B8] uppercase"
                  >
                    Nombre completo
                  </label>
                  <input
                    id="brief-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      resetSendNotice();
                    }}
                    placeholder="Nombre y Apellido"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/[0.1] bg-[#0B1117]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#10B981] focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="brief-email"
                      className="block font-mono text-xs font-semibold tracking-wider text-[#34D399] uppercase"
                    >
                      Correo electrónico (para radicado Savia)
                    </label>
                    <input
                      id="brief-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      aria-invalid={emailInvalid}
                      aria-describedby="brief-email-help"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        resetSendNotice();
                      }}
                      placeholder="correo@ejemplo.com"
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
                          <span>
                            Revisa el formato del correo (falta `@` o dominio,
                            ej. nombre@entidad.org) para que Savia pueda enviarte
                            el radicado.
                          </span>
                        </>
                      ) : emailValid ? (
                        <>
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>
                            Correo válido · Savia enviará confirmación y copia de
                            tu ficha.
                          </span>
                        </>
                      ) : (
                        <span>
                          Si ingresas tu correo, Savia te enviará tu radicado y
                          copia automática.
                        </span>
                      )}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="brief-phone"
                      className="block font-mono text-xs font-semibold tracking-wider text-[#94A3B8] uppercase"
                    >
                      WhatsApp / Teléfono (opcional)
                    </label>
                    <input
                      id="brief-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      aria-invalid={phoneInvalid}
                      aria-describedby="brief-phone-help"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        resetSendNotice();
                      }}
                      placeholder="Ej. 300 000 0000 o +57 300..."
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
                        ? "Ingresa al menos 10 dígitos (ej. 318 441 7779) para habilitar contacto directo."
                        : normalizedPhone
                          ? `WhatsApp listo: +${normalizedPhone}`
                          : "Si es celular en Colombia (10 dígitos), agregamos +57 automáticamente."}
                    </p>
                  </div>
                </div>

                {/* Autorización expresa Ley 1581 CO */}
                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/[0.12] bg-[#0B1117]/90 p-3.5 text-xs leading-relaxed text-[#CBD5E1] transition-colors hover:border-[#10B981]/50">
                  <input
                    type="checkbox"
                    checked={privacyAccepted}
                    onChange={(e) => {
                      setPrivacyAccepted(e.target.checked);
                      resetSendNotice();
                    }}
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#10B981]"
                  />
                  <span>
                    <strong className="text-[#F8FAFC]">
                      Autorización de tratamiento de datos (Ley 1581 CO):
                    </strong>{" "}
                    Autorizo a Daniel Felipe Duque Lizarralde (SalviaBIoT) a
                    tratar los datos registrados en este formulario únicamente para
                    evaluar y responder esta solicitud de piloto o alianza,
                    conforme a la{" "}
                    <Link
                      to="/privacidad"
                      className="font-mono font-semibold text-[#34D399] underline underline-offset-2"
                    >
                      Política de Privacidad
                    </Link>
                    .
                  </span>
                </label>
              </div>
            )}

            {/* Controles de navegación entre pasos */}
            <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
              <button
                type="button"
                disabled={step === 1}
                onClick={() =>
                  setStep((prev) => (prev > 1 ? ((prev - 1) as StepId) : prev))
                }
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                  step > 1
                    ? "cursor-pointer border-white/15 bg-[#0B1117] text-[#CBD5E1] hover:border-white/30 hover:text-white"
                    : "cursor-not-allowed border-white/[0.06] bg-transparent text-[#475569]"
                }`}
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Anterior</span>
              </button>

              <span className="whitespace-nowrap font-mono text-xs text-[#94A3B8]">
                Paso {step} de 3
              </span>

              {step < 3 ? (
                <button
                  type="button"
                  onClick={() =>
                    setStep((prev) => (prev < 3 ? ((prev + 1) as StepId) : prev))
                  }
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#10B981]/50 bg-[#10B981]/15 px-4 py-2 font-mono text-xs font-bold text-[#34D399] transition-colors hover:bg-[#10B981]/25"
                >
                  <span>Siguiente</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <span className="whitespace-nowrap font-mono text-xs font-semibold text-[#34D399]">
                  Listo para enviar →
                </span>
              )}
            </div>
          </div>

          {/* Columna derecha: Vista previa en vivo y acciones de envío */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B1117]/95 p-5 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#10B981]">
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>RESUMEN DE TU SOLICITUD</span>
                </span>
                <span className="rounded bg-[#10B981]/15 px-2 py-0.5 font-mono text-xs text-[#34D399]">
                  {hasValidationError
                    ? "REVISAR DATOS"
                    : hasContent
                      ? "LISTA PARA ENVIAR"
                      : "EN ESPERA"}
                </span>
              </div>

              {hasContent ? (
                <pre className="mt-4 overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#CBD5E1]">
                  {briefText}
                </pre>
              ) : (
                <div className="mt-6 rounded-xl border border-dashed border-white/[0.1] bg-white/[0.02] p-4 text-center">
                  <p className="font-mono text-xs text-[#94A3B8]">
                    Empieza seleccionando una opción o escribiendo un dato en el
                    Paso 1.
                  </p>
                  <p className="mt-1.5 text-xs text-[#94A3B8]">
                    Solo aparecerán en tu ficha los campos que completes.
                  </p>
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
                      Corrige el formato de{" "}
                      {emailInvalid ? "correo electrónico" : "teléfono"} en el
                      Paso 3 antes de enviar.
                    </span>
                  </div>
                  {step !== 3 && (
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="shrink-0 cursor-pointer font-mono text-xs font-bold text-rose-100 underline"
                    >
                      Ir al Paso 3
                    </button>
                  )}
                </div>
              )}

              {hasContent && !hasValidationError && !hasReturnChannel && (
                <p className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs text-[#94A3B8]">
                  Sugerencia: agrega tu correo o WhatsApp en el{" "}
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="cursor-pointer font-mono font-semibold text-[#34D399] underline"
                  >
                    Paso 3
                  </button>{" "}
                  para poder responderte y enviarte tu radicado.
                </p>
              )}

              {hasContent && !hasValidationError && !privacyAccepted && (
                <p className="rounded-xl border border-[#FACC15]/30 bg-[#FACC15]/10 px-3 py-2 text-xs text-[#FDE68A]">
                  Marca la autorización de tratamiento de datos en el{" "}
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="cursor-pointer font-mono font-semibold text-[#FACC15] underline"
                  >
                    Paso 3
                  </button>{" "}
                  para habilitar el envío.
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
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Enviando vía Savia...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Enviar Solicitud</span>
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
                      Abrir en cliente de correo ({SITE_CONFIG.emails.partnerships})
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
                  <span>Enviar por WhatsApp</span>
                </a>
              )}

              <button
                type="button"
                disabled={!hasContent}
                onClick={handleCopy}
                className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                  hasContent
                    ? "cursor-pointer border-white/[0.12] bg-white/[0.03] text-[#CBD5E1] hover:border-white/25 hover:text-white"
                    : "cursor-not-allowed border-white/[0.06] bg-transparent text-[#94A3B8]"
                }`}
              >
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <span className="text-[#34D399]">
                      ¡Ficha copiada al portapapeles!
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiar Ficha</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
          </>
        )}
      </div>
    </section>
  );
}
