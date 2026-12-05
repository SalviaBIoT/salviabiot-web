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
  usePageMeta({
    title: "Equipo, Trayectoria y Noctua Visual Lab | SalviaBIoT",
    description:
      "Conoce a Daniel Felipe Duque Lizarralde, fundador de SalviaBIoT, estudiante de Ingeniería Electrónica (UTP), su trayectoria en alta montaña y la simbiosis con Noctua Visual Lab.",
    path: "/equipo",
  });

  return (
    <div
      id="contenido-principal"
      tabIndex={-1}
      className="mx-auto max-w-5xl space-y-8 px-4 py-8 outline-none sm:px-6 sm:py-12"
    >
      <header className="rounded-3xl border border-[#10B981]/30 bg-[#111922]/90 p-6 sm:p-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/40 bg-[#10B981]/12 px-3.5 py-1 font-mono text-xs font-bold tracking-[0.14em] text-[#34D399] uppercase">
          <User className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Equipo &amp; Trayectoria</span>
        </span>
        <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Ingeniería electrónica y territorio desde Pereira para Colombia
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
          SalviaBIoT nace de unir la electrónica embebida con la vida de campo:
          entender el código de las máquinas y respetar el código de la tierra.
        </p>
      </header>

      {/* Perfil principal del Fundador con espacio para fotografía */}
      <section className="rounded-3xl border border-white/[0.1] bg-[#111922]/95 p-6 sm:p-8">
        <div className="grid gap-8 md:grid-cols-12 md:items-start">
          {/* Marco de fotografía oficial */}
          <div className="md:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-[#10B981]/35 bg-[#0B1117]/90">
              <img
                src="/brand/daniel-duque.jpg"
                alt="Daniel Felipe Duque Lizarralde en alta montaña"
                width={640}
                height={800}
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>

            <div className="mt-3 rounded-xl border border-white/[0.08] bg-[#0B1117]/80 px-3.5 py-2.5 text-xs text-[#CBD5E1]">
              <span className="block font-mono text-[11px] font-bold text-[#34D399] uppercase">
                Raíz y Base
              </span>
              Originario de Fresno, Tolima · Radicado en {SITE_CONFIG.location}
            </div>
          </div>

          {/* Narrativa y perfil técnico */}
          <div className="md:col-span-8">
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
                Estudiante de 5.º semestre de{" "}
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
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border bg-[#0B1117]/90 px-3.5 py-2 font-mono text-xs font-semibold text-[#F8FAFC] transition-colors hover:bg-[#16202B]"
                    style={{ borderColor: `${social.brandHex}55` }}
                  >
                    <span style={{ color: social.brandBrightHex }}>
                      <SocialBrandIcon id={social.id} className="h-4 w-4" />
                    </span>
                    <span>{social.label}</span>
                    <span className="text-[11px] text-[#94A3B8]">
                      {social.handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Alianza Estratégica: Noctua Visual Lab */}
        <section
          id="noctua-visual"
          className="flex flex-col justify-between rounded-3xl border border-[#FACC15]/35 bg-[#111922]/90 p-6 sm:p-8"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#FACC15] uppercase">
                <Mountain className="h-4 w-4" aria-hidden="true" />
                <span>Alianza · Ecosistema Hermano</span>
              </div>
              <img
                src="/brand/Noctua_Visual_Lab_Oscuro.png"
                alt="Noctua Visual Lab"
                width={156}
                height={48}
                loading="lazy"
                className="h-9 w-auto object-contain"
              />
            </div>
            <h2 className="font-display mt-3 text-xl font-bold text-[#F8FAFC]">
              Noctua Visual Lab — Evidencia Visual y Cartografía de Alto Valor
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
              Dirigido también por Daniel Duque,{" "}
              <strong className="text-[#F8FAFC]">Noctua Visual Lab</strong> es
              el activo estratégico que convierte la telemetría ambiental de
              SalviaBIoT en evidencia visual de alto impacto: fotografía
              documental de alta montaña, levantamientos con dron en RAW, capas
              cartográficas GIS y narrativa científica que respalda
              convocatorias, reportes de conservación y alianzas
              institucionales.
            </p>
          </div>
          <div className="mt-5">
            <a
              href="https://noctua-visual-lab.lovable.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#FACC15]/45 bg-[#FACC15]/12 px-4 py-2.5 font-mono text-xs font-bold text-[#FACC15] transition-colors hover:bg-[#FACC15]/20"
            >
              <span>Visitar Noctua Visual Lab</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Frontera institucional */}
        <section className="rounded-3xl border border-[#38BDF8]/30 bg-[#111922]/90 p-6 sm:p-8">
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#7DD3FC] uppercase">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>Frontera Académica y PI</span>
          </div>
          <h2 className="font-display mt-3 text-xl font-bold text-[#F8FAFC]">
            Separación clara con Semilleros UTP
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
            Aunque el fundador participa como investigador en los semilleros{" "}
            <strong className="text-[#F8FAFC]">Kilby</strong> (proyectos
            académicos como <em>InBeersa</em> y <em>Sigatoka</em>) y{" "}
            <strong className="text-[#F8FAFC]">MUCEM</strong> (acústica y
            complejidad) de la UTP, el código, marca y repositorios de{" "}
            <strong className="text-[#F8FAFC]">SalviaBIoT</strong> se mantienen
            física y jurídicamente independientes.
          </p>
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-white/[0.08] bg-[#0B1117]/90 p-3.5 text-xs text-[#CBD5E1]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" aria-hidden="true" />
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
    </div>
  );
}

export default TeamPage;
