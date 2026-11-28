/* PRUD studio — Main Portfolio Catalog (7 Fullscreen WOW + 8 Calm Commercial Sites) */
(function () {
  var CATALOG = [
    {
      num: "01",
      slug: "15-lumina-events",
      title: "SPARK ENERGY",
      niche: "Энергетик · E-com РФ",
      tagsCat: ["wow", "ecommerce"],
      style: "3D Банка 360° · 1:1",
      scope: "WOW · 100vh",
      badge3d: "3D Банка 360° (168 мм)",
      isMulti: false,
      isWow: true,
      photo: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?auto=format&fit=crop&w=1400&q=80",
      desc: "Крутите холодную алюминиевую банку 450 мл в 3D на 360° с каплями конденсата, русским составом на обороте, сменой вкусов и СБП-заказом.",
      tags: ["3D Банка 360°", "Масштаб 1:1", "Воронка AIDA"],
      palette: ["#0b38ff", "#db2777", "#facc15"],
      path: "sites/15-lumina-events/index.html"
    },
    {
      num: "02",
      slug: "08-apex-fitness",
      title: "KRYON TECHWEAR",
      niche: "Верхняя одежда · РФ",
      tagsCat: ["wow", "ecommerce"],
      style: "Модели + 3D Мембрана",
      scope: "WOW · 100vh",
      badge3d: "Одежда на моделях + 3D слои",
      isMulti: false,
      isWow: true,
      photo: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1200&q=80",
      desc: "Зимние куртки на реальных моделях с кликабельными точками технологий, 3D-разборкой 4 слоёв мембраны −30°C, подбором размера RU и Долями.",
      tags: ["На живых моделях", "3D Мембрана", "Примерка РФ"],
      palette: ["#05060a", "#22d3ee", "#a3e635"],
      path: "sites/08-apex-fitness/index.html"
    },
    {
      num: "03",
      slug: "05-nordic-clinic",
      title: "KAGE STUDIO",
      niche: "Матча & Посуда Raku",
      tagsCat: ["wow", "ecommerce"],
      style: "Киото + 3D Пиала Raku",
      scope: "WOW · 100vh",
      badge3d: "3D Пиала Raku (125 мм)",
      isMulti: false,
      isWow: true,
      photo: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1400&q=80",
      desc: "Японский сторителлинг с падающими лепестками клёна и 3D-пиалой кинцуги Raku 360° внутри для продажи церемониальной матчи в РФ.",
      tags: ["3D Пиала 360°", "Главы 01–04", "Воронка AIDA"],
      palette: ["#07070c", "#dc2626", "#f8fafc"],
      path: "sites/05-nordic-clinic/index.html"
    },
    {
      num: "04",
      slug: "10-nova-edu",
      title: "ROAST LAB",
      niche: "Спешелти кофе · Москва",
      tagsCat: ["wow", "ecommerce"],
      style: "Сыплются зёрна + 3D Пачка",
      scope: "WOW · 100vh",
      badge3d: "Физика зёрен + 3D Пачка",
      isMulti: false,
      isWow: true,
      photo: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80",
      desc: "При скролле и клике в экран сыплются реалистичные зёрна арабики, рядом крутится 3D-пачка 250 г с русским гидом по завариванию на обороте.",
      tags: ["Просыпь зёрен", "3D Пачка 250г", "Обжарка РФ"],
      palette: ["#f5efe6", "#1f140e", "#92400e"],
      path: "sites/10-nova-edu/index.html"
    },
    {
      num: "05",
      slug: "12-nexus-agency",
      title: "NEXUS HUD",
      niche: "Веб-продакшн · B2B РФ",
      tagsCat: ["wow", "corporate"],
      style: "3D Шлем PBR + HUD",
      scope: "WOW · 100vh",
      badge3d: "3D Шлем 360° + ЭДО",
      isMulti: false,
      isWow: true,
      photo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80",
      desc: "Sci-Fi витрина digital-агентства с реальным 3D PBR-шлемом, переключением огня и молний, калькулятором окупаемости сайта и договором с ООО/ИП.",
      tags: ["3D Шлем GLB", "ROI калькулятор", "Договор РФ"],
      palette: ["#040407", "#f59e0b", "#38bdf8"],
      path: "sites/12-nexus-agency/index.html"
    },
    {
      num: "06",
      slug: "06-volt-motors",
      title: "VOLT MOTORS",
      niche: "Электрокары · РФ",
      tagsCat: ["wow", "ecommerce"],
      style: "3D Суперкар + Кокпит",
      scope: "WOW · 100vh",
      badge3d: "3D Авто + Кокпит на скролле",
      isMulti: false,
      isWow: true,
      photo: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1400&q=80",
      desc: "Настоящий 3D-суперкар (ferrari.glb) едет по трассе: при скролле вниз открывается стеклянный кокпит, включаются фары, меняется цвет и работает расчёт лизинга.",
      tags: ["3D Суперкар", "Скролл-кокпит", "Лизинг РФ"],
      palette: ["#09090b", "#ff3b1d", "#e4e4e7"],
      path: "sites/06-volt-motors/index.html"
    },
    {
      num: "07",
      slug: "11-mono-fashion",
      title: "MONO STUDIO",
      niche: "Капсульный бренд одежды",
      tagsCat: ["wow", "ecommerce"],
      style: "Модели + 3D Очки 360°",
      scope: "WOW · 100vh",
      badge3d: "Лукбук на людях + 3D 360°",
      isMulti: false,
      isWow: true,
      photo: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80",
      desc: "Вся коллекция показана на живых моделях + отдельная 3D-витрина дизайнерских очков 360° (144 мм), размерная сетка RU 42–52, Долями и корзина.",
      tags: ["На моделях", "3D Очки GLB", "Корзина СБП"],
      palette: ["#ffffff", "#0a0a0a", "#737373"],
      path: "sites/11-mono-fashion/index.html"
    },
    {
      num: "08",
      slug: "14-kinetik-logistics",
      title: "KINETIK LOGISTICS",
      niche: "B2B Логистика · РФ и Китай",
      tagsCat: ["calm", "corporate"],
      style: "B2B Портал (5 стр.)",
      scope: "5 страниц",
      badge3d: "SLA 99.4% · НДС 20% · ЭДО",
      isMulti: true,
      isWow: false,
      photo: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80",
      desc: "Корпоративный 5-страничный портал со штрафом 1% за просрочку в договоре, калькулятором рейсов с НДС 20%, GPS-трекингом накладных и филиалами по РФ.",
      tags: ["5 страниц", "НДС 20% · ЭДО", "GPS-трекинг"],
      palette: ["#0f172a", "#f97316", "#f8fafc"],
      path: "sites/14-kinetik-logistics/index.html"
    },
    {
      num: "09",
      slug: "01-aether-ai",
      title: "AETHER.AI",
      niche: "ИИ-агенты для 1С и CRM",
      tagsCat: ["calm", "corporate"],
      style: "Aurora SaaS · 152-ФЗ",
      scope: "Спокойный бизнес",
      badge3d: "1С · Битрикс24 · Серверы РФ",
      isMulti: false,
      isWow: false,
      photo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
      desc: "B2B-воронка под российский бизнес: интеграция с 1С, Битрикс24 и СДЭК за 1 день, хранение данных по 152-ФЗ в РФ, живая консоль и расчёт экономии.",
      tags: ["152-ФЗ в РФ", "Живой терминал", "ROI-расчёт"],
      palette: ["#05060f", "#6366f1", "#22d3ee"],
      path: "sites/01-aether-ai/index.html"
    },
    {
      num: "10",
      slug: "02-kuro-arch",
      title: "KURO ARCH",
      niche: "Архитектурное бюро · РФ",
      tagsCat: ["calm"],
      style: "Виллы РФ + 3D Мебель",
      scope: "Спокойный бизнес",
      badge3d: "3D Кресло PBR + Портфолио",
      isMulti: false,
      isWow: false,
      photo: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
      desc: "Проекты домов в Барвихе, Хамовниках и Сочи + интерактивный 3D-просмотр авторского кресла из интерьеров бюро (GLB 360°) и заявка на смету.",
      tags: ["3D Мебель GLB", "Смета под ключ", "Барвиха / Сочи"],
      palette: ["#f4f1ea", "#141414", "#b85d3b"],
      path: "sites/02-kuro-arch/index.html"
    },
    {
      num: "11",
      slug: "03-velvet-bistro",
      title: "VELVET & EMBER",
      niche: "Ресторан на Патриарших",
      tagsCat: ["calm"],
      style: "3D Бокал 360° + Меню",
      scope: "Спокойный бизнес",
      badge3d: "3D Хрустальный бокал (235 мм)",
      isMulti: false,
      isWow: false,
      photo: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1400&q=80",
      desc: "Гастробар в Москве: 3D-бокал со сменой оттенка вина под винтажи, живые угли, меню на берёзовых углях с ценами и моментальная бронь стола.",
      tags: ["3D Бокал 360°", "Патриаршие", "Бронь стола"],
      palette: ["#120e0c", "#d4af7a", "#6e2230"],
      path: "sites/03-velvet-bistro/index.html"
    },
    {
      num: "12",
      slug: "04-pulse-fintech",
      title: "PULSE BANK",
      niche: "Необанк для ИП и ООО",
      tagsCat: ["calm", "corporate"],
      style: "3D Металл-карта 360°",
      scope: "Спокойный бизнес",
      badge3d: "3D Карта МИР 360° (85.6 мм)",
      isMulti: false,
      isWow: false,
      photo: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1400&q=80",
      desc: "0 ₽ обслуживание и до 19% на остаток: крутите 3D металлическую бизнес-карту МИР со всех сторон, переворачивайте на 180°, выбирайте сплав и считайте доход.",
      tags: ["3D Карта МИР", "19% на остаток", "ИП и ООО РФ"],
      palette: ["#080a0f", "#10b981", "#a3e635"],
      path: "sites/04-pulse-fintech/index.html"
    },
    {
      num: "13",
      slug: "07-aura-beauty",
      title: "AURA BOTANICA",
      niche: "Уходовая косметика · РФ",
      tagsCat: ["calm", "ecommerce"],
      style: "3D Флакон 360° + Подбор",
      scope: "Спокойный бизнес",
      badge3d: "3D Стеклянный флакон (108 мм)",
      isMulti: false,
      isWow: false,
      photo: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=1400&q=80",
      desc: "Премиальный e-commerce: 3D-флакон сыворотки из матового стекла на 360° со сменой формул (роза, алтайская облепиха, шалфей), тест кожи и корзина.",
      tags: ["3D Флакон 360°", "Честный ЗНАК", "Корзина СДЭК"],
      palette: ["#faf5ef", "#5f7161", "#c98a7c"],
      path: "sites/07-aura-beauty/index.html"
    },
    {
      num: "14",
      slug: "09-terra-estate",
      title: "TERRA ESTATE",
      niche: "Элитная недвижимость",
      tagsCat: ["calm"],
      style: "Закрытые лоты + 0%",
      scope: "Спокойный бизнес",
      badge3d: "Закрытый каталог · Рассрочка 0%",
      isMulti: false,
      isWow: false,
      photo: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=80",
      desc: "Закрытые продажи вилл и пентхаусов на Рублёвке, в Хамовниках и Сочи до выхода на рынок, калькулятор рассрочки 0% на 36 мес и заявка брокеру.",
      tags: ["Закрытые лоты", "Рассрочка 0%", "Москва / Сочи"],
      palette: ["#f7f4ef", "#182825", "#c59d5f"],
      path: "sites/09-terra-estate/index.html"
    },
    {
      num: "15",
      slug: "13-solis-travel",
      title: "SOLIS EXPEDITIONS",
      niche: "Экспедиции по России",
      tagsCat: ["calm"],
      style: "3D Глобус + Маршруты РФ",
      scope: "Спокойный бизнес",
      badge3d: "3D Глобус перелётов из Москвы",
      isMulti: false,
      isWow: false,
      photo: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80",
      desc: "Экспедиции на Камчатку, Алтай и Байкал: вращающийся 3D-глобус с линиями перелёта из Москвы, тайминг по дням и живой калькулятор стоимости.",
      tags: ["3D Глобус РФ", "Камчатка / Алтай", "Бронь мест"],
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
