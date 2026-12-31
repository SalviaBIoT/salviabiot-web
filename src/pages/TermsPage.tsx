import { ArrowLeft, FileText } from "lucide-react";
import { Link } from "../components/common/AppLink";
import { SITE_CONFIG } from "../data/ecosystem";
import { usePageMeta } from "../hooks/usePageMeta";
import { useI18n } from "../i18n/useI18n";

export function TermsPage() {
  const { isEn, t } = useI18n();
  usePageMeta(t.meta.terms);

  if (isEn) {
    const tr = t.enViews.terms;
    return (
      <div
        id="contenido-principal"
        tabIndex={-1}
        className="mx-auto max-w-4xl space-y-6 px-4 py-10 outline-none sm:px-6"
      >
        <header className="rounded-3xl border border-[#38BDF8]/35 bg-[#111922]/90 p-6 sm:p-8">
          <span className="font-mono text-xs font-bold text-[#7DD3FC] uppercase">
            {tr.eyebrow}
          </span>
          <h1 className="font-display mt-2 text-3xl font-extrabold text-[#F8FAFC]">
            {tr.title}
          </h1>
          <p className="mt-2 text-xs text-[#94A3B8]">
            {tr.bindingNote}{" "}
            <Link to={tr.bindingLink} className="text-[#34D399] underline">
              {tr.bindingLink}
            </Link>
            .
          </p>
        </header>

        <section className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#111922]/90 p-6 text-sm leading-relaxed text-[#CBD5E1]">
          <p>
            <strong>{tr.scopeLabel}</strong> {tr.scopeBody}
          </p>
          <p>
            <strong>{tr.licensesLabel}</strong> {tr.licensesBody}
          </p>
          <p>
            <strong>{tr.trademarksLabel}</strong> {tr.trademarksBody}
          </p>
        </section>
      </div>
    );
  }

  return (
    <section
      className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14"
    >
      <Link
        to="/"
        className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs font-semibold text-[#94A3B8] transition-colors hover:text-[#34D399]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Volver al inicio</span>
      </Link>

      <div className="mt-4 rounded-3xl border border-white/[0.1] bg-[#111922]/90 p-6 sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/12 px-3.5 py-1 font-mono text-xs font-bold tracking-[0.12em] text-[#7DD3FC] uppercase">
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Términos y Licencias</span>
        </span>

        <h1 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Términos de Uso del Portal
        </h1>

        <p className="mt-2 font-mono text-xs text-[#94A3B8]">
          Última actualización: 5 de diciembre de 2026 · {SITE_CONFIG.domain}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
              1. Naturaleza Informativa y Etiquetas de Madurez
            </h2>
            <p className="mt-2">
              Este portal presenta el ecosistema SalviaBIoT con transparencia sobre
              el estado real de cada módulo mediante etiquetas explícitas:{" "}
              <strong>Validado en campo</strong>,{" "}
              <strong>Prototipo de banco</strong>, <strong>En diseño</strong> y{" "}
              <strong>Hoja de ruta</strong>. Las capacidades marcadas como{" "}
              <em>En diseño</em> o <em>Hoja de ruta</em> representan líneas de
              desarrollo y no constituyen oferta comercial inmediata ni garantía de
              disponibilidad.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
              2. Alcance del Simulador Mandarín
            </h2>
            <p className="mt-2">
              El laboratorio interactivo (<code>/simulador</code>) utiliza{" "}
              <strong className="text-[#F8FAFC]">
                datos sintéticos y reglas deterministas de demostración
              </strong>
              . Sus resultados son ilustrativos y no sustituyen asesoría
              agronómica profesional ni calibración específica en campo.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
              3. Propiedad Intelectual y Licencias
            </h2>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-white/[0.08]">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-white/[0.08] bg-[#0B1117]/80 font-mono text-xs text-[#94A3B8] uppercase">
                  <tr>
                    <th className="px-4 py-3">Activo</th>
                    <th className="px-4 py-3">Licencia</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.08]">
                  <tr>
                    <td className="px-4 py-3 font-semibold text-[#F8FAFC]">
                      Firmware de la estación TRB-MYU-KTR-001 y SalviaBIoT_Core
                    </td>
                    <td className="px-4 py-3">
                      <strong>Apache License 2.0</strong> (ver <code>LICENSE</code> y{" "}
                      <code>NOTICE</code> en el repositorio)
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-[#F8FAFC]">
                      Datasets CAMPO-001 a CAMPO-004 (CSV)
                    </td>
                    <td className="px-4 py-3">
                      <strong>CC BY 4.0</strong> (cita sugerida:{" "}
                      <em>SalviaBIoT (2026) — salviabiot.com/evidencia</em>)
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-[#F8FAFC]">
                      Código fuente del portal web (salviabiot-web)
                    </td>
                    <td className="px-4 py-3">
                      <strong>MIT License</strong>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-[#F8FAFC]">
                      Plataforma SalviaBIoT_Platform (Savia &amp; Mandarín)
                    </td>
                    <td className="px-4 py-3">
                      Software propietario · Todos los derechos reservados
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-[#F8FAFC]">
                      Marca SalviaBIoT, logotipos, insignias y nombres de estación
                    </td>
                    <td className="px-4 py-3">
                      Todos los derechos reservados ({SITE_CONFIG.founder})
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
              4. Contacto
            </h2>
            <p className="mt-2">
              Para consultas sobre acuerdos piloto, licenciamiento o uso de marca,
              escribe a{" "}
              <a
                href={`mailto:${SITE_CONFIG.emails.partnerships}`}
                className="font-mono text-[#34D399] underline underline-offset-4"
              >
                {SITE_CONFIG.emails.partnerships}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}

export default TermsPage;
