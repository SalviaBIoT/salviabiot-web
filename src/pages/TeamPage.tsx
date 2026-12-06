import {
  ArrowRight,
  Cpu,
  ExternalLink,
  GraduationCap,
  Mail,
  Mountain,
  ShieldCheck,
  User,
} from "lucide-react";
import { Link } from "react-router-dom";
import { SocialBrandIcon, type SocialId } from "../components/common/SocialBrandIcon";
import { SITE_CONFIG } from "../data/ecosystem";
import { usePageMeta } from "../hooks/usePageMeta";
import { useSiteTheme } from "../hooks/useSiteTheme";
import { useI18n } from "../i18n/useI18n";

const FOUNDER_SOCIALS: ReadonlyArray<{
  id: SocialId;
  label: string;
  handle: string;
  url: string;
  brandHex: string;
  brandBrightHex: string;
}> = [
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "felipeduque-biot",
    url: "https://www.linkedin.com/in/felipeduque-biot/",
    brandHex: "#0A66C2",
    brandBrightHex: "#38BDF8",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@danieldu.que",
    url: "https://www.instagram.com/danieldu.que/",
    brandHex: "#E4405F",
    brandBrightHex: "#F472B6",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "@dfelipeduquel",
    url: "https://github.com/dfelipeduquel",
    brandHex: "#94A3B8",
    brandBrightHex: "#F8FAFC",
  },
  {
    id: "facebook",
    label: "Facebook",
    handle: "Daniel Duque",
    url: "https://www.facebook.com/profile.php?id=100036846699518",
    brandHex: "#1877F2",
    brandBrightHex: "#60A5FA",
  },
];

export function TeamPage() {
  const theme = useSiteTheme();
  const { isEn, t } = useI18n();
  usePageMeta(t.meta.team);

  if (isEn) {
    const tm = t.enViews.team;
    return (
      <div
        id="contenido-principal"
        tabIndex={-1}
        className="mx-auto max-w-5xl space-y-8 px-4 py-10 outline-none sm:px-6"
      >
        <header className="rounded-3xl border border-[#10B981]/35 bg-[#111922]/90 p-6 sm:p-8">
          <span className="font-mono text-xs font-bold text-[#34D399] uppercase">
            {tm.eyebrow}
          </span>
          <h1 className="font-display mt-2 text-3xl font-extrabold text-[#F8FAFC] sm:text-4xl">
            {tm.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
            {tm.subtitle}
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-white/[0.08] bg-[#111922]/90 p-6">
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              {tm.utpTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
              {tm.utpBody}
            </p>
          </section>

          <section className="rounded-2xl border border-[#FACC15]/30 bg-[#111922]/90 p-6">
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              {tm.noctuaTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
              {tm.noctuaBody}
            </p>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div
      className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12"
    >
      <header className="rounded-3xl border border-[#10B981]/30 bg-gradient-to-br from-[#111922]/95 via-[#101C22]/95 to-[#111922]/95 p-6 sm:p-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/40 bg-[#10B981]/12 px-3.5 py-1 font-mono text-xs font-bold tracking-[0.14em] text-[#34D399] uppercase">
          <User className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Equipo, Cultura &amp; Trayectoria</span>
        </span>
        <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Construimos inteligencia ambiental desde el territorio
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
          SalviaBIoT une electrónica de campo, cognición ambiental y narrativa
          territorial. Hoy lidera su arquitectura fundacional Daniel Felipe
          Duque Lizarralde y abrimos camino hacia un equipo multidisciplinario de
          hardware embebido, ecología aplicada y diseño de campo en Colombia.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#AD703B]/35 bg-[#0B1117]/80 px-4 py-3">
            <span className="block font-mono text-xs font-bold text-[#D4955E] uppercase">
              01 · Hardware de Campo
            </span>
            <span className="mt-0.5 block text-xs text-[#CBD5E1]">
              Nodos autónomos, sensórica de suelo y telemetría resiliente.
            </span>
          </div>
          <div className="rounded-2xl border border-[#10B981]/35 bg-[#0B1117]/80 px-4 py-3">
            <span className="block font-mono text-xs font-bold text-[#34D399] uppercase">
              02 · Datos &amp; Criterio
            </span>
            <span className="mt-0.5 block text-xs text-[#CBD5E1]">
              Series auditables Local-First e interpretación agronómica clara.
            </span>
          </div>
          <div className="rounded-2xl border border-[#FACC15]/35 bg-[#0B1117]/80 px-4 py-3">
            <span className="block font-mono text-xs font-bold text-[#FACC15] uppercase">
              03 · Territorio &amp; Cultura
            </span>
            <span className="mt-0.5 block text-xs text-[#CBD5E1]">
              Documentación visual, conservación altoandina y tejido regional.
            </span>
          </div>
        </div>
      </header>

      {/* Perfil principal del Fundador con marco Solarpunk y trayectoria visual/cultural */}
      <section className="rounded-3xl border border-white/[0.1] bg-[#111922]/95 p-6 sm:p-8">
        <div className="grid gap-6 md:grid-cols-12 md:grid-rows-[auto_1fr] md:items-start md:gap-x-8 md:gap-y-4">
          {/* 1. Marco Solarpunk de fotografía oficial */}
          <div className="md:col-span-4 md:col-start-1 md:row-start-1">
            <div className="relative rounded-2xl bg-gradient-to-br from-[#10B981]/80 via-[#FACC15]/55 to-[#AD703B]/80 p-[2px] shadow-[0_0_32px_rgba(16,185,129,0.18)]">
              <div className="relative overflow-hidden rounded-[14px] bg-[#0B1117]">
                <img
                  src="/brand/daniel-duque.jpg"
                  alt="Daniel Felipe Duque Lizarralde en alta montaña"
                  width={640}
                  height={800}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                {/* Esquinas HUD Solarpunk */}
                <span
                  className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t-2 border-l-2 border-[#34D399]"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t-2 border-r-2 border-[#FACC15]"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b-2 border-l-2 border-[#AD703B]"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute right-2.5 bottom-2.5 h-3.5 w-3.5 border-r-2 border-b-2 border-[#34D399]"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          {/* 2. Narrativa y perfil técnico (aparece justo después de la foto en móvil) */}
          <div className="md:col-span-8 md:col-start-5 md:row-span-2 md:row-start-1">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#34D399] uppercase">
              <Cpu className="h-4 w-4" aria-hidden="true" />
              <span>Fundador &amp; Arquitecto del Sistema</span>
            </div>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
              {SITE_CONFIG.founder}
            </h2>
            <p className="mt-1 font-mono text-xs text-[#94A3B8]">
              {SITE_CONFIG.founderRole} · Técnico en Sistemas (SENA) ·
              Documentalista de Alta Montaña
            </p>

            <blockquote className="mt-4 border-l-2 border-[#10B981] pl-4 text-sm italic text-[#E2E8F0]">
              &ldquo;No veo la ingeniería y la naturaleza como mundos separados,
              sino como sistemas que necesitan reconectarse.&rdquo;
            </blockquote>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#CBD5E1]">
              <p>
                Estudiante de 6.º semestre de{" "}
                <strong className="text-[#F8FAFC]">
                  Ingeniería Electrónica en la Universidad Tecnológica de
                  Pereira (UTP)
                </strong>
                . Diseña la arquitectura completa de SalviaBIoT: firmware
                modular en C++17 sobre ESP32/ESP32-S3 y FreeRTOS (estación{" "}
                <strong className="text-[#F8FAFC]">TerraBit INTI</strong>),
                filtrado estocástico de señales (Kalman, Z-Score y EMA),
                arquitectura Local-First en Python (<strong className="text-[#F8FAFC]">Savia</strong>) e
                interpretación agronómica (<strong className="text-[#F8FAFC]">Mandarín</strong>).
              </p>
              <p>
                Fuera del laboratorio ha trabajado como documentalista científico
                y piloto de dron en alta montaña sobre los 4.000 m s. n. m. en
                la <strong className="text-[#F8FAFC]">Expedición Polylepis 2026</strong>{" "}
                (Páramo del Sol, Urrao), en fotografía territorial del complejo
                volcánico Nevado del Ruiz (<em>Flores en el Glaciar</em>,
                MinCultura) y en divulgación para la Facultad de Ciencias
                Agrarias y el Centro de Gestión Ambiental (CGA) de la UTP.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${SITE_CONFIG.emails.founder}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#10B981] px-4 py-2.5 font-mono text-xs font-bold text-[#04130D] transition-colors hover:bg-[#34D399]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{SITE_CONFIG.emails.founder}</span>
              </a>
              <Link
                to="/pilotos"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#0B1117] px-4 py-2.5 font-mono text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#10B981]/50"
              >
                <span>Proponer piloto o alianza</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-5 border-t border-white/[0.08] pt-4">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#94A3B8] uppercase">
                Redes personales y contacto directo
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {FOUNDER_SOCIALS.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} personal de Daniel Felipe Duque (${social.handle})`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border bg-[#0B1117]/90 px-3.5 py-2 font-mono text-xs font-semibold text-[#F8FAFC] transition-colors hover:bg-[#16202B]"
                    style={{ borderColor: `${social.brandHex}55` }}
                  >
                    <span style={{ color: social.brandBrightHex }}>
                      <SocialBrandIcon id={social.id} className="h-4 w-4" />
                    </span>
                    <span>{social.label}</span>
                    <span className="text-xs text-[#94A3B8]">
                      {social.handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          {/* 3. Tarjetas de trayectoria (debajo del nombre en móvil, debajo de la foto en desktop) */}
          <div className="space-y-3 md:col-span-4 md:col-start-1 md:row-start-2">
            <div className="rounded-xl border border-white/[0.08] bg-[#0B1117]/85 px-3.5 py-2.5 text-xs text-[#CBD5E1]">
              <span className="block font-mono text-xs font-bold text-[#34D399] uppercase">
                Raíz y Base
              </span>
              Originario de Fresno, Tolima · Radicado en {SITE_CONFIG.location}
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#0B1117]/85 px-3.5 py-2.5 text-xs text-[#CBD5E1]">
              <span className="block font-mono text-xs font-bold text-[#FACC15] uppercase">
                Fotografía, Video &amp; Dron
              </span>
              Piloto DJI y realizador audiovisual (Sony S-Log, DaVinci Resolve).
              Exfotógrafo en KONICA y realizador en Moravia Producciones.
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#0B1117]/85 px-3.5 py-2.5 text-xs text-[#CBD5E1]">
              <span className="block font-mono text-xs font-bold text-[#D4955E] uppercase">
                Cultura &amp; Patrimonio
              </span>
              Exposición <em>Flores en el Glaciar</em> (MinCultura), premios
              Fotazo Tolima y Dirección de Medios en CORAC Fresno (Rumba
              Criolla / Pijaos y Arrieros).
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Alianza Estratégica: Noctua Visual Lab */}
        <section
          id="noctua-visual"
          className="flex flex-col rounded-3xl border border-[#FACC15]/35 bg-[#111922]/90 p-6 sm:p-8"
        >
          <div className="flex min-h-[64px] items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#FACC15] uppercase">
              <Mountain className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Alianza · Ecosistema</span>
            </div>
            <img
              src={
                theme === "light"
                  ? "/brand/Noctua_Visual_Lab_Claro.png"
                  : "/brand/Noctua_Visual_Lab_Oscuro.png"
              }
              alt="Noctua Visual Lab"
              width={220}
              height={64}
              loading="lazy"
              className="h-14 w-auto shrink-0 object-contain sm:h-16"
            />
          </div>
          <h2 className="font-display mt-3 text-2xl font-bold text-[#F8FAFC]">
            Noctua Visual Lab
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
            Dirigido también por Daniel Duque,{" "}
            <strong className="text-[#F8FAFC]">Noctua Visual Lab</strong> convierte
            la telemetría ambiental de SalviaBIoT en evidencia visual de alto
            impacto: fotografía documental de alta montaña, dron en RAW, capas
            GIS y narrativa científica que respalda convocatorias, reportes de
            conservación y alianzas institucionales.
          </p>
          <a
            href="https://noctua-visual-lab.lovable.app"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex min-h-[48px] items-center justify-between gap-2 rounded-xl border border-[#FACC15]/45 bg-[#FACC15]/12 px-4 py-2.5 font-mono text-xs font-bold text-[#FACC15] transition-colors hover:bg-[#FACC15]/20 sm:mt-auto"
          >
            <span>Visitar Noctua Visual Lab</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </section>

        {/* Frontera institucional */}
        <section className="flex flex-col rounded-3xl border border-[#38BDF8]/30 bg-[#111922]/90 p-6 sm:p-8">
          <div className="flex min-h-[64px] items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#7DD3FC] uppercase">
              <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Frontera Académica</span>
            </div>
            <div className="mr-2 shrink-0 rounded-xl bg-white px-2.5 py-1 sm:mr-5">
              <img
                src="/brand/utp-logo.jpg"
                alt="Universidad Tecnológica de Pereira (UTP)"
                loading="lazy"
                className="h-12 w-auto object-contain sm:h-14"
              />
            </div>
          </div>
          <h2 className="font-display mt-3 text-2xl font-bold text-[#F8FAFC]">
            Semilleros UTP
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
            El fundador participa como investigador en los semilleros{" "}
            <strong className="text-[#F8FAFC]">Kilby</strong> (<em>InBeersa</em> y{" "}
            <em>Sigatoka</em>) y <strong className="text-[#F8FAFC]">MUCEM</strong>{" "}
            (acústica y complejidad) de la UTP. Por eso, el código, la marca y los
            repositorios de <strong className="text-[#F8FAFC]">SalviaBIoT</strong> se
            mantienen física y jurídicamente independientes de cualquier proyecto
            académico.
          </p>
          <div className="mt-5 flex min-h-[48px] items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0B1117]/90 px-4 py-2.5 text-xs text-[#CBD5E1] sm:mt-auto">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#34D399]" aria-hidden="true" />
            <span>
              Consulta nuestra matriz pública de licencias (Apache-2.0, MIT y
              software propietario) en{" "}
              <Link to="/terminos" className="text-[#34D399] underline">
                Términos y Licencias
              </Link>
              .
            </span>
          </div>
        </section>
      </div>

      {/* Roles y colaboraciones abiertas (N-10) */}
      <section className="rounded-3xl border border-[#10B981]/30 bg-[#111922]/90 p-6 sm:p-8">
        <p className="font-mono text-xs font-bold tracking-wider text-[#34D399] uppercase">
          // Crecimiento del Equipo
        </p>
        <h2 className="font-display mt-2 text-2xl font-bold text-[#F8FAFC]">
          Roles y Colaboraciones Abiertas
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#CBD5E1]">
          Buscamos sumar talento y aliados estratégicos en el Eje Cafetero y
          Colombia para escalar de piloto validado a red territorial:
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 p-4">
            <h3 className="font-display text-base font-bold text-[#F8FAFC]">
              Agronomía &amp; Suelos
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
              Validación en caficultura de altura, calibración gravimétrica y
              protocolos de umbral VPD/riego junto a fincas Finca Zero.
            </p>
          </article>
          <article className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 p-4">
            <h3 className="font-display text-base font-bold text-[#F8FAFC]">
              Firmware &amp; Energía Solar
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
              Presupuesto energético MPPT, pruebas de 1.000 h (CAMPO-005) y
              maduración del enlace sub-GHz LoRa / Savia Link.
            </p>
          </article>
          <article className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 p-4">
            <h3 className="font-display text-base font-bold text-[#F8FAFC]">
              Comunidad &amp; Territorio
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
              Articulación con productores, acueductos veredales, reservas
              altoandinas y programas de divulgación científica.
            </p>
          </article>
        </div>

        <div className="mt-5">
          <Link
            to="/pilotos?tipo=Alianza%20Institucional"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#10B981] px-5 py-2.5 font-mono text-xs font-bold text-[#04130D] transition-colors hover:bg-[#34D399]"
          >
            <span>Proponer colaboración o alianza</span>
          </Link>
          {/* 3. Tarjetas de trayectoria (debajo del nombre en móvil, debajo de la foto en desktop) */}
          <div className="space-y-3 md:col-span-4 md:col-start-1 md:row-start-2">
            <div className="rounded-xl border border-white/[0.08] bg-[#0B1117]/85 px-3.5 py-2.5 text-xs text-[#CBD5E1]">
              <span className="block font-mono text-xs font-bold text-[#34D399] uppercase">
                Raíz y Base
              </span>
              Originario de Fresno, Tolima · Radicado en {SITE_CONFIG.location}
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#0B1117]/85 px-3.5 py-2.5 text-xs text-[#CBD5E1]">
              <span className="block font-mono text-xs font-bold text-[#FACC15] uppercase">
                Fotografía, Video &amp; Dron
              </span>
              Piloto DJI y realizador audiovisual (Sony S-Log, DaVinci Resolve).
              Exfotógrafo en KONICA y realizador en Moravia Producciones.
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#0B1117]/85 px-3.5 py-2.5 text-xs text-[#CBD5E1]">
              <span className="block font-mono text-xs font-bold text-[#D4955E] uppercase">
                Cultura &amp; Patrimonio
              </span>
              Exposición <em>Flores en el Glaciar</em> (MinCultura), premios
              Fotazo Tolima y Dirección de Medios en CORAC Fresno (Rumba
              Criolla / Pijaos y Arrieros).
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default TeamPage;
