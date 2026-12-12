(() => {
  "use strict";
  const cards = [...document.querySelectorAll(".cde-activity")];
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!cards.length || preference.matches || !("IntersectionObserver" in window)) return;
  let observer;
  const revealAll = () => {
    cards.forEach(card => card.classList.remove("cde-awaiting"));
    if (observer) observer.disconnect();
  };
  try {
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("cde-awaiting");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
    cards.forEach(card => {
      // Keep initially visible entries readable immediately; animate later entries.
      if (card.getBoundingClientRect().top >= window.innerHeight) {
        card.classList.add("cde-awaiting");
        observer.observe(card);
      }
    });
    preference.addEventListener("change", revealAll);
    window.addEventListener("beforeprint", revealAll);
  } catch (_) {
    revealAll();
  }
})();
