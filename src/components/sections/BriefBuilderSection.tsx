import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MessageSquare,
  RotateCcw,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { SITE_CONFIG } from "../../data/ecosystem";
import { SectionHeader } from "../common/SectionHeader";

const PROJECT_TYPES = [
  "Agricultura Regenerativa",
  "Conservación / Páramo",
  "Investigación / Semillero",
  "Alianza Institucional",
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
  const mountedAtRef = useRef<number>(Date.now());
  const [step, setStep] = useState<StepId>(1);
  const [projectType, setProjectType] = useState<string>(initialProjectType);
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [location, setLocation] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [domains, setDomains] = useState<string[]>(initialDomains);
  const [connectivity, setConnectivity] = useState<string>("");
  const [scale, setScale] = useState<string>("");
  const [notes, setNotes] = useState(initialNotes);
  const [companyWebsite, setCompanyWebsite] = useState("");

  const [copied, setCopied] = useState(false);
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

  const briefLines = useMemo(() => {
    const lines: string[] = [];
    if (projectType) lines.push(`• Tipo de proyecto: ${projectType}`);
    if (name.trim()) lines.push(`• Responsable: ${name.trim()}`);
    if (organization.trim())
      lines.push(`• Organización / Finca: ${organization.trim()}`);
    if (location.trim())
      lines.push(`• Territorio / Altitud: ${location.trim()}`);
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
    location,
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
  const canSubmit = hasContent && !hasValidationError && sendState !== "sending";

  const briefText = useMemo(() => {
    if (!hasContent) return "";
    return [
      "[BRIEF_SALVIABIOT_V2]",
      ...briefLines,
      "— Generado desde salviabiot.com/pilotos",
    ].join("\n");
  }, [hasContent, briefLines]);

  const mailtoHref = useMemo(() => {
    const subject = `[Brief SalviaBIoT]${
      projectType ? ` ${projectType}` : " Solicitud de Piloto / Alianza"
    }${organization.trim() ? ` · ${organization.trim()}` : ""}`;
    return `mailto:${SITE_CONFIG.emails.partnerships}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(briefText)}`;
  }, [projectType, organization, briefText]);

  const whatsappHref = useMemo(() => {
    const cleanNum = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
    if (!cleanNum || !hasContent) return "";
    const text = referenceId
      ? `Hola SalviaBIoT, acabo de radicar el brief ${referenceId}:\n\n${briefText}`
      : briefText;
    return `https://wa.me/${cleanNum}?text=${encodeURIComponent(text)}`;
  }, [hasContent, briefText, referenceId]);

  const stepCompleted: Record<StepId, boolean> = {
    1: Boolean(projectType || organization.trim() || location.trim()),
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
    setLocation("");
    setEmail("");
    setPhone("");
    setDomains([]);
    setConnectivity("");
    setScale("");
    setNotes("");
    setCompanyWebsite("");
    setSendState("idle");
    setSendMessage("");
    setReferenceId(null);
    setAutoReplySent(false);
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
          location: location.trim(),
          email: emailTrimmed,
          phone: normalizedPhone ? `+${normalizedPhone}` : phoneTrimmed,
          contact: emailTrimmed || (normalizedPhone ? `+${normalizedPhone}` : phoneTrimmed),
          domains,
          connectivity,
          scale,
          notes: notes.trim(),
          companyWebsite,
          elapsedMs: Date.now() - mountedAtRef.current,
        }),
      });

      const data = await resp.json().catch(() => ({}));
      if (resp.ok && data?.ok) {
        setSendState("sent");
        setReferenceId(data?.referenceId ?? null);
        setAutoReplySent(Boolean(data?.autoReplySent));
        setSendMessage(
          data?.autoReplySent
            ? `Brief enviado a ${SITE_CONFIG.emails.partnerships}. Savia te envió una confirmación con copia a ${emailTrimmed}.`
            : `Brief enviado automáticamente por Savia a ${SITE_CONFIG.emails.partnerships}.`,
        );
        return;
      }

      setSendState("fallback");
      setSendMessage(
        data?.message ||
          "El envío automático está pendiente de activar; puedes copiar el brief o enviarlo desde tu correo.",
      );
    } catch {
      setSendState("fallback");
      setSendMessage(
        "No se pudo conectar con el servidor de envío; copia el brief o usa tu cliente de correo.",
      );
    }
  };

  return (
    <section id="brief" className="scroll-mt-24 py-8 sm:py-10">
      <SectionHeader
        code="// GENERADOR DE BRIEF V2"
        title="Solicitar Piloto o Alianza"
        subtitle="Completa en 3 pasos cortos solo lo que aplique a tu territorio: Savia genera tu radicado y envía el brief directo a nuestro equipo."
      />

      <div className="bio-panel-savia rounded-3xl p-5 sm:p-8">
        {/* Barra de pasos (Stepper progresivo con salto libre) */}
        <nav
          aria-label="Pasos del generador de brief"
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
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold ${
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
                <span className="font-mono text-[11px] font-semibold sm:truncate sm:text-xs">
                  <span className="sm:hidden">{item.short}</span>
                  <span className="hidden sm:inline">{item.title}</span>
                </span>
              </button>
            );
          })}
        </nav>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Columna izquierda: paso activo */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
            {/* Honeypot invisible anti-spam */}
            <div className="visually-hidden" aria-hidden="true">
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
                      className="block font-mono text-[11px] font-semibold tracking-wider text-[#94A3B8] uppercase"
                    >
                      Organización / Finca / Entidad
                    </label>
                    <input
                      id="brief-org"
                      type="text"
                      value={organization}
                      onChange={(e) => {
                        setOrganization(e.target.value);
                        resetSendNotice();
                      }}
                      placeholder="Ej. Finca La Esperanza / UTP"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/[0.1] bg-[#0B1117]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#64748B] focus:border-[#10B981] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="brief-location"
                      className="block font-mono text-[11px] font-semibold tracking-wider text-[#94A3B8] uppercase"
                    >
                      Territorio / Altitud (msnm)
                    </label>
                    <input
                      id="brief-location"
                      type="text"
                      value={location}
                      onChange={(e) => {
                        setLocation(e.target.value);
                        resetSendNotice();
                      }}
                      placeholder="Ej. Pereira, Risaralda · 1.800 msnm"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/[0.1] bg-[#0B1117]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#64748B] focus:border-[#10B981] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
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
                    <span className="block font-mono text-[11px] font-semibold tracking-wider text-[#94A3B8] uppercase">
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
                    <span className="block font-mono text-[11px] font-semibold tracking-wider text-[#94A3B8] uppercase">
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
                    className="block font-mono text-[11px] font-semibold tracking-wider text-[#94A3B8] uppercase"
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
                    placeholder="Ej. Necesitamos vigilar humedad de suelo en época seca y alertas tempranas para equipo de campo."
                    className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#0B1117]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#64748B] focus:border-[#10B981] focus:outline-none"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="brief-name"
                    className="block font-mono text-[11px] font-semibold tracking-wider text-[#94A3B8] uppercase"
                  >
                    Nombre completo
                  </label>
                  <input
                    id="brief-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      resetSendNotice();
                    }}
                    placeholder="Ej. Laura Gómez"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/[0.1] bg-[#0B1117]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#64748B] focus:border-[#10B981] focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="brief-email"
                      className="block font-mono text-[11px] font-semibold tracking-wider text-[#34D399] uppercase"
                    >
                      Correo electrónico (para radicado Savia)
                    </label>
                    <input
                      id="brief-email"
                      type="email"
                      inputMode="email"
                      aria-invalid={emailInvalid}
                      aria-describedby="brief-email-help"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        resetSendNotice();
                      }}
                      placeholder="Ej. laura@entidad.org"
                      className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-[#0B1117]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#64748B] focus:outline-none ${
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
                      className={`mt-1.5 flex items-start gap-1.5 text-[11px] ${
                        emailInvalid
                          ? "text-rose-300"
                          : emailValid
                            ? "text-[#34D399]"
                            : "text-[#64748B]"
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
                            Correo válido · Savia enviará confirmación y copia
                            (24–48 h hábiles).
                          </span>
                        </>
                      ) : (
                        <span>
                          Si ingresas tu correo, recibirás radicado y copia
                          automática.
                        </span>
                      )}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="brief-phone"
                      className="block font-mono text-[11px] font-semibold tracking-wider text-[#94A3B8] uppercase"
                    >
                      WhatsApp / Teléfono (opcional)
                    </label>
                    <input
                      id="brief-phone"
                      type="tel"
                      inputMode="tel"
                      aria-invalid={phoneInvalid}
                      aria-describedby="brief-phone-help"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        resetSendNotice();
                      }}
                      placeholder="Ej. 300 000 0000 o +57 300..."
                      className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-[#0B1117]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#64748B] focus:outline-none ${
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
                      className={`mt-1.5 text-[11px] ${
                        phoneInvalid
                          ? "text-rose-300"
                          : normalizedPhone
                            ? "text-[#34D399]"
                            : "text-[#64748B]"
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

                {/* Aviso transparente de tratamiento de datos (Ley 1581 CO) */}
                <div className="flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-[#0B1117]/80 p-3.5 text-xs text-[#94A3B8]">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#CBD5E1]">
                      Uso exclusivo del contacto (Ley 1581 CO):
                    </strong>{" "}
                    tus datos se emplean únicamente para evaluar y responder esta
                    solicitud de piloto o alianza. Sin listas de correo ni
                    terceros.
                  </span>
                </div>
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

              <span className="whitespace-nowrap font-mono text-[11px] text-[#64748B]">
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
                <span className="whitespace-nowrap font-mono text-[11px] font-semibold text-[#34D399]">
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
                  <span>VISTA PREVIA DEL BRIEF</span>
                </span>
                <span className="rounded bg-[#10B981]/15 px-2 py-0.5 font-mono text-[10px] text-[#34D399]">
                  {sendState === "sent"
                    ? "RADICADO"
                    : hasValidationError
                      ? "REVISAR DATOS"
                      : hasContent
                        ? "LISTO PARA ENVIAR"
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
                  <p className="mt-1.5 text-[11px] text-[#64748B]">
                    Solo aparecerán en el brief los campos que completes.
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
                      className="shrink-0 cursor-pointer font-mono text-[11px] font-bold text-rose-100 underline"
                    >
                      Ir al Paso 3
                    </button>
                  )}
                </div>
              )}

              {hasContent && !hasValidationError && !hasReturnChannel && sendState !== "sent" && (
                <p className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-[11px] text-[#94A3B8]">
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

              {sendState === "sent" ? (
                <div className="space-y-3 rounded-xl border border-[#10B981]/45 bg-[#10B981]/10 p-4">
                  <div className="flex items-start gap-2.5 text-xs text-[#34D399]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono font-bold uppercase">
                        Solicitud recibida{" "}
                        {referenceId ? `· ${referenceId}` : ""}
                      </p>
                      <p className="mt-1 text-[#CBD5E1]">{sendMessage}</p>
                      {autoReplySent && (
                        <p className="mt-1 font-mono text-[11px] text-[#34D399]">
                          Tiempo estimado de respuesta: 24–48 h hábiles.
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0B1117] px-4 py-2 font-mono text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#10B981]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Crear nuevo brief</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={!canSubmit}
                  onClick={handleAutomatedSend}
                  className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs font-bold tracking-wider uppercase transition-all ${
                    canSubmit
                      ? "cursor-pointer bg-[#10B981] text-[#04130D] hover:-translate-y-0.5 hover:bg-[#34D399]"
                      : "cursor-not-allowed bg-white/[0.06] text-[#64748B]"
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
                      <span>Enviar Brief Directo</span>
                    </>
                  )}
                </button>
              )}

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
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-mono text-[11px] font-semibold text-[#FACC15] underline underline-offset-2"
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
                    : "cursor-not-allowed border-white/[0.06] bg-transparent text-[#64748B]"
                }`}
              >
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <span className="text-[#34D399]">
                      ¡Brief copiado al portapapeles!
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiar Brief</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
