/* PRUD studio — Main Portfolio Catalog (7 Fullscreen WOW + 8 Calm Commercial Sites) */
(function () {
  var CATALOG = [
    {
      num: "01",
      slug: "15-lumina-events",
      title: "SPARK ENERGY",
      niche: "Энергетик · Reels-формат",
      tagsCat: ["wow", "ecommerce"],
      style: "Full-bleed + Молнии",
      scope: "WOW · 100vh",
      badge3d: "3D Наклон + Молнии",
      isMulti: false,
      isWow: true,
      photo: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?auto=format&fit=crop&w=1400&q=80",
      desc: "Полноэкранный промо-сайт напитка: живые электрические разряды, 3D-голографическая карточка и смена фото и градиента под вкус.",
      tags: ["WOW 100vh", "3 вкуса", "Lightning FX"],
      palette: ["#0b38ff", "#db2777", "#facc15"],
      path: "sites/15-lumina-events/index.html"
    },
    {
      num: "02",
      slug: "08-apex-fitness",
      title: "KRYON TECHWEAR",
      niche: "Техно-одежда · Мембраны",
      tagsCat: ["wow", "ecommerce"],
      style: "3D Разборка мембраны",
      scope: "WOW · 100vh",
      badge3d: "3D Слои ткани",
      isMulti: false,
      isWow: true,
      photo: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1400&q=80",
      desc: "Технологичная одежда: 4 неоновые расцветки, фотосессия и 3D-разборка 4 слоёв мембраны в изометрии с ползунком.",
      tags: ["WOW 100vh", "4 слоя мембраны", "Tech HUD"],
      palette: ["#05060a", "#22d3ee", "#a3e635"],
      path: "sites/08-apex-fitness/index.html"
    },
    {
      num: "03",
      slug: "05-nordic-clinic",
      title: "KAGE STUDIO",
      niche: "Японский эдиториал",
      tagsCat: ["wow"],
      style: "100vh Kyoto Parallax",
      scope: "WOW · 100vh",
      badge3d: "Киото + Лепестки",
      isMulti: false,
      isWow: true,
      photo: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1400&q=80",
      desc: "Атмосферный полноэкранный сторителлинг с фото Киото, падающими лепестками клёна и переключением глав 01–04.",
      tags: ["WOW 100vh", "Фото Киото", "Главы 01–04"],
      palette: ["#07070c", "#dc2626", "#f8fafc"],
      path: "sites/05-nordic-clinic/index.html"
    },
    {
      num: "04",
      slug: "10-nova-edu",
      title: "ROAST LAB",
      niche: "Спешелти кофе · E-com",
      tagsCat: ["wow", "ecommerce"],
      style: "Editorial + Steam FX",
      scope: "WOW · 100vh",
      badge3d: "Кофе + Пар FX",
      isMulti: false,
      isWow: true,
      photo: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80",
      desc: "Тёплый журнальный стиль «WAKE THE BEANS»: фото эспрессо с поднимающимся паром и калькулятор рецепта заваривания.",
      tags: ["WOW 100vh", "Steam FX", "Рецепты"],
      palette: ["#f5efe6", "#1f140e", "#92400e"],
      path: "sites/10-nova-edu/index.html"
    },
    {
      num: "05",
      slug: "12-nexus-agency",
      title: "NEXUS HUD",
      niche: "Digital & Sci-Fi промо",
      tagsCat: ["wow"],
      style: "HUD · Fire ↔ Storm",
      scope: "WOW · 100vh",
      badge3d: "Огонь ↔ Молнии",
      isMulti: false,
      isWow: true,
      photo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80",
      desc: "Sci-Fi HUD-рамка на весь экран, 3D-наклон арт-сцены и мгновенное переключение стихии: искры огня или электрический шторм.",
      tags: ["WOW 100vh", "Sci-Fi HUD", "Оценка бюджета"],
      palette: ["#040407", "#f59e0b", "#38bdf8"],
      path: "sites/12-nexus-agency/index.html"
    },
    {
      num: "06",
      slug: "06-volt-motors",
      title: "VOLT MOTORS",
      niche: "Электромобили",
      tagsCat: ["wow", "ecommerce"],
      style: "100vh EV Showroom",
      scope: "WOW · 100vh",
      badge3d: "Speedlines + Launch",
      isMulti: false,
      isWow: true,
      photo: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1400&q=80",
      desc: "Полноэкранный шоурум электрокаров: реальные фото суперкаров, линии скорости 0–310 км/ч, Launch Control и выбор версии.",
      tags: ["WOW 100vh", "Launch Control", "Конфигуратор"],
      palette: ["#09090b", "#ff3b1d", "#e4e4e7"],
      path: "sites/06-volt-motors/index.html"
    },
    {
      num: "07",
      slug: "11-mono-fashion",
      title: "MONO STUDIO",
      niche: "Модный E-commerce",
      tagsCat: ["wow", "ecommerce"],
      style: "100vh Lookbook Studio",
      scope: "WOW · 100vh",
      badge3d: "3D Лукбук + Корзина",
      isMulti: false,
      isWow: true,
      photo: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80",
      desc: "Минималистичная студия одежды: смена образов и оттенков в 3D-подиуме, подбор размера S–XL и выдвижная корзина.",
      tags: ["WOW 100vh", "Lookbook", "Корзина"],
      palette: ["#ffffff", "#0a0a0a", "#737373"],
      path: "sites/11-mono-fashion/index.html"
    },
    {
      num: "08",
      slug: "14-kinetik-logistics",
      title: "KINETIK LOGISTICS",
      niche: "B2B Логистика",
      tagsCat: ["calm", "corporate"],
      style: "Corporate Bento (5 стр.)",
      scope: "5 страниц",
      badge3d: "5 связанных страниц",
      isMulti: true,
      isWow: false,
      photo: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80",
      desc: "Спокойный 5-страничный B2B-портал: Главная, Услуги с калькулятором, Трекинг грузов, О компании и Филиалы.",
      tags: ["5 страниц", "Спокойный B2B", "Трекинг"],
      palette: ["#0f172a", "#f97316", "#f8fafc"],
      path: "sites/14-kinetik-logistics/index.html"
    },
    {
      num: "09",
      slug: "01-aether-ai",
      title: "AETHER.AI",
      niche: "AI SaaS и нейросети",
      tagsCat: ["calm", "corporate"],
      style: "Aurora Glass SaaS",
      scope: "Спокойный бизнес",
      badge3d: "Live Терминал",
      isMulti: false,
      isWow: false,
      photo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
      desc: "Чистая SaaS-витрина: живой терминал AI-агентов, фото дата-центра с 3D-наклоном и калькулятор тарифов.",
      tags: ["SaaS", "Live Prompt", "Тарифы"],
      palette: ["#05060f", "#6366f1", "#22d3ee"],
      path: "sites/01-aether-ai/index.html"
    },
    {
      num: "10",
      slug: "02-kuro-arch",
      title: "KURO ARCH",
      niche: "Архитектурное бюро",
      tagsCat: ["calm"],
      style: "Swiss Editorial",
      scope: "Спокойный бизнес",
      badge3d: "Галерея вилл",
      isMulti: false,
      isWow: false,
      photo: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
      desc: "Спокойная архитектурная эстетика: фотогалерея вилл, фильтр объектов и интерактивный переключатель этапов проекта.",
      tags: ["Архитектура", "Фото вилл", "Фильтр"],
      palette: ["#f4f1ea", "#141414", "#b85d3b"],
      path: "sites/02-kuro-arch/index.html"
    },
    {
      num: "11",
      slug: "03-velvet-bistro",
      title: "VELVET & EMBER",
      niche: "Авторский ресторан",
      tagsCat: ["calm"],
      style: "Warm Dark Luxury",
      scope: "Спокойный бизнес",
      badge3d: "Меню + Бронь",
      isMulti: false,
      isWow: false,
      photo: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1400&q=80",
      desc: "Элегантный гастробар: атмосферные фото подачи, меню по курсам с винной картой и форма бронирования стола.",
      tags: ["Ресторан", "Меню", "Бронь стола"],
      palette: ["#120e0c", "#d4af7a", "#6e2230"],
      path: "sites/03-velvet-bistro/index.html"
    },
    {
      num: "12",
      slug: "04-pulse-fintech",
      title: "PULSE BANK",
      niche: "FinTech и Необанк",
      tagsCat: ["calm", "corporate"],
      style: "Bento + 3D Flip Card",
      scope: "Спокойный бизнес",
      badge3d: "3D Переворот карты",
      isMulti: false,
      isWow: false,
      photo: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1400&q=80",
      desc: "Деловой необанк: металлическая карта, которая переворачивается в 3D по клику, выбор сплава и калькулятор доходности 18%.",
      tags: ["FinTech", "3D Карта", "Калькулятор"],
      palette: ["#080a0f", "#10b981", "#a3e635"],
      path: "sites/04-pulse-fintech/index.html"
    },
    {
      num: "13",
      slug: "07-aura-beauty",
      title: "AURA BOTANICA",
      niche: "Нишевая косметика",
      tagsCat: ["calm", "ecommerce"],
      style: "Organic Luxury",
      scope: "Спокойный бизнес",
      badge3d: "Тест + Корзина",
      isMulti: false,
      isWow: false,
      photo: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=1400&q=80",
      desc: "Светлый магазин ухода за кожей: подбор рутины по типу кожи, живые фото косметики и выдвижная корзина.",
      tags: ["Косметика", "Подбор ухода", "Корзина"],
      palette: ["#faf5ef", "#5f7161", "#c98a7c"],
      path: "sites/07-aura-beauty/index.html"
    },
    {
      num: "14",
      slug: "09-terra-estate",
      title: "TERRA ESTATE",
      niche: "Элитная недвижимость",
      tagsCat: ["calm"],
      style: "Architectural Luxury",
      scope: "Спокойный бизнес",
      badge3d: "Каталог + Рассрочка",
      isMulti: false,
      isWow: false,
      photo: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=80",
      desc: "Спокойная витрина вилл и пентхаусов: реальные фото резиденций, фильтр лотов и калькулятор рассрочки 0%.",
      tags: ["Недвижимость", "Фото вилл", "Рассрочка"],
      palette: ["#f7f4ef", "#182825", "#c59d5f"],
      path: "sites/09-terra-estate/index.html"
    },
    {
      num: "15",
      slug: "13-solis-travel",
      title: "SOLIS EXPEDITIONS",
      niche: "Авторские экспедиции",
      tagsCat: ["calm"],
      style: "Cinematic Travel",
      scope: "Спокойный бизнес",
      badge3d: "Маршруты + Калькулятор",
      isMulti: false,
      isWow: false,
      photo: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80",
      desc: "Туры на Камчатку, Алтай и Байкал: переключение фото и программы по дням + калькулятор стоимости экспедиции.",
      tags: ["Travel", "Камчатка / Алтай", "Маршруты"],
      palette: ["#0b161e", "#f59e0b", "#e2e8f0"],
      path: "sites/13-solis-travel/index.html"
    }
  ];

  var grid = document.getElementById("projectsGrid");
  var filterBtns = document.querySelectorAll(".filter-pill");
  var searchInput = document.getElementById("searchInput");
  var modal = document.getElementById("previewModal");
  var frame = document.getElementById("previewFrame");
  var modalTitle = document.getElementById("previewTitle");
  var modalStyle = document.getElementById("previewStyle");
  var modalExternal = document.getElementById("previewExternal");
  var toast = document.getElementById("toast");

  var activeCategory = "all";
  var activeSearch = "";
  var currentModalIndex = 0;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-shown");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () { toast.classList.remove("is-shown"); }, 2400);
  }

  function renderCards() {
    if (!grid) return;
    var q = activeSearch.trim().toLowerCase();
    var filtered = CATALOG.filter(function (item) {
      var catOk = activeCategory === "all" || item.tagsCat.indexOf(activeCategory) !== -1;
      if (!catOk) return false;
      if (!q) return true;
      var hay = (item.title + " " + item.niche + " " + item.style + " " + item.desc + " " + item.tags.join(" ")).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (!filtered.length) {
      grid.innerHTML = '<div class="empty-state">По вашему запросу проекты не найдены. Попробуйте сбросить фильтр или изменить поисковую фразу.</div>';
      return;
    }

    grid.innerHTML = filtered.map(function (item) {
      var paletteHtml = item.palette.map(function (c) { return '<span style="background:' + c + '"></span>'; }).join("");
      var tagsHtml = item.tags.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join("");
      var scopeStyle = item.isWow ? ' style="background:linear-gradient(135deg,#ec4899,#7c5cff);border-color:rgba(255,255,255,0.35);color:#fff;"' : '';

      return (
        '<article class="project-card" data-slug="' + item.slug + '">' +
          '<div class="card-thumb" data-preview="' + item.slug + '">' +
            '<img src="' + item.photo + '" alt="' + item.title + ' — ' + item.niche + '" loading="lazy">' +
            '<div class="card-thumb-scrim"></div>' +
            '<div class="thumb-badge-top">' +
              '<span class="num-pill">#' + item.num + '</span>' +
              '<span class="scope-pill' + (item.isMulti ? ' is-multi' : '') + '"' + scopeStyle + '>' + item.scope + '</span>' +
            '</div>' +
            '<div class="card-thumb-caption">' +
              '<span class="badge-3d">✦ ' + item.badge3d + '</span>' +
              '<span style="font-size:11.5px;color:#e2e8f0;font-weight:600;">Live-превью →</span>' +
            '</div>' +
          '</div>' +
          '<div class="card-body">' +
            '<div class="card-meta"><span>' + item.niche + '</span><div class="palette-dots">' + paletteHtml + '</div></div>' +
            '<h3 class="card-title">' + item.title + '</h3>' +
            '<p class="card-desc">' + item.desc + '</p>' +
            '<div class="card-tags">' + tagsHtml + '</div>' +
            '<div class="card-actions">' +
              '<button type="button" class="btn-card btn-card--primary" data-preview="' + item.slug + '">Live-превью</button>' +
              '<a class="btn-card" href="' + item.path + '">Открыть сайт ↗</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function openPreviewBySlug(slug) {
    var idx = -1;
    for (var i = 0; i < CATALOG.length; i++) {
      if (CATALOG[i].slug === slug) { idx = i; break; }
    }
    if (idx === -1) return;
    currentModalIndex = idx;
    var item = CATALOG[idx];
    modalTitle.textContent = "#" + item.num + " · " + item.title;
    modalStyle.textContent = item.niche + " — " + item.badge3d;
    modalExternal.href = item.path;
    frame.src = item.path;
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closePreview() {
    modal.classList.remove("is-open");
    frame.src = "about:blank";
    document.body.style.overflow = "";
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      activeCategory = btn.getAttribute("data-filter") || "all";
      renderCards();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", function (e) {
      activeSearch = e.target.value || "";
      renderCards();
    });
  }

  if (grid) {
    grid.addEventListener("click", function (e) {
      var trigger = e.target.closest("[data-preview]");
      if (trigger) openPreviewBySlug(trigger.getAttribute("data-preview"));
    });
    grid.addEventListener("pointermove", function (e) {
      var card = e.target.closest(".project-card");
      if (!card) return;
      var rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
      card.style.setProperty("--my", (e.clientY - rect.top) + "px");
    });
  }

  var closeBtn = document.getElementById("previewClose");
  var backBtn = document.getElementById("previewBack");
  var prevBtn = document.getElementById("previewPrev");
  var nextBtn = document.getElementById("previewNext");
  var vpBtns = document.querySelectorAll(".vp-btn");

  if (closeBtn) closeBtn.addEventListener("click", closePreview);
  if (backBtn) backBtn.addEventListener("click", closePreview);
  if (prevBtn) prevBtn.addEventListener("click", function () { openPreviewBySlug(CATALOG[(currentModalIndex - 1 + CATALOG.length) % CATALOG.length].slug); });
  if (nextBtn) nextBtn.addEventListener("click", function () { openPreviewBySlug(CATALOG[(currentModalIndex + 1) % CATALOG.length].slug); });

  vpBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      vpBtns.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      var vp = btn.getAttribute("data-vp");
      frame.classList.remove("vp-tablet", "vp-mobile");
      if (vp === "tablet") frame.classList.add("vp-tablet");
      if (vp === "mobile") frame.classList.add("vp-mobile");
    });
  });

  document.addEventListener("keydown", function (e) {
    if (!modal || !modal.classList.contains("is-open")) return;
    if (e.key === "Escape") closePreview();
    if (e.key === "ArrowLeft" && prevBtn) prevBtn.click();
    if (e.key === "ArrowRight" && nextBtn) nextBtn.click();
  });

  var copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", function () {
      var email = copyEmailBtn.getAttribute("data-email");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () { showToast("Email скопирован: " + email); });
      } else { showToast(email); }
    });
  }

  renderCards();
})();
