(function () {
  function markExternalLink(link) {
    if ((link.protocol === "https:" || link.protocol === "http:") && link.origin !== window.location.origin) {
      link.target = "_blank";
      link.relList.add("noopener");
    }
  }

  document.querySelectorAll("a[href]").forEach(markExternalLink);

  // The theme can add links after the initial page render.
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (link) markExternalLink(link);
  }, { capture: true });
})();
