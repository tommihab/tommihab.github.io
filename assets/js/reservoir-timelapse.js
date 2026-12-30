(function () {
  "use strict";
  document.addEventListener("click", event => {
    const button = event.target.closest('button[aria-controls="reservoir-timelapse"]');
    if (!button) return;
    const video = document.getElementById("reservoir-timelapse");
    if (!video || !video.dataset.src) return;
    const play = video.hidden;
    if (play) {
      video.src = video.dataset.src;
      video.hidden = false;
      video.play().catch(() => {
        // Native controls allow manual playback when autoplay is unavailable.
      });
    } else {
      video.pause();
      video.hidden = true;
      video.removeAttribute("src");
      video.load();
    }
    button.textContent = play ? "Stop timelapse" : "Play timelapse";
    button.setAttribute("aria-expanded", String(play));
  });
})();
