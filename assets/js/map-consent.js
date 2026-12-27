(function () {
  "use strict";
  const allowed = new Set([
    "https://tommihab.github.io/Hebron-StoryMap/#overview",
    "https://experience.arcgis.com/experience/b3d5ab018e5e46ba85facca4bc0b9f58",
    "https://bigearthdata-518316.projects.earthengine.app/view/blatten"
  ]);
  const key = "portfolio-map-preference-v1";
  const lifetime = 180 * 24 * 60 * 60 * 1000;
  const banner = document.getElementById("portfolio-privacy-banner");
  const settings = document.querySelector(".portfolio-privacy-settings");
  const individual = new Set();
  const stopped = new Set();
  let active = new Set();
  let preference = readPreference();
  function readPreference() {
    try {
      const record = JSON.parse(localStorage.getItem(key));
      return record && ["accept", "reject"].includes(record.choice) && record.expires > Date.now()
        ? record.choice : null;
    } catch (error) { return null; }
  }
  function showBanner(show, focus) {
    if (!banner) return;
    banner.hidden = !show;
    if (show && focus) banner.querySelector("h2").focus();
  }
  function render(gate, enabled) {
    const source = gate.dataset.mapSrc;
    const slot = gate.querySelector(".portfolio-map-frame");
    const notice = gate.querySelector(".portfolio-map-notice");
    const load = gate.querySelector(".portfolio-map-load");
    const unload = gate.querySelector(".portfolio-map-unload");
    if (!allowed.has(source) || !slot || !notice || !load || !unload) return;
    if (enabled) {
      if (!slot.querySelector("iframe")) {
        const frame = document.createElement("iframe");
        frame.title = gate.dataset.mapTitle;
        frame.className = gate.dataset.mapKind === "blatten" ? "portfolio-map-blatten" :
          "hebron-interactive-map" + (gate.dataset.mapKind === "story" ? " hebron-story-map" : "");
        frame.referrerPolicy = "no-referrer";
        frame.allowFullscreen = true;
        frame.src = source;
        slot.append(frame);
      }
    } else if (slot.firstChild) {
      slot.replaceChildren();
    }
    load.hidden = enabled;
    load.setAttribute("aria-expanded", String(enabled));
    unload.hidden = !enabled;
    notice.hidden = enabled && preference === "accept";
    gate.classList.toggle("is-auto-loaded", notice.hidden);
  }
  function sync() {
    const current = new Set(document.querySelectorAll(".portfolio-map-gate"));
    active.forEach(gate => {
      if (!current.has(gate)) {
        individual.delete(gate);
        stopped.delete(gate);
        render(gate, false);
      }
    });
    active = current;
    active.forEach(gate => render(gate, (preference === "accept" && !stopped.has(gate)) || individual.has(gate)));
  }
  function setPreference(choice, persist) {
    preference = choice;
    individual.clear();
    stopped.clear();
    if (persist) {
      try { localStorage.setItem(key, JSON.stringify({choice, expires: Date.now() + lifetime})); }
      catch (error) { /* Choice still applies to the current document. */ }
    }
    sync();
    showBanner(!choice, false);
  }
  if (settings) settings.hidden = false;
  showBanner(!preference, false);
  sync();
  document.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button) return;
    if (button === settings) { showBanner(true, true); return; }
    if (banner && banner.contains(button) && ["accept", "reject"].includes(button.dataset.mapPreference)) {
      setPreference(button.dataset.mapPreference, true);
      if (settings) settings.focus({preventScroll: true});
      return;
    }
    if (!button.matches(".portfolio-map-load, .portfolio-map-unload")) return;
    const gate = button.closest(".portfolio-map-gate");
    if (!gate || !allowed.has(gate.dataset.mapSrc)) return;
    if (button.matches(".portfolio-map-unload")) {
      individual.delete(gate);
      stopped.add(gate);
      render(gate, false);
      gate.querySelector(".portfolio-map-load").focus({preventScroll: true});
    } else {
      stopped.delete(gate);
      individual.add(gate);
      render(gate, true);
      const target = preference === "accept" ? gate.querySelector("iframe") : gate.querySelector(".portfolio-map-unload");
      if (target) target.focus({preventScroll: true});
    }
  });
  // Same-language soft navigation swaps article DOM; reconcile gates without reinitialising scripts.
  const content = document.querySelector(".initial-content");
  if (content) new MutationObserver(() => {
    const current = document.querySelectorAll(".portfolio-map-gate");
    if (current.length !== active.size || [...current].some(gate => !active.has(gate))) sync();
  }).observe(content, {childList: true, subtree: true});
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) setPreference(readPreference(), false);
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) setPreference(readPreference(), false);
  });
})();
