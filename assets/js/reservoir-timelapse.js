(function () {
  "use strict";
  document.addEventListener("click", event => {
    const button = event.target.closest('button[aria-controls="reservoir-timelapse"]');
    if (!button) return;
    const image = document.getElementById("reservoir-timelapse");
    if (!image || !image.dataset.src) return;
    const play = image.hidden;
    if (play) {
      image.src = image.dataset.src;
      image.hidden = false;
    } else {
      image.hidden = true;
      image.removeAttribute("src");
    }
    button.textContent = play ? "Stop timelapse" : "Play timelapse";
    button.setAttribute("aria-expanded", String(play));
  });
})();
