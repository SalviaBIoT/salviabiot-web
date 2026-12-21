import { HISTORICO_TOTAL_ES, MUESTRAS_VALIDAS_TOTAL, N_CAMPANAS } from "../data/horasHistoricas";
import type { SiteDictionary } from "./types";

export const es: SiteDictionary = {
  meta: {
    home: {
      title: "SalviaBIoT | De Sensores a Decisiones · Inteligencia Ambiental",
      description:
        "Inteligencia ambiental y monitoreo de campo hecho en Colombia: estaciones modulares (TerraBit validado en campo), plataforma Savia Local-First y copiloto Mandarín.",
      path: "/",
    },
    stations: {
      title: "Estaciones Modulares (TRB · YKU · WYR · APU) | SalviaBIoT",
      description:
        "Comparativa técnica, selector de estación y fichas de TerraBit (validado en campo), Yaku, Wayra y Apu (en diseño).",
      path: "/estaciones",
    },
    intelligence: {
      title: "Inteligencia Ambiental · Savia & Mandarín | SalviaBIoT",
      description:
        "Plataforma Savia Local-First SQLite WAL con Safety Interlock y copiloto Mandarín de decisiones por gajos.",
      path: "/inteligencia",
    },
    evidence: {
      title: "Evidencia Abierta en Campo (CAMPO-001..005) | SalviaBIoT",
      description:
        `Series reales en Pereira (~1.395 m s. n. m.), ${N_CAMPANAS} despliegues continuos (${HISTORICO_TOTAL_ES} h · ${MUESTRAS_VALIDAS_TOTAL.toLocaleString("es-CO")} muestras), hallazgos forenses y descarga CSV CC BY 4.0.`,
      path: "/evidencia",
    },
    pilots: {
      title: "Pilotos, Finca Zero y Alianzas | SalviaBIoT",
      description:
        "Postúlate a Finca Zero (45–60 días en campo) o arma tu ficha técnica de piloto en 3 pasos.",
      path: "/pilotos",
    },
    docs: {
      title: "Documentación, Arquitectura y Glosario | SalviaBIoT",
      description:
        "Arquitectura del ecosistema SalviaBIoT, estándar ADR-EMP-002, glosario técnico y nota cultural andina.",
      path: "/docs",
    },
    team: {
      title: "Equipo, Trayectoria y Frontera UTP | SalviaBIoT",
      description:
        "Daniel Felipe Duque Lizarralde (Ing. Electrónica UTP), alianza Noctua Visual Lab y frontera institucional.",
      path: "/equipo",
    },
    privacy: {
      title: "Política de Privacidad y Soberanía del Dato | SalviaBIoT",
      description:
        "Tratamiento de datos personales (Ley 1581 de 2012, Colombia) y Soberanía del Dato Ambiental en SalviaBIoT.",
      path: "/privacidad",
    },
    terms: {
      title: "Términos de Uso y Licencias Abiertas | SalviaBIoT",
      description:
        "Alcance técnico, licencias abiertas (Apache-2.0, MIT, CC BY 4.0) y propiedad intelectual de SalviaBIoT.",
      path: "/terminos",
    },
  },
  brief: {
    sectionCode: "// FICHA DE PROYECTO",
    sectionTitle: "Solicitar Piloto o Alianza",
    sectionSubtitle:
      "Cuéntanos en 3 pasos cortos sobre tu finca, cuenca o proyecto: Savia arma tu ficha, genera el radicado y la envía directo a nuestro equipo.",
    steps: [
      { id: 1, short: "Territorio", title: "1. Proyecto y Territorio" },
      { id: 2, short: "Estaciones", title: "2. Estaciones y Conectividad" },
      { id: 3, short: "Contacto", title: "3. Contacto y Envío" },
    ],
    stepperAriaLabel: "Pasos de la solicitud de piloto",
    projectTypes: [
      "Agricultura Regenerativa",
      "Conservación / Páramo",
      "Investigación / Semillero",
      "Alianza Institucional",
    ],
    altitudeRanges: [
      "Cálido (< 1.000 msnm)",
      "Templado (1.000 – 1.800 msnm)",
      "Frío / Andino (1.800 – 2.800 msnm)",
      "Páramo / Alta Montaña (> 2.800 msnm)",
      "No conozco la altitud",
    ],
    domainOptions: [
      "TRB · TerraBit (Suelo)",
      "YKU · Yaku (Agua)",
      "WYR · Wayra (Aire)",
      "APU · Apu (Alta Montaña)",
      "Savia & Mandarín (IA)",
    ],
    connectivityOptions: [
      "Wi-Fi / Celular 4G",
      "Sin señal (Store & Forward)",
      "Por evaluar en campo",
    ],
    scaleOptions: [
      "1–2 nodos (Piloto)",
      "3–10 nodos",
      "+10 nodos / Red territorial",
    ],
    step1: {
      projectTypeLabel: "Tipo de proyecto",
      orgLabel: "Finca / Organización / Entidad",
      orgPlaceholder: "Ej. Finca La Palma / Reserva",
      placeLabel: "Municipio / Vereda / Departamento",
      placePlaceholder: "Municipio, vereda y departamento",
      altitudeTitle: "¿A qué altura queda tu finca?",
      altitudeHint: "Elige un rango si no sabes el dato exacto",
      exactAltitudeLabel: "Altitud aproximada (si la sabes, m s. n. m.)",
      exactAltitudePlaceholder: "Ej. 1650",
    },
    step2: {
      domainsLabel: "Estaciones y capas de interés",
      connectivityLabel: "Conectividad en sitio",
      scaleLabel: "Escala estimada",
      notesLabel: "Contexto adicional o reto principal (opcional)",
      notesPlaceholder:
        "Ej. Queremos vigilar humedad del suelo en café o aguacate en época seca y recibir alertas tempranas.",
    },
    step3: {
      nameLabel: "Nombre completo",
      namePlaceholder: "Nombre y Apellido",
      emailLabel: "Correo electrónico (para radicado Savia)",
      emailPlaceholder: "correo@ejemplo.com",
      emailInvalidMsg:
        "Revisa el formato del correo (falta `@` o dominio, ej. nombre@entidad.org) para que Savia pueda enviarte el radicado.",
      emailValidMsg:
        "Correo válido · Savia enviará confirmación y copia de tu ficha.",
      emailHintMsg:
        "Si ingresas tu correo, Savia te enviará tu radicado y copia automática.",
      phoneLabel: "WhatsApp / Teléfono (opcional)",
      phonePlaceholder: "Ej. 300 000 0000 o +57 300...",
      phoneInvalidMsg:
        "Ingresa al menos 10 dígitos (ej. 300 000 0000) para habilitar contacto directo.",
      phoneReadyPrefix: "WhatsApp listo:",
      phoneHintMsg:
        "Si es celular en Colombia (10 dígitos), agregamos +57 automáticamente.",
      privacyStrong: "Autorización de tratamiento de datos (Ley 1581 CO):",
      privacyBody:
        "Autorizo a Daniel Felipe Duque Lizarralde (SalviaBIoT) a tratar los datos registrados en este formulario únicamente para evaluar y responder esta solicitud de piloto o alianza, conforme a la",
      privacyLinkLabel: "Política de Privacidad",
      privacyPath: "/privacidad",
    },
    nav: {
      prev: "Anterior",
      next: "Siguiente",
      stepOf: "Paso {step} de 3",
      readyToSend: "Listo para enviar →",
    },
    sidebar: {
      title: "RESUMEN DE TU SOLICITUD",
      statusError: "REVISAR DATOS",
      statusReady: "LISTA PARA ENVIAR",
      statusWaiting: "EN ESPERA",
      emptyTitle:
        "Empieza seleccionando una opción o escribiendo un dato en el Paso 1.",
      emptySubtitle: "Solo aparecerán en tu ficha los campos que completes.",
      fixErrorPrefix: "Corrige el formato de",
      fixEmailField: "correo electrónico",
      fixPhoneField: "teléfono",
      fixErrorSuffix: "en el Paso 3 antes de enviar.",
      goToStep3: "Ir al Paso 3",
      returnChannelHintPrefix: "Sugerencia: agrega tu correo o WhatsApp en el",
      returnChannelStep3: "Paso 3",
      returnChannelHintSuffix: "para poder responderte y enviarte tu radicado.",
      privacyHintPrefix: "Marca la autorización de tratamiento de datos en el",
      privacyHintSuffix: "para habilitar el envío.",
      sendingLabel: "Enviando vía Savia...",
      submitLabel: "Enviar Solicitud",
      openEmailClient: "Abrir en cliente de correo",
      sendWhatsApp: "Enviar por WhatsApp",
      copiedLabel: "¡Ficha copiada al portapapeles!",
      copyLabel: "Copiar Ficha",
      fallbackDefault:
        "El envío automático está pendiente de activar; puedes copiar tu ficha o enviarla desde tu correo.",
      fallbackNetwork:
        "No se pudo conectar con el servidor de envío; copia tu ficha o usa tu cliente de correo.",
      sentWithCopy:
        "Solicitud enviada a {email}. Savia te envió confirmación con copia a {userEmail}.",
      sentNoCopy:
        "Solicitud enviada automáticamente por Savia a {email}.",
    },
    confirmation: {
      badgePrefix: "Ficha radicada",
      thanksNamed: "¡Gracias, {name}!",
      thanksAnon: "¡Gracias por escribirnos!",
      registeredLead: "Savia",
      registeredTrail: "ya registró tu territorio",
      replyWithCopyPrefix: "Enviamos copia de confirmación a",
      replyWithCopyMiddle: ". Nuestro equipo te responderá en",
      slaHighlight: "menos de 48 horas hábiles",
      replyNoCopyPrefix:
        "Tu ficha llegó a nuestro equipo técnico. Te responderemos en",
      scheduleCall: "Agendar llamada (15 min)",
      continueWhatsApp: "Continuar por WhatsApp",
      createAnother: "Crear nueva solicitud",
      hideSummary: "Ocultar resumen de mi ficha",
      showSummary: "Ver resumen de mi ficha",
      summaryTitle: "RESUMEN RADICADO",
      copiedShort: "Copiada",
      copyShort: "Copiar",
    },
    briefTextHeader: "[FICHA_PROYECTO_SALVIABIOT]",
    briefTextFooter: "— Enviada desde salviabiot.com/pilotos",
  },
  enViews: {
    home: {
      eyebrow: "Environmental Intelligence · Made in Colombia",
      titleLead: "From Sensors to",
      titleAccent: "Decisions",
      subtitle:
        "Soil, watershed, and microclimate telemetry for coffee growers, watershed stewards, and researchers. Open field evidence, Local-First analytics, and honest maturity labels.",
      ctaPilot: "Request a Pilot",
      ctaEvidence: "Explore CAMPO-004 Evidence",
      cards: [
        {
          code: "01 · HARDWARE",
          title: "Modular Stations",
          body: "TerraBit (soil & root microclimate) is Field-Validated (97.14 h, 1,144 samples). Yaku (water), Wayra (air), and Apu (LoRa hub) are in design.",
          linkLabel: "Compare stations →",
          to: "/en/stations",
          accentClass: "text-[#34D399]",
        },
        {
          code: "02 · PLATFORM",
          title: "Savia & Mandarín",
          body: "Savia organizes time-series in a Local-First SQLite platform with physical safety interlocks. Mandarín splits diagnostics into actionable slices (gajos).",
          linkLabel: "Explore Savia & Mandarín →",
          to: "/en/intelligence",
          accentClass: "text-[#FB923C]",
        },
        {
          code: "03 · OPEN DATA",
          title: "Radical Honesty",
          body: "Public Apache-2.0 firmware, CC BY 4.0 field datasets, and full disclosure of sensor findings corrected for v4.6.",
          linkLabel: "Download datasets →",
          to: "/en/evidence",
          accentClass: "text-[#7DD3FC]",
        },
      ],
    },
    stations: {
      eyebrow: "Modular Hardware",
      title: "Four Specialized Environmental Stations",
      subtitle:
        "We label every capability by its real engineering stage so partners and evaluators know exactly what is field-proven today.",
      rows: [
        {
          name: "TerraBit (TRB)",
          status: "Field-Validated (5 V / Wi-Fi)",
          domain: "Soil & Root Microclimate",
          detail:
            "2-depth relative soil moisture, DS18B20 root temperature, air T/RH, barometric pressure, edge VPD (Tetens), MicroSD + 30-reading RTC FIFO.",
        },
        {
          name: "Yaku (YKU)",
          status: "In Design",
          domain: "Watersheds & Streams",
          detail:
            "Planned water level, temperature, and stage-discharge monitoring (indicative support; does not replace lab testing).",
        },
        {
          name: "Wayra (WYR)",
          status: "In Design",
          domain: "Atmosphere & Microclimate",
          detail:
            "Planned rain gauge, radiation shield, and ambient CO₂ context (ambient CO₂ is not carbon-credit accounting).",
        },
        {
          name: "Apu (APU)",
          status: "In Design / Roadmap",
          domain: "Mountain LoRa Hub",
          detail:
            "Planned sub-GHz concentrator and cellular/satellite backhaul for off-grid mountain deployments.",
        },
      ],
    },
    evidence: {
      eyebrow: "Open Data · CC BY 4.0",
      title: "4 Field Deployments · CAMPO-001..004",
      summary: "",
      downloadCta: "Download Raw CSV (CC BY 4.0)",
      interactiveCta: "Interactive Chart & Forensic Notes (ES)",
      forensicTitle: "Forensic Transparency (v4.5 → v4.6)",
      findings: [],
    },
    pilots: {
      eyebrow: "Pilots & Partnerships",
      title: "Finca Zero & Research Collaborations",
      body: "",
      emailPrefix: "Email",
      spanishCta: "View Full Spanish Modalities",
    },
    intelligence: {
      eyebrow: "Two-Layer Architecture · Bench Prototype",
      title: "Savia & Mandarín Environmental Intelligence",
      subtitle:
        "Savia stores and audits environmental time-series in a Local-First SQLite WAL platform with physical Safety Interlock rules, while Mandarín translates complex telemetry into clear, actionable slices (gajos).",
      savia: {
        tag: "Layer 01 · Savia (Memory & Safety)",
        title: "Savia · Local-First Platform",
        bullets: [
          "• Ingests Wi-Fi/MQTT telemetry and MicroSD CSV backups into SQLite WAL.",
          "• Tracks root temperature, dual-depth soil moisture, pressure, and VPD (Tetens).",
          "• Enforces physical Safety Interlock thresholds before any irrigation recommendation.",
          "• Exports open CSV and Excel reports without vendor lock-in.",
        ],
      },
      mandarin: {
        tag: "Layer 02 · Mandarín (Field Copilot)",
        title: "Mandarín · Actionable Slices (Gajos)",
        bullets: [
          "• Splits telemetry into 4 clear slices: water balance, microclimate, node health, and action.",
          "• Translates VPD and sensor thresholds into plain language for growers and rangers.",
          "• Deterministic rules engine operational in the web simulator; hybrid LLM in local lab.",
        ],
        cta: "Open Interactive Simulator (ES)",
      },
    },
    docs: {
      eyebrow: "Technical Documentation",
      title: "Architecture, Glossary & Cultural Note",
      subtitle:
        "Core definitions for the SalviaBIoT modular hardware, Local-First software stack, and visual alliance with Noctua Visual Lab.",
      glossaryTitle: "Technical Glossary",
      glossary: [],
      culturalTitle: "Cultural Note on Andean Nomenclature",
      culturalBody: "",
    },
    team: {
      eyebrow: "Leadership & Transparency",
      title: "Team, Territory & Institutional Boundary",
      subtitle: "",
      utpTitle: "Institutional IP Boundary (UTP)",
      utpBody: "",
      noctuaTitle: "Visual Alliance · Noctua Visual Lab",
      noctuaBody: "",
    },
    privacy: {
      eyebrow: "Law 1581 of 2012 · Colombia",
      title: "Privacy Policy & Data Sovereignty",
      bindingNote: "Note: The legally binding version of this policy is the Spanish text published at",
      bindingLink: "/privacidad",
      controllerLabel: "Data Controller:",
      controllerBody: "",
      purposeLabel: "Purpose:",
      purposeBody: "",
      sovereigntyLabel: "Environmental Data Sovereignty:",
      sovereigntyBody: "",
    },
    terms: {
      eyebrow: "Terms & Licenses",
      title: "Terms of Use & Intellectual Property",
      bindingNote: "Note: The legally binding version of these terms is the Spanish text published at",
      bindingLink: "/terminos",
      scopeLabel: "Informational Scope:",
      scopeBody: "",
      licensesLabel: "Open Licenses:",
      licensesBody: "",
      trademarksLabel: "Trademarks:",
      trademarksBody: "",
    },
  },
};
