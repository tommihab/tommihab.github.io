document.documentElement.classList.remove("no-js");
document.documentElement.classList.add("js");
if (document.currentScript?.dataset.enableCopyCode === "true") window.enable_copy_code_button = true;

(function () {
  const root = document.documentElement;
  const preference = window.matchMedia("(prefers-color-scheme: dark)");
  let saved;
  try { saved = localStorage.getItem("portfolio-theme"); } catch (error) { /* Storage is optional. */ }
  function apply(theme) {
    root.dataset.theme = theme;
    const button = document.querySelector(".portfolio-theme-toggle");
    if (!button) return;
    const label = theme === "dark" ? button.dataset.lightLabel : button.dataset.darkLabel;
    button.setAttribute("aria-label", label);
    button.title = label;
  }
  apply(saved === "dark" || saved === "light" ? saved : preference.matches ? "dark" : "light");
  document.addEventListener("DOMContentLoaded", function () {
    const button = document.querySelector(".portfolio-theme-toggle");
    if (!button) return;
    button.hidden = false;
    apply(root.dataset.theme);
    button.addEventListener("click", function () {
      saved = root.dataset.theme === "dark" ? "light" : "dark";
      apply(saved);
      try { localStorage.setItem("portfolio-theme", saved); } catch (error) { /* Keep the selection for this page. */ }
    });
  });
  preference.addEventListener("change", function (event) {
    if (saved !== "dark" && saved !== "light") apply(event.matches ? "dark" : "light");
  });
  window.addEventListener("storage", function (event) {
    if (event.key !== "portfolio-theme") return;
    saved = event.newValue;
    apply(saved === "dark" || saved === "light" ? saved : preference.matches ? "dark" : "light");
  });
})();
