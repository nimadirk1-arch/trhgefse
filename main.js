/* TypeLab — multilingual JavaScript data types guide */

const CODE = {
  null: `let user = null;
console.log(typeof user);   // "object"

if (user === null) {
  console.log("no user yet");
}`,
  number: `const price = 19.99;
const count = 42;

console.log(0.1 + 0.2);            // 0.30000000000000004
console.log(Number.isInteger(count)); // true
console.log(1 / 0);                // Infinity`,
  object: `const user = {
  name: "Ali",
  age: 25,
};

user.age = 26;              // mutate the object
console.log(user.name);     // "Ali"
console.log(typeof user);   // "object"`,
  string: `const name = "Ali";
const greeting = 'Salom';

console.log(name.length);        // 3
console.log(name.toUpperCase()); // "ALI"
console.log(name[0]);            // "A"`,
  boolean: `const isReady = true;
const isAdmin = false;

console.log(5 > 3);      // true
console.log(!isAdmin);   // true`,
  interpolation: `const name = "Ali";
const age = 25;

console.log(\`Salom, \${name}! Siz \${age} yoshdasiz.\`);
console.log(\`2 + 2 = \${2 + 2}\`); // 2 + 2 = 4`,
};

const I18N = {
  en: {
    ui: {
      eyebrow: "JavaScript basics",
      title: "Know your data types",
      subtitle:
        "Six building blocks every developer meets — what they are, how they behave and how to use them.",
      learn: "Learn more",
      facts: "Key facts",
      example: "Example",
      close: "Close",
      footnote: "Plain HTML, CSS and JavaScript — no frameworks, no build step.",
    },
    types: [
      {
        id: "null",
        name: "null",
        glyph: "∅",
        color: "#7c8aa5",
        typeOf: 'typeof null → "object"',
        tagline: "Empty value",
        desc: "A primitive that marks the deliberate absence of a value. Reach for null when you want to say “there is nothing here” on purpose.",
        facts: [
          "Represents an intentional empty value.",
          'typeof null returns "object" — a legacy quirk kept for compatibility.',
          "There is only one value of this type: null. Compare it with ===.",
        ],
      },
      {
        id: "number",
        name: "number",
        glyph: "123",
        color: "#7c5cff",
        typeOf: 'typeof 42 → "number"',
        tagline: "Number",
        desc: "Covers both whole numbers and decimals. Numbers are stored as 64-bit floating point, so tiny precision surprises are normal.",
        facts: [
          "Stored as a 64-bit IEEE 754 floating-point value.",
          "Special values: NaN, Infinity and -Infinity.",
          "0.1 + 0.2 !== 0.3 — a classic precision example.",
        ],
      },
      {
        id: "object",
        name: "object",
        glyph: "{ }",
        color: "#10b981",
        typeOf: 'typeof {} → "object"',
        tagline: "Object",
        desc: "Objects group related data under named keys. Assigning an object copies the reference, so two variables can point at the same object.",
        facts: [
          "A collection of key–value pairs.",
          "Arrays, functions and dates are objects too.",
          "Copied by reference, not by value.",
        ],
      },
      {
        id: "string",
        name: "string",
        glyph: "Aa",
        color: "#f59e0b",
        typeOf: 'typeof "hi" → "string"',
        tagline: "String",
        desc: "Strings hold text. They are immutable — methods return a new string instead of changing the original.",
        facts: [
          "An immutable sequence of UTF-16 code units.",
          "Has length, index access and a large set of methods.",
          "Template literals are written with backticks (`).",
        ],
      },
      {
        id: "boolean",
        name: "boolean",
        glyph: "✓",
        color: "#f43f5e",
        typeOf: 'typeof true → "boolean"',
        tagline: "Boolean",
        desc: "Booleans answer yes/no questions. They appear whenever you compare values or evaluate a condition.",
        facts: [
          "Only two values: true and false.",
          "Produced by comparisons and logical operators.",
          'Falsy values: false, 0, "", null, undefined, NaN.',
        ],
      },
      {
        id: "interpolation",
        name: "interpolation",
        glyph: "${ }",
        color: "#06b6d4",
        typeOf: '`Hi, ${name}` → "string"',
        tagline: "String interpolation",
        desc: "Interpolation embeds values and expressions directly inside text, so you don’t have to stitch messages together with +.",
        facts: [
          "Expressions are inserted with ${…}.",
          "Template literals use backticks (`), not quotes.",
          'The old way: "Hello, " + name.',
        ],
      },
    ],
  },

  ru: {
    ui: {
      eyebrow: "Основы JavaScript",
      title: "Знайте свои типы данных",
      subtitle:
        "Шесть кирпичиков, с которыми встречается каждый разработчик: что это, как работает и где использовать.",
      learn: "Подробнее",
      facts: "Ключевые факты",
      example: "Пример",
      close: "Закрыть",
      footnote: "Чистые HTML, CSS и JavaScript — без фреймворков и сборки.",
    },
    types: [
      {
        id: "null",
        name: "null",
        glyph: "∅",
        color: "#7c8aa5",
        typeOf: 'typeof null → "object"',
        tagline: "Пустое значение",
        desc: "null — примитивное значение, которое означает намеренное отсутствие значения. Используйте его, когда нужно явно сказать «здесь ничего нет».",
        facts: [
          "Обозначает намеренное отсутствие значения.",
          'typeof null возвращает "object" — историческая ошибка, сохранённая для совместимости.',
          "Значение этого типа только одно: null. Сравнивайте через ===.",
        ],
      },
      {
        id: "number",
        name: "number",
        glyph: "123",
        color: "#7c5cff",
        typeOf: 'typeof 42 → "number"',
        tagline: "Число",
        desc: "Охватывает целые и дробные числа. Числа хранятся как 64-битные значения с плавающей точкой, поэтому небольшие сюрпризы с точностью — норма.",
        facts: [
          "Хранится как 64-битное число IEEE 754.",
          "Особые значения: NaN, Infinity и -Infinity.",
          "0.1 + 0.2 !== 0.3 — распространённый пример.",
        ],
      },
      {
        id: "object",
        name: "object",
        glyph: "{ }",
        color: "#10b981",
        typeOf: 'typeof {} → "object"',
        tagline: "Объект",
        desc: "Объекты объединяют связанные данные под именованными ключами. Присваивание копирует ссылку, поэтому две переменные могут указывать на один объект.",
        facts: [
          "Набор пар ключ–значение.",
          "Массивы, функции и даты — тоже объекты.",
          "Копируются по ссылке, а не по значению.",
        ],
      },
      {
        id: "string",
        name: "string",
        glyph: "Aa",
        color: "#f59e0b",
        typeOf: 'typeof "hi" → "string"',
        tagline: "Строка",
        desc: "Строки хранят текст. Они неизменяемы: методы возвращают новую строку, а не меняют исходную.",
        facts: [
          "Неизменяемая последовательность UTF-16 кодовых единиц.",
          "Есть длина, доступ по индексу и множество методов.",
          "Шаблонные строки записываются в обратных кавычках (`).",
        ],
      },
      {
        id: "boolean",
        name: "boolean",
        glyph: "✓",
        color: "#f43f5e",
        typeOf: 'typeof true → "boolean"',
        tagline: "Логическое значение",
        desc: "Логический тип принимает только два значения: true и false. Он появляется в результате сравнений и условий.",
        facts: [
          "Всего два значения: true и false.",
          "Результат сравнений и логических операторов.",
          'Ложные значения: false, 0, "", null, undefined, NaN.',
        ],
      },
      {
        id: "interpolation",
        name: "интерполяция",
        glyph: "${ }",
        color: "#06b6d4",
        typeOf: '`Hi, ${name}` → "string"',
        tagline: "Вставка значений в строку",
        desc: "Интерполяция позволяет вставлять значения и выражения прямо в текст, чтобы не собирать сообщение из кусочков через +.",
        facts: [
          "Выражения вставляются через ${…}.",
          "Шаблонные строки используют обратные кавычки (`), а не кавычки.",
          'Старый способ: "Hello, " + name.',
        ],
      },
    ],
  },

  uz: {
    ui: {
      eyebrow: "JavaScript asoslari",
      title: "Ma'lumot turlarini biling",
      subtitle:
        "Har bir dasturchi uchratadigan olti asosiy blok: ular nima, qanday ishlaydi va qayerda ishlatiladi.",
      learn: "Batafsil",
      facts: "Asosiy faktlar",
      example: "Misol",
      close: "Yopish",
      footnote: "Oddiy HTML, CSS va JavaScript — freymvorksiz, yig'ishsiz.",
    },
    types: [
      {
        id: "null",
        name: "null",
        glyph: "∅",
        color: "#7c8aa5",
        typeOf: 'typeof null → "object"',
        tagline: "Bo'sh qiymat",
        desc: "null — qiymatning ataylab yo'qligini bildiruvchi primitiv qiymat. «Bu yerda hech narsa yo'q» demoqchi bo'lganda ishlatiladi.",
        facts: [
          "Qiymatning ataylab yo'qligini bildiradi.",
          'typeof null "object" qaytaradi — moslik uchun saqlangan tarixiy xato.',
          "Bu tipda faqat bitta qiymat bor: null. === bilan solishtiring.",
        ],
      },
      {
        id: "number",
        name: "number",
        glyph: "123",
        color: "#7c5cff",
        typeOf: 'typeof 42 → "number"',
        tagline: "Son",
        desc: "Butun va kasr sonlarni qamrab oladi. Sonlar 64-bitli suzuvchi nuqtali qiymat sifatida saqlanadi, shuning uchun kichik aniqlik kutilmaganliklari odatiy hol.",
        facts: [
          "64-bitli IEEE 754 soni sifatida saqlanadi.",
          "Maxsus qiymatlar: NaN, Infinity va -Infinity.",
          "0.1 + 0.2 !== 0.3 — keng tarqalgan misol.",
        ],
      },
      {
        id: "object",
        name: "object",
        glyph: "{ }",
        color: "#10b981",
        typeOf: 'typeof {} → "object"',
        tagline: "Obyekt",
        desc: "Obyektlar bog'liq ma'lumotlarni nomlangan kalitlar ostida birlashtiradi. Obyektni tayinlash havolani ko'chiradi, shuning uchun ikki o'zgaruvchi bitta obyektga ishora qilishi mumkin.",
        facts: [
          "Kalit–qiymat juftliklari to'plami.",
          "Massivlar, funksiyalar va sanalar ham obyekt.",
          "Qiymat bo'yicha emas, havola bo'yicha ko'chiriladi.",
        ],
      },
      {
        id: "string",
        name: "string",
        glyph: "Aa",
        color: "#f59e0b",
        typeOf: 'typeof "hi" → "string"',
        tagline: "Satr",
        desc: "Satrlar matnni saqlaydi. Ular o'zgarmas: metodlar asl satrni emas, yangi satrni qaytaradi.",
        facts: [
          "O'zgarmas UTF-16 kod birliklari ketma-ketligi.",
          "Uzunlik, indeks bo'yicha murojaat va ko'plab metodlar bor.",
          "Shablon satrlar backtick (`) bilan yoziladi.",
        ],
      },
      {
        id: "boolean",
        name: "boolean",
        glyph: "✓",
        color: "#f43f5e",
        typeOf: 'typeof true → "boolean"',
        tagline: "Mantiqiy qiymat",
        desc: "Mantiqiy tip faqat ikki qiymat oladi: true va false. U taqqoslash va shartlar natijasida paydo bo'ladi.",
        facts: [
          "Faqat ikki qiymat: true va false.",
          "Taqqoslash va mantiqiy operatorlar natijasi.",
          'Yolg\'on qiymatlar: false, 0, "", null, undefined, NaN.',
        ],
      },
      {
        id: "interpolation",
        name: "interpolatsiya",
        glyph: "${ }",
        color: "#06b6d4",
        typeOf: '`Hi, ${name}` → "string"',
        tagline: "Satr ichiga qiymat kiritish",
        desc: "Interpolatsiya qiymat va ifodalarni to'g'ridan-to'g'ri matn ichiga kiritish imkonini beradi — xabarni + bilan bo'laklab yig'ish shart emas.",
        facts: [
          "Ifodalar ${…} orqali kiritiladi.",
          "Shablon satrlar qo'shtirnoq emas, backtick (`) ishlatadi.",
          'Eski usul: "Hello, " + name.',
        ],
      },
    ],
  },
};

const LANGS = ["en", "ru", "uz"];

function storageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    /* storage can be blocked — the site still works without it */
  }
}

function getStored(key, allowed) {
  const value = storageGet(key);
  return allowed.includes(value) ? value : "en";
}

const state = {
  lang: getStored("typelab-lang", LANGS),
  theme:
    storageGet("typelab-theme") ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
  lastFocused: null,
};

/* ---------- Elements ---------- */

const grid = document.getElementById("grid");
const modal = document.getElementById("modal");
const modalPanel = modal.querySelector(".modal-panel");

const modalBadge = document.getElementById("modal-badge");
const modalTitle = document.getElementById("modal-title");
const modalTagline = document.getElementById("modal-tagline");
const modalTypeOf = document.getElementById("modal-typeof");
const modalDesc = document.getElementById("modal-desc");
const modalExampleLabel = document.getElementById("modal-example-label");
const modalFactsLabel = document.getElementById("modal-facts-label");
const modalCode = document.getElementById("modal-code");
const modalFacts = document.getElementById("modal-facts");
const themeToggle = document.getElementById("theme-toggle");

const esc = (value) =>
  String(value).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));

/* ---------- Theme ---------- */

function applyTheme(theme) {
  state.theme = theme;
  storageSet("typelab-theme", theme);
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
}

/* ---------- Language ---------- */

function applyLang(lang) {
  state.lang = lang;
  storageSet("typelab-lang", lang);
  document.documentElement.lang = lang;

  const data = I18N[lang];
  const ref = window.REFERENCE;

  const dict = {
    ...data.ui,
    refEyebrow: ref ? ref.ui.eyebrow[lang] : "",
    refTitle: ref ? ref.ui.title[lang] : "",
    refSubtitle: ref ? ref.ui.subtitle[lang] : "",
  };

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = dict[el.dataset.i18n];
    el.textContent = typeof value === "string" ? value : "";
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    el.placeholder = ref && ref.ui[key] ? ref.ui[key][lang] : "";
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  renderCards();
  renderReference();
}

/* ---------- Cards ---------- */

function renderCards() {
  const { types, ui } = I18N[state.lang];

  grid.innerHTML = types
    .map(
      (type, index) => `
    <button
      type="button"
      class="type-card"
      data-id="${esc(type.id)}"
      style="--type-color: ${esc(type.color)}; animation-delay: ${index * 60}ms"
    >
      <span class="card-top">
        <span class="type-badge" aria-hidden="true">${esc(type.glyph)}</span>
        <span>
          <span class="type-name">${esc(type.name)}</span>
          <span class="type-tagline">${esc(type.tagline)}</span>
        </span>
      </span>
      <span class="type-preview">${esc(type.desc)}</span>
      <span class="card-foot">
        <code class="typeof-chip">${esc(type.typeOf)}</code>
        <span class="learn">${esc(ui.learn)} →</span>
      </span>
    </button>`
    )
    .join("");

  grid.querySelectorAll(".type-card").forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.id));
  });
}

/* ---------- Modal ---------- */

function openModal(id) {
  const { types, ui } = I18N[state.lang];
  const type = types.find((item) => item.id === id);
  if (!type) return;

  state.lastFocused = document.activeElement;

  modalPanel.style.setProperty("--type-color", type.color);
  modal.querySelector(".modal-close").setAttribute("aria-label", ui.close);
  modalBadge.textContent = type.glyph;
  modalTitle.textContent = type.name;
  modalTagline.textContent = type.tagline;
  modalTypeOf.textContent = type.typeOf;
  modalDesc.textContent = type.desc;
  modalExampleLabel.textContent = ui.example;
  modalFactsLabel.textContent = ui.facts;
  modalCode.textContent = CODE[id] || "";

  modalFacts.innerHTML = type.facts
    .map((fact) => `<li>${esc(fact)}</li>`)
    .join("");

  modal.hidden = false;
  document.body.classList.add("modal-open");
  modalPanel.scrollTop = 0;

  modal.querySelector(".modal-close").focus();
}

function closeModal() {
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (state.lastFocused && document.contains(state.lastFocused)) {
    state.lastFocused.focus();
  }
}

modal.querySelectorAll("[data-close]").forEach((el) => {
  el.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
    closeRefModal();
  }
});

/* ---------- JavaScript reference ---------- */

const refState = { query: "", cat: "all" };

const refSearch = document.getElementById("ref-search");
const refChips = document.getElementById("ref-categories");
const refList = document.getElementById("ref-list");
const refCount = document.getElementById("ref-count");
const refEmpty = document.getElementById("ref-empty");
const refModal = document.getElementById("ref-modal");

const normalize = (value) =>
  String(value)
    .toLowerCase()
    .replace(/[’'`]/g, "")
    .replace(/\s+/g, " ")
    .trim();

function renderReference() {
  const ref = window.REFERENCE;
  if (!ref || !refList) return;

  const lang = state.lang;
  const ui = ref.ui;

  refChips.innerHTML = [
    `<button type="button" class="ref-chip${refState.cat === "all" ? " is-active" : ""}" data-cat="all">${esc(ui.all[lang])}</button>`,
    ...Object.entries(ref.categories).map(
      ([key, label]) =>
        `<button type="button" class="ref-chip${refState.cat === key ? " is-active" : ""}" data-cat="${esc(key)}">${esc(label[lang])}</button>`
    ),
  ].join("");

  const words = normalize(refState.query).split(" ").filter(Boolean);
  const items = ref.items.filter((item) => {
    if (refState.cat !== "all" && item.cat !== refState.cat) return false;
    if (!words.length) return true;
    const haystack = normalize(
      [item.name, item.keys.join(" "), item.desc[lang], ref.categories[item.cat][lang]].join(" ")
    );
    return words.every((word) => haystack.includes(word));
  });

  refList.innerHTML = items
    .map(
      (item) => `
      <button type="button" class="ref-item" data-id="${esc(item.id)}">
        <span class="ref-name">${esc(item.name)}</span>
        <span class="ref-desc">${esc(item.desc[lang])}</span>
        <span class="ref-cat">${esc(ref.categories[item.cat][lang])}</span>
      </button>`
    )
    .join("");

  refCount.textContent = ui.count[lang](items.length);
  refEmpty.hidden = items.length > 0;
  refEmpty.textContent = ui.empty[lang];
}

refChips.addEventListener("click", (event) => {
  const chip = event.target.closest(".ref-chip");
  if (!chip) return;
  refState.cat = chip.dataset.cat;
  renderReference();
});

refSearch.addEventListener("input", () => {
  refState.query = refSearch.value;
  renderReference();
});

refList.addEventListener("click", (event) => {
  const item = event.target.closest(".ref-item");
  if (item) openRefModal(item.dataset.id);
});

function openRefModal(id) {
  const ref = window.REFERENCE;
  const item = ref.items.find((entry) => entry.id === id);
  if (!item) return;

  const lang = state.lang;
  state.lastFocused = document.activeElement;

  document.getElementById("ref-modal-cat").textContent = ref.categories[item.cat][lang];
  document.getElementById("ref-modal-title").textContent = item.name;
  document.getElementById("ref-modal-desc").textContent = item.desc[lang];
  document.getElementById("ref-modal-example-label").textContent = ref.ui.example[lang];
  document.getElementById("ref-modal-code").textContent = item.code;
  document.getElementById("ref-modal-keys").innerHTML = item.keys
    .slice(0, 6)
    .map((key) => `<span>${esc(key)}</span>`)
    .join("");

  refModal.querySelector(".modal-close").setAttribute("aria-label", ref.ui.close[lang]);
  refModal.hidden = false;
  document.body.classList.add("modal-open");
  refModal.querySelector(".modal-panel").scrollTop = 0;
  refModal.querySelector(".modal-close").focus();
}

function closeRefModal() {
  if (refModal.hidden) return;
  refModal.hidden = true;
  document.body.classList.remove("modal-open");
  if (state.lastFocused && document.contains(state.lastFocused)) {
    state.lastFocused.focus();
  }
}

refModal.querySelectorAll("[data-ref-close]").forEach((el) => {
  el.addEventListener("click", closeRefModal);
});

/* ---------- Wiring ---------- */

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLang(btn.dataset.lang));
});

themeToggle.addEventListener("click", () => {
  applyTheme(state.theme === "dark" ? "light" : "dark");
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "/" || event.target.closest("input, textarea, select")) return;
  event.preventDefault();
  refSearch.focus();
});

/* ---------- Init ---------- */

applyTheme(state.theme);
applyLang(state.lang);
