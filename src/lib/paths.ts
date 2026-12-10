/**
 * Cloudflare Pages sirve cada ruta prerenderizada como /ruta/index.html y
 * redirige /ruta -> /ruta/ con un 308. Los enlaces internos usan la forma con
 * barra final para evitar ese salto (rastreadores y visitas que abren el
 * enlace en una pestaña nueva).
 *
 * No se toca: la raíz, rutas que ya terminan en "/", archivos (último segmento
 * con extensión, p. ej. /data/x.csv), URL externas, mailto:, tel:, "#..." ni
 * rutas relativas.
 */
export function withTrailingSlash(to: string): string {
  if (!to.startsWith("/") || to.startsWith("//")) return to;

  const cut = to.search(/[?#]/);
  const path = cut === -1 ? to : to.slice(0, cut);
  const rest = cut === -1 ? "" : to.slice(cut);

  if (path === "/" || path.endsWith("/")) return to;
  const lastSegment = path.slice(path.lastIndexOf("/") + 1);
  if (lastSegment.includes(".")) return to;

  return `${path}/${rest}`;
}

/** Quita la barra final para comparar rutas ("/pilotos/" -> "/pilotos"). */
export function stripTrailingSlash(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}
