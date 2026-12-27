(function () {
  function markNewTabLink(link) {
    if (link.target === "_blank") link.relList.add("noopener");
    if (link.protocol !== "https:" && link.protocol !== "http:") return;

    const isPdf = /\.pdf$/i.test(link.pathname);
    const isSocialProfile = link.closest(".author__urls") &&
      /^(www\.)?(linkedin\.com|github\.com)$/.test(link.hostname);
    const isExternalFooterLink = link.closest(".page__footer") &&
      link.origin !== window.location.origin;

    if (isPdf || isSocialProfile || isExternalFooterLink) {
      link.target = "_blank";
      link.relList.add("noopener");
    }
  }

  document.querySelectorAll("a[href]").forEach(markNewTabLink);

  // The theme can add links after the initial page render.
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (link) markNewTabLink(link);
  }, { capture: true });
})();
