(function () {
  const nav = document.querySelector(".portfolio-nav");
  if (!nav) return;
  const button = nav.querySelector(".portfolio-menu-toggle");
  const languages = nav.querySelector(".portfolio-languages");
  const mobile = window.matchMedia("(max-width: 767px)");
  function setOpen(open) {
    if (nav.classList.contains("is-open") === open) return;
    nav.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? button.dataset.closeLabel : button.dataset.openLabel);
  }
  button.addEventListener("click", function () {
    const open = button.getAttribute("aria-expanded") !== "true";
    setOpen(open);
    if (open) languages.open = false;
  });
  nav.querySelector(".portfolio-nav-links").addEventListener("click", function (event) {
    const link = event.target.closest("a[href]");
    if (!link) return;
    // A normal click on the current menu destination is a true no-op:
    // keep the document, scroll position and current page state in place.
    const normalize = pathname => pathname.replace(/\/?$/, "/");
    const samePage = link.origin === location.origin &&
      normalize(link.pathname) === normalize(location.pathname) &&
      (!link.search || link.search === location.search) &&
      (!link.hash || link.hash === location.hash);
    if (samePage && event.button === 0 && !event.metaKey && !event.ctrlKey &&
        !event.shiftKey && !event.altKey && !link.hasAttribute("download") &&
        (!link.target || link.target === "_self")) {
      event.preventDefault();
      return;
    }
    setOpen(false);
  });
  languages.addEventListener("toggle", function () {
    if (languages.open && mobile.matches) setOpen(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener("click", function (event) {
    if (!nav.contains(event.target)) setOpen(false);
  });
  mobile.addEventListener("change", function () { setOpen(false); });
})();


/* Move one active-tab background instead of switching individual backgrounds. */
(function () {
  const list = document.querySelector(".portfolio-nav-links");
  if (!list) return;
  const links = Array.from(list.querySelectorAll("a[href]"));
  let pendingLink = null;
  let frame = 0;
  let ready = false;
  let lastGeometry = "";
  function refresh() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const active = pendingLink || list.querySelector('a[aria-current="page"]');
      if (!active || !active.getClientRects().length || !list.getClientRects().length) {
        list.classList.remove("halo-visible");
        return;
      }
      const box = active.getBoundingClientRect();
      const bounds = list.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const geometry = [box.left - bounds.left - list.clientLeft + list.scrollLeft,
        box.top - bounds.top - list.clientTop + list.scrollTop, box.width, box.height];
      const signature = geometry.join(",");
      if (signature !== lastGeometry) {
        lastGeometry = signature;
        ["--halo-x", "--halo-y", "--halo-width", "--halo-height"].forEach((name, i) => {
          list.style.setProperty(name, geometry[i] + "px");
        });
      }
      list.classList.add("has-sliding-halo", "halo-visible");
      if (!ready) {
        ready = true;
        requestAnimationFrame(() => requestAnimationFrame(() => list.classList.add("halo-animated")));
      }
    });
  }
  list.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (event.defaultPrevented || !link || link.origin !== location.origin || /\.pdf$/i.test(link.pathname) ||
        link.target || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (new URL(link.href).pathname === location.pathname) return;
    pendingLink = link;
    refresh();
  });
  const observer = new MutationObserver(() => {
    pendingLink = null;
    refresh();
  });
  observer.observe(list, { subtree: true, attributes: true, attributeFilter: ["aria-current"] });
  if ("ResizeObserver" in window) {
    const resize = new ResizeObserver(refresh);
    resize.observe(list);
    links.forEach(link => resize.observe(link));
  }
  window.addEventListener("resize", refresh, { passive: true });
  list.addEventListener("scroll", refresh, { passive: true });
  document.fonts?.ready.then(refresh);
  refresh();
})();

/* Keep the portfolio shell in place when navigating between its main sections. */
(function () {
  const nav = document.querySelector(".portfolio-nav");
  const main = document.querySelector("#main");
  const initial = main?.querySelector(":scope > .page");
  if (!nav || !initial || !main.querySelector(":scope > .sidebar") || !window.fetch) return;

  const links = [...nav.querySelectorAll(".portfolio-nav-links a")];
  const languages = [...nav.querySelectorAll(".portfolio-language-options a")];
  const path = url => url.pathname.replace(/\/?$/, "/");
  const routes = new Set(links.filter(a => a.origin === location.origin && !/\.pdf$/i.test(a.pathname))
    .map(a => path(new URL(a.href))));
  // Other layouts, language changes and standalone applications keep ordinary navigation.
  const initialPath = path(new URL(location.href));
  if (!routes.has(initialPath)) {
    if (![...routes].some(route => route.endsWith("/projects/") && initialPath.startsWith(route))) return;
    routes.add(initialPath);
  }

  const pageKey = url => path(url);
  const pages = new Map();
  const assets = new Set([...document.querySelectorAll("script[src], link[rel=stylesheet]")]
    .map(el => new URL(el.getAttribute("src") || el.getAttribute("href"), location.href).pathname));
  const routeStyle = doc => [...doc.head.querySelectorAll("style")]
    .find(el => /\.page__content\s+\.header-link\s*\{\s*display:\s*none/.test(el.textContent));
  const seoSelector = 'meta[name="description"],meta[name="robots"],meta[name="author"],meta[property^="og:"],link[rel="canonical"],link[rel="alternate"][hreflang],script[type="application/ld+json"]';
  const snapshot = (doc, article) => ({
    seo: [...doc.head.querySelectorAll(seoSelector)].map(el => el.cloneNode(true)),
    article,
    title: doc.title,
    active: [...doc.querySelectorAll(".portfolio-nav-links a")].map(a => a.getAttribute("aria-current")),
    languages: [...doc.querySelectorAll(".portfolio-language-options a")].map(a => a.getAttribute("href")),
    hidePermalinks: !!routeStyle(doc),
    scroll: 0
  });
  const firstUrl = new URL(location.href);
  let current = pageKey(firstUrl);
  let currentPage = snapshot(document, initial);
  pages.set(current, currentPage);
  let style = routeStyle(document);
  if (!style) {
    style = document.createElement("style");
    document.head.append(style);
  }
  let pending = null, pendingDestination = null, queued = null, switching = false;
  const prefetched = new Map();
  const hinted = new Set();
  let hoverTimer;

  function warmLink(a) {
    if (!a || navigator.connection?.saveData || /(^|-)2g$/.test(navigator.connection?.effectiveType || "")) return;
    const url = new URL(a.href);
    if (url.origin !== location.origin || url.search || url.hash) return;
    if (a.closest(".portfolio-languages")) {
      // Keep Jekyll's translated pages and warm the selected language document.
      if (path(url) === current || hinted.has(url.href)) return;
      hinted.add(url.href);
      const hint = document.createElement("link");
      hint.rel = "prefetch";
      hint.as = "document";
      hint.href = url.href;
      document.head.append(hint);
      return;
    }
    const key = pageKey(url);
    if (!routes.has(key) || pages.has(key) || prefetched.has(key)) return;
    const request = fetch(url.href, { priority: "low" }).then(response => {
      if (!response.ok) throw new Error("Page unavailable");
      return response.text();
    }).catch(() => { prefetched.delete(key); return null; });
    prefetched.set(key, request);
  }

  nav.addEventListener("pointerover", event => {
    if (event.pointerType === "touch") return;
    clearTimeout(hoverTimer);
    const a = event.target.closest("a[href]");
    if (a) hoverTimer = setTimeout(() => warmLink(a), 100);
  });
  nav.addEventListener("pointerout", () => clearTimeout(hoverTimer));
  nav.addEventListener("focusin", event => warmLink(event.target.closest("a[href]")));

  // Warm the projects document only after the initial page and its assets have loaded.
  const warmProjects = () => {
    if (document.visibilityState !== "visible" || navigator.connection?.saveData || /(^|-)3g$/.test(navigator.connection?.effectiveType || "")) return;
    warmLink(links.find(a => a.pathname.endsWith("/projects/")));
  };
  const scheduleWarmProjects = () => {
    if ("requestIdleCallback" in window) requestIdleCallback(warmProjects, { timeout: 2500 });
    else setTimeout(warmProjects, 1200);
  };
  if (document.readyState === "complete") scheduleWarmProjects();
  else window.addEventListener("load", scheduleWarmProjects, { once: true });

  async function loadAssets(doc, url, kind) {
    const selector = kind === "style" ? "link[rel=stylesheet]" : "script[src]";
    for (const source of doc.head.querySelectorAll(selector)) {
      const address = new URL(source.getAttribute(kind === "style" ? "href" : "src"), url);
      if (address.origin !== location.origin || assets.has(address.pathname)) continue;
      if (!/\/assets\/(?:css\/(?:about|cde-blog)\.css|js\/(?:academic-map|about-photos|cde-blog)\.js|vendor\/d3-7\.9\.0\/d3\.min\.js)$/.test(address.pathname)) continue;
      const element = document.createElement(kind === "style" ? "link" : "script");
      const loaded = new Promise((resolve, reject) => {
        element.onload = resolve;
        element.onerror = reject;
      });
      if (kind === "style") {
        element.rel = "stylesheet";
        element.href = address.href;
        const design = [...document.querySelectorAll("link[rel=stylesheet]")].find(el => el.href.includes("/portfolio-design.css"));
        document.head.insertBefore(element, design || null);
      } else {
        element.src = address.href;
        document.head.append(element);
      }
      try { await loaded; } catch (error) { element.remove(); throw error; }
      assets.add(address.pathname);
    }
  }

  function scrollToPage(url, back, page) {
    if (back) { window.scrollTo(0, page.scroll); return; }
    let anchor;
    try { anchor = url.hash && document.getElementById(decodeURIComponent(url.hash.slice(1))); } catch (_) {}
    if (anchor) anchor.scrollIntoView();
    else window.scrollTo(0, 0);
  }

  async function navigate(url, back = false) {
    if (!back && pendingDestination === url.href) return;
    if (switching) { queued = [url, back]; return; }
    pending?.abort();
    const controller = new AbortController();
    pending = controller;
    pendingDestination = url.href;
    const key = pageKey(url);
    if (key === current) {
      pendingDestination = null;
      scrollToPage(url, back, currentPage);
      return;
    }
    try {
      // Give the navigation highlight a painted frame before importing a new page.
      if (!back && !pages.has(key) && !document.hidden) await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      if (controller.signal.aborted) return;
      let page = pages.get(key), nextDoc;
      if (!page) {
        let html = prefetched.has(key) ? await prefetched.get(key) : null;
        if (!html) {
          const response = await fetch(url.href, { signal: controller.signal });
          if (!response.ok) throw new Error("Page unavailable");
          html = await response.text();
        }
        if (controller.signal.aborted) return;
        prefetched.delete(key);
        nextDoc = new DOMParser().parseFromString(html, "text/html");
        const article = nextDoc.querySelector("#main > .page");
        if (!article || !nextDoc.querySelector("#main > .sidebar") ||
            nextDoc.documentElement.lang !== document.documentElement.lang) throw new Error("Different layout");
        page = snapshot(nextDoc, document.importNode(article, true));
        await loadAssets(nextDoc, url, "style");
      }
      if (controller.signal.aborted) return;
      switching = true;
      currentPage.scroll = window.scrollY;
      if (!back) history.pushState({ portfolio: true }, "", url.href);
      currentPage.article.replaceWith(page.article);
      currentPage = page;
      current = key;
      pages.set(key, page);
      document.title = page.title;
      document.head.querySelectorAll(seoSelector).forEach(el => el.remove());
      page.seo.forEach(el => document.head.append(document.importNode(el, true)));
      links.forEach((a, i) => page.active[i] ? a.setAttribute("aria-current", page.active[i]) : a.removeAttribute("aria-current"));
      languages.forEach((a, i) => { if (page.languages[i]) a.setAttribute("href", page.languages[i]); });
      style.textContent = page.hidePermalinks ? ".page__content .header-link { display: none; }" : "";
      if (nextDoc) {
        // The original, route-specific scripts run once per visited section.
        await loadAssets(nextDoc, url, "script");
        if (!page.hidePermalinks) {
          page.article.querySelectorAll(".page__content :is(h1,h2,h3,h4,h5,h6)[id]").forEach(heading => {
            if (heading.querySelector(".header-link")) return;
            const a = document.createElement("a");
            a.className = "header-link";
            a.href = "#" + heading.id;
            a.title = "Permalink";
            a.innerHTML = '<span class="sr-only">Permalink</span><i class="fas fa-link"></i>';
            heading.append(a);
          });
        }
      }
      const heading = page.article.querySelector("h1") || page.article;
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
      scrollToPage(url, back, page);
    } catch (error) {
      if (!controller.signal.aborted) {
        if (back || location.href === url.href) location.reload();
        else location.assign(url.href);
      }
    } finally {
      if (pending === controller) pendingDestination = null;
      if (switching && pending === controller) {
        switching = false;
        if (queued) {
          const next = queued;
          queued = null;
          navigate(...next);
        }
      }
    }
  }

  // Wait for the initial theme and page scripts, then preserve their live DOM.
  document.addEventListener("DOMContentLoaded", () => {
    history.scrollRestoration = "manual";
    document.addEventListener("click", event => {
      const a = event.target.closest("a[href]");
      if (!a || event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey || a.hasAttribute("download") ||
          (a.target && a.target !== "_self")) return;
      const url = new URL(a.href);
      if (url.origin !== location.origin || !routes.has(path(url)) ||
          (url.search && url.search !== location.search) || pageKey(url) === current || a.closest(".portfolio-languages")) return;
      event.preventDefault();
      navigate(url);
    });
    window.addEventListener("popstate", () => {
      const url = new URL(location.href);
      if (routes.has(path(url)) && pageKey(url) !== current) navigate(url, true);
      else if (!routes.has(path(url))) location.reload();
    });
  });
})();
