import { ArrowUpRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { SITE_CONFIG } from "../../data/ecosystem";
import { SocialBrandIcon } from "../common/SocialBrandIcon";

interface FooterProps {
  onOpenPlatformGateway: () => void;
}

export function Footer({ onOpenPlatformGateway }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-white/[0.08] bg-[#0B1117]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Marca Oficial y Fundador */}
          <div>
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center rounded-md"
              aria-label="SalviaBIoT — Inicio"
            >
              <img
                src="/brand/SalviaBIoT_Wordmark_Compacto_Oscuro.svg"
                alt="SalviaBIoT"
                width={126}
                height={48}
                loading="lazy"
                className="-my-1 h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-3 text-sm text-[#94A3B8]">
              Telemetría biológica e inteligencia ambiental de precisión
              construida desde {SITE_CONFIG.location}.
            </p>
            <div className="mt-4 border-l-2 border-[#10B981]/50 pl-3 text-xs text-[#94A3B8]">
              <strong className="block font-semibold text-[#F8FAFC]">
                {SITE_CONFIG.founder}
              </strong>
              <span>{SITE_CONFIG.founderRole}</span>
            </div>
          </div>

          {/* Enlaces del Ecosistema (Rutas modulares) */}
          <div>
            <h2 className="font-mono text-xs font-semibold tracking-[0.15em] text-[#10B981] uppercase">
              // Módulos del Ecosistema
            </h2>
            <ul className="mt-2 space-y-0.5 text-sm text-[#94A3B8]">
              <li>
                <Link
                  to="/estaciones"
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#D4955E]"
                >
                  Estaciones Modulares (TRB · YKU · WYR · APU)
                </Link>
              </li>
              <li>
                <Link
                  to="/inteligencia"
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#34D399]"
                >
                  Inteligencia Ambiental (Savia &amp; Mandarín)
                </Link>
              </li>
              <li>
                <Link
                  to="/simulador"
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#FB923C]"
                >
                  Laboratorio Interactivo Mandarín
                </Link>
              </li>
              <li>
                <Link
                  to="/evidencia"
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#38BDF8]"
                >
                  Evidencia Abierta (CAMPO-001 &amp; CSV)
                </Link>
              </li>
              <li>
                <Link
                  to="/manifiesto"
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#38BDF8]"
                >
                  Manifiesto &amp; Soberanía del Dato
                </Link>
              </li>
              <li>
                <Link
                  to="/pilotos"
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#34D399]"
                >
                  Solicitar Piloto · Ficha de Proyecto
                </Link>
              </li>
              <li>
                <Link
                  to="/docs"
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#FACC15]"
                >
                  Documentación, Arquitectura &amp; Glosario
                </Link>
              </li>
              <li>
                <Link
                  to="/equipo"
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#F8FAFC]"
                >
                  Equipo, Trayectoria &amp; Frontera UTP
                </Link>
              </li>
              <li>
                <Link
                  to="/estado"
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#34D399]"
                >
                  Estado del Ecosistema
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

          {/* Canales Oficiales */}
          <div>
            <h2 className="font-mono text-xs font-semibold tracking-[0.15em] text-[#10B981] uppercase">
              // Contacto Oficial
            </h2>
            <ul className="mt-2 space-y-0.5 font-mono text-xs text-[#94A3B8]">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.emails.founder}`}
                  className="inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-[#F8FAFC]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                  <span>{SITE_CONFIG.emails.founder}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.emails.partnerships}`}
                  className="inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-[#F8FAFC]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>{SITE_CONFIG.emails.partnerships}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.emails.system}`}
                  className="inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-[#F8FAFC]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                  <span>{SITE_CONFIG.emails.system}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Banda dedicada de Redes Sociales Oficiales */}
        <div className="mt-10 border-t border-white/[0.08] pt-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-mono text-xs font-semibold tracking-[0.15em] text-[#10B981] uppercase">
              // Canales &amp; Redes Oficiales
            </h2>
            <span className="font-mono text-xs text-[#94A3B8]">
              Conecta con el ecosistema en tiempo real
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {SITE_CONFIG.socials.map((social) => (
              <a
                key={social.id}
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
                    className="flex h-8 w-8 items-center justify-center rounded-lg border"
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

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6 font-mono text-xs text-[#94A3B8]">
          <p>
            &copy; {new Date().getFullYear()} SalviaBIoT ·{" "}
            <span lang="en">Biological Internet of Things</span>.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/privacidad"
              className="inline-flex min-h-[44px] items-center underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#34D399]"
            >
              Privacidad (Ley 1581)
            </Link>
            <Link
              to="/terminos"
              className="inline-flex min-h-[44px] items-center underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#34D399]"
            >
              Términos y Licencias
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
