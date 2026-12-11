(function () {
  "use strict";

  /* ---------- nav ---------- */
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const links = [...document.querySelectorAll(".nav-links a")];
  const sections = links.map(a => document.querySelector(a.getAttribute("href")));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => s && spy.observe(s));

  /* ---------- reveal ---------- */
  const rev = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rev.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach(el => rev.observe(el));

  /* ---------- tabs ---------- */
  const tabs = [...document.querySelectorAll("#tabs .tab")];
  function selectTab(tab) {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectTab(t));
    t.addEventListener("keydown", e => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      const next = tabs[(i + d + tabs.length) % tabs.length];
      selectTab(next); next.focus();
    });
  });

  /* ---------- functions search ---------- */
  const fnSearch = document.getElementById("fn-search");
  if (fnSearch) {
    const fnCards = [...document.querySelectorAll(".fn-card")];
    const fnItems = fnCards.flatMap(card => [...card.querySelectorAll("li")].map(li => ({ card, li, text: li.textContent })));
    const fnStatus = document.getElementById("fn-status");
    const fnEmpty = document.getElementById("fn-empty");
    const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const escHtml = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const total = fnItems.length;
    const plural = (n, one, few, many) => {
      const m10 = n % 10, m100 = n % 100;
      return m10 === 1 && m100 !== 11 ? one : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
    };
    const summary = () => `${fnCards.length} ${plural(fnCards.length, "модуль", "модулі", "модулів")} · ${total} ${plural(total, "функція", "функції", "функцій")}`;
    fnStatus.textContent = summary();

    fnSearch.addEventListener("input", () => {
      const q = fnSearch.value.trim();
      let shown = 0;
      fnCards.forEach(card => {
        const titleHit = !!q && card.querySelector("header").textContent.toLowerCase().includes(q.toLowerCase());
        let cardShown = 0;
        fnItems.filter(x => x.card === card).forEach(x => {
          const hit = !q || titleHit || x.text.toLowerCase().includes(q.toLowerCase());
          x.li.hidden = !hit;
          x.li.innerHTML = q && hit && !titleHit ? escHtml(x.text).replace(new RegExp(escRe(escHtml(q)), "gi"), m => `<mark>${m}</mark>`) : escHtml(x.text);
          if (hit) cardShown++;
        });
        card.hidden = cardShown === 0;
        shown += cardShown;
      });
      fnEmpty.hidden = shown > 0;
      fnStatus.textContent = q ? `Знайдено: ${shown} з ${total}` : summary();
    });
  }

  /* ---------- tiny syntax highlighter ---------- */
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const KW = {
    sql: "SELECT|FROM|WHERE|AND|OR|NOT|IS|NULL|ORDER|BY|LIMIT|CREATE|TRIGGER|IF|EXISTS|BEFORE|UPDATE|OF|ON|WHEN|BEGIN|END|DELETE|COUNT|SET|ALTER|TABLE|ADD|COLUMN|INTEGER|LOWER|datetime|RAISE|ABORT",
    cs: "public|private|static|const|int|string|bool|byte|var|new|if|else|for|foreach|in|return|using|continue|true|false|null|DateTime|Math"
  };
  document.querySelectorAll("pre.code").forEach(pre => {
    const lang = pre.dataset.lang;
    const src = pre.textContent;
    const comment = lang === "sql" ? "--[^\\n]*" : "\\/\\/[^\\n]*";
    const re = new RegExp(
      "(" + comment + ")|(@?\"(?:[^\"\\\\]|\\\\.)*\"|'(?:[^'])*')|\\b(" + KW[lang] + ")\\b|\\b(\\d+)\\b",
      lang === "sql" ? "gi" : "g"
    );
    let out = "", last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      const cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : "n";
      out += `<span class="${cls}">${esc(m[0])}</span>`;
      last = re.lastIndex;
    }
    pre.innerHTML = out + esc(src.slice(last));
  });

  /* ---------- ER explorer ---------- */
  const DOMAINS = {
    booking: { name: "Бронювання", color: "var(--d-booking)" },
    rooms:   { name: "Номери й тарифи", color: "var(--d-rooms)" },
    guests:  { name: "Гості", color: "var(--d-guests)" },
    finance: { name: "Фінанси", color: "var(--d-finance)" },
    staff:   { name: "Персонал і доступ", color: "var(--d-staff)" },
    system:  { name: "Система", color: "var(--d-system)" }
  };
  const DESC = {
    bookings: "Бронювання: гість, номер, період, статус, тариф і ціна. Центр схеми.",
    booking_guest: "Додаткові гості бронювання (зв'язок M:N).",
    booking_marker: "Маркери-іконки на бронюваннях (M:N).",
    booking_statutes: "Статуси бронювання та їхні кольори в календарі.",
    markers: "Довідник маркерів з іконками.",
    room_blocks: "Блокування номера на період (ремонт тощо).",
    sources: "Джерела бронювань (сайт, телефон, агент…).",
    companies: "Компанії-контрагенти з банківськими реквізитами.",
    rooms: "Номери: номер, поверх, категорія, стан прибирання.",
    room_categories: "Категорії номерів: місткість, додаткові місця, колір.",
    tariffs: "Тарифи (наприклад, базовий, сезонний).",
    room_rates: "Ціна для тарифу × категорії × кількості гостей. Складений PK і CHECK.",
    guests: "Картка гостя: контакти, документ, знижка, чорний список.",
    countries: "Довідник країн (громадянство).",
    document_types: "Типи документів гостя.",
    discounts: "Знижки у відсотках.",
    bills: "Рахунки: прив'язані до бронювання або гостя, відкриті чи закриті.",
    added_services: "Рядки рахунку: послуга, кількість, ціна, знижка, ознака автонарахування.",
    services: "Послуги з системними кодами (проживання, турзбір…).",
    service_types: "Групи послуг.",
    payments: "Оплати за рахунком у межах зміни, з можливістю скасування.",
    payment_methods: "Способи оплати, ознака готівки.",
    refunds: "Повернення коштів за конкретною оплатою.",
    refund_items: "Розбивка повернення по рядках рахунку.",
    expenses: "Витрати: каса-джерело, зміна оформлення, м'яке видалення.",
    expense_categories: "Категорії витрат.",
    shifts: "Робочі зміни: хто відкрив і закрив, статус.",
    workers: "Працівники: роль, логін, хеш пароля, звільнення.",
    roles: "Ролі працівників.",
    permissions: "Права доступу.",
    role_permission: "Права, надані ролі (M:N).",
    logs: "Журнал дій: хто, коли, що і над чим.",
    actions: "Типи дій для журналу.",
    entities: "Типи сутностей для журналу.",
    hotel_info: "Назва, адреса й телефони готелю.",
    owners: "Власники та їхні реквізити (для документів).",
    system_settings: "Налаштування у форматі ключ-значення.",
    ui: "Налаштування вигляду календаря для користувача.",
    saved_reports: "Звіти: до трьох SQL-запитів і RDLC-шаблон.",
    report_categories: "Категорії звітів."
  };

  const schema = window.SCHEMA || [];
  const byName = Object.fromEntries(schema.map(t => [t.name, t]));
  const outgoing = {}, incoming = {};
  schema.forEach(t => { outgoing[t.name] = new Set(); incoming[t.name] = new Set(); });
  schema.forEach(t => t.cols.forEach(c => {
    if (c.fk && byName[c.fk] && c.fk !== t.name) {
      outgoing[t.name].add(c.fk);
      incoming[c.fk].add(t.name);
    }
  }));

  const grid = document.getElementById("er-grid");
  const detail = document.getElementById("er-detail");
  const toolbar = document.getElementById("er-toolbar");
  if (!grid) return;

  // toolbar
  let activeDomain = null, query = "";
  const allBtn = mkFilter(null, "Усі", "var(--ink)");
  toolbar.appendChild(allBtn);
  Object.entries(DOMAINS).forEach(([k, d]) => toolbar.appendChild(mkFilter(k, d.name, d.color)));
  const search = document.createElement("input");
  search.className = "er-search"; search.type = "search"; search.placeholder = "Пошук таблиці або стовпця…";
  search.setAttribute("aria-label", "Пошук таблиці або стовпця");
  search.addEventListener("input", () => { query = search.value.trim().toLowerCase(); applyFilter(); });
  toolbar.appendChild(search);

  function mkFilter(key, label, color) {
    const b = document.createElement("button");
    b.className = "er-filter"; b.type = "button";
    b.setAttribute("aria-pressed", key === null);
    b.innerHTML = `<span class="dot" style="background:${color}"></span>${label}`;
    b.addEventListener("click", () => {
      activeDomain = key;
      toolbar.querySelectorAll(".er-filter").forEach(x => x.setAttribute("aria-pressed", x === b));
      applyFilter();
    });
    return b;
  }

  // cards
  const cards = {};
  schema.forEach(t => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "er-card";
    b.style.setProperty("--c", DOMAINS[t.domain].color);
    const fkCount = t.cols.filter(c => c.fk).length;
    b.innerHTML = `<b>${t.name}</b><small>${t.cols.length} стовпц. · ${fkCount} FK</small>` +
      `<span class="rel o"></span><span class="rel i"></span>`;
    b.addEventListener("click", () => {
      select(t.name === selected ? null : t.name);
      if (selected && window.innerWidth <= 960) detail.scrollIntoView({ block: "start", behavior: "smooth" });
    });
    grid.appendChild(b);
    cards[t.name] = b;
  });

  function applyFilter() {
    schema.forEach(t => {
      const okDomain = !activeDomain || t.domain === activeDomain;
      const okQuery = !query || t.name.includes(query) || t.cols.some(c => c.n.toLowerCase().includes(query));
      const related = selected && (t.name === selected || outgoing[selected].has(t.name) || incoming[selected].has(t.name));
      cards[t.name].hidden = !(okDomain && okQuery) && !related;
    });
  }

  let selected = null;
  function select(name) {
    selected = name;
    grid.classList.toggle("focus", !!name);
    schema.forEach(t => {
      const c = cards[t.name];
      c.classList.toggle("sel", t.name === name);
      c.classList.toggle("out", !!name && outgoing[name].has(t.name));
      c.classList.toggle("in", !!name && incoming[name].has(t.name));
      if (name) {
        c.querySelector(".rel.o").textContent = `на неї посилається ${name}`;
        c.querySelector(".rel.i").textContent = `посилається на ${name}`;
      }
    });
    applyFilter();
    renderDetail(name);
  }

  function renderDetail(name) {
    if (!name) {
      detail.style.removeProperty("--c");
      detail.innerHTML = '<div class="empty">Оберіть таблицю зліва. Почніть, наприклад, з <b>bookings</b>: це центр усієї схеми.</div>';
      return;
    }
    const t = byName[name];
    detail.style.setProperty("--c", DOMAINS[t.domain].color);
    const rows = t.cols.map(c => {
      const badges = (c.pk ? '<span class="badge pk">PK</span>' : "") +
        (c.fk ? `<button class="badge fk" data-go="${c.fk}" title="Перейти до ${c.fk}">FK → ${c.fk}</button>` : "");
      const type = (c.t || "").replace(/\s+/g, "") + (c.nn && !c.pk ? " NN" : "");
      return `<tr><td>${c.n}${badges}</td><td>${type}</td></tr>`;
    }).join("");
    const inc = [...incoming[name]];
    detail.innerHTML =
      `<header><h3>${t.name}</h3><p>${DESC[t.name] || ""}</p></header>` +
      `<table class="er-cols">${rows}</table>` +
      (inc.length ? `<div class="empty" style="padding:14px 18px;font-size:14px">На неї посилаються: ${inc.map(n => `<button class="badge fk" data-go="${n}">${n}</button>`).join(" ")}</div>` : "");
    detail.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => select(b.dataset.go)));
  }
})();
