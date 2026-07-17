/* ============================================
   RT FOODLAND — THEME (DARK MODE)
   ============================================ */

(function () {
  const saved = localStorage.getItem("rt_theme") || "light";
  if (saved === "dark") document.documentElement.setAttribute("data-theme", "dark");

  window.toggleTheme = function () {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("rt_theme", "light");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("rt_theme", "dark");
    }
  };
})();
