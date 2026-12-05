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
})();
