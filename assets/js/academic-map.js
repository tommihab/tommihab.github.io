(async function () {
  const section = document.querySelector(".academic-story");
  if (!section) return;
  const atlas = section.querySelector(".academic-atlas");
  const globe = atlas.querySelector(".academic-map");
  const canvas = globe.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const places = section.querySelector(".academic-places");
  const controls = section.querySelector(".academic-controls");
  const prev = controls.querySelector(".academic-previous");
  const next = controls.querySelector(".academic-next");
  const plus = atlas.querySelector(".academic-zoom-in");
  const minus = atlas.querySelector(".academic-zoom-out");
  const hint = section.querySelector(".academic-hint");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const stations = Array.from(section.querySelectorAll(".academic-chapters li"), chapter => ({
    chapter,
    name: chapter.querySelector("h3").textContent,
    position: [+chapter.dataset.lng, +chapter.dataset.lat],
    zoom: +chapter.dataset.zoom
  }));

  try {
    // Load the world map and its renderer only when the academic section is near the viewport.
    if ("IntersectionObserver" in window) {
      await new Promise(resolve => {
        const observer = new IntersectionObserver(entries => {
          if (entries.some(entry => entry.isIntersecting)) {
            observer.disconnect();
            resolve();
          }
        }, { rootMargin: "500px" });
        observer.observe(section);
      });
    }
    const loadD3 = () => window.d3 ? Promise.resolve() : new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = globe.dataset.d3;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
    const [response] = await Promise.all([fetch(globe.dataset.geography), loadD3()]);
    if (!response.ok) return;
    const world = await response.json();
    // The midpoint of the two most distant stops shows both Europe and Australia.
    const first = stations[0].position;
    const farthest = d3.greatest(stations, s => d3.geoDistance(first, s.position));
    const overview = d3.geoInterpolate(first, farthest.position)(0.5);
    const projection = d3.geoOrthographic().precision(.6);
    const path = d3.geoPath(projection, ctx);
    const grid = d3.geoGraticule().step([15, 15])();
    const names = typeof Intl.DisplayNames === "function"
      ? new Intl.DisplayNames([document.documentElement.lang || "en"], { type: "region" }) : null;
    const labels = world.features.map(({ properties: p }) => ({
      name: names && /^[A-Z]{2}$/.test(p.country) ? names.of(p.country) : p.name,
      point: [p.label[1], p.label[0]], rank: p.rank
    })).sort((a, b) => a.rank - b.rank);
    const maxZoom = 24;
    const spinToggle = atlas.querySelector(".academic-spin");
    let spinPaused = false, inView = false, lastSpin = 0, spinFrame = 0;

    function spin(now) {
      spinFrame = 0;
      if (!inView || !section.isConnected || document.hidden || reducedMotion.matches || spinPaused) return;
      // Cap passive rotation at roughly 30 frames per second.
      if (lastSpin && now - lastSpin < 32) {
        spinFrame = requestAnimationFrame(spin);
        return;
      }
      const elapsed = lastSpin ? Math.min(now - lastSpin, 50) : 0;
      lastSpin = now;
      if (elapsed && zoom <= 1 && !flight && !drag && baseRadius &&
          !globe.querySelector(".academic-marker:focus-visible")) {
        center = [((center[0] - elapsed * .006 + 540) % 360) - 180, center[1]];
        draw();
      }
      spinFrame = requestAnimationFrame(spin);
    }

    function syncSpin() {
      cancelAnimationFrame(spinFrame);
      lastSpin = 0;
      spinToggle.hidden = reducedMotion.matches;
      spinToggle.dataset.paused = String(spinPaused);
      spinToggle.setAttribute("aria-label", spinPaused ? spinToggle.dataset.play : spinToggle.dataset.pause);
      spinToggle.title = spinToggle.getAttribute("aria-label");
      spinFrame = inView && !document.hidden && !reducedMotion.matches && !spinPaused
        ? requestAnimationFrame(spin) : 0;
    }

    let center = overview, zoom = 1, active = 0, flight = 0;
    let width, height, baseRadius, horizontalOffset, drag;
    const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
    const visible = point => d3.geoDistance(center, point) < Math.PI / 2 - .008;

    function drawGeography(shape, fill, stroke, weight) {
      ctx.beginPath();
      path(shape);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      ctx.strokeStyle = stroke;
      ctx.lineWidth = weight;
      ctx.stroke();
    }

    function drawPins() {
      const pins = [];
      for (const station of stations) {
        const [x, y] = projection(station.position);
        station.marker.hidden = !visible(station.position) || x < 0 || y < 0 || x > width || y > height;
        if (!station.marker.hidden) pins.push({ station, x, y, anchorX: x, anchorY: y });
      }
      // Keep neighbouring pins selectable when the whole globe is visible.
      for (let pass = 0; pass < 9; pass++) {
        for (let i = 0; i < pins.length; i++) {
          for (let j = i + 1; j < pins.length; j++) {
            const a = pins[i], b = pins[j];
            const dx = b.x - a.x || .001, dy = b.y - a.y;
            const distance = Math.hypot(dx, dy);
            if (distance >= 34) continue;
            const shift = (34 - distance) / (2 * distance);
            a.x -= dx * shift; a.y -= dy * shift;
            b.x += dx * shift; b.y += dy * shift;
          }
        }
      }
      ctx.lineWidth = 1;
      ctx.strokeStyle = "#294e57";
      for (const pin of pins) {
        pin.x = clamp(pin.x, 16, width - 16);
        pin.y = clamp(pin.y, 16, height - 16);
        if (Math.hypot(pin.x - pin.anchorX, pin.y - pin.anchorY) > 4) {
          ctx.beginPath();
          ctx.moveTo(pin.anchorX, pin.anchorY);
          ctx.lineTo(pin.x, pin.y);
          ctx.stroke();
        }
        pin.station.marker.style.transform = "translate(" + (pin.x - 16) + "px," + (pin.y - 16) + "px)";
      }
      return pins;
    }

    function drawLabels(pins) {
      if (zoom < 3) return;
      const used = pins.map(p => [p.x, p.y - 12]);
      ctx.font = "600 12px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#244b4b";
      for (const label of labels) {
        if (label.rank > zoom || !visible(label.point)) continue;
        const [x, y] = projection(label.point);
        if (x < 32 || x > width - 32 || y < 22 || y > height - 22) continue;
        if (used.some(([px, py]) => Math.abs(px - x) < 82 && Math.abs(py - y) < 27)) continue;
        ctx.fillText(label.name, x, y);
        used.push([x, y]);
      }
    }

    function draw() {
      const x = width / 2 + horizontalOffset, y = height / 2, r = baseRadius * zoom;
      projection.translate([x, y]).scale(r).rotate([-center[0], -center[1]])
        .clipExtent([[0, 0], [width, height]]);
      ctx.clearRect(0, 0, width, height);

      // Fade the halo into the page outside the globe's rim.
      const haloRadius = r + Math.min(r * .16, 28);
      const halo = ctx.createRadialGradient(x, y, r, x, y, haloRadius);
      halo.addColorStop(0, "rgba(110,193,186,.38)");
      halo.addColorStop(.35, "rgba(110,193,186,.18)");
      halo.addColorStop(1, "rgba(110,193,186,0)");
      ctx.beginPath();
      ctx.arc(x, y, haloRadius, 0, 2 * Math.PI);
      ctx.fillStyle = halo;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fillStyle = "#5b9096"; ctx.fill();
      drawGeography(world, "#dceade", "#789b89", .65);
      drawGeography(grid, null, "rgba(232,247,241,.25)", .65);
      const light = ctx.createRadialGradient(x - r * .32, y - r * .38, r * .04, x, y, r);
      light.addColorStop(0, "rgba(248,255,247,.35)");
      light.addColorStop(.43, "rgba(239,254,246,.11)");
      light.addColorStop(.7, "rgba(34,93,96,0)");
      light.addColorStop(1, "rgba(23,51,57,.44)");
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fillStyle = light; ctx.fill();
      const rim = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
      rim.addColorStop(0, "#e1faf0");
      rim.addColorStop(.48, "#9cd3cb");
      rim.addColorStop(1, "#467578");
      ctx.strokeStyle = rim;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      drawLabels(drawPins());
      minus.disabled = zoom <= 1;
      plus.disabled = zoom >= maxZoom;
    }

    function resize() {
      width = globe.clientWidth; height = globe.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      horizontalOffset = matchMedia('(min-width: 900px)').matches ? Math.min(width * .05, 30) : 0;
      baseRadius = Math.min(width * .40, height * .42);
      draw();
    }

    function stopFlight() { cancelAnimationFrame(flight); flight = 0; }

    function flyTo(destination, targetZoom) {
      stopFlight();
      const startZoom = zoom;
      const route = d3.geoInterpolate(center, destination);
      const wideTurn = route.distance > .75;
      const duration = wideTurn ? 1950 : 850;
      const depart = wideTurn && startZoom > 1.2 ? .26 : 0;
      const arrive = wideTurn && targetZoom > 1.2 ? .67 : 1;
      const overviewZoom = Math.min(startZoom, targetZoom, 1.05);
      const mixZoom = (from, to, t) => from * (to / from) ** d3.easeCubicInOut(t);
      const start = performance.now();

      function frame(now) {
        const t = reducedMotion.matches ? 1 : clamp((now - start) / duration, 0, 1);
        if (t >= 1) {
          center = destination; zoom = targetZoom; flight = 0;
          draw(); return;
        }
        if (wideTurn) {
          const turn = clamp((t - depart * .55) / (arrive - depart * .55), 0, 1);
          center = route(d3.easeCubicInOut(turn));
          if (t < depart) zoom = mixZoom(startZoom, overviewZoom, t / depart);
          else if (t > arrive) zoom = mixZoom(overviewZoom, targetZoom, (t - arrive) / (1 - arrive));
          else zoom = overviewZoom;
        } else {
          center = route(d3.easeCubicInOut(t));
          zoom = mixZoom(startZoom, targetZoom, t);
        }
        draw();
        flight = requestAnimationFrame(frame);
      }
      frame(start);
    }

    function selectStation(index, travel = true) {
      active = index;
      stations.forEach((s, i) => {
        s.chapter.hidden = i !== index;
        s.button.setAttribute("aria-pressed", String(i === index));
        s.marker.setAttribute("aria-pressed", String(i === index));
      });
      prev.disabled = index === 0;
      next.disabled = index === stations.length - 1;
      if (travel) flyTo(stations[index].position, stations[index].zoom);
    }

    stations.forEach((s, i) => {
      const button = document.createElement("button");
      button.type = "button"; button.textContent = s.name;
      button.setAttribute("aria-controls", s.chapter.id);
      s.button = button; places.append(button);
      const marker = document.createElement("button");
      marker.type = "button"; marker.className = "academic-marker";
      marker.setAttribute("aria-controls", s.chapter.id);
      const label = document.createElement("span");
      label.textContent = s.name; marker.append(label);
      s.marker = marker; globe.append(marker);
      for (const target of [button, marker]) target.addEventListener("click", () => selectStation(i));
    });

    prev.addEventListener("click", () => selectStation(active - 1));
    next.addEventListener("click", () => selectStation(active + 1));
    atlas.querySelector(".academic-overview").addEventListener("click", () => flyTo(overview, 1));
    function stepZoom(factor) {
      stopFlight(); zoom = clamp(zoom * factor, 1, maxZoom); draw();
    }
    plus.addEventListener("click", () => stepZoom(1.6));
    minus.addEventListener("click", () => stepZoom(1 / 1.6));

    function rotate(dx, dy) {
      const step = 57.3 / (baseRadius * zoom);
      center = [((center[0] + dx * step + 540) % 360) - 180, clamp(center[1] + dy * step, -89, 89)];
      draw();
    }
    canvas.addEventListener("pointerdown", event => {
      if (!event.isPrimary || event.button !== 0) return;
      stopFlight(); drag = [event.clientX, event.clientY];
      canvas.setPointerCapture(event.pointerId);
      globe.classList.add("is-dragging");
    });
    canvas.addEventListener("pointermove", event => {
      if (!drag || !event.isPrimary) return;
      rotate(drag[0] - event.clientX, event.clientY - drag[1]);
      drag = [event.clientX, event.clientY];
    });
    function endDrag(event) {
      if (!drag || !event.isPrimary) return;
      drag = null;
      lastSpin = 0;
      globe.classList.remove("is-dragging");
    }

    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);
    canvas.addEventListener("lostpointercapture", endDrag);
    globe.addEventListener("keydown", event => {
      if (event.target !== globe) return;
      const steps = { ArrowLeft: [-30, 0], ArrowRight: [30, 0], ArrowUp: [0, 30], ArrowDown: [0, -30] };
      if (steps[event.key]) { stopFlight(); rotate(...steps[event.key]); }
      else if (event.key === "Home") flyTo(overview, 1);
      else if (event.key === "+" || event.key === "=") stepZoom(1.6);
      else if (event.key === "-") stepZoom(1 / 1.6);
      else return;
      event.preventDefault();
    });

    atlas.hidden = places.hidden = controls.hidden = hint.hidden = false;
    section.classList.add("is-interactive");
    const defaultStation = stations.findIndex(s => s.chapter.id === "station-salzburg");
    selectStation(defaultStation >= 0 ? defaultStation : 0, false);
    resize();
    new ResizeObserver(resize).observe(globe);
    spinToggle.addEventListener("click", () => { spinPaused = !spinPaused; syncSpin(); });
    reducedMotion.addEventListener("change", syncSpin);
    document.addEventListener("visibilitychange", syncSpin);
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncSpin();
    }).observe(globe);
  } catch (error) {
    atlas.hidden = places.hidden = controls.hidden = hint.hidden = true;
    section.classList.remove("is-interactive");
    stations.forEach(s => { s.chapter.hidden = false; });
    console.warn("The academic globe could not be displayed.", error);
  }
})();
