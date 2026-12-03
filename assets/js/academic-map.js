(async function () {
  const section = document.querySelector(".academic-story");
  if (!section || !window.L) return;

  const atlas = section.querySelector(".academic-atlas");
  const container = section.querySelector(".academic-map");
  const places = section.querySelector(".academic-places");
  const controls = section.querySelector(".academic-controls");
  const previous = section.querySelector(".academic-previous");
  const next = section.querySelector(".academic-next");
  const hint = section.querySelector(".academic-hint");
  const stations = Array.from(section.querySelectorAll(".academic-chapters li"), chapter => ({
    chapter,
    name: chapter.querySelector("h3").textContent,
    position: [Number(chapter.dataset.lat), Number(chapter.dataset.lng)],
    zoom: Number(chapter.dataset.zoom)
  }));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let map;
  let activeIndex = 0;

  try {
    const response = await fetch(container.dataset.geography);
    if (!response.ok) return;
    const geography = await response.json();

    atlas.hidden = false;
    map = L.map(container, {
      minZoom: 1, maxZoom: 7, zoomSnap: 0.25, scrollWheelZoom: false,
      zoomControl: false, zoomAnimation: !reducedMotion.matches,
      fadeAnimation: !reducedMotion.matches, preferCanvas: true,
      maxBounds: [[-85, -180], [85, 180]], maxBoundsViscosity: 0.9
    }).setView(stations[0].position, stations[0].zoom);

    L.control.zoom({
      zoomInTitle: container.dataset.zoomIn,
      zoomOutTitle: container.dataset.zoomOut
    }).addTo(map);
    L.geoJSON(geography, {
      interactive: false,
      style: { color: "#acbdb3", weight: 1, fillColor: "#f4f3e8", fillOpacity: 1 },
      attribution: '<a href="https://www.naturalearthdata.com/">Natural Earth</a>'
    }).addTo(map);

    const labelLayer = L.layerGroup().addTo(map);
    const countries = geography.features.map(feature => feature.properties)
      .sort((a, b) => a.rank - b.rank);
    const regionNames = typeof Intl.DisplayNames === "function"
      ? new Intl.DisplayNames([document.documentElement.lang || "en"], { type: "region" })
      : null;

    function drawCountryLabels() {
      labelLayer.clearLayers();
      const bounds = map.getBounds();
      const zoom = map.getZoom();
      const used = stations.filter(stop => bounds.contains(stop.position))
        .map(stop => map.latLngToContainerPoint(stop.position));
      for (const country of countries) {
        if (!bounds.contains(country.label) || country.rank > Math.max(1, zoom - 0.5)) continue;
        const point = map.latLngToContainerPoint(country.label);
        if (used.some(other => Math.abs(point.x - other.x) < 88 && Math.abs(point.y - other.y) < 28)) continue;
        const label = document.createElement("span");
        const validCode = /^[A-Z]{2}$/.test(country.country);
        label.textContent = regionNames && validCode ? regionNames.of(country.country) : country.name;
        L.marker(country.label, {
          icon: L.divIcon({ className: "academic-country", html: label, iconSize: [120, 14] }),
          pane: "shadowPane", interactive: false, keyboard: false
        }).addTo(labelLayer);
        used.push(point);
      }
    }

    const pin = L.divIcon({ className: "academic-marker", iconSize: [34, 36], iconAnchor: [17, 26] });
    stations.forEach((station, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = station.name;
      button.setAttribute("aria-controls", station.chapter.id);
      button.addEventListener("click", () => selectStation(index));
      places.append(button);
      station.button = button;

      const marker = L.marker(station.position, { icon: pin, title: station.name });
      marker.addTo(map);
      const element = marker.getElement();
      element.setAttribute("aria-label", station.name);
      element.addEventListener("keydown", event => {
        if (event.key === " ") {
          event.preventDefault();
          selectStation(index);
        }
      });
      const tooltip = document.createElement("span");
      tooltip.textContent = station.name;
      marker.bindTooltip(tooltip, { direction: "top", offset: [0, -23], opacity: 1 });
      marker.on("click", () => selectStation(index));
      station.marker = marker;
    });

    function selectStation(index) {
      map.stop();
      activeIndex = index;
      stations.forEach((station, i) => {
        const selected = i === index;
        station.chapter.hidden = !selected;
        station.button.setAttribute("aria-pressed", String(selected));
        station.marker.getElement().classList.toggle("is-active", selected);
        station.marker.setZIndexOffset(selected ? 1000 : 0);
        if (!selected) station.marker.closeTooltip();
      });
      const station = stations[index];
      const isNearby = map.distance(map.getCenter(), station.position) < 1200000;
      if (isNearby && !reducedMotion.matches) {
        map.flyTo(station.position, station.zoom, { duration: 0.55 });
      } else {
        map.setView(station.position, station.zoom, { animate: false });
      }
      station.marker.openTooltip();
      previous.disabled = index === 0;
      next.disabled = index === stations.length - 1;
    }

    previous.addEventListener("click", () => selectStation(activeIndex - 1));
    next.addEventListener("click", () => selectStation(activeIndex + 1));
    section.querySelector(".academic-overview").addEventListener("click", () => {
      map.stop();
      map.fitBounds(stations.map(station => station.position), { padding: [30, 45], animate: false });
    });
    map.on("moveend", drawCountryLabels);
    places.hidden = controls.hidden = hint.hidden = false;
    section.classList.add("is-interactive");
    selectStation(0);
    drawCountryLabels();
  } catch (error) {
    if (map) map.remove();
    atlas.hidden = places.hidden = controls.hidden = hint.hidden = true;
    section.classList.remove("is-interactive");
    stations.forEach(station => { station.chapter.hidden = false; });
    console.warn("The academic map could not be displayed.", error);
  }
})();
