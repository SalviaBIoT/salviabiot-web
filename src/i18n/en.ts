import { FILAS_CRUDAS_TOTAL, HISTORICO_TOTAL_EN } from "../data/horasHistoricas";
import { TERRABIT_DATASET_SUMMARY } from "../data/historicalCampaigns";
import type { SiteDictionary } from "./types";

const FIELD_SAMPLES_EN = TERRABIT_DATASET_SUMMARY.fieldSamplesTotal.toLocaleString("en-US");
const CAMPO004_SAMPLES_EN = TERRABIT_DATASET_SUMMARY.campo001Samples.toLocaleString("en-US");

export const en: SiteDictionary = {
  meta: {
    home: {
      title: "SalviaBIoT | From Sensors to Decisions · Environmental Intelligence",
      description:
        "Colombian environmental monitoring and field intelligence: modular TerraBit station (field-validated), Local-First Savia platform, and Mandarin copilot.",
      path: "/en",
    },
    stations: {
      title: "Modular Stations (TerraBit · Yaku · Wayra · Apu) | SalviaBIoT",
      description:
        "Honest maturity status of SalviaBIoT modular stations: TerraBit (field-validated), Yaku, Wayra, and Apu (in design / roadmap).",
      path: "/en/stations",
    },
    intelligence: {
      title: "Environmental Intelligence · Savia & Mandarín | SalviaBIoT",
      description:
        "Two-layer Environmental Intelligence architecture: Savia (a platform that works without the cloud, with safety interlocks) and Mandarín (actionable gajos copilot).",
      path: "/en/intelligence",
    },
    evidence: {
      title: "Open Field Evidence (CAMPO-004) | SalviaBIoT",
      description:
        "97.14-hour continuous field test in Pereira, Colombia (1,144 samples, 0 I2C/1-Wire errors, 2.02% duty cycle) with CC BY 4.0 CSV download.",
      path: "/en/evidence",
    },
    pilots: {
      title: "Pilots, Finca Zero & Partnerships | SalviaBIoT",
      description:
        "Apply for a 45–60 day Finca Zero field pilot in Colombia's Coffee Region or explore institutional research partnerships.",
      path: "/en/pilots",
    },
    docs: {
      title: "Documentation, Architecture & Glossary | SalviaBIoT",
      description:
        "SalviaBIoT system architecture, ADR-EMP-002 modular naming standard, technical glossary (VPD, EMA, Savia Link), and Andean cultural note.",
      path: "/en/docs",
    },
    team: {
      title: "Team, Background & Institutional Boundary | SalviaBIoT",
      description:
        "SalviaBIoT founder Daniel Felipe Duque Lizarralde (Electronic Engineering UTP, Pereira), visual alliance with Noctua Visual Lab, and academic IP boundary.",
      path: "/en/team",
    },
    privacy: {
      title: "Privacy Policy & Data Sovereignty | SalviaBIoT",
      description:
        "Personal data processing policy (Colombia Law 1581 of 2012) and environmental Data Sovereignty principles at SalviaBIoT.",
      path: "/en/privacy",
    },
    terms: {
      title: "Terms of Use & Open Licenses | SalviaBIoT",
      description:
        "Terms of use for salviabiot.com, scope of engineering maturity labels, open-source licenses (MIT / Apache-2.0 / CC BY 4.0), and trademark notice.",
      path: "/en/terms",
    },
  },
  brief: {
    sectionCode: "// 3-STEP PROJECT BRIEF",
    sectionTitle: "Submit a Pilot or Partnership Brief",
    sectionSubtitle:
      "Tell us in 3 short steps about your farm, watershed, or project: Savia builds your brief, generates a tracking ID, and routes it to our team.",
    steps: [
      { id: 1, short: "Site", title: "1. Project & Territory" },
      { id: 2, short: "Stations", title: "2. Stations & Connectivity" },
      { id: 3, short: "Contact", title: "3. Contact & Send" },
    ],
    stepperAriaLabel: "Pilot brief steps",
    projectTypes: [
      "Regenerative Agriculture",
      "Conservation / Páramo",
      "Research / Academic Group",
      "Institutional Partnership",
    ],
    altitudeRanges: [
      "Warm (< 1,000 m a.s.l.)",
      "Temperate (1,000 – 1,800 m a.s.l.)",
      "Cold / Andean (1,800 – 2,800 m a.s.l.)",
      "Páramo / High Mountain (> 2,800 m a.s.l.)",
      "Altitude unknown",
    ],
    domainOptions: [
      "TRB · TerraBit (Soil)",
      "YKU · Yaku (Water)",
      "WYR · Wayra (Air)",
      "APU · Apu (High Mountain)",
      "Savia & Mandarín (AI)",
    ],
    connectivityOptions: [
      "Wi-Fi / 4G Cellular",
      "Off-grid (Store & Forward)",
      "To be assessed on-site",
    ],
    scaleOptions: [
      "1–2 nodes (Pilot)",
      "3–10 nodes",
      "10+ nodes / Territorial network",
    ],
    step1: {
      projectTypeLabel: "Project type",
      orgLabel: "Farm / Organization / Institution",
      orgPlaceholder: "Farm, reserve, university, or company",
      placeLabel: "Municipality / Region / Country",
      placePlaceholder: "Municipality, region, and country",
      altitudeTitle: "Thermal Zone / Estimated Altitude",
      altitudeHint: "Pick a range if you don't know the exact elevation",
      exactAltitudeLabel: "Exact altitude in meters · m a.s.l. (optional)",
      exactAltitudePlaceholder: "e.g. 1650",
    },
    step2: {
      domainsLabel: "Stations & layers of interest",
      connectivityLabel: "Site connectivity",
      scaleLabel: "Estimated scale",
      notesLabel: "Additional context or main challenge (optional)",
      notesPlaceholder:
        "e.g. Monitoring soil moisture in coffee or avocado during dry season with early alerts.",
    },
    step3: {
      nameLabel: "Full name",
      namePlaceholder: "First and Last Name",
      emailLabel: "Email address (for Savia tracking ID)",
      emailPlaceholder: "name@organization.org",
      emailInvalidMsg:
        "Please check the email format (missing `@` or domain, e.g. name@org.com) so Savia can send your tracking ID.",
      emailValidMsg:
        "Valid email · Savia will send confirmation and a copy of your brief.",
      emailHintMsg:
        "If you enter your email, Savia will send your tracking ID and an automatic copy.",
      phoneLabel: "WhatsApp / Phone (optional)",
      phonePlaceholder: "e.g. +57 300 000 0000",
      phoneInvalidMsg:
        "Enter at least 10 digits to enable direct contact.",
      phoneReadyPrefix: "WhatsApp ready:",
      phoneHintMsg:
        "For 10-digit Colombian mobile numbers, +57 is added automatically.",
      privacyStrong: "Data processing consent (Colombia Law 1581):",
      privacyBody:
        "I authorize Daniel Felipe Duque Lizarralde (SalviaBIoT) to process the information submitted in this form solely to evaluate and respond to this pilot or partnership inquiry, in accordance with the",
      privacyLinkLabel: "Privacy Policy",
      privacyPath: "/en/privacy",
    },
    nav: {
      prev: "Previous",
      next: "Next",
      stepOf: "Step {step} of 3",
      readyToSend: "Ready to send →",
    },
    sidebar: {
      title: "BRIEF SUMMARY",
      statusError: "CHECK INPUTS",
      statusReady: "READY TO SEND",
      statusWaiting: "WAITING",
      emptyTitle: "Start by picking an option or typing a detail in Step 1.",
      emptySubtitle: "Only the fields you fill in will appear in your brief.",
      fixErrorPrefix: "Fix the format of your",
      fixEmailField: "email address",
      fixPhoneField: "phone number",
      fixErrorSuffix: "in Step 3 before submitting.",
      goToStep3: "Go to Step 3",
      returnChannelHintPrefix: "Tip: add your email or WhatsApp in",
      returnChannelStep3: "Step 3",
      returnChannelHintSuffix: "so we can reply and send your tracking ID.",
      privacyHintPrefix: "Check the data processing consent in",
      privacyHintSuffix: "to enable submission.",
      sendingLabel: "Sending via Savia...",
      submitLabel: "Submit Brief",
      openEmailClient: "Open in email client",
      sendWhatsApp: "Send via WhatsApp",
      copiedLabel: "Brief copied to clipboard!",
      copyLabel: "Copy Brief",
      fallbackDefault:
        "Automatic delivery is currently unavailable; please copy your brief or email it directly.",
      fallbackNetwork:
        "Could not reach the brief server; please copy your brief or use your email client.",
      sentWithCopy:
        "Brief sent to {email}. Savia sent a confirmation copy to {userEmail}.",
      sentNoCopy: "Brief automatically delivered by Savia to {email}.",
    },
    confirmation: {
      badgePrefix: "Brief registered",
      thanksNamed: "Thank you, {name}!",
      thanksAnon: "Thank you for reaching out!",
      registeredLead: "Savia",
      registeredTrail: "has registered your territory",
      replyWithCopyPrefix: "We sent a confirmation copy to",
      replyWithCopyMiddle: ". Our team will reply within",
      slaHighlight: "48 business hours",
      replyNoCopyPrefix:
        "Your brief reached our engineering team. We will reply within",
      scheduleCall: "Schedule 15-min call",
      continueWhatsApp: "Continue on WhatsApp",
      createAnother: "Create another brief",
      hideSummary: "Hide brief summary",
      showSummary: "View brief summary",
      summaryTitle: "REGISTERED SUMMARY",
      copiedShort: "Copied",
      copyShort: "Copy",
    },
    briefTextHeader: "[SALVIABIOT_PILOT_BRIEF_EN]",
    briefTextFooter: "— Sent from salviabiot.com/en/pilots",
  },
  enViews: {
    home: {
      eyebrow: "Environmental Intelligence · Made in Colombia",
      titleLead: "From Sensors to",
      titleAccent: "Decisions",
      subtitle:
        "Soil and air readings for farmers, conservation teams, and researchers in Colombia: coffee, gardens, reserves, or páramo. Open field evidence, analytics that work without the cloud, and honest maturity labels.",
      ctaPilot: "Request a Pilot",
      ctaEvidence: "Explore CAMPO-004 Evidence",
      cards: [
        {
          code: "01 · HARDWARE",
          title: "Modular Stations",
          body: `TerraBit (soil & root microclimate) is Field-Validated (${HISTORICO_TOTAL_EN} h, ${FIELD_SAMPLES_EN} samples across ${TERRABIT_DATASET_SUMMARY.fieldDeploymentsCount} deployments). Yaku (water), Wayra (air), and Apu (LoRa hub) are in design.`,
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
      summary: `TerraBit accumulated ${FIELD_SAMPLES_EN} valid field samples (${FILAS_CRUDAS_TOTAL.toLocaleString("en-US")} raw CSV rows, excluding 2 cold-start bench rows) across ${TERRABIT_DATASET_SUMMARY.fieldDeploymentsCount} deployments (${HISTORICO_TOTAL_EN} net hours from May to Dec 2026; CAMPO-005 is still running). In its flagship forensic run (CAMPO-004, Nov 2026), TRB-MYU-KTR-001 v4.5 ran for 97.14 net hours (97.54 h total window) in Pereira, Colombia (~1,395 m a.s.l.) on 5 V supply with a ~306.18 s cycle (300 s deep sleep + 6.18 s active), achieving ${CAMPO004_SAMPLES_EN} valid samples (1,146 CSV rows; 1,144/1,148 expected cycles = 99.65%, published as 99.6%), 0 bus errors. Note: 43.6% of Soil A (500/1,146) and 32.9% of Soil B (377/1,146) hit 100% saturation—so CAMPO-004 validates firmware, power, and I2C/1-Wire stability rather than calibrated soil moisture.`,
      downloadCta: "Download Raw CSV (CC BY 4.0)",
      interactiveCta: "Interactive Chart & Forensic Notes (ES)",
      forensicTitle: "Forensic Transparency (v4.5 → v4.6)",
      findings: [
        {
          label: "Soil Probe A:",
          detail:
            "Exhibited 23 bimodal steps due to condensation on unsealed JST connectors; addressed with epoxy potting + 16-sample median filter in v4.6.",
        },
        {
          label: "Solar Enclosure Heating:",
          detail:
            "Daily 10:35 AM radiation spike identified; Stevenson radiation shield added for v4.6.",
        },
        {
          label: "Next Milestone (CAMPO-006):",
          detail:
            "1,000-hour run with commercial reference sensor, gravimetric soil calibration, and measured power budget.",
        },
      ],
    },
    pilots: {
      eyebrow: "Pilots & Partnerships",
      title: "Finca Zero & Research Collaborations",
      body: "Our first cohort (Finca Zero) offers a 45–60 day (1,000-hour target) validation pilot in Colombia's Coffee Region for sites with 5 V power / Wi-Fi or local SD collection. Landowners retain full ownership of their environmental time-series.",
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
      glossary: [
        {
          term: "INTI (INT)",
          origin: "Quechua: sun",
          meaning:
            "Autonomous solar + MPPT + battery profile (in design; CAMPO-001..004 ran on 5 V).",
        },
        {
          term: "MAYU (MYU)",
          origin: "Quechua: river",
          meaning:
            "Continuous regulated 5 V AC/DC power profile (field-validated for 97.14 h in CAMPO-004).",
        },
        {
          term: "CHASKI (CHK)",
          origin: "Quechua: messenger",
          meaning:
            "Sub-GHz LoRa / ESP-NOW local radio link between satellite nodes and Apu hub (roadmap).",
        },
        {
          term: "KUNTUR (KTR)",
          origin: "Quechua: condor",
          meaning:
            "Uplink profile via Wi-Fi + MQTT (validated) with MicroSD backup; LTE-M/satellite in development.",
        },
        {
          term: "VPD",
          origin: "Psychrometrics (kPa)",
          meaning:
            "Vapor Pressure Deficit (Tetens equation) computed at the edge to gauge plant transpiration demand.",
        },
        {
          term: "ADR-EMP-002",
          origin: "Architecture Standard",
          meaning:
            "Modular node naming convention: [DOMAIN]-[ENERGY]-[MESSENGER]-[ID].",
        },
      ],
      culturalTitle: "Cultural Note on Andean Nomenclature",
      culturalBody:
        "Although SalviaBIoT is built in Colombia's Coffee Region, family names such as Yaku, Wayra, Inti, Mayu, Chaski, Kuntur, and Apu are Quechua words honoring the Andes mountains and their vital elements. Whenever we collaborate with Indigenous communities, we consult local pertinence respectfully.",
    },
    team: {
      eyebrow: "Leadership & Transparency",
      title: "Team, Territory & Institutional Boundary",
      subtitle:
        "SalviaBIoT is founded and led by Daniel Felipe Duque Lizarralde (Electronic Engineering student at Universidad Tecnológica de Pereira — UTP, Colombia), combining embedded telemetry, Local-First software, and field documentation.",
      utpTitle: "Institutional IP Boundary (UTP)",
      utpBody:
        "SalviaBIoT is an independent engineering venture. Research participation in UTP academic groups (Semilleros Kilby and MUCEM) is kept strictly separated from SalviaBIoT's commercial and open-source deliverables unless governed by a formal institutional agreement.",
      noctuaTitle: "Visual Alliance · Noctua Visual Lab",
      noctuaBody:
        "Field photography, RAW drone mapping, GIS overlays, and scientific visual storytelling are produced in symbiosis with Noctua Visual Lab.",
    },
    privacy: {
      eyebrow: "Law 1581 of 2012 · Colombia",
      title: "Privacy Policy & Data Sovereignty",
      bindingNote:
        "Note: The legally binding version of this policy is the Spanish text published at",
      bindingLink: "/privacidad",
      controllerLabel: "Data Controller:",
      controllerBody:
        "SalviaBIoT (Daniel Felipe Duque Lizarralde, Pereira, Risaralda, Colombia · contacto@salviabiot.com).",
      purposeLabel: "Purpose:",
      purposeBody:
        "Contact details submitted via the pilot brief are used solely to evaluate technical feasibility, schedule field diagnostics, and respond to partnership inquiries.",
      sovereigntyLabel: "Environmental Data Sovereignty:",
      sovereigntyBody:
        "Landowners and partner institutions retain full ownership of their site's environmental time-series and can request CSV export or deletion at any time.",
    },
    terms: {
      eyebrow: "Terms & Licenses",
      title: "Terms of Use & Intellectual Property",
      bindingNote:
        "Note: The legally binding version of these terms is the Spanish text published at",
      bindingLink: "/terminos",
      scopeLabel: "Informational Scope:",
      scopeBody:
        "Telemetry metrics, VPD calculations, and simulator outputs are decision-support tools and do not replace certified agronomic or laboratory testing.",
      licensesLabel: "Open Licenses:",
      licensesBody:
        "TRB-MYU-KTR-001 station firmware & SalviaBIoT_Core are licensed under Apache-2.0; web portal source code (salviabiot-web) under MIT; open field datasets (CAMPO-001..004) under CC BY 4.0; and SalviaBIoT_Platform remains proprietary with all rights reserved.",
      trademarksLabel: "Trademarks:",
      trademarksBody:
        "The SalviaBIoT name, wordmarks, station badges, and Savia / Mandarín characters remain proprietary brand assets.",
    },
  },
};
