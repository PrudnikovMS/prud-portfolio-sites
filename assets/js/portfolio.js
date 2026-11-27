/* PRUD Studio — Main Portfolio Catalog with Stock Photos, 3D Badges & Live Preview */
(function () {
  var CATALOG = [
    {
      num: "01",
      slug: "01-aether-ai",
      title: "AETHER.AI",
      niche: "AI SaaS & Нейросети",
      category: "saas",
      style: "Dark Aurora & 3D Core",
      scope: "Landing + 3D + Demo",
      badge3d: "3D Ядро 360°",
      isMulti: false,
      photo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
      desc: "Платформа ИИ-агентов: вращающееся 3D-ядро нейросети, стоковые фото инфраструктуры, живая симуляция промптов и тарифы.",
      tags: ["3D Ядро", "Live Prompt", "SaaS Billing"],
      palette: ["#05060f", "#6366f1", "#22d3ee"],
      path: "sites/01-aether-ai/index.html"
    },
    {
      num: "02",
      slug: "02-kuro-arch",
      title: "KURO ARCH",
      niche: "Архитектурное бюро",
      category: "luxury",
      style: "Swiss Editorial + 3D Villa",
      scope: "Studio + 3D BIM",
      badge3d: "3D Вилла 360°",
      isMulti: false,
      photo: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
      desc: "Реальные фото вилл и интерьеров + интерактивный 3D-макет виллы с переключением День/Ночь и BIM-сетки.",
      tags: ["3D Макет виллы", "Фотогалерея", "BIM Режим"],
      palette: ["#f4f1ea", "#141414", "#b85d3b"],
      path: "sites/02-kuro-arch/index.html"
    },
    {
      num: "03",
      slug: "03-velvet-bistro",
      title: "VELVET & EMBER",
      niche: "Авторский ресторан",
      category: "luxury",
      style: "Warm Luxury + 3D Wine",
      scope: "Menu + 3D + Reserve",
      badge3d: "3D Винный сет",
      isMulti: false,
      photo: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1400&q=80",
      desc: "Гастрономические фото, 3D-бутылка и хрустальный бокал с поднимающимися искрами, меню и бронь стола.",
      tags: ["3D Сет 360°", "Гастро-меню", "Бронь стола"],
      palette: ["#120e0c", "#d4af7a", "#6e2230"],
      path: "sites/03-velvet-bistro/index.html"
    },
    {
      num: "04",
      slug: "04-pulse-fintech",
      title: "PULSE BANK",
      niche: "FinTech и Необанк",
      category: "saas",
      style: "Bento + 3D Metal Card",
      scope: "3D Card + Calc",
      badge3d: "3D Карта 360°",
      isMulti: false,
      photo: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1400&q=80",
      desc: "Двусторонняя металлическая 3D-карта (можно перевернуть на обратную сторону!), смена скинов и калькулятор 18%.",
      tags: ["3D Карта 360°", "Bento UI", "Калькулятор"],
      palette: ["#080a0f", "#10b981", "#a3e635"],
      path: "sites/04-pulse-fintech/index.html"
    },
    {
      num: "05",
      slug: "05-nordic-clinic",
      title: "NORDIC DENT",
      niche: "MedTech и Клиника",
      category: "corporate",
      style: "Clean Medical + 3D Scan",
      scope: "3D Laser + Смета",
      badge3d: "3D Лазер-скан",
      isMulti: false,
      photo: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=80",
      desc: "Реальные фото клиники, 3D-модель с движущимся лазерным сканером и онлайн-калькулятор сметы лечения.",
      tags: ["3D Лазер-скан", "Смета лечения", "Запись"],
      palette: ["#ffffff", "#0d5c63", "#bae6fd"],
      path: "sites/05-nordic-clinic/index.html"
    },
    {
      num: "06",
      slug: "06-volt-motors",
      title: "VOLT MOTORS",
      niche: "Электромобили",
      category: "ecommerce",
      style: "Automotive 3D Track",
      scope: "Driving 3D + Gallery",
      badge3d: "3D Авто едет!",
      isMulti: false,
      photo: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1400&q=80",
      desc: "Электрокар реально едет по 3D-трассе: управление скоростью, кнопка Launch Control, фары, 4 цвета кузова и обзор 360°.",
      tags: ["3D Драйв", "Launch Control", "Стоковые фото"],
      palette: ["#09090b", "#ff3b1d", "#e4e4e7"],
      path: "sites/06-volt-motors/index.html"
    },
    {
      num: "07",
      slug: "07-aura-beauty",
      title: "AURA BOTANICA",
      niche: "Нишевая косметика",
      category: "ecommerce",
      style: "Organic + 3D Bottle",
      scope: "3D Bottle + Bag",
      badge3d: "3D Флакон 360°",
      isMulti: false,
      photo: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=1400&q=80",
      desc: "Вращающийся 3D-флакон со стеклянной колбой (меняет состав при выборе товара), стоковые фото и рабочая корзина.",
      tags: ["3D Флакон", "Skin Quiz", "Корзина"],
      palette: ["#faf5ef", "#5f7161", "#c98a7c"],
      path: "sites/07-aura-beauty/index.html"
    },
    {
      num: "08",
      slug: "08-apex-fitness",
      title: "APEX CLUB",
      niche: "Фитнес и Биохакинг",
      category: "creative",
      style: "Neo-Brutalism + 3D",
      scope: "3D + Schedule",
      badge3d: "3D Снаряд 360°",
      isMulti: false,
      photo: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=80",
      desc: "Атмосферные фото зала, 3D-гантель с телеметрическими кольцами, бегущая строка и расписание тренировок.",
      tags: ["3D Снаряд", "Расписание", "Marquee"],
      palette: ["#0d0d0d", "#e2ff00", "#ffffff"],
      path: "sites/08-apex-fitness/index.html"
    },
    {
      num: "09",
      slug: "09-terra-estate",
      title: "TERRA ESTATE",
      niche: "Элитная недвижимость",
      category: "luxury",
      style: "Architectural + 3D Tower",
      scope: "Photos + 3D + Calc",
      badge3d: "3D Макет ЖК",
      isMulti: false,
      photo: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=80",
      desc: "Фотографии вилл и пентхаусов, 3D-макет здания с подсветкой этажей при выборе лота и калькулятор рассрочки.",
      tags: ["3D Комплекс", "Фото вилл", "Калькулятор"],
      palette: ["#f7f4ef", "#182825", "#c59d5f"],
      path: "sites/09-terra-estate/index.html"
    },
    {
      num: "10",
      slug: "10-nova-edu",
      title: "NOVA ACADEMY",
      niche: "EdTech Платформа",
      category: "saas",
      style: "Vibrant Modern + 3D",
      scope: "3D Core + Courses",
      badge3d: "3D Стек 360°",
      isMulti: false,
      photo: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80",
      desc: "Фото командного обучения, 3D-орбита модулей с переключением цвета под трек, аккордеон и шкалы зарплат.",
      tags: ["3D Орбита", "Программа", "EdTech"],
      palette: ["#fcfcff", "#4f46e5", "#ff6b6b"],
      path: "sites/10-nova-edu/index.html"
    },
    {
      num: "11",
      slug: "11-mono-fashion",
      title: "MONO STUDIO",
      niche: "Модный E-commerce",
      category: "ecommerce",
      style: "3D Virtual Try-On",
      scope: "3D Примерка + Cart",
      badge3d: "3D Примерка одежды!",
      isMulti: false,
      photo: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80",
      desc: "Интерактивная 3D-примерочная: надевайте тренч, худи, куртку, брюки и сумку прямо на 3D-модель человека, меняйте цвет и размер.",
      tags: ["3D Манекен", "Примерка", "Лукбук"],
      palette: ["#ffffff", "#0a0a0a", "#737373"],
      path: "sites/11-mono-fashion/index.html"
    },
    {
      num: "12",
      slug: "12-nexus-agency",
      title: "NEXUS DIGITAL",
      niche: "Digital & 3D Агентство",
      category: "creative",
      style: "Kinetic Type + Chrome 3D",
      scope: "3D Chrome + Brief",
      badge3d: "3D Хром 360°",
      isMulti: false,
      photo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80",
      desc: "Хромированная 3D-скульптура с неоновыми отражениями, стоковые фото, бегущая строка и калькулятор бюджета.",
      tags: ["3D Хром", "Кейсы", "Оценка"],
      palette: ["#060606", "#ff2e93", "#3b82f6"],
      path: "sites/12-nexus-agency/index.html"
    },
    {
      num: "13",
      slug: "13-solis-travel",
      title: "SOLIS EXPEDITIONS",
      niche: "Авторские экспедиции",
      category: "luxury",
      style: "Cinematic + 3D Terrain",
      scope: "Photos + 3D Relief",
      badge3d: "3D Рельеф гор",
      isMulti: false,
      photo: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80",
      desc: "Фото гор и озёр + 3D-рельеф местности, который перестраивается в реальном времени между Камчаткой, Алтаем и Байкалом.",
      tags: ["3D Рельеф", "Камчатка / Алтай", "Расчёт"],
      palette: ["#0b161e", "#f59e0b", "#e2e8f0"],
      path: "sites/13-solis-travel/index.html"
    },
    {
      num: "14",
      slug: "14-kinetik-logistics",
      title: "KINETIK LOGISTICS",
      niche: "Корпоративный B2B портал",
      category: "corporate",
      style: "Enterprise + 3D Globe",
      scope: "5 страниц + 3D",
      badge3d: "3D Глобус + Контейнер",
      isMulti: true,
      photo: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80",
      desc: "5 связанных страниц, фото портов и складов, 3D-глобус с летящими грузами на главной и 3D-контейнер 40HQ на странице трекинга.",
      tags: ["5 страниц", "3D Глобус", "3D Трекинг"],
      palette: ["#0f172a", "#f97316", "#f8fafc"],
      path: "sites/14-kinetik-logistics/index.html"
    },
    {
      num: "15",
      slug: "15-lumina-events",
      title: "LUMINA FEST 2026",
      niche: "Фестиваль и Ивенты",
      category: "creative",
      style: "Neon + 3D Stage",
      scope: "3D Stage + Tickets",
      badge3d: "3D Сцена + Лазеры",
      isMulti: false,
      photo: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1400&q=80",
      desc: "Фото фестивальной толпы и 3D-сцена с живым эквалайзером и лазерами (меняет свет под выбранную сцену) + покупка билетов.",
      tags: ["3D Сцена", "Лайнап", "Билеты"],
      palette: ["#070312", "#a855f7", "#22d3ee"],
      path: "sites/15-lumina-events/index.html"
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
    toast._timer = setTimeout(function () {
      toast.classList.remove("is-shown");
    }, 2400);
  }

  function renderCards() {
    if (!grid) return;
    var q = activeSearch.trim().toLowerCase();
    var filtered = CATALOG.filter(function (item) {
      var catOk = activeCategory === "all" || item.category === activeCategory;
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
      var paletteHtml = item.palette.map(function (c) {
        return '<span style="background:' + c + '"></span>';
      }).join("");

      var tagsHtml = item.tags.map(function (t) {
        return '<span class="tag">' + t + '</span>';
      }).join("");

      return (
        '<article class="project-card" data-slug="' + item.slug + '">' +
          '<div class="card-thumb" data-preview="' + item.slug + '">' +
            '<img src="' + item.photo + '" alt="' + item.title + ' — ' + item.niche + '" loading="lazy">' +
            '<div class="card-thumb-scrim"></div>' +
            '<div class="thumb-badge-top">' +
              '<span class="num-pill">#' + item.num + '</span>' +
              '<span class="scope-pill' + (item.isMulti ? ' is-multi' : '') + '">' + item.scope + '</span>' +
            '</div>' +
            '<div class="card-thumb-caption">' +
              '<span class="badge-3d">✦ ' + item.badge3d + '</span>' +
              '<span style="font-size:11.5px;color:#e2e8f0;font-weight:600;">Смотреть Live →</span>' +
            '</div>' +
          '</div>' +
          '<div class="card-body">' +
            '<div class="card-meta">' +
              '<span>' + item.niche + '</span>' +
              '<div class="palette-dots" title="Палитра">' + paletteHtml + '</div>' +
            '</div>' +
            '<h3 class="card-title">' + item.title + '</h3>' +
            '<p class="card-desc">' + item.desc + '</p>' +
            '<div class="card-tags">' + tagsHtml + '</div>' +
            '<div class="card-actions">' +
              '<button type="button" class="btn-card btn-card--primary" data-preview="' + item.slug + '">Live-превью</button>' +
              '<a class="btn-card" href="' + item.path + '">Открыть 3D-сайт ↗</a>' +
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
  var prevBtn = document.getElementById("previewPrev");
  var nextBtn = document.getElementById("previewNext");
  var vpBtns = document.querySelectorAll(".vp-btn");

  if (closeBtn) closeBtn.addEventListener("click", closePreview);
  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      openPreviewBySlug(CATALOG[(currentModalIndex - 1 + CATALOG.length) % CATALOG.length].slug);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      openPreviewBySlug(CATALOG[(currentModalIndex + 1) % CATALOG.length].slug);
    });
  }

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
      } else {
        showToast(email);
      }
    });
  }

  renderCards();
})();
