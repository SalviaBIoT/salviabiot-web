(function () {
  try {
    var saved = window.localStorage.getItem("salviabiot_theme");
    var theme = saved === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "light" ? "#E4E9F0" : "#0B1117");
    }
  } catch (e) {}

  // Intro de marca: se marca como pendiente ANTES del primer pintado para que
  // la portada nunca se vea antes de la animación. Solo en la home, una vez por
  // sesión de pestaña y sin «reducir movimiento».
  try {
    var path = window.location.pathname.replace(/\/+$/, "") || "/";
    var isHome = path === "/" || path === "/en";
    var seen = window.sessionStorage.getItem("salviabiot_intro_seen") === "1";
    var reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isHome && !seen && !reduced) {
      document.documentElement.classList.add("intro-pending");
    } else if (!isHome) {
      // Entrada directa por una página interna: no se muestra intro en la sesión.
      window.sessionStorage.setItem("salviabiot_intro_seen", "1");
    }
  } catch (e) {}
})();
