import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Link } from "../components/common/AppLink";
import { SITE_CONFIG } from "../data/ecosystem";
import { usePageMeta } from "../hooks/usePageMeta";
import { useI18n } from "../i18n/useI18n";

export function PrivacyPage() {
  const { isEn, t } = useI18n();
  usePageMeta(t.meta.privacy);

  if (isEn) {
    const p = t.enViews.privacy;
    return (
      <div
        id="contenido-principal"
        tabIndex={-1}
        className="mx-auto max-w-4xl space-y-6 px-4 py-10 outline-none sm:px-6"
      >
        <header className="rounded-3xl border border-[#10B981]/35 bg-[#111922]/90 p-6 sm:p-8">
          <span className="font-mono text-xs font-bold text-[#34D399] uppercase">
            {p.eyebrow}
          </span>
          <h1 className="font-display mt-2 text-3xl font-extrabold text-[#F8FAFC]">
            {p.title}
          </h1>
          <p className="mt-2 text-xs text-[#94A3B8]">
            {p.bindingNote}{" "}
            <Link to={p.bindingLink} className="text-[#34D399] underline">
              {p.bindingLink}
            </Link>
            .
          </p>
        </header>

        <section className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#111922]/90 p-6 text-sm leading-relaxed text-[#CBD5E1]">
          <p>
            <strong>{p.controllerLabel}</strong> {p.controllerBody}
          </p>
          <p>
            <strong>{p.purposeLabel}</strong> {p.purposeBody}
          </p>
          <p>
            <strong>{p.sovereigntyLabel}</strong> {p.sovereigntyBody}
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

      <div className="mt-4 rounded-3xl border border-[#10B981]/30 bg-[#111922]/90 p-6 sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/40 bg-[#10B981]/12 px-3.5 py-1 font-mono text-xs font-bold tracking-[0.12em] text-[#34D399] uppercase">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Ley 1581 de 2012 · Colombia</span>
        </span>

        <h1 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Política de Privacidad y Tratamiento de Datos
        </h1>

        <p className="mt-2 font-mono text-xs text-[#94A3B8]">
          Última actualización: 5 de diciembre de 2026 · Versión 1.0
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
          <section>
            <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
              1. Responsable del Tratamiento
            </h2>
            <p className="mt-2">
              El responsable del tratamiento de los datos personales recolectados a
              través de <strong>{SITE_CONFIG.domain}</strong> es{" "}
              <strong className="text-[#F8FAFC]">
                {SITE_CONFIG.founder} (SalviaBIoT)
              </strong>
              , operando como persona natural desde{" "}
              <strong className="text-[#F8FAFC]">{SITE_CONFIG.location}</strong>.
              Canal oficial para consultas y ejercicio de derechos:{" "}
              <a
                href={`mailto:${SITE_CONFIG.emails.partnerships}`}
                className="font-mono text-[#34D399] underline underline-offset-4"
              >
                {SITE_CONFIG.emails.partnerships}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
              2. Datos que Recolectamos y Finalidades
            </h2>
            <p className="mt-2">
              En el formulario de solicitud de pilotos y alianzas (
              <code>/pilotos</code>) recolectamos únicamente los datos que tú
              decides entregar: nombre, organización o predio, municipio/vereda,
              rango altitudinal, correo electrónico, número de teléfono/WhatsApp y
              notas del proyecto. Sus finalidades exclusivas son:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                Evaluar la viabilidad técnica y territorial de un piloto o alianza.
              </li>
              <li>
                Contactarte y dar seguimiento a tu solicitud (correo o WhatsApp).
              </li>
              <li>
                Generar un radicado interno de trazabilidad para nuestro equipo.
              </li>
            </ul>
            <p className="mt-2">
              No vendemos tus datos, no enviamos boletines comerciales masivos ni
              compartimos tu información con terceros ajenos a la operación técnica.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
              3. Encargados Tecnológicos y Transferencia
            </h2>
            <p className="mt-2">
              Para procesar y responder tu ficha utilizamos infraestructura de
              alojamiento web y analítica sin cookies (Cloudflare), entrega de
              correo transaccional (Resend), limitación de envíos por red
              (Upstash) y registro interno de seguimiento (Notion). Dichos proveedores actúan
              bajo sus respectivas políticas de seguridad y únicamente para las
              finalidades descritas.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
              4. Derechos del Titular (ARCO)
            </h2>
            <p className="mt-2">
              De conformidad con la Ley 1581 de 2012, tienes derecho a{" "}
              <strong className="text-[#F8FAFC]">
                conocer, actualizar, rectificar y suprimir
              </strong>{" "}
              tus datos personales, así como a revocar la autorización otorgada,
              escribiendo a{" "}
              <a
                href={`mailto:${SITE_CONFIG.emails.partnerships}`}
                className="font-mono text-[#34D399] underline underline-offset-4"
              >
                {SITE_CONFIG.emails.partnerships}
              </a>
              . Responderemos en los plazos legales vigentes.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
              5. Soberanía del Dato Ambiental en Pilotos (Finca Zero)
            </h2>
            <p className="mt-2">
              Las series temporales ambientales recolectadas durante un piloto
              pertenecen al titular del predio o reserva. Su uso, exportación en
              formatos abiertos (CSV), anonimización para investigación o borrado
              se formaliza por escrito mediante la{" "}
              <strong className="text-[#F8FAFC]">
                Carta de Intención y Acuerdo de Piloto Finca Zero
              </strong>{" "}
              antes de instalar cualquier equipo en terreno.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
              6. Conservación y Cookies
            </h2>
            <p className="mt-2">
              Conservamos los registros de solicitudes de piloto mientras exista
              relación activa o seguimiento técnico, o hasta que solicites su
              supresión. Actualmente este portal no utiliza cookies publicitarias ni
              de rastreo entre sitios.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}

export default PrivacyPage;
