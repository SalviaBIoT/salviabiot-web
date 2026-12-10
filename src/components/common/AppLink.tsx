import {
  Link as RouterLink,
  NavLink as RouterNavLink,
  type LinkProps,
  type NavLinkProps,
  type To,
} from "react-router-dom";
import { withTrailingSlash } from "../../lib/paths";

// Envoltorios de Link/NavLink de react-router que escriben siempre la URL
// final que sirve Cloudflare Pages (con barra), sin cambiar su comportamiento.
function normalizeTo(to: To): To {
  if (typeof to === "string") return withTrailingSlash(to);
  return to.pathname ? { ...to, pathname: withTrailingSlash(to.pathname) } : to;
}

export function Link(props: LinkProps) {
  return <RouterLink {...props} to={normalizeTo(props.to)} />;
}

export function NavLink(props: NavLinkProps) {
  return <RouterNavLink {...props} to={normalizeTo(props.to)} />;
}
