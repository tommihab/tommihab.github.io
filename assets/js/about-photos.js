(function () {
  const strip = document.querySelector(".about-photo-strip");
  const dialog = document.querySelector(".about-photo-dialog");
  if (!strip || !dialog || typeof dialog.showModal !== "function") return;
  const image = dialog.querySelector("img");
  const closeButton = dialog.querySelector("button");
  let opener;
  strip.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link || link.target === "_blank" || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    image.src = link.href;
    image.alt = link.querySelector("img").alt;
    dialog.showModal();
    closeButton.focus();
  });
  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    image.removeAttribute("src");
    opener.focus({ preventScroll: true });
  });
})();
