/* PRUD studio — Shared Registry, 3D Tilt, Atmospheric FX & Back Navigation */
(function () {
  window.PRUD_SITES = [
    { id: 1, slug: "15-lumina-events", num: "01", title: "SPARK ENERGY", niche: "WOW · Напиток", style: "Full-bleed + Молнии", path: "sites/15-lumina-events/index.html" },
    { id: 2, slug: "08-apex-fitness", num: "02", title: "KRYON TECHWEAR", niche: "WOW · Техно-одежда", style: "3D Разборка слоёв", path: "sites/08-apex-fitness/index.html" },
    { id: 3, slug: "05-nordic-clinic", num: "03", title: "KAGE STUDIO", niche: "WOW · Сторителлинг", style: "100vh Kyoto Parallax", path: "sites/05-nordic-clinic/index.html" },
    { id: 4, slug: "10-nova-edu", num: "04", title: "ROAST LAB", niche: "WOW · Кофе", style: "Editorial + Steam FX", path: "sites/10-nova-edu/index.html" },
    { id: 5, slug: "12-nexus-agency", num: "05", title: "NEXUS HUD", niche: "WOW · Sci-Fi HUD", style: "Fire ↔ Storm FX", path: "sites/12-nexus-agency/index.html" },
    { id: 6, slug: "06-volt-motors", num: "06", title: "VOLT MOTORS", niche: "WOW · Электрокары", style: "100vh EV + Speedlines", path: "sites/06-volt-motors/index.html" },
    { id: 7, slug: "11-mono-fashion", num: "07", title: "MONO STUDIO", niche: "WOW · Lookbook", style: "100vh Studio Look", path: "sites/11-mono-fashion/index.html" },
    { id: 8, slug: "14-kinetik-logistics", num: "08", title: "KINETIK LOGISTICS", niche: "Бизнес · 5 страниц", style: "Corporate Bento", path: "sites/14-kinetik-logistics/index.html" },
    { id: 9, slug: "01-aether-ai", num: "09", title: "AETHER.AI", niche: "Бизнес · AI SaaS", style: "Aurora & Demo", path: "sites/01-aether-ai/index.html" },
    { id: 10, slug: "02-kuro-arch", num: "10", title: "KURO ARCH", niche: "Бизнес · Архитектура", style: "Swiss Editorial", path: "sites/02-kuro-arch/index.html" },
    { id: 11, slug: "03-velvet-bistro", num: "11", title: "VELVET & EMBER", niche: "Бизнес · Ресторан", style: "Warm Dark Luxury", path: "sites/03-velvet-bistro/index.html" },
    { id: 12, slug: "04-pulse-fintech", num: "12", title: "PULSE BANK", niche: "Бизнес · Необанк", style: "Bento + 3D Flip Card", path: "sites/04-pulse-fintech/index.html" },
    { id: 13, slug: "07-aura-beauty", num: "13", title: "AURA BOTANICA", niche: "Бизнес · Косметика", style: "Organic Luxury", path: "sites/07-aura-beauty/index.html" },
    { id: 14, slug: "09-terra-estate", num: "14", title: "TERRA ESTATE", niche: "Бизнес · Недвижимость", style: "Architectural Luxury", path: "sites/09-terra-estate/index.html" },
    { id: 15, slug: "13-solis-travel", num: "15", title: "SOLIS EXPEDITIONS", niche: "Бизнес · Экспедиции", style: "Cinematic Travel", path: "sites/13-solis-travel/index.html" }
  ];

  function initReveals() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    function checkVisible() {
      var vh = window.innerHeight || document.documentElement.clientHeight || 800;
      items.forEach(function (el) {
        if (el.classList.contains("is-visible")) return;
        if (el.getBoundingClientRect().top < vh + 90) el.classList.add("is-visible");
      });
    }
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px 90px 0px" });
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
      var start = performance.now();
      function step(now) {
        var p = Math.min((now - start) / 1100, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    };
    if (!("IntersectionObserver" in window)) { counters.forEach(animate); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animate(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { io.observe(el); });
  }

  function initTilt() {
    document.querySelectorAll("[data-tilt]").forEach(function (el) {
      el.classList.add("tilt-card");
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        var rx = (0.5 - py) * 11;
        var ry = (px - 0.5) * 13;
        el.style.setProperty("--gx", Math.round(px * 100) + "%");
        el.style.setProperty("--gy", Math.round(py * 100) + "%");
        el.style.transform = "perspective(1000px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
      });
      el.addEventListener("pointerleave", function () {
        el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
      });
    });
  }

  /* Lightweight 60fps Atmospheric Canvas FX Engine */
  window.PRUDFX = {
    start: function (canvas, preset, initialColor) {
      if (!canvas || !canvas.getContext) return null;
      var ctx = canvas.getContext("2d");
      var color = initialColor || "#facc15";
      var speedVal = 160;
      var mode = preset || "embers";
      var items = [];
      for (var i = 0; i < 42; i++) {
        items.push({
          x: Math.random(),
          y: Math.random(),
          vx: (Math.random() - 0.5) * 0.002,
          vy: 0.001 + Math.random() * 0.003,
          r: 2 + Math.random() * 5,
          a: 0.25 + Math.random() * 0.65,
          ang: Math.random() * Math.PI * 2
        });
      }

      function resize() {
        var w = canvas.clientWidth || 1200;
        var h = canvas.clientHeight || 700;
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
      }

      function frame(t) {
        resize();
        var w = canvas.width, h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        if (mode === "lightning") {
          ctx.strokeStyle = color;
          ctx.lineWidth = 2;
          ctx.shadowBlur = 16;
          ctx.shadowColor = color;
          for (var b = 0; b < 3; b++) {
            ctx.beginPath();
            var x = w * (0.2 + b * 0.3) + Math.sin(t * 0.002 + b) * 35;
            ctx.moveTo(x, 0);
            for (var s = 1; s <= 9; s++) {
              x += Math.sin(t * 0.008 + s * 2.1 + b) * 38;
              ctx.lineTo(x, (h / 9) * s);
            }
            ctx.stroke();
          }
          ctx.shadowBlur = 0;
        } else if (mode === "speedlines") {
          var mult = Math.max(0.1, speedVal / 150);
          ctx.strokeStyle = color;
          ctx.lineCap = "round";
          items.forEach(function (it, idx) {
            it.x -= 0.008 * mult * (0.6 + (idx % 3) * 0.4);
            if (it.x < -0.2) { it.x = 1.15; it.y = Math.random(); }
            ctx.globalAlpha = it.a * 0.55;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(it.x * w, it.y * h);
            ctx.lineTo((it.x + 0.09 * mult) * w, it.y * h);
            ctx.stroke();
          });
          ctx.globalAlpha = 1;
        } else if (mode === "petals") {
          items.forEach(function (it) {
            it.y += it.vy * 0.65;
            it.x += Math.sin(t * 0.001 + it.ang) * 0.0007;
            it.ang += 0.025;
            if (it.y > 1.05) { it.y = -0.05; it.x = Math.random(); }
            ctx.save();
            ctx.translate(it.x * w, it.y * h);
            ctx.rotate(it.ang);
            ctx.globalAlpha = it.a * 0.85;
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.ellipse(0, 0, it.r * 1.4, it.r * 0.65, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });
          ctx.globalAlpha = 1;
        } else if (mode === "steam") {
          items.slice(0, 18).forEach(function (it) {
            it.y -= it.vy * 0.45;
            it.x += Math.sin(t * 0.0015 + it.ang) * 0.0005;
            if (it.y < 0.05) { it.y = 0.92; it.x = 0.35 + Math.random() * 0.3; }
            var grad = ctx.createRadialGradient(it.x * w, it.y * h, 2, it.x * w, it.y * h, it.r * 9);
            grad.addColorStop(0, "rgba(255,255,255,0.18)");
            grad.addColorStop(1, "rgba(255,255,255,0)");
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(it.x * w, it.y * h, it.r * 9, 0, Math.PI * 2);
            ctx.fill();
          });
        } else {
          // embers
          items.forEach(function (it) {
            it.y -= it.vy * 0.7;
            it.x += Math.sin(t * 0.002 + it.ang) * 0.0006;
            if (it.y < -0.05) { it.y = 1.05; it.x = Math.random(); }
            ctx.globalAlpha = it.a;
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(it.x * w, it.y * h, it.r * 0.6, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.globalAlpha = 1;
        }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);

      return {
        setColor: function (c) { color = c; },
        setMode: function (m) { mode = m; },
        setSpeed: function (s) { speedVal = s; }
      };
    }
  };

  function injectPortfolioNav() {
    var slug = document.body.getAttribute("data-site-slug");
    if (!slug) return;
    var inIframe = false;
    try { inIframe = window.self !== window.top; } catch (e) { inIframe = true; }
    if (inIframe) return;

    // Prominent Top-Left Back Button
    var backBtn = document.createElement("a");
    backBtn.className = "prud-back-top";
    backBtn.href = "../../index.html";
    backBtn.innerHTML = "← Назад в портфолио";
    document.body.appendChild(backBtn);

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
    dock.setAttribute("aria-label", "Навигация по портфолио PRUD studio");
    dock.innerHTML =
      '<a class="prud-dock__btn prud-dock__btn--home" href="../../index.html"><span>← Портфолио</span></a>' +
      '<a class="prud-dock__btn prud-dock__nav-btn" href="../../' + prev.path + '">← Пред.</a>' +
      '<div class="prud-dock__center">' +
        '<span class="prud-dock__num">' + current.num + ' / 15</span>' +
        '<span class="prud-dock__title">' + current.title + '</span>' +
        '<span class="prud-dock__style">' + current.style + '</span>' +
      '</div>' +
      '<a class="prud-dock__btn prud-dock__nav-btn" href="../../' + next.path + '">След. →</a>' +
      '<button type="button" class="prud-dock__btn prud-dock__btn--toggle" aria-label="Свернуть панель">▾</button>';

    document.body.appendChild(dock);
    var toggle = dock.querySelector(".prud-dock__btn--toggle");
    toggle.addEventListener("click", function () {
      var collapsed = dock.classList.toggle("is-collapsed");
      toggle.textContent = collapsed ? "▴" : "▾";
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initReveals();
    initCounters();
    initTilt();
    injectPortfolioNav();
  });
})();
