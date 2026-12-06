import { useMemo, useRef, useState } from "react";
import { SITE_CONFIG } from "../../../data/ecosystem";
import { useI18n } from "../../../i18n/useI18n";
import { trackEvent } from "../../../lib/analytics";

export const PROJECT_TYPES = [
  "Agricultura Regenerativa",
  "Conservación / Páramo",
  "Investigación / Semillero",
  "Alianza Institucional",
] as const;

export const ALTITUDE_RANGES = [
  "Cálido (< 1.000 msnm)",
  "Templado (1.000 – 1.800 msnm)",
  "Frío / Andino (1.800 – 2.800 msnm)",
  "Páramo / Alta Montaña (> 2.800 msnm)",
  "No conozco la altitud",
] as const;

export const DOMAIN_OPTIONS = [
  "TRB · TerraBit (Suelo)",
  "YKU · Yaku (Agua)",
  "WYR · Wayra (Aire)",
  "APU · Apu (Alta Montaña)",
  "Savia & Mandarín (IA)",
] as const;

export const CONNECTIVITY_OPTIONS = [
  "Wi-Fi / Celular 4G",
  "Sin señal (Store & Forward)",
  "Por evaluar en campo",
] as const;

export const SCALE_OPTIONS = [
  "1–2 nodos (Piloto)",
  "3–10 nodos",
  "+10 nodos / Red territorial",
] as const;

export const BRIEF_STEPS = [
  { id: 1, short: "Territorio", title: "1. Proyecto y Territorio" },
  { id: 2, short: "Estaciones", title: "2. Estaciones y Conectividad" },
  { id: 3, short: "Contacto", title: "3. Contacto y Envío" },
] as const;

export type StepId = 1 | 2 | 3;
export type SendState = "idle" | "sending" | "sent" | "fallback";

export interface UseBriefFormOptions {
  initialProjectType?: string;
  initialDomains?: string[];
  initialNotes?: string;
}

function normalizeWhatsAppDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10 && digits.startsWith("3")) {
    return `57${digits}`;
  }
  return digits.length >= 10 ? digits : "";
}

/**
 * Hook de estado, validación y envío del wizard de solicitud de piloto (/pilotos).
 */
export function useBriefForm({
  initialProjectType = "",
  initialDomains = [],
  initialNotes = "",
}: UseBriefFormOptions = {}) {
  const { locale, t } = useI18n();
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

  const applySuggestedDomains = (suggested: string[]) => {
    setDomains((prev) => Array.from(new Set([...prev, ...suggested])));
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
    if (organization.trim()) {
      lines.push(`• Finca / Organización: ${organization.trim()}`);
    }
    if (place.trim()) lines.push(`• Municipio / Vereda: ${place.trim()}`);
    if (altitudeSummary) lines.push(`• Piso térmico / Altitud: ${altitudeSummary}`);
    if (emailTrimmed) lines.push(`• Correo electrónico: ${emailTrimmed}`);
    if (phoneTrimmed) {
      lines.push(
        `• WhatsApp / Teléfono: ${normalizedPhone ? `+${normalizedPhone}` : phoneTrimmed}`,
      );
    }
    if (domains.length > 0) {
      lines.push(`• Capas de interés: ${domains.join(", ")}`);
    }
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
      t.brief.briefTextHeader,
      ...briefLines,
      t.brief.briefTextFooter,
    ].join("\n");
  }, [hasContent, briefLines, t.brief.briefTextHeader, t.brief.briefTextFooter]);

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
        trackEvent(locale === "en" ? "pilot_brief_submit_en" : "pilot_brief_submit", {
          projectType: projectType || "unspecified",
          domainsCount: domains.length,
        });
        setSendState("sent");
        setReferenceId(data?.referenceId ?? null);
        setAutoReplySent(Boolean(data?.autoReplySent));
        setSendMessage(
          data?.autoReplySent
            ? t.brief.sidebar.sentWithCopy
                .replace("{email}", SITE_CONFIG.emails.partnerships)
                .replace("{userEmail}", emailTrimmed)
            : t.brief.sidebar.sentNoCopy.replace(
                "{email}",
                SITE_CONFIG.emails.partnerships,
              ),
        );
        return;
      }

      setSendState("fallback");
      setSendMessage(data?.message || t.brief.sidebar.fallbackDefault);
    } catch {
      setSendState("fallback");
      setSendMessage(t.brief.sidebar.fallbackNetwork);
    }
  };

  return {
    step,
    setStep,
    projectType,
    setProjectType,
    name,
    setName,
    organization,
    setOrganization,
    place,
    setPlace,
    altitudeRange,
    setAltitudeRange,
    exactAltitude,
    setExactAltitude,
    email,
    setEmail,
    phone,
    setPhone,
    domains,
    connectivity,
    setConnectivity,
    scale,
    setScale,
    notes,
    setNotes,
    companyWebsite,
    setCompanyWebsite,
    privacyAccepted,
    setPrivacyAccepted,
    copied,
    summaryOpen,
    setSummaryOpen,
    sendState,
    sendMessage,
    referenceId,
    autoReplySent,
    emailTrimmed,
    emailValid,
    emailInvalid,
    normalizedPhone,
    phoneInvalid,
    hasReturnChannel,
    hasContent,
    hasValidationError,
    canSubmit,
    briefText,
    mailtoHref,
    whatsappHref,
    stepCompleted,
    resetSendNotice,
    toggleDomain,
    toggleSingle,
    applySuggestedDomains,
    handleCopy,
    handleResetAll,
    handleAutomatedSend,
  };
}
