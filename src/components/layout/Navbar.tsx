import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Link, NavLink } from "../common/AppLink";
import { SITE_CONFIG } from "../../data/ecosystem";
import { getAlternateLangPath, isEnglishPath } from "../../lib/i18nRoutes";
import { SocialBrandIcon } from "../common/SocialBrandIcon";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onOpenPlatformGateway: () => void;
}

export function Navbar({
  theme,
  onToggleTheme,
  onOpenPlatformGateway,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [socialsOpen, setSocialsOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const { pathname } = useLocation();
  const isEn = isEnglishPath(pathname);
  const altLangPath = getAlternateLangPath(pathname);

  useEffect(() => {
    setMobileOpen(false);
    setSocialsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setSocialsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSocialsOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const navLinkClass = (activeColor: string, restingClass: string) =>
    ({ isActive }: { isActive: boolean }) =>
      `inline-flex min-h-[44px] items-center rounded-lg px-2.5 text-sm font-medium transition-colors hover:bg-white/[0.05] ${
        isActive
          ? `bg-white/[0.07] font-semibold ${activeColor}`
          : `${restingClass} hover:${activeColor}`
      }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0B1117]/92 backdrop-blur-md">
      <a href="#contenido-principal" className="skip-link visually-hidden">
        {isEn ? "Skip to main content" : "Saltar al contenido principal"}
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
        {/* Wordmark Compacto SVG */}
        <Link
          to={isEn ? "/en" : "/"}
          className="inline-flex min-h-[44px] shrink-0 items-center rounded-md py-0.5 transition-transform duration-200 hover:scale-[1.02]"
          aria-label={isEn ? "SalviaBIoT — Home" : "SalviaBIoT — Inicio"}
        >
          {theme === "light" ? (
            <img
              src="/brand/SalviaBIoT_Wordmark_Compacto_Claro_Transparente.png"
              alt="SalviaBIoT"
              width={156}
              height={64}
              className="-my-2 h-14 w-auto object-contain sm:h-16"
            />
          ) : (
            <img
              src="/brand/SalviaBIoT_Wordmark_Compacto_Tight.png"
              alt="SalviaBIoT"
              width={156}
              height={64}
              className="-my-1 h-12 w-auto object-contain sm:h-14"
            />
          )}
        </Link>

        {/* Navegación Desktop (visible desde lg / 1024px) */}
        <nav aria-label={isEn ? "Primary" : "Principal"} className="hidden items-center gap-0.5 lg:flex">
          <ul className="flex items-center gap-0.5">
            <li>
              <NavLink
                to={isEn ? "/en/stations" : "/estaciones"}
                className={navLinkClass("text-[#D4955E]", "nav-tint-earth text-[#E5B88E]/85")}
              >
                {isEn ? "Stations" : "Estaciones"}
              </NavLink>
            </li>
            <li>
              <NavLink
                to={isEn ? "/en/intelligence" : "/inteligencia"}
                aria-label={
                  isEn
                    ? "Environmental Intelligence: Savia and Mandarín"
                    : "Inteligencia Ambiental: Savia y Mandarín"
                }
                className={({ isActive }) =>
                  `group inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2.5 text-sm font-medium transition-colors hover:bg-white/[0.05] ${
                    isActive
                      ? "bg-white/[0.07] font-semibold text-[#34D399]"
                      : "nav-tint-savia text-[#6EE7B7]/85"
                  }`
                }
              >
                <span className="transition-colors group-hover:text-[#34D399]">
                  {isEn ? "Intelligence" : "Inteligencia"}
                </span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to={isEn ? "/en/evidence" : "/evidencia"}
                className={navLinkClass("text-[#38BDF8]", "nav-tint-yaku text-[#7DD3FC]/85")}
              >
                {isEn ? "Evidence" : "Evidencia"}
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/simulador"
                className={navLinkClass("text-[#FB923C]", "nav-tint-mandarin text-[#FDBA74]/85")}
              >
                <span>{isEn ? "Simulator" : "Simulador"}</span>
                {isEn && (
                  <span className="ml-1 rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-[#94A3B8]">
                    ES
                  </span>
                )}
              </NavLink>
            </li>
            <li>
              <NavLink
                to={isEn ? "/en/pilots" : "/pilotos"}
                className={navLinkClass("text-[#4ADE80]", "nav-tint-pilots text-[#86EFAC]/85")}
              >
                {isEn ? "Pilots" : "Pilotos"}
              </NavLink>
            </li>
            <li>
              <NavLink
                to={isEn ? "/en/docs" : "/docs"}
                className={navLinkClass("text-[#FACC15]", "nav-tint-docs text-[#FDE68A]/85")}
              >
                <span>Docs</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to={isEn ? "/en/team" : "/equipo"}
                className={navLinkClass("text-[#34D399]", "nav-tint-savia text-[#CBD5E1]")}
              >
                <span>{isEn ? "Team" : "Equipo"}</span>
              </NavLink>
            </li>

            {/* Desplegable de Redes Oficiales */}
            <li ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={socialsOpen}
                aria-haspopup="true"
                onClick={() => setSocialsOpen((prev) => !prev)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-lg px-2.5 text-sm font-medium transition-colors hover:bg-white/[0.05] ${
                  socialsOpen
                    ? "bg-white/[0.06] text-[#34D399]"
                    : "text-[#CBD5E1] hover:text-[#34D399]"
                }`}
              >
                <span>{isEn ? "Socials" : "Redes"}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    socialsOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {socialsOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-white/[0.12] bg-[#0B1117]/95 p-2 shadow-2xl backdrop-blur-xl">
                  <div className="px-2.5 py-1.5 font-mono text-xs font-semibold tracking-wider text-[#10B981] uppercase">
                    {isEn ? "// Official Channels" : "// Canales Oficiales"}
                  </div>
                  <ul className="mt-1 space-y-1">
                    {SITE_CONFIG.socials.map((social) => (
                      <li key={social.id}>
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => setSocialsOpen(false)}
                          className="group flex min-h-[44px] items-center justify-between gap-2.5 rounded-xl border border-transparent px-2.5 py-2 text-xs transition-all hover:bg-white/[0.06]"
                          style={{
                            borderColor: `${social.brandHex}30`,
                          }}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
                              style={{
                                backgroundColor: `${social.brandHex}22`,
                                borderColor: `${social.brandHex}55`,
                                color: social.brandBrightHex,
                              }}
                            >
                              <SocialBrandIcon id={social.id} className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <span className="block font-semibold text-[#F8FAFC]">
                                {social.label}
                              </span>
                              <span className="block truncate font-mono text-xs text-[#94A3B8]">
                                {social.handle}
                              </span>
                            </div>
                          </div>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: social.brandBrightHex }}
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          </ul>
        </nav>

        {/* Acciones Derecha: Idioma + Modo Campo + Plataforma */}
        <div className="flex items-center gap-2">
          <Link
            to={altLangPath}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-[#111922] px-2.5 font-mono text-xs font-bold text-[#CBD5E1] transition-colors hover:border-[#34D399]/60 hover:text-[#34D399]"
            aria-label={
              isEn
                ? "Cambiar a Español"
                : "Switch to English"
            }
          >
            {isEn ? "ES" : "EN"}
          </Link>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark"
                ? isEn
                  ? "Enable Field Mode (light theme)"
                  : "Activar Modo Campo (tema claro)"
                : isEn
                  ? "Enable Obsidian Mode (dark theme)"
                  : "Activar Modo Obsidiana (tema oscuro)"
            }
            title={theme === "dark" ? "Modo Campo (Claro)" : "Obsidiana (Oscuro)"}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#111922] text-[#FACC15] transition-colors hover:border-[#FACC15]/60"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenPlatformGateway}
            className="hidden min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 font-display text-xs font-semibold tracking-tight text-[#F8FAFC] transition-all hover:bg-[#F8FAFC] hover:text-[#0B1117] sm:inline-flex"
          >
            <span>{isEn ? "Platform" : "Plataforma"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#111922] text-[#F8FAFC] transition-colors hover:border-[#10B981]/60 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Navegación Móvil */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Móvil"
          className="border-t border-white/[0.08] bg-[#111922] px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1 text-sm font-medium text-[#CBD5E1]">
            <li>
              <NavLink
                to={isEn ? "/en" : "/"}
                end
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-xl px-3.5 transition-colors ${
                    isActive
                      ? "bg-[#10B981]/12 text-[#34D399]"
                      : "hover:bg-white/[0.05] hover:text-[#F8FAFC]"
                  }`
                }
              >
                {isEn ? "Home · Ecosystem Hub" : "Inicio · Hub Ecosistema"}
              </NavLink>
            </li>
            <li>
              <NavLink
                to={isEn ? "/en/stations" : "/estaciones"}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-xl px-3.5 transition-colors ${
                    isActive
                      ? "bg-[#AD703B]/15 text-[#D4955E]"
                      : "hover:bg-white/[0.05] hover:text-[#D4955E]"
                  }`
                }
              >
                {isEn ? "Modular Stations" : "Estaciones Modulares"}
              </NavLink>
            </li>
            <li>
              <NavLink
                to={isEn ? "/en/intelligence" : "/inteligencia"}
                aria-label={
                  isEn
                    ? "Environmental Intelligence: Savia and Mandarín"
                    : "Inteligencia Ambiental: Savia y Mandarín"
                }
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center gap-1 rounded-xl px-3.5 transition-colors ${
                    isActive
                      ? "bg-[#10B981]/12 text-[#F8FAFC]"
                      : "hover:bg-white/[0.05]"
                  }`
                }
              >
                <span>{isEn ? "Environmental Intelligence (" : "Inteligencia Ambiental ("}</span>
                <span className="text-[#34D399]">Savia</span>
                <span> &amp; </span>
                <span className="text-[#FB923C]">Mandarín</span>
                <span>)</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to={isEn ? "/en/evidence" : "/evidencia"}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-xl px-3.5 transition-colors ${
                    isActive
                      ? "bg-[#0284C7]/15 text-[#38BDF8]"
                      : "hover:bg-white/[0.05] hover:text-[#38BDF8]"
                  }`
                }
              >
                {isEn
                  ? "Open Field Evidence (4 Deployments)"
                  : "Evidencia Abierta (4 Despliegues & Datos)"}
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/simulador"
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-xl px-3.5 transition-colors ${
                    isActive
                      ? "bg-[#F97316]/15 text-[#FB923C]"
                      : "hover:bg-white/[0.05] hover:text-[#FB923C]"
                  }`
                }
              >
                {isEn
                  ? "Mandarín Interactive Simulator · ES"
                  : "Laboratorio Simulador Mandarín"}
              </NavLink>
            </li>
            <li>
              <NavLink
                to={isEn ? "/en/pilots" : "/pilotos"}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-xl px-3.5 transition-colors ${
                    isActive
                      ? "bg-[#10B981]/15 text-[#34D399]"
                      : "hover:bg-white/[0.05] hover:text-[#34D399]"
                  }`
                }
              >
                {isEn
                  ? "Request a Pilot · Finca Zero"
                  : "Solicitar Piloto · Ficha de Proyecto"}
              </NavLink>
            </li>
            <li>
              <NavLink
                to={isEn ? "/en/docs" : "/docs"}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-xl px-3.5 transition-colors ${
                    isActive
                      ? "bg-[#FACC15]/15 text-[#FACC15]"
                      : "hover:bg-white/[0.05] hover:text-[#FACC15]"
                  }`
                }
              >
                {isEn
                  ? "Documentation, Architecture & Glossary"
                  : "Documentación, Arquitectura & Glosario"}
              </NavLink>
            </li>
            <li>
              <NavLink
                to={isEn ? "/en/team" : "/equipo"}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-xl px-3.5 transition-colors ${
                    isActive
                      ? "bg-[#10B981]/15 text-[#34D399]"
                      : "hover:bg-white/[0.05] hover:text-[#34D399]"
                  }`
                }
              >
                {isEn ? "Team & Alliances" : "Equipo & Alianzas"}
              </NavLink>
            </li>
          </ul>

          {/* CTA de Plataforma dentro del drawer móvil */}
          <div className="mt-3 border-t border-white/[0.08] pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPlatformGateway();
              }}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.08] px-4 py-2.5 font-display text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-[#F8FAFC] hover:text-[#0B1117]"
            >
              <span>Acceder a {SITE_CONFIG.platformName}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 border-t border-white/[0.08] pt-3">
            <p className="px-2 font-mono text-xs font-semibold tracking-wider text-[#10B981] uppercase">
              // Redes Oficiales
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {SITE_CONFIG.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-between rounded-xl border bg-[#0B1117]/80 px-3 py-2 text-xs text-[#F8FAFC] transition-colors hover:bg-white/[0.06]"
                  style={{ borderColor: `${social.brandHex}45` }}
                >
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="flex h-6 w-6 items-center justify-center rounded-md"
                      style={{
                        backgroundColor: `${social.brandHex}25`,
                        color: social.brandBrightHex,
                      }}
                    >
                      <SocialBrandIcon id={social.id} className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-medium">{social.label}</span>
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5"
                    style={{ color: social.brandBrightHex }}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
