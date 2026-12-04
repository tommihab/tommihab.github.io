(function () {
  const nav = document.querySelector(".portfolio-nav");
  if (!nav) return;
  const button = nav.querySelector(".portfolio-menu-toggle");
  const languages = nav.querySelector(".portfolio-languages");
  const mobile = window.matchMedia("(max-width: 767px)");
  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? button.dataset.closeLabel : button.dataset.openLabel);
  }
  button.addEventListener("click", function () {
    const open = button.getAttribute("aria-expanded") !== "true";
    setOpen(open);
    if (open) languages.open = false;
  });
  nav.querySelector(".portfolio-nav-links").addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });
  languages.addEventListener("toggle", function () {
    if (languages.open && mobile.matches) setOpen(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener("click", function (event) {
    if (!nav.contains(event.target)) setOpen(false);
  });
  mobile.addEventListener("change", function () { setOpen(false); });
})();
