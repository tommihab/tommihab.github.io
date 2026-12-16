(function () {
  function openInNewTab(link) {
    link.target = "_blank";
    link.relList.add("noopener");
  }

  document.querySelectorAll("a[href]").forEach(openInNewTab);

  // The theme can add links after the initial page render.
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (link) openInNewTab(link);
  }, { capture: true });
})();
