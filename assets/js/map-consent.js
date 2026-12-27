(function () {
  "use strict";
  const allowed = new Set([
    "https://tommihab.github.io/Hebron-StoryMap/#overview",
    "https://experience.arcgis.com/experience/b3d5ab018e5e46ba85facca4bc0b9f58",
    "https://bigearthdata-518316.projects.earthengine.app/view/blatten"
  ]);
  document.addEventListener("click", function (event) {
    const button = event.target.closest(".portfolio-map-load, .portfolio-map-unload");
    if (!button) return;
    const gate = button.closest(".portfolio-map-gate");
    const slot = gate.querySelector(".portfolio-map-frame");
    const load = gate.querySelector(".portfolio-map-load");
    const unload = gate.querySelector(".portfolio-map-unload");
    if (button === unload) {
      slot.replaceChildren();
      load.hidden = false;
      load.setAttribute("aria-expanded", "false");
      unload.hidden = true;
      load.focus();
      return;
    }
    const source = gate.dataset.mapSrc;
    if (!allowed.has(source) || slot.querySelector("iframe")) return;
    const frame = document.createElement("iframe");
    frame.title = gate.dataset.mapTitle;
    frame.className = gate.dataset.mapKind === "blatten" ? "portfolio-map-blatten" :
      "hebron-interactive-map" + (gate.dataset.mapKind === "story" ? " hebron-story-map" : "");
    frame.referrerPolicy = "no-referrer";
    frame.allowFullscreen = true;
    frame.src = source;
    slot.append(frame);
    load.hidden = true;
    load.setAttribute("aria-expanded", "true");
    unload.hidden = false;
    unload.focus();
  });
})();
