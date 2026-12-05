import { ArrowRight, Cpu, GraduationCap, Mail, ShieldCheck, User } from "lucide-react";
import { Link } from "react-router-dom";
import { SITE_CONFIG } from "../data/ecosystem";
import { usePageMeta } from "../hooks/usePageMeta";

export function TeamPage() {
  usePageMeta({
    title: "Equipo, Trayectoria y Frontera Institucional | SalviaBIoT",
    description:
      "Conoce al fundador de SalviaBIoT en Pereira, Colombia, su formación en Ingeniería Electrónica UTP y la separación transparente frente a proyectos académicos.",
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
          <span>Quiénes Somos</span>
        </span>
        <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Ingeniería hecha en Pereira para el territorio
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
          SalviaBIoT es una iniciativa independiente de tecnología ambiental
          enfocada en hardware embebido confiable, plataformas Local-First y
          evidencia verificable en campo.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-12">
        {/* Fundador */}
        <section className="rounded-3xl border border-white/[0.1] bg-[#111922]/90 p-6 md:col-span-7 sm:p-8">
          <div className="flex items-center gap-3 font-mono text-xs font-bold text-[#34D399] uppercase">
            <Cpu className="h-4 w-4" aria-hidden="true" />
            <span>Fundador y Arquitecto</span>
          </div>
          <h2 className="font-display mt-3 text-2xl font-bold text-[#F8FAFC]">
            {SITE_CONFIG.founder}
          </h2>
          <p className="mt-1 font-mono text-xs text-[#94A3B8]">
            {SITE_CONFIG.founderRole} · {SITE_CONFIG.location}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
            Estudiante de Ingeniería Electrónica en la Universidad Tecnológica de
            Pereira (UTP), Técnico en Sistemas (SENA) y documentalista de alta
            montaña. Diseña la arquitectura completa de SalviaBIoT: firmware
            modular en C++17 (ESP32), análisis de series temporales en Python y
            comunicación técnica en territorio.
          </p>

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
        </section>

        {/* Frontera institucional */}
        <section className="rounded-3xl border border-[#38BDF8]/30 bg-[#111922]/90 p-6 md:col-span-5 sm:p-8">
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
            <strong className="text-[#F8FAFC]">MUCEM</strong> de la UTP, el código,
            marca y repositorios de <strong className="text-[#F8FAFC]">SalviaBIoT</strong>{" "}
            se mantienen física y jurídicamente independientes.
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
