import { N_CAMPANAS } from "../../data/horasHistoricas";
import { ArrowUpRight, Mail } from "lucide-react";
import { useLocation } from "react-router-dom";
import { Link } from "../common/AppLink";
import { SITE_CONFIG } from "../../data/ecosystem";
import { useSiteTheme } from "../../hooks/useSiteTheme";
import { isEnglishPath } from "../../lib/i18nRoutes";
import { SocialBrandIcon } from "../common/SocialBrandIcon";

interface FooterProps {
  onOpenPlatformGateway: () => void;
}

export function Footer({ onOpenPlatformGateway }: FooterProps) {
  const theme = useSiteTheme();
  const { pathname } = useLocation();
  const isEn = isEnglishPath(pathname);

  return (
    <footer className="relative z-10 mt-12 border-t border-white/[0.08] bg-[#0B1117]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Marca Oficial + Contacto Oficial (Columna 1) */}
          <div>
            <Link
              to={isEn ? "/en" : "/"}
              className="inline-flex min-h-[44px] items-center rounded-md"
              aria-label={isEn ? "SalviaBIoT — Home" : "SalviaBIoT — Inicio"}
            >
              {theme === "light" ? (
                <img
                  src="/brand/SalviaBIoT_Wordmark_Editorial_Claro_Transparente.png"
                  alt="SalviaBIoT — De sensores a decisiones"
                  width={300}
                  height={120}
                  loading="lazy"
                  className="-my-4 -ml-3 h-24 w-auto object-contain object-left sm:h-28"
                />
              ) : (
                <img
                  src="/brand/SalviaBIoT_Wordmark_Principal_Tight.png"
                  alt="SalviaBIoT — De sensores a decisiones"
                  width={260}
                  height={106}
                  loading="lazy"
                  className="h-14 w-auto object-contain object-left sm:h-16"
                />
              )}
            </Link>
            <p className="mt-1.5 text-xs leading-snug text-[#94A3B8]">
              {isEn
                ? `Environmental Intelligence and Precision Monitoring from ${SITE_CONFIG.location}.`
                : `Inteligencia Ambiental y Monitoreo de Precisión desde ${SITE_CONFIG.location}.`}
            </p>

            <div className="mt-3 border-t border-white/[0.08] pt-3">
              <h2 className="font-mono text-xs font-semibold tracking-[0.15em] text-[#10B981] uppercase">
                {isEn ? "// Official Contact" : "// Contacto Oficial"}
              </h2>
              <ul className="mt-1 space-y-0 font-mono text-xs text-[#94A3B8]">
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.emails.founder}`}
                    className="inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-[#F8FAFC]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#10B981]" aria-hidden="true" />
                    <span>{SITE_CONFIG.emails.founder}</span>
                    <span className="text-[#64748B]">({isEn ? "Founder" : "Fundador"})</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.emails.partnerships}`}
                    className="inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-[#F8FAFC]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                    <span>{SITE_CONFIG.emails.partnerships}</span>
                    <span className="text-[#64748B]">({isEn ? "Pilots" : "Pilotos"})</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.emails.system}`}
                    className="inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-[#F8FAFC]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#F97316]" aria-hidden="true" />
                    <span>{SITE_CONFIG.emails.system}</span>
                    <span className="text-[#64748B]">({isEn ? "System" : "Sistema"})</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Enlaces del Ecosistema (2 columnas compactas) */}
          <div>
            <h2 className="font-mono text-xs font-semibold tracking-[0.15em] text-[#10B981] uppercase">
              {isEn ? "// Ecosystem Modules" : "// Módulos del Ecosistema"}
            </h2>
            <ul className="mt-2 grid grid-cols-1 gap-x-5 gap-y-0.5 text-sm text-[#94A3B8] sm:grid-cols-2">
              <li>
                <Link
                  to={isEn ? "/en/stations" : "/estaciones"}
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#D4955E]"
                >
                  {isEn
                    ? "Stations (TRB · YKU · WYR · APU)"
                    : "Estaciones (TRB · YKU · WYR · APU)"}
                </Link>
              </li>
              <li>
                <Link
                  to={isEn ? "/en/intelligence" : "/inteligencia"}
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#34D399]"
                >
                  {isEn
                    ? "Intelligence (Savia & Mandarín)"
                    : "Inteligencia (Savia & Mandarín)"}
                </Link>
              </li>
              <li>
                <Link
                  to="/simulador"
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#FB923C]"
                >
                  {isEn ? "Mandarín Simulator · ES" : "Simulador Mandarín"}
                </Link>
              </li>
              <li>
                <Link
                  to={isEn ? "/en/evidence" : "/evidencia"}
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#38BDF8]"
                >
                  {isEn ? `Evidence (${N_CAMPANAS} deployments)` : `Evidencia (${N_CAMPANAS} despliegues)`}
                </Link>
              </li>
              <li>
                <Link
                  to={isEn ? "/en/team" : "/equipo"}
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#F8FAFC]"
                >
                  {isEn ? "Team, Manifesto & UTP" : "Equipo, Manifiesto & UTP"}
                </Link>
              </li>
              <li>
                <Link
                  to={isEn ? "/en/pilots" : "/pilotos"}
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#34D399]"
                >
                  {isEn ? "Pilots & Finca Zero" : "Pilotos & Finca Zero"}
                </Link>
              </li>
              <li>
                <Link
                  to={isEn ? "/en/docs" : "/docs"}
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#FACC15]"
                >
                  {isEn ? "Docs & Architecture" : "Docs & Arquitectura"}
                </Link>
              </li>
              <li>
                <Link
                  to="/estado"
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#34D399]"
                >
                  {isEn ? "Ecosystem Status · ES" : "Estado del Ecosistema"}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPlatformGateway}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-left transition-colors hover:text-[#34D399]"
                >
                  <span>{SITE_CONFIG.platformName}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
            </ul>
          </div>

          {/* Fundador + Alianza Noctua Visual Lab (Columna 3 derecha) */}
          <div className="flex flex-col justify-start gap-2">
            <div className="rounded-xl border border-white/[0.08] border-l-2 border-l-[#10B981]/70 bg-[#111922]/70 p-3 text-xs text-[#94A3B8]">
              <Link
                to={isEn ? "/en/team" : "/equipo"}
                className="group flex items-center gap-2.5 transition-colors"
              >
                <img
                  src="/brand/daniel-duque.jpg"
                  alt="Daniel Felipe Duque Lizarralde"
                  width={42}
                  height={42}
                  loading="lazy"
                  className="h-10 w-10 shrink-0 rounded-xl border border-[#10B981]/40 object-cover object-top"
                />
                <div className="min-w-0">
                  <strong className="block truncate font-semibold text-[#F8FAFC] transition-colors group-hover:text-[#34D399]">
                    {SITE_CONFIG.founder}
                  </strong>
                  <span className="block truncate text-xs">
                    {isEn
                      ? "Founder · Electronic Engineering (UTP)"
                      : SITE_CONFIG.founderRole}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1 rounded-md border border-[#10B981]/35 bg-[#10B981]/12 px-2 py-0.5 font-mono text-xs font-semibold text-[#34D399] transition-colors group-hover:bg-[#10B981]/20">
                    {isEn ? "View team →" : "Ver equipo →"}
                  </span>
                </div>
              </Link>

              <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-white/[0.06] pt-2">
                <a
                  href="https://www.linkedin.com/in/felipeduque-biot/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn personal de Daniel Felipe Duque"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-lg border border-white/10 bg-[#0B1117]/80 px-2 font-mono text-xs text-[#38BDF8] transition-colors hover:border-[#38BDF8]/50"
                >
                  <SocialBrandIcon id="linkedin" className="h-3.5 w-3.5 shrink-0" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://www.instagram.com/danieldu.que/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram personal @danieldu.que"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-lg border border-white/10 bg-[#0B1117]/80 px-2 font-mono text-xs text-[#F472B6] transition-colors hover:border-[#E4405F]/50"
                >
                  <SocialBrandIcon id="instagram" className="h-3.5 w-3.5 shrink-0" />
                  <span>@danieldu.que</span>
                </a>
                <a
                  href="https://github.com/dfelipeduquel"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub personal @dfelipeduquel"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-lg border border-white/10 bg-[#0B1117]/80 px-2 font-mono text-xs text-[#F8FAFC] transition-colors hover:border-white/35"
                >
                  <SocialBrandIcon id="github" className="h-3.5 w-3.5 shrink-0" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <a
              href="https://noctua-visual-lab.pages.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-xl border border-[#FACC15]/40 bg-[#111922]/85 px-3.5 py-3 text-xs text-[#CBD5E1] shadow-[0_8px_24px_rgba(250,204,21,0.08)] transition-colors hover:border-[#FACC15]/75 hover:bg-[#16202B]"
            >
              <img
                src={
                  theme === "light"
                    ? "/brand/Noctua_Visual_Lab_Claro.png"
                    : "/brand/Noctua_Visual_Lab_Oscuro.png"
                }
                alt="Noctua Visual Lab"
                width={116}
                height={36}
                loading="lazy"
                className="h-8 w-auto shrink-0 object-contain"
              />
              <div className="min-w-0 flex-1">
                <span className="block font-mono text-xs font-bold text-[#FACC15] uppercase">
                  {isEn ? "Alliance · Noctua Visual Lab" : "Alianza · Noctua Visual Lab"}
                </span>
                <span className="mt-0.5 block leading-snug text-xs text-[#CBD5E1] group-hover:text-[#F8FAFC]">
                  {isEn
                    ? "Scientific field docs, RAW drone, GIS & visual storytelling ↗"
                    : "Documentación científica, dron RAW, GIS y narrativa territorial ↗"}
                </span>
              </div>
            </a>
          </div>
        </div>

        {/* Banda dedicada de Redes Sociales Oficiales */}
        <div className="mt-8 border-t border-white/[0.08] pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-mono text-xs font-semibold tracking-[0.15em] text-[#10B981] uppercase">
              {isEn ? "// Official Channels & Networks" : "// Canales & Redes Oficiales"}
            </h2>
            <span className="font-mono text-xs text-[#94A3B8]">
              {isEn
                ? "Connect with the ecosystem in real time"
                : "Conecta con el ecosistema en tiempo real"}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {SITE_CONFIG.socials.map((social) => (
              <a
                key={social.id}
                data-social-id={social.id}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${social.label} oficial de SalviaBIoT (${social.handle})`}
                className="group relative flex min-h-[82px] flex-col justify-between overflow-hidden rounded-2xl border bg-[#111922]/80 p-3.5 transition-all hover:-translate-y-1"
                style={{
                  borderColor: `${social.brandHex}45`,
                  boxShadow: `inset 0 2px 0 ${social.brandHex}, 0 8px 20px rgba(0,0,0,0.28)`,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="social-icon-box flex h-8 w-8 items-center justify-center rounded-lg border"
                    style={{
                      backgroundColor: `${social.brandHex}24`,
                      borderColor: `${social.brandHex}60`,
                      color: social.brandBrightHex,
                    }}
                  >
                    <SocialBrandIcon id={social.id} className="h-4 w-4" />
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: social.brandBrightHex }}
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-3">
                  <span
                    className="block text-sm font-bold text-[#F8FAFC]"
                  >
                    {social.label}
                  </span>
                  <span className="block truncate font-mono text-xs text-[#94A3B8]">
                    {social.handle}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4 font-mono text-xs text-[#94A3B8]">
          <p>
            &copy; {new Date().getFullYear()} SalviaBIoT ·{" "}
            <span lang="en">Biological Internet of Things</span>.
            {isEn && (
              <span className="ml-2 text-[#CBD5E1]">
                (Summary English edition · Full technical archive in Spanish)
              </span>
            )}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to={isEn ? "/en/privacy" : "/privacidad"}
              className="inline-flex min-h-[44px] items-center underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#34D399]"
            >
              {isEn ? "Privacy (Law 1581)" : "Privacidad (Ley 1581)"}
            </Link>
            <Link
              to={isEn ? "/en/terms" : "/terminos"}
              className="inline-flex min-h-[44px] items-center underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#34D399]"
            >
              {isEn ? "Terms & Licenses" : "Términos y Licencias"}
            </Link>
            <span>
              {SITE_CONFIG.domain} · {SITE_CONFIG.version} · Pereira, Colombia
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
