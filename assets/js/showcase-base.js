/* PRUD Studio — Shared Registry, Scroll Reveals & Floating Dock */
(function () {
  window.PRUD_SITES = [
    { id: 1, slug: "01-aether-ai", num: "01", title: "AETHER.AI", niche: "AI SaaS & Нейросети", style: "Dark Aurora & Glass", path: "sites/01-aether-ai/index.html" },
    { id: 2, slug: "02-kuro-arch", num: "02", title: "KURO ARCH", niche: "Архитектурное бюро", style: "Swiss Minimalism", path: "sites/02-kuro-arch/index.html" },
    { id: 3, slug: "03-velvet-bistro", num: "03", title: "VELVET & EMBER", niche: "Авторский ресторан", style: "Warm Dark Luxury", path: "sites/03-velvet-bistro/index.html" },
    { id: 4, slug: "04-pulse-fintech", num: "04", title: "PULSE BANK", niche: "FinTech и Необанк", style: "Bento + 3D Card", path: "sites/04-pulse-fintech/index.html" },
    { id: 5, slug: "05-nordic-clinic", num: "05", title: "NORDIC DENT", niche: "MedTech и Клиника", style: "Clean Medical", path: "sites/05-nordic-clinic/index.html" },
    { id: 6, slug: "06-volt-motors", num: "06", title: "VOLT MOTORS", niche: "Электромобили", style: "Automotive Kinetic", path: "sites/06-volt-motors/index.html" },
    { id: 7, slug: "07-aura-beauty", num: "07", title: "AURA BOTANICA", niche: "Косметика и SPA", style: "Organic Luxury", path: "sites/07-aura-beauty/index.html" },
    { id: 8, slug: "08-apex-fitness", num: "08", title: "APEX CLUB", niche: "Фитнес и Биохакинг", style: "Neo-Brutalism", path: "sites/08-apex-fitness/index.html" },
    { id: 9, slug: "09-terra-estate", num: "09", title: "TERRA ESTATE", niche: "Элитная недвижимость", style: "Architectural Luxury", path: "sites/09-terra-estate/index.html" },
    { id: 10, slug: "10-nova-edu", num: "10", title: "NOVA ACADEMY", niche: "EdTech Платформа", style: "Vibrant Modern", path: "sites/10-nova-edu/index.html" },
    { id: 11, slug: "11-mono-fashion", num: "11", title: "MONO STUDIO", niche: "Модный E-commerce", style: "Fashion Editorial", path: "sites/11-mono-fashion/index.html" },
    { id: 12, slug: "12-nexus-agency", num: "12", title: "NEXUS DIGITAL", niche: "Digital & 3D Агентство", style: "Kinetic Type", path: "sites/12-nexus-agency/index.html" },
    { id: 13, slug: "13-solis-travel", num: "13", title: "SOLIS EXPEDITIONS", niche: "Авторские туры", style: "Atmospheric Cinematic", path: "sites/13-solis-travel/index.html" },
    { id: 14, slug: "14-kinetik-logistics", num: "14", title: "KINETIK LOGISTICS", niche: "Многостраничный B2B (5 стр.)", style: "Corporate Bento", path: "sites/14-kinetik-logistics/index.html" },
    { id: 15, slug: "15-lumina-events", num: "15", title: "LUMINA FEST 2026", niche: "Фестиваль и Ивенты", style: "Neon Kinetic", path: "sites/15-lumina-events/index.html" }
  ];

  function initReveals() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    function checkVisible() {
      var vh = window.innerHeight || document.documentElement.clientHeight || 800;
      items.forEach(function (el) {
        if (el.classList.contains("is-visible")) return;
        var rect = el.getBoundingClientRect();
        if (rect.top < vh + 80) {
          el.classList.add("is-visible");
        }
      });
    }

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px 80px 0px" });

    items.forEach(function (el) { io.observe(el); });
    checkVisible();
    window.addEventListener("scroll", checkVisible, { passive: true });
    window.addEventListener("hashchange", function () { setTimeout(checkVisible, 60); });
  }

  function initCounters() {
    var counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;
    var animate = function (el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var suffix = el.getAttribute("data-suffix") || "";
      var decimals = (el.getAttribute("data-count") || "").indexOf(".") !== -1 ? 1 : 0;
      var duration = 1100;
      var start = performance.now();
      function step(now) {
        var p = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = (target * eased).toFixed(decimals);
        el.textContent = val + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    };
    if (!("IntersectionObserver" in window)) {
      counters.forEach(animate);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { io.observe(el); });
  }

  function injectPortfolioDock() {
    var slug = document.body.getAttribute("data-site-slug");
    if (!slug) return;

    // Hide floating dock when inside the portfolio's live preview iframe
    var inIframe = false;
    try { inIframe = window.self !== window.top; } catch (e) { inIframe = true; }
    if (inIframe) return;

    var sites = window.PRUD_SITES;
    var idx = -1;
    for (var i = 0; i < sites.length; i++) {
      if (sites[i].slug === slug) { idx = i; break; }
    }
    if (idx === -1) return;

    var current = sites[idx];
    var prev = sites[(idx - 1 + sites.length) % sites.length];
    var next = sites[(idx + 1) % sites.length];

    var dock = document.createElement("nav");
    dock.className = "prud-dock";
    dock.setAttribute("aria-label", "Навигация по портфолио PRUD Studio");

    dock.innerHTML =
      '<a class="prud-dock__btn prud-dock__btn--home" href="../../index.html" title="Вернуться в главное портфолио">' +
        '<span>← Портфолио</span>' +
      '</a>' +
      '<a class="prud-dock__btn prud-dock__nav-btn" href="../../' + prev.path + '" title="Предыдущий проект: ' + prev.title + '">← Пред.</a>' +
      '<div class="prud-dock__center">' +
        '<span class="prud-dock__num">' + current.num + ' / 15</span>' +
        '<span class="prud-dock__title">' + current.title + '</span>' +
        '<span class="prud-dock__style">' + current.style + '</span>' +
      '</div>' +
      '<a class="prud-dock__btn prud-dock__nav-btn" href="../../' + next.path + '" title="Следующий проект: ' + next.title + '">След. →</a>' +
      '<button type="button" class="prud-dock__btn prud-dock__btn--toggle" aria-label="Свернуть панель" title="Свернуть / развернуть панель">▾</button>';

    document.body.appendChild(dock);

    var toggle = dock.querySelector(".prud-dock__btn--toggle");
    toggle.addEventListener("click", function () {
      var collapsed = dock.classList.toggle("is-collapsed");
      toggle.textContent = collapsed ? "▴" : "▾";
      toggle.setAttribute("aria-label", collapsed ? "Развернуть панель" : "Свернуть панель");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initReveals();
    initCounters();
    injectPortfolioDock();
  });
})();
