import { ArrowRight, CheckCircle2, Cpu, Database, Download, Mail, Send, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { CAMPO_001_META } from "../../data/campo001Telemetry";
import { SITE_CONFIG } from "../../data/ecosystem";
import { usePageMeta } from "../../hooks/usePageMeta";
import { EnBriefBuilderSection } from "../../components/sections/EnBriefBuilderSection";

export function EnHomePage() {
  usePageMeta({
    title: "SalviaBIoT | From Sensors to Decisions · Environmental Intelligence",
    description:
      "Colombian environmental monitoring and field intelligence: modular TerraBit station (field-validated), Local-First Savia platform, and Mandarin copilot.",
    path: "/en",
  });

  return (
    <div id="contenido-principal" tabIndex={-1} className="mx-auto max-w-6xl space-y-10 px-4 py-10 outline-none sm:px-6">
      <header className="keep-dark rounded-3xl border border-[#10B981]/35 bg-[#0B1117] p-8 sm:p-12">
        <p className="font-mono text-xs font-bold tracking-[0.16em] text-[#34D399] uppercase">
          Environmental Intelligence · Made in Colombia
        </p>
        <h1 className="font-display mt-3 text-4xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-5xl">
          From Sensors to <span className="brand-title-accent">Decisions</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
          Soil, watershed, and microclimate telemetry for coffee growers,
          watershed stewards, and researchers. Open field evidence, Local-First
          analytics, and honest maturity labels.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            to="/en/pilots"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#10B981] px-6 py-3 font-display text-sm font-bold text-[#04130D] transition-colors hover:bg-[#34D399]"
          >
            <span>Request a Pilot</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/en/evidence"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 bg-[#111922] px-6 py-3 font-display text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#34D399]"
          >
            <Database className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
            <span>Explore CAMPO-004 Evidence</span>
          </Link>
        </div>
      </header>

      <section className="grid gap-5 md:grid-cols-3">
        <article className="rounded-2xl border border-white/[0.08] bg-[#111922]/90 p-6">
          <span className="font-mono text-xs font-bold text-[#34D399]">01 · HARDWARE</span>
          <h2 className="mt-2 font-display text-xl font-bold text-[#F8FAFC]">
            Modular Stations
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
            <strong>TerraBit</strong> (soil &amp; root microclimate) is{" "}
            <strong className="text-[#34D399]">Field-Validated</strong> (97.14 h,
            1,144 samples). <strong>Yaku</strong> (water), <strong>Wayra</strong>{" "}
            (air), and <strong>Apu</strong> (LoRa hub) are in design.
          </p>
          <Link to="/en/stations" className="mt-4 inline-flex font-mono text-xs font-bold text-[#34D399] underline">
            Compare stations &rarr;
          </Link>
        </article>

        <article className="rounded-2xl border border-white/[0.08] bg-[#111922]/90 p-6">
          <span className="font-mono text-xs font-bold text-[#FACC15]">02 · PLATFORM</span>
          <h2 className="mt-2 font-display text-xl font-bold text-[#F8FAFC]">
            Savia &amp; Mandarín
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
            <strong>Savia</strong> organizes time-series in a Local-First SQLite
            platform with physical safety interlocks. <strong>Mandarín</strong>{" "}
            splits diagnostics into actionable slices (gajos).
          </p>
          <Link
            to="/en/intelligence"
            className="mt-4 inline-flex min-h-[44px] items-center font-mono text-xs font-bold text-[#FB923C] underline"
          >
            Explore Savia &amp; Mandarín &rarr;
          </Link>
        </article>

        <article className="rounded-2xl border border-white/[0.08] bg-[#111922]/90 p-6">
          <span className="font-mono text-xs font-bold text-[#38BDF8]">03 · OPEN DATA</span>
          <h2 className="mt-2 font-display text-xl font-bold text-[#F8FAFC]">
            Radical Honesty
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
            Public Apache-2.0 firmware, CC BY 4.0 field datasets, and full
            disclosure of sensor findings corrected for v4.6.
          </p>
          <Link to="/en/evidence" className="mt-4 inline-flex font-mono text-xs font-bold text-[#7DD3FC] underline">
            Download datasets &rarr;
          </Link>
        </article>
      </section>
    </div>
  );
}

export function EnStationsPage() {
  usePageMeta({
    title: "Modular Stations (TerraBit · Yaku · Wayra · Apu) | SalviaBIoT",
    description:
      "Honest maturity status of SalviaBIoT modular stations: TerraBit (field-validated), Yaku, Wayra, and Apu (in design / roadmap).",
    path: "/en/stations",
  });

  const rows = [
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
  ];

  return (
    <div id="contenido-principal" tabIndex={-1} className="mx-auto max-w-5xl space-y-8 px-4 py-10 outline-none sm:px-6">
      <header className="rounded-3xl border border-[#AD703B]/35 bg-[#111922]/90 p-6 sm:p-8">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#D4955E] uppercase">
          <Cpu className="h-4 w-4" aria-hidden="true" />
          <span>Modular Hardware</span>
        </span>
        <h1 className="font-display mt-2 text-3xl font-extrabold text-[#F8FAFC] sm:text-4xl">
          Four Specialized Environmental Stations
        </h1>
        <p className="mt-2 text-sm text-[#CBD5E1]">
          We label every capability by its real engineering stage so partners
          and evaluators know exactly what is field-proven today.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {rows.map((r) => (
          <article key={r.name} className="rounded-2xl border border-white/[0.08] bg-[#111922]/90 p-6">
            <span className="font-mono text-xs font-bold text-[#34D399] uppercase">
              {r.status}
            </span>
            <h2 className="mt-2 font-display text-xl font-bold text-[#F8FAFC]">
              {r.name}
            </h2>
            <p className="font-mono text-xs text-[#94A3B8]">{r.domain}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
              {r.detail}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function EnEvidencePage() {
  usePageMeta({
    title: "Open Field Evidence (CAMPO-004) | SalviaBIoT",
    description:
      "97.14-hour continuous field test in Pereira, Colombia (1,144 samples, 0 I2C/1-Wire errors, 2.02% duty cycle) with CC BY 4.0 CSV download.",
    path: "/en/evidence",
  });

  return (
    <div id="contenido-principal" tabIndex={-1} className="mx-auto max-w-5xl space-y-8 px-4 py-10 outline-none sm:px-6">
      <header className="rounded-3xl border border-[#10B981]/35 bg-[#111922]/90 p-6 sm:p-8">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#34D399] uppercase">
          <Database className="h-4 w-4" aria-hidden="true" />
          <span>Open Data · CC BY 4.0</span>
        </span>
        <h1 className="font-display mt-2 text-3xl font-extrabold text-[#F8FAFC] sm:text-4xl">
          4 Field Deployments · CAMPO-001..004
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
          TerraBit accumulated 3,273 valid field samples (3,275 raw CSV rows,
          excluding 2 cold-start bench rows) across 4 deployments (532.33 net
          hours from May to Nov 2026). In its flagship forensic run (CAMPO-004,
          Nov 2026), TerraBit INTI v4.5 ran for 97.14 net hours (97.54 h total
          window) in Pereira, Colombia (~1,395 m a.s.l.) on 5 V supply with a
          ~306.18 s cycle (300 s deep sleep + 6.18 s active), achieving 1,144
          valid samples (1,146 CSV rows; 1,144/1,147 expected cycles ≈ 99.6%),
          0 bus errors. Note: 43.6% of Soil A (500/1,146) and 32.9% of Soil B
          (377/1,146) hit 100% saturation—so CAMPO-004 validates firmware,
          power, and I2C/1-Wire stability rather than calibrated soil moisture.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={CAMPO_001_META.csvUrl}
            download
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#10B981] px-5 py-2.5 font-mono text-xs font-bold text-[#04130D] hover:bg-[#34D399]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Raw CSV (CC BY 4.0)</span>
          </a>
          <Link
            to="/evidencia"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#0B1117] px-4 py-2.5 font-mono text-xs text-[#F8FAFC]"
          >
            <span>Interactive Chart &amp; Forensic Notes (ES)</span>
          </Link>
        </div>
      </header>

      <section className="rounded-3xl border border-white/[0.08] bg-[#111922]/90 p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
          Forensic Transparency (v4.5 → v4.6)
        </h2>
        <ul className="mt-4 space-y-3 text-sm text-[#CBD5E1]">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" aria-hidden="true" />
            <span>
              <strong>Soil Probe A:</strong> Exhibited 23 bimodal steps due to
              condensation on unsealed JST connectors; addressed with epoxy
              potting + 16-sample median filter in v4.6.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" aria-hidden="true" />
            <span>
              <strong>Solar Enclosure Heating:</strong> Daily 10:35 AM radiation
              spike identified; Stevenson radiation shield added for v4.6.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" aria-hidden="true" />
            <span>
              <strong>Next Milestone (CAMPO-005):</strong> 1,000-hour run with
              commercial reference sensor, gravimetric soil calibration, and
              measured power budget.
            </span>
          </li>
        </ul>
      </section>
    </div>
  );
}

export function EnPilotsPage() {
  usePageMeta({
    title: "Pilots, Finca Zero & Partnerships | SalviaBIoT",
    description:
      "Apply for a 45–60 day Finca Zero field pilot in Colombia's Coffee Region or explore institutional research partnerships.",
    path: "/en/pilots",
  });

  return (
    <div id="contenido-principal" tabIndex={-1} className="mx-auto max-w-4xl space-y-8 px-4 py-10 outline-none sm:px-6">
      <header className="rounded-3xl border border-[#10B981]/35 bg-[#111922]/90 p-6 sm:p-8">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#34D399] uppercase">
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Pilots &amp; Partnerships</span>
        </span>
        <h1 className="font-display mt-2 text-3xl font-extrabold text-[#F8FAFC] sm:text-4xl">
          Finca Zero &amp; Research Collaborations
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
          Our first cohort (<strong className="text-[#F8FAFC]">Finca Zero</strong>)
          offers a 45–60 day (1,000-hour target) validation pilot in Colombia&apos;s
          Coffee Region for sites with 5 V power / Wi-Fi or local SD collection.
          Landowners retain full ownership of their environmental time-series.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${SITE_CONFIG.emails.partnerships}?subject=${encodeURIComponent("[SalviaBIoT] Pilot / Partnership Inquiry")}`}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#10B981] px-5 py-3 font-mono text-xs font-bold text-[#04130D] hover:bg-[#34D399]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email {SITE_CONFIG.emails.partnerships}</span>
          </a>
          <Link
            to="/pilotos"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/15 bg-[#0B1117] px-5 py-3 font-mono text-xs font-semibold text-[#F8FAFC]"
          >
            <Sparkles className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
            <span>View Full Spanish Modalities</span>
          </Link>
        </div>
      </header>

      <EnBriefBuilderSection />
    </div>
  );
}

export function EnIntelligencePage() {
  usePageMeta({
    title: "Environmental Intelligence · Savia & Mandarín | SalviaBIoT",
    description:
      "Two-layer Environmental Intelligence architecture: Savia (Local-First SQLite platform with Safety Interlock) and Mandarín (actionable gajos copilot).",
    path: "/en/intelligence",
  });

  return (
    <div id="contenido-principal" tabIndex={-1} className="mx-auto max-w-5xl space-y-8 px-4 py-10 outline-none sm:px-6">
      <header className="rounded-3xl border border-[#10B981]/35 bg-[#111922]/90 p-6 sm:p-8">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#34D399] uppercase">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>Two-Layer Architecture · Bench Prototype</span>
        </span>
        <h1 className="font-display mt-2 text-3xl font-extrabold text-[#F8FAFC] sm:text-4xl">
          Savia &amp; Mandarín Environmental Intelligence
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
          Savia stores and audits environmental time-series in a Local-First SQLite
          WAL platform with physical <strong>Safety Interlock</strong> rules, while
          Mandarín translates complex telemetry into clear, actionable slices (gajos).
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-[#10B981]/35 bg-[#111922]/90 p-6">
          <span className="font-mono text-xs font-bold text-[#34D399] uppercase">
            Layer 01 · Savia (Memory &amp; Safety)
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC]">
            Savia · Local-First Platform
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
            <li>• Ingests Wi-Fi/MQTT telemetry and MicroSD CSV backups into SQLite WAL.</li>
            <li>• Tracks root temperature, dual-depth soil moisture, pressure, and VPD (Tetens).</li>
            <li>• Enforces physical Safety Interlock thresholds before any irrigation recommendation.</li>
            <li>• Exports open CSV and Excel reports without vendor lock-in.</li>
          </ul>
        </article>

        <article className="rounded-2xl border border-[#F97316]/35 bg-[#111922]/90 p-6">
          <span className="font-mono text-xs font-bold text-[#FB923C] uppercase">
            Layer 02 · Mandarín (Field Copilot)
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC]">
            Mandarín · Actionable Slices (Gajos)
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
            <li>• Splits telemetry into 4 clear slices: water balance, microclimate, node health, and action.</li>
            <li>• Translates VPD and sensor thresholds into plain language for growers and rangers.</li>
            <li>• Deterministic rules engine operational in the web simulator; hybrid LLM in local lab.</li>
          </ul>
          <Link
            to="/simulador"
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F97316] px-4 py-2 font-mono text-xs font-bold text-[#0B1117] transition-colors hover:bg-[#FB923C]"
          >
            <span>Open Interactive Simulator (ES)</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </article>
      </div>
    </div>
  );
}

export function EnDocsPage() {
  usePageMeta({
    title: "Documentation, Architecture & Glossary | SalviaBIoT",
    description:
      "SalviaBIoT system architecture, ADR-EMP-002 modular naming standard, technical glossary (VPD, EMA, Savia Link), and Andean cultural note.",
    path: "/en/docs",
  });

  const glossary = [
    { term: "INTI (INT)", origin: "Quechua: sun", meaning: "Autonomous solar + MPPT + battery profile (in design; CAMPO-001..004 ran on 5 V)." },
    { term: "MAYU (MYU)", origin: "Quechua: river", meaning: "Continuous regulated 5 V AC/DC power profile (field-validated for 97.14 h in CAMPO-004)." },
    { term: "CHASKI (CHK)", origin: "Quechua: messenger", meaning: "Sub-GHz LoRa / ESP-NOW local radio link between satellite nodes and Apu hub (roadmap)." },
    { term: "KUNTUR (KTR)", origin: "Quechua: condor", meaning: "Uplink profile via Wi-Fi + MQTT (validated) with MicroSD backup; LTE-M/satellite in development." },
    { term: "VPD", origin: "Psychrometrics (kPa)", meaning: "Vapor Pressure Deficit (Tetens equation) computed at the edge to gauge plant transpiration demand." },
    { term: "ADR-EMP-002", origin: "Architecture Standard", meaning: "Modular node naming convention: [DOMAIN]-[ENERGY]-[MESSENGER]-[ID]." },
  ];

  return (
    <div id="contenido-principal" tabIndex={-1} className="mx-auto max-w-5xl space-y-8 px-4 py-10 outline-none sm:px-6">
      <header className="rounded-3xl border border-[#FACC15]/30 bg-[#111922]/90 p-6 sm:p-8">
        <span className="font-mono text-xs font-bold text-[#FACC15] uppercase">
          Technical Documentation
        </span>
        <h1 className="font-display mt-2 text-3xl font-extrabold text-[#F8FAFC] sm:text-4xl">
          Architecture, Glossary &amp; Cultural Note
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
          Core definitions for the SalviaBIoT modular hardware, Local-First software stack,
          and visual alliance with Noctua Visual Lab.
        </p>
      </header>

      <section className="rounded-3xl border border-white/[0.08] bg-[#111922]/90 p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
          Technical Glossary
        </h2>
        <dl className="mt-5 grid gap-4 sm:grid-cols-2">
          {glossary.map((item) => (
            <div key={item.term} className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 p-4">
              <dt className="flex items-center justify-between font-mono text-sm font-bold text-[#F8FAFC]">
                <span>{item.term}</span>
                <span className="text-xs font-normal text-[#94A3B8]">{item.origin}</span>
              </dt>
              <dd className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">{item.meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="rounded-3xl border border-[#10B981]/30 bg-[#111922]/90 p-6">
        <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
          Cultural Note on Andean Nomenclature
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
          Although SalviaBIoT is built in Colombia&apos;s Coffee Region, family names such as Yaku,
          Wayra, Inti, Mayu, Chaski, Kuntur, and Apu are Quechua words honoring the Andes mountains
          and their vital elements. Whenever we collaborate with Indigenous communities, we consult
          local pertinence respectfully.
        </p>
      </section>
    </div>
  );
}

export function EnTeamPage() {
  usePageMeta({
    title: "Team, Background & Institutional Boundary | SalviaBIoT",
    description:
      "SalviaBIoT founder Daniel Felipe Duque Lizarralde (Electronic Engineering UTP, Pereira), visual alliance with Noctua Visual Lab, and academic IP boundary.",
    path: "/en/team",
  });

  return (
    <div id="contenido-principal" tabIndex={-1} className="mx-auto max-w-5xl space-y-8 px-4 py-10 outline-none sm:px-6">
      <header className="rounded-3xl border border-[#10B981]/35 bg-[#111922]/90 p-6 sm:p-8">
        <span className="font-mono text-xs font-bold text-[#34D399] uppercase">
          Leadership &amp; Transparency
        </span>
        <h1 className="font-display mt-2 text-3xl font-extrabold text-[#F8FAFC] sm:text-4xl">
          Team, Territory &amp; Institutional Boundary
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
          SalviaBIoT is founded and led by <strong className="text-[#F8FAFC]">Daniel Felipe Duque Lizarralde</strong>{" "}
          (Electronic Engineering student at Universidad Tecnológica de Pereira — UTP, Colombia),
          combining embedded telemetry, Local-First software, and field documentation.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-white/[0.08] bg-[#111922]/90 p-6">
          <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
            Institutional IP Boundary (UTP)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
            SalviaBIoT is an independent engineering venture. Research participation in UTP
            academic groups (Semilleros Kilby and MUCEM) is kept strictly separated from
            SalviaBIoT&apos;s commercial and open-source deliverables unless governed by a formal
            institutional agreement.
          </p>
        </section>

        <section className="rounded-2xl border border-[#FACC15]/30 bg-[#111922]/90 p-6">
          <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
            Visual Alliance · Noctua Visual Lab
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
            Field photography, RAW drone mapping, GIS overlays, and scientific visual
            storytelling are produced in symbiosis with{" "}
            <strong className="text-[#FACC15]">Noctua Visual Lab</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}

export function EnPrivacyPage() {
  usePageMeta({
    title: "Privacy Policy & Data Sovereignty | SalviaBIoT",
    description:
      "Personal data processing policy (Colombia Law 1581 of 2012) and environmental Data Sovereignty principles at SalviaBIoT.",
    path: "/en/privacy",
  });

  return (
    <div id="contenido-principal" tabIndex={-1} className="mx-auto max-w-4xl space-y-6 px-4 py-10 outline-none sm:px-6">
      <header className="rounded-3xl border border-[#10B981]/35 bg-[#111922]/90 p-6 sm:p-8">
        <span className="font-mono text-xs font-bold text-[#34D399] uppercase">
          Law 1581 of 2012 · Colombia
        </span>
        <h1 className="font-display mt-2 text-3xl font-extrabold text-[#F8FAFC]">
          Privacy Policy &amp; Data Sovereignty
        </h1>
        <p className="mt-2 text-xs text-[#94A3B8]">
          Note: The legally binding version of this policy is the Spanish text published at{" "}
          <Link to="/privacidad" className="text-[#34D399] underline">/privacidad</Link>.
        </p>
      </header>

      <section className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#111922]/90 p-6 text-sm leading-relaxed text-[#CBD5E1]">
        <p>
          <strong>Data Controller:</strong> SalviaBIoT (Daniel Felipe Duque Lizarralde, Pereira,
          Risaralda, Colombia · <a href="mailto:contacto@salviabiot.com" className="text-[#34D399] underline">contacto@salviabiot.com</a>).
        </p>
        <p>
          <strong>Purpose:</strong> Contact details submitted via the pilot brief are used solely to
          evaluate technical feasibility, schedule field diagnostics, and respond to partnership inquiries.
        </p>
        <p>
          <strong>Environmental Data Sovereignty:</strong> Landowners and partner institutions retain
          full ownership of their site&apos;s environmental time-series and can request CSV export or
          deletion at any time.
        </p>
      </section>
    </div>
  );
}

export function EnTermsPage() {
  usePageMeta({
    title: "Terms of Use & Open Licenses | SalviaBIoT",
    description:
      "Terms of use for salviabiot.com, scope of engineering maturity labels, open-source licenses (MIT / Apache-2.0 / CC BY 4.0), and trademark notice.",
    path: "/en/terms",
  });

  return (
    <div id="contenido-principal" tabIndex={-1} className="mx-auto max-w-4xl space-y-6 px-4 py-10 outline-none sm:px-6">
      <header className="rounded-3xl border border-[#38BDF8]/35 bg-[#111922]/90 p-6 sm:p-8">
        <span className="font-mono text-xs font-bold text-[#7DD3FC] uppercase">
          Terms &amp; Licenses
        </span>
        <h1 className="font-display mt-2 text-3xl font-extrabold text-[#F8FAFC]">
          Terms of Use &amp; Intellectual Property
        </h1>
        <p className="mt-2 text-xs text-[#94A3B8]">
          Note: The legally binding version of these terms is the Spanish text published at{" "}
          <Link to="/terminos" className="text-[#34D399] underline">/terminos</Link>.
        </p>
      </header>

      <section className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#111922]/90 p-6 text-sm leading-relaxed text-[#CBD5E1]">
        <p>
          <strong>Informational Scope:</strong> Telemetry metrics, VPD calculations, and simulator
          outputs are decision-support tools and do not replace certified agronomic or laboratory testing.
        </p>
        <p>
          <strong>Open Licenses:</strong> TerraBit Nodo INTI &amp; SalviaBIoT_Core firmware are
          licensed under <strong>Apache-2.0</strong>; web portal source code (<code>salviabiot-web</code>)
          under <strong>MIT</strong>; open field datasets (<code>CAMPO-001..004</code>) under{" "}
          <strong>CC BY 4.0</strong>; and <code>SalviaBIoT_Platform</code> remains proprietary with
          all rights reserved.
        </p>
        <p>
          <strong>Trademarks:</strong> The SalviaBIoT name, wordmarks, station badges, and Savia /
          Mandarín characters remain proprietary brand assets.
        </p>
      </section>
    </div>
  );
}
