import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Link, NavLink } from "../common/AppLink";
import { SITE_CONFIG } from "../../data/ecosystem";
import { getAlternateLangPath, isEnglishPath } from "../../lib/i18nRoutes";
import { BrandMark } from "../common/BrandMark";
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
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const { pathname } = useLocation();
  const isEn = isEnglishPath(pathname);
  const altLangPath = getAlternateLangPath(pathname);

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMoreOpen(false);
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
      `inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg px-2.5 text-sm font-medium transition-colors hover:bg-white/[0.05] ${
        isActive
          ? `bg-white/[0.07] font-semibold ${activeColor}`
          : restingClass
      }`;

  const primaryLinks = [
    {
      to: isEn ? "/en/intelligence" : "/inteligencia",
      label: isEn ? "How it works" : "Cómo funciona",
      activeColor: "text-[#34D399]",
      restingClass: "nav-tint-savia text-[#6EE7B7]/85 hover:text-[#34D399]",
    },
    {
      to: isEn ? "/en/stations" : "/estaciones",
      label: isEn ? "Stations" : "Estaciones",
      activeColor: "text-[#D4955E]",
      restingClass: "nav-tint-earth text-[#E5B88E]/85 hover:text-[#D4955E]",
    },
    {
      to: isEn ? "/en/evidence" : "/evidencia",
      label: isEn ? "Evidence" : "Evidencia",
      activeColor: "text-[#38BDF8]",
      restingClass: "nav-tint-yaku text-[#7DD3FC]/85 hover:text-[#38BDF8]",
    },
    {
      to: isEn ? "/en/use-cases" : "/casos-de-uso",
      label: isEn ? "Use cases" : "Casos de uso",
      activeColor: "text-[#FACC15]",
      restingClass: "nav-tint-docs text-[#FDE68A]/85 hover:text-[#FACC15]",
    },
    {
      to: isEn ? "/en/pilots" : "/pilotos",
      label: isEn ? "Pilots" : "Pilotos",
      activeColor: "text-[#4ADE80]",
      restingClass: "nav-tint-pilots text-[#86EFAC]/85 hover:text-[#4ADE80]",
    },
    {
      to: "/simulador",
      label: isEn ? "Simulator (ES)" : "Simulador",
      activeColor: "text-[#FB923C]",
      restingClass: "nav-tint-mandarin text-[#FDBA74]/85 hover:text-[#FB923C]",
    },
    {
      to: isEn ? "/en/team" : "/equipo",
      label: isEn ? "Team" : "Equipo",
      activeColor: "text-[#34D399]",
      restingClass: "nav-tint-savia text-[#CBD5E1] hover:text-[#34D399]",
    },
  ];

  const moreLinks = [
    { to: isEn ? "/en/docs" : "/docs", label: isEn ? "Docs & Architecture" : "Documentación técnica" },
    { to: isEn ? "/en/summary" : "/resumen", label: isEn ? "One-page summary (PDF)" : "Resumen de una página (PDF)" },
    { to: "/estado", label: isEn ? "System Status (ES)" : "Estado del sistema" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0B1117]/92 backdrop-blur-md">
      <a href="#contenido-principal" className="skip-link visually-hidden">
        {isEn ? "Skip to main content" : "Saltar al contenido principal"}
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
        {/* Marca nítida en Modo Oscuro y Modo Claro */}
        <Link
          to={isEn ? "/en" : "/"}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-md py-0.5 transition-transform duration-200 hover:scale-[1.02]"
          aria-label={isEn ? "SalviaBIoT — Home" : "SalviaBIoT — Inicio"}
        >
          <BrandMark
            name="wordmark-compact"
            mode="informative"
            alt="SalviaBIoT"
            width={800}
            height={328}
            className="h-11 w-auto object-contain sm:h-12"
          />
        </Link>

        {/* Navegación Desktop limpia (5 enlaces + Más) */}
        <nav aria-label={isEn ? "Primary" : "Principal"} className="hidden items-center gap-0.5 xl:flex">
          <ul className="flex items-center gap-1">
            {primaryLinks.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={navLinkClass(item.activeColor, item.restingClass)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}

            <li ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={moreOpen}
                aria-haspopup="true"
                onClick={() => setMoreOpen((prev) => !prev)}
                className={`nav-tint-mandarin inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-lg px-3 text-sm font-medium transition-colors hover:bg-white/[0.05] ${
                  moreOpen ? "bg-white/[0.07] text-[#FB923C]" : "text-[#FDBA74]/85 hover:text-[#FB923C]"
                }`}
              >
                <span>{isEn ? "More" : "Más"}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              {moreOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-white/[0.14] bg-[#0B1117] p-2 shadow-2xl">
                  <ul className="space-y-0.5">
                    {moreLinks.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={() => setMoreOpen(false)}
                          className="flex min-h-[44px] items-center rounded-xl px-3 text-sm text-[#CBD5E1] transition-colors hover:bg-white/[0.06] hover:text-[#F8FAFC]"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <button
                        type="button"
                        onClick={() => {
                          setMoreOpen(false);
                          onOpenPlatformGateway();
                        }}
                        className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-xl px-3 text-left text-sm text-[#CBD5E1] transition-colors hover:bg-white/[0.06] hover:text-[#34D399]"
                      >
                        <span>{isEn ? "Pilot Platform" : "Plataforma Piloto"}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </li>
                  </ul>

                  <div className="mt-2 border-t border-white/[0.08] pt-2">
                    <p className="px-3 py-1 font-mono text-xs font-semibold tracking-wider text-[#10B981] uppercase">
                      {isEn ? "// Official Channels" : "// Redes Oficiales"}
                    </p>
                    <div className="grid grid-cols-2 gap-1.5 px-1 pb-1">
                      {SITE_CONFIG.socials.map((social) => (
                        <a
                          key={social.id}
                          href={social.url}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => setMoreOpen(false)}
                          aria-label={`${social.label} (${social.handle})`}
                          className="group flex min-h-[44px] items-center justify-between gap-2 rounded-xl border px-2.5 py-1.5 text-xs transition-all hover:bg-white/[0.06]"
                          style={{ borderColor: `${social.brandHex}40` }}
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <span
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border"
                              style={{
                                backgroundColor: `${social.brandHex}22`,
                                borderColor: `${social.brandHex}55`,
                                color: social.brandBrightHex,
                              }}
                            >
                              <SocialBrandIcon id={social.id} className="h-3.5 w-3.5" />
                            </span>
                            <span className="truncate font-semibold text-[#F8FAFC]">
                              {social.label}
                            </span>
                          </span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: social.brandBrightHex }}
                            aria-hidden="true"
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </li>
          </ul>
        </nav>

        {/* Acciones Derecha: Idioma + Tema + CTA Principal */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPlatformGateway}
            className="hidden min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-[#111922] px-3.5 font-display text-xs font-semibold tracking-tight text-[#F8FAFC] transition-colors hover:border-[#34D399]/60 hover:text-[#34D399] 2xl:inline-flex"
          >
            <span>{isEn ? "Platform" : "Plataforma"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <Link
            to={altLangPath}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-[#111922] px-2.5 font-mono text-xs font-bold text-[#CBD5E1] transition-colors hover:border-[#34D399]/60 hover:text-[#34D399]"
            aria-label={isEn ? "Cambiar a español" : "Cambiar a inglés (English)"}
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

          <Link
            to={isEn ? "/en/pilots" : "/pilotos"}
            className="hidden min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#10B981] px-4 py-2 font-display text-xs font-bold tracking-tight text-[#04130D] transition-colors hover:bg-[#34D399] sm:inline-flex"
          >
            <span>{isEn ? "Request pilot" : "Solicitar piloto"}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#111922] text-[#F8FAFC] transition-colors hover:border-[#10B981]/60 xl:hidden"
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
          aria-label={isEn ? "Mobile" : "Móvil"}
          className="border-t border-white/[0.08] bg-[#111922] px-4 py-4 xl:hidden"
        >
          <ul className="flex flex-col gap-1 text-sm font-medium text-[#CBD5E1]">
            <li>
              <NavLink
                to={isEn ? "/en" : "/"}
                end
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-xl px-3.5 transition-colors ${
                    isActive ? "bg-[#10B981]/12 text-[#34D399]" : "hover:bg-white/[0.05] hover:text-[#F8FAFC]"
                  }`
                }
              >
                {isEn ? "Home" : "Inicio"}
              </NavLink>
            </li>
            {[...primaryLinks, ...moreLinks].map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-xl px-3.5 transition-colors ${
                      isActive ? "bg-[#10B981]/12 text-[#34D399]" : "hover:bg-white/[0.05] hover:text-[#F8FAFC]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-3 border-t border-white/[0.08] pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPlatformGateway();
              }}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 font-display text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-white/[0.1]"
            >
              <span>{isEn ? "Pilot Platform" : "Plataforma Piloto"}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <p className="mt-4 px-1 font-mono text-xs font-semibold tracking-wider text-[#94A3B8] uppercase">
              {isEn ? "Channels" : "Redes oficiales"}
            </p>
            <div className="mt-2 grid grid-cols-6 gap-1.5">
              {SITE_CONFIG.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="flex min-h-[44px] items-center justify-center rounded-lg border border-white/[0.1] text-[#94A3B8] transition-colors hover:border-white/25 hover:text-[#F8FAFC]"
                >
                  <SocialBrandIcon id={social.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
