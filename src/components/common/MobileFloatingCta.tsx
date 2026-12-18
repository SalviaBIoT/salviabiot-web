import { MessageSquare, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Link } from "./AppLink";
import { SITE_CONFIG } from "../../data/ecosystem";
import { stripTrailingSlash } from "../../lib/paths";

export function MobileFloatingCta() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  // Aparece tras bajar un poco: no tapa las cifras de la portada.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Con o sin barra final: en una visita directa Pages sirve "/pilotos/".
  const cleanPath = stripTrailingSlash(pathname);
  if (!scrolled || cleanPath === "/pilotos" || cleanPath === "/en/pilots") {
    return null;
  }

  const cleanWa = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
  const isEn = pathname.startsWith("/en");

  if (cleanWa) {
    return (
      <a
        href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
          isEn
            ? "Hello SalviaBIoT! I would like to learn more about a pilot."
            : "¡Hola SalviaBIoT! Quisiera información sobre un piloto en campo.",
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label={isEn ? "Chat on WhatsApp" : "Escribir por WhatsApp"}
        className="fixed right-4 bottom-4 z-40 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#10B981] px-4 py-3 font-mono text-xs font-extrabold text-[#04130D] shadow-[0_12px_30px_rgba(16,185,129,0.4)] transition-transform active:scale-95 md:hidden"
      >
        <MessageSquare className="h-4 w-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    );
  }

  return (
    <Link
      to={isEn ? "/en/pilots" : "/pilotos"}
      className="fixed right-4 bottom-4 z-40 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#10B981] px-4 py-3 font-mono text-xs font-extrabold text-[#04130D] shadow-[0_12px_30px_rgba(16,185,129,0.4)] transition-transform active:scale-95 md:hidden"
    >
      <Send className="h-4 w-4" aria-hidden="true" />
      <span>{isEn ? "Request Pilot" : "Solicitar piloto"}</span>
    </Link>
  );
}
