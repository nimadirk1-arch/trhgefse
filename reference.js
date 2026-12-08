/* TypeLab — searchable JavaScript reference data */

window.REFERENCE = {
  categories: {
    basics: { en: "Basics", ru: "Основы", uz: "Asoslar" },
    functions: { en: "Functions", ru: "Функции", uz: "Funksiyalar" },
    arrays: { en: "Arrays", ru: "Массивы", uz: "Massivlar" },
    strings: { en: "Strings", ru: "Строки", uz: "Satrlar" },
    objects: { en: "Objects", ru: "Объекты", uz: "Obyektlar" },
    numbers: { en: "Numbers", ru: "Числа", uz: "Sonlar" },
    conditions: { en: "Conditions", ru: "Условия", uz: "Shartlar" },
    loops: { en: "Loops", ru: "Циклы", uz: "Sikllar" },
    operators: { en: "Operators", ru: "Операторы", uz: "Operatorlar" },
    async: { en: "Async", ru: "Асинхронность", uz: "Asinxronlik" },
    dom: { en: "DOM", ru: "DOM", uz: "DOM" },
    storage: { en: "Storage", ru: "Хранилище", uz: "Saqlash" },
    json: { en: "JSON", ru: "JSON", uz: "JSON" },
    errors: { en: "Errors", ru: "Ошибки", uz: "Xatolar" },
  },

  ui: {
    eyebrow: {
      en: "JavaScript reference",
      ru: "Справочник JavaScript",
      uz: "JavaScript ma'lumotnomasi",
    },
    title: {
      en: "Find any JS snippet",
      ru: "Найдите любой JS-код",
      uz: "Kerakli JS kodini toping",
    },
    subtitle: {
      en: "Type a method, operator or keyword — get a short explanation and a runnable example.",
      ru: "Введите метод, оператор или ключевое слово — получите короткое объяснение и пример.",
      uz: "Metod, operator yoki kalit so'zni yozing — qisqa izoh va ishlaydigan misol olasiz.",
    },
    placeholder: {
      en: "Search: map, fetch, ===, localStorage…",
      ru: "Поиск: map, fetch, ===, localStorage…",
      uz: "Qidirish: map, fetch, ===, localStorage…",
    },
    all: { en: "All", ru: "Все", uz: "Hammasi" },
    empty: {
      en: "Nothing found. Try another keyword.",
      ru: "Ничего не найдено. Попробуйте другое слово.",
      uz: "Hech narsa topilmadi. Boshqa so'z bilan urinib ko'ring.",
    },
    count: {
      en: (n) => `${n} topics`,
      ru: (n) => `Найдено: ${n}`,
      uz: (n) => `Topildi: ${n}`,
    },
    example: { en: "Example", ru: "Пример", uz: "Misol" },
    close: { en: "Close", ru: "Закрыть", uz: "Yopish" },
  },

  items: [
    /* ---------- Basics ---------- */
    {
      id: "let",
      cat: "basics",
      name: "let",
      keys: ["variable", "o'zgaruvchi", "переменная", "declare"],
      desc: {
        en: "Declares a block-scoped variable whose value can be reassigned.",
        ru: "Объявляет переменную в области видимости блока; значение можно менять.",
        uz: "Blok doirasida ishlaydigan va qiymati o'zgartiriladigan o'zgaruvchini e'lon qiladi.",
      },
      code: `let count = 0;
count = 5; // ok`,
    },
    {
      id: "const",
      cat: "basics",
      name: "const",
      keys: ["constant", "konstanta", "константа", "declare"],
      desc: {
        en: "Declares a block-scoped constant: the binding can’t be reassigned.",
        ru: "Объявляет константу в области видимости блока: значение нельзя переприсвоить.",
        uz: "Blok doirasidagi konstantani e'lon qiladi: qiymatni qayta tayinlab bo'lmaydi.",
      },
      code: `const PI = 3.14;
// PI = 3; // TypeError`,
    },
    {
      id: "var",
      cat: "basics",
      name: "var",
      keys: ["legacy", "eski", "устаревшее", "hoisting"],
      desc: {
        en: "The legacy declaration, scoped to the whole function. Prefer let and const.",
        ru: "Устаревшее объявление: видно во всей функции. Лучше использовать let и const.",
        uz: "Eski usul: butun funksiya bo'ylab ko'rinadi. let va const afzal.",
      },
      code: `var old = true;
// function-scoped — avoid in new code`,
    },
    {
      id: "typeof",
      cat: "basics",
      name: "typeof",
      keys: ["type", "tur", "тип", "check"],
      desc: {
        en: "Returns a string with the type of a value.",
        ru: "Возвращает строку с типом значения.",
        uz: "Qiymatning turini satr sifatida qaytaradi.",
      },
      code: `typeof 42;    // "number"
typeof "hi";  // "string"
typeof null;  // "object"
typeof [];    // "object"`,
    },
    {
      id: "template",
      cat: "basics",
      name: "`${…}`",
      keys: ["template literal", "shablon satr", "шаблонная строка", "interpolation"],
      desc: {
        en: "Text in backticks that can hold ${expressions} and span several lines.",
        ru: "Текст в обратных кавычках: поддерживает ${выражения} и переносы строк.",
        uz: "Backtick ichidagi matn: ${ifodalar} va bir nechta qatorni qo'llab-quvvatlaydi.",
      },
      code: `const name = "Ali";
const msg = \`Salom, \${name}!\`;
console.log(msg); // Salom, Ali!`,
    },
    {
      id: "destructuring",
      cat: "basics",
      name: "{ } [ ] =",
      keys: ["unpack", "ajratish", "деструктуризация", "destructure"],
      desc: {
        en: "Unpacks values from arrays or objects into separate variables.",
        ru: "Распаковывает значения массива или объекта в отдельные переменные.",
        uz: "Massiv yoki obyekt qiymatlarini alohida o'zgaruvchilarga ajratadi.",
      },
      code: `const user = { name: "Ali", age: 25 };
const { name, age } = user;

const [first, second] = [10, 20];`,
    },
    {
      id: "spread",
      cat: "basics",
      name: "...spread",
      keys: ["expand", "yoyish", "развернуть", "copy"],
      desc: {
        en: "Expands an array or object into another array, object or argument list.",
        ru: "Разворачивает массив или объект в другой массив, объект или аргументы.",
        uz: "Massiv yoki obyektni boshqa massiv, obyekt yoki argumentlar ichiga yoyadi.",
      },
      code: `const a = [1, 2];
const b = [...a, 3];     // [1, 2, 3]
const copy = { ...user };`,
    },
    {
      id: "rest",
      cat: "basics",
      name: "...rest",
      keys: ["collect", "yig'ish", "остаток", "arguments"],
      desc: {
        en: "Collects the remaining arguments or items into an array.",
        ru: "Собирает оставшиеся аргументы или элементы в массив.",
        uz: "Qolgan argument yoki elementlarni massivga yig'adi.",
      },
      code: `function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
sum(1, 2, 3); // 6`,
    },

    /* ---------- Functions ---------- */
    {
      id: "function",
      cat: "functions",
      name: "function",
      keys: ["funksiya", "функция", "declare", "method"],
      desc: {
        en: "The classic named function declaration.",
        ru: "Классическое объявление именованной функции.",
        uz: "Klassik nomlangan funksiya e'loni.",
      },
      code: `function greet(name) {
  return "Salom, " + name;
}
greet("Ali"); // "Salom, Ali"`,
    },
    {
      id: "arrow",
      cat: "functions",
      name: "=>",
      keys: ["arrow", "strelka", "стрелочная", "lambda"],
      desc: {
        en: "Short function syntax that keeps the outer this and has no own arguments.",
        ru: "Краткий синтаксис функции: сохраняет внешний this и не имеет своего arguments.",
        uz: "Qisqa funksiya sintaksisi: tashqi this'ni saqlaydi, o'z arguments'i bo'lmaydi.",
      },
      code: `const add = (a, b) => a + b;
const double = n => n * 2;

add(2, 3); // 5`,
    },
    {
      id: "default-params",
      cat: "functions",
      name: "param = value",
      keys: ["default", "standart", "по умолчанию", "fallback"],
      desc: {
        en: "Gives a parameter a fallback value when no argument is passed.",
        ru: "Задаёт параметру значение по умолчанию, если аргумент не передан.",
        uz: "Argument berilmasa, parametrga standart qiymat beradi.",
      },
      code: `function greet(name = "mehmon") {
  return "Salom, " + name;
}
greet(); // "Salom, mehmon"`,
    },
    {
      id: "callback",
      cat: "functions",
      name: "callback",
      keys: ["callback", "qayta chaqiruv", "колбэк", "forEach"],
      desc: {
        en: "A function passed into another function to be called later.",
        ru: "Функция, переданная в другую функцию и вызываемая позже.",
        uz: "Boshqa funksiyaga beriladigan va keyinroq chaqiriladigan funksiya.",
      },
      code: `[1, 2, 3].forEach(n => {
  console.log(n * 2);
});`,
    },
    {
      id: "closure",
      cat: "functions",
      name: "closure",
      keys: ["closure", "yopiq", "замыкание", "scope"],
      desc: {
        en: "An inner function that remembers variables from its outer scope.",
        ru: "Внутренняя функция, которая помнит переменные внешней области видимости.",
        uz: "Tashqi doiradagi o'zgaruvchilarni eslab qoladigan ichki funksiya.",
      },
      code: `function counter() {
  let count = 0;
  return () => ++count;
}
const next = counter();
next(); // 1`,
    },

    /* ---------- Arrays ---------- */
    {
      id: "map",
      cat: "arrays",
      name: "array.map()",
      keys: ["map", "transform", "o'zgartirish", "преобразовать"],
      desc: {
        en: "Creates a new array by transforming every item with a callback.",
        ru: "Создаёт новый массив, преобразуя каждый элемент через колбэк.",
        uz: "Har bir elementni callback orqali o'zgartirib, yangi massiv yaratadi.",
      },
      code: `const nums = [1, 2, 3];
const doubled = nums.map(n => n * 2);
// [2, 4, 6]`,
    },
    {
      id: "filter",
      cat: "arrays",
      name: "array.filter()",
      keys: ["filter", "filtr", "фильтр", "select"],
      desc: {
        en: "Returns a new array with only the items that pass a test.",
        ru: "Возвращает новый массив только из элементов, прошедших проверку.",
        uz: "Faqat tekshiruvdan o'tgan elementlardan iborat yangi massiv qaytaradi.",
      },
      code: `const even = [1, 2, 3, 4]
  .filter(n => n % 2 === 0);
// [2, 4]`,
    },
    {
      id: "reduce",
      cat: "arrays",
      name: "array.reduce()",
      keys: ["reduce", "sum", "yig'indi", "сумма", "accumulate"],
      desc: {
        en: "Folds the array into a single value — a sum, count, object and so on.",
        ru: "Сворачивает массив в одно значение — сумму, счётчик, объект и т.д.",
        uz: "Massivni bitta qiymatga — yig'indi, sanoq, obyektga aylantiradi.",
      },
      code: `const sum = [1, 2, 3]
  .reduce((acc, n) => acc + n, 0);
// 6`,
    },
    {
      id: "foreach",
      cat: "arrays",
      name: "array.forEach()",
      keys: ["forEach", "iterate", "aylanish", "перебрать", "loop"],
      desc: {
        en: "Runs a callback for every item. It does not return a new array.",
        ru: "Вызывает колбэк для каждого элемента. Новый массив не возвращает.",
        uz: "Har bir element uchun callback ishlatadi. Yangi massiv qaytarmaydi.",
      },
      code: `[1, 2, 3].forEach((n, i) => {
  console.log(i, n);
});`,
    },
    {
      id: "find",
      cat: "arrays",
      name: "array.find()",
      keys: ["find", "findIndex", "topish", "найти", "search"],
      desc: {
        en: "Returns the first matching item (or undefined). findIndex returns its position.",
        ru: "Возвращает первый подходящий элемент (или undefined). findIndex — его индекс.",
        uz: "Birinchi mos elementni (yoki undefined) qaytaradi. findIndex — uning indeksini.",
      },
      code: `const users = [{ id: 1 }, { id: 5 }];
users.find(u => u.id === 5);      // { id: 5 }
users.findIndex(u => u.id === 5); // 1`,
    },
    {
      id: "includes",
      cat: "arrays",
      name: "includes()",
      keys: ["includes", "contains", "bor", "содержит", "search"],
      desc: {
        en: "Checks whether an array or string contains a value and returns true/false.",
        ru: "Проверяет, содержит ли массив или строка значение, и возвращает true/false.",
        uz: "Massiv yoki satrda qiymat bor-yo'qligini tekshirib, true/false qaytaradi.",
      },
      code: `[1, 2, 3].includes(2);   // true
"salom".includes("lo"); // true`,
    },
    {
      id: "push-pop",
      cat: "arrays",
      name: "push() / pop()",
      keys: ["push", "pop", "shift", "unshift", "queue", "stack", "стек"],
      desc: {
        en: "Adds or removes items at the end. shift/unshift do the same at the start.",
        ru: "Добавляет или удаляет элементы в конце. shift/unshift — в начале.",
        uz: "Oxiriga element qo'shadi yoki olib tashlaydi. shift/unshift — boshiga.",
      },
      code: `const a = [1, 2];
a.push(3);    // [1, 2, 3]
a.pop();      // [1, 2]
a.unshift(0); // [0, 1, 2]
a.shift();    // [1, 2]`,
    },
    {
      id: "slice",
      cat: "arrays",
      name: "slice()",
      keys: ["slice", "cut", "kesish", "срез", "copy"],
      desc: {
        en: "Copies a part of an array or string without changing the original.",
        ru: "Копирует часть массива или строки, не меняя исходный.",
        uz: "Massiv yoki satrning bir qismini nusxalaydi, aslini o'zgartirmaydi.",
      },
      code: `[1, 2, 3, 4].slice(1, 3); // [2, 3]
"salom".slice(0, 2);      // "sa"`,
    },
    {
      id: "splice",
      cat: "arrays",
      name: "splice()",
      keys: ["splice", "remove", "o'chirish", "удалить", "insert"],
      desc: {
        en: "Changes the original array: removes, replaces or inserts items at a position.",
        ru: "Меняет исходный массив: удаляет, заменяет или вставляет элементы по индексу.",
        uz: "Asl massivni o'zgartiradi: o'chiradi, almashtiradi yoki joyiga qo'shadi.",
      },
      code: `const a = [1, 2, 3, 4];
a.splice(1, 2, 9);
// a → [1, 9, 4]`,
    },
    {
      id: "sort",
      cat: "arrays",
      name: "sort()",
      keys: ["sort", "tartiblash", "сортировка", "order"],
      desc: {
        en: "Sorts items in place. Pass a compare function for numbers.",
        ru: "Сортирует на месте. Для чисел передайте функцию сравнения.",
        uz: "Elementlarni joyida tartiblaydi. Sonlar uchun taqqoslash funksiyasini bering.",
      },
      code: `[3, 1, 10].sort((a, b) => a - b);
// [1, 3, 10]`,
    },
    {
      id: "join",
      cat: "arrays",
      name: "join()",
      keys: ["join", "concat", "ulash", "соединить", "string"],
      desc: {
        en: "Joins array items into a string with a separator.",
        ru: "Собирает элементы массива в строку с разделителем.",
        uz: "Massiv elementlarini ajratgich bilan satrga birlashtiradi.",
      },
      code: `["a", "b", "c"].join("-");
// "a-b-c"`,
    },
    {
      id: "isarray",
      cat: "arrays",
      name: "Array.isArray()",
      keys: ["isArray", "array check", "tekshirish", "проверка", "typeof"],
      desc: {
        en: "Reliably checks whether a value is an array (typeof only says \"object\").",
        ru: "Надёжно проверяет, является ли значение массивом (typeof скажет лишь \"object\").",
        uz: "Qiymat massiv ekanini ishonchli tekshiradi (typeof faqat \"object\" derdi).",
      },
      code: `Array.isArray([1, 2]); // true
Array.isArray("no");   // false`,
    },

    /* ---------- Strings ---------- */
    {
      id: "length",
      cat: "strings",
      name: "str.length",
      keys: ["length", "uzunlik", "длина", "count", "size"],
      desc: {
        en: "Counts characters in a string (or items in an array).",
        ru: "Считает символы в строке (или элементы в массиве).",
        uz: "Satrdagi belgilar (yoki massivdagi elementlar) sonini qaytaradi.",
      },
      code: `"Salom".length;    // 5
[1, 2, 3].length;  // 3`,
    },
    {
      id: "case",
      cat: "strings",
      name: "toUpperCase()",
      keys: ["uppercase", "lowercase", "katta harf", "регистр", "case", "shrift"],
      desc: {
        en: "Converts a string to upper or lower case and returns a new string.",
        ru: "Переводит строку в верхний или нижний регистр и возвращает новую строку.",
        uz: "Satrni katta yoki kichik harflarga o'girib, yangi satr qaytaradi.",
      },
      code: `"salom".toUpperCase(); // "SALOM"
"Salom".toLowerCase(); // "salom"`,
    },
    {
      id: "trim",
      cat: "strings",
      name: "trim()",
      keys: ["trim", "bo'sh joy", "пробелы", "whitespace", "clean"],
      desc: {
        en: "Removes whitespace from both ends of a string.",
        ru: "Убирает пробелы с обоих концов строки.",
        uz: "Satrning ikki chetidagi bo'sh joylarni olib tashlaydi.",
      },
      code: `"  hi  ".trim(); // "hi"`,
    },
    {
      id: "split",
      cat: "strings",
      name: "split()",
      keys: ["split", "bo'lish", "разбить", "array", "ajratish"],
      desc: {
        en: "Splits a string into an array by a separator.",
        ru: "Разбивает строку на массив по разделителю.",
        uz: "Satrni ajratgich bo'yicha massivga bo'ladi.",
      },
      code: `"a,b,c".split(","); // ["a", "b", "c"]
"salom".split("");  // ["s", "a", "l", "o", "m"]`,
    },
    {
      id: "replace",
      cat: "strings",
      name: "replace()",
      keys: ["replace", "replaceAll", "almashtirish", "заменить", "substring"],
      desc: {
        en: "Replaces the first match; replaceAll replaces every match.",
        ru: "Заменяет первое совпадение; replaceAll заменяет все совпадения.",
        uz: "Birinchi moslikni almashtiradi; replaceAll barcha mosliklarni almashtiradi.",
      },
      code: `"salom dunyo".replace("dunyo", "JS");
// "salom JS"
"a a a".replaceAll("a", "b"); // "b b b"`,
    },
    {
      id: "startswith",
      cat: "strings",
      name: "startsWith()",
      keys: ["startsWith", "endsWith", "boshlanadi", "начинается", "check"],
      desc: {
        en: "Checks how a string starts or ends.",
        ru: "Проверяет, с чего строка начинается и чем заканчивается.",
        uz: "Satr nima bilan boshlanishi yoki tugashini tekshiradi.",
      },
      code: `"index.html".startsWith("index"); // true
"index.html".endsWith(".html");   // true`,
    },
    {
      id: "padstart",
      cat: "strings",
      name: "padStart()",
      keys: ["padStart", "padEnd", "to'ldirish", "дополнить", "zeros"],
      desc: {
        en: "Pads a string to a length with repeated characters.",
        ru: "Дополняет строку до нужной длины повторяющимся символом.",
        uz: "Satrni kerakli uzunlikkacha takrorlanuvchi belgi bilan to'ldiradi.",
      },
      code: `String(7).padStart(3, "0"); // "007"`,
    },

    /* ---------- Objects ---------- */
    {
      id: "object-keys",
      cat: "objects",
      name: "Object.keys()",
      keys: ["keys", "values", "entries", "kalitlar", "ключи", "iterate"],
      desc: {
        en: "Returns the keys, values or [key, value] pairs of an object as arrays.",
        ru: "Возвращает ключи, значения или пары [ключ, значение] объекта в виде массивов.",
        uz: "Obyektning kalitlari, qiymatlari yoki [kalit, qiymat] juftlarini massiv sifatida qaytaradi.",
      },
      code: `const user = { name: "Ali", age: 25 };
Object.keys(user);    // ["name", "age"]
Object.values(user);  // ["Ali", 25]
Object.entries(user); // [["name","Ali"], ["age",25]]`,
    },
    {
      id: "object-assign",
      cat: "objects",
      name: "Object.assign()",
      keys: ["assign", "merge", "birlashtirish", "объединить", "copy"],
      desc: {
        en: "Copies properties from source objects into a target object.",
        ru: "Копирует свойства исходных объектов в целевой объект.",
        uz: "Manba obyektlarning xossalarini maqsad obyektga ko'chiradi.",
      },
      code: `const base = { a: 1 };
const merged = Object.assign({}, base, { b: 2 });
// { a: 1, b: 2 }`,
    },
    {
      id: "delete",
      cat: "objects",
      name: "delete",
      keys: ["delete", "o'chirish", "удалить", "property", "remove"],
      desc: {
        en: "Removes a property from an object.",
        ru: "Удаляет свойство из объекта.",
        uz: "Obyektdan xossani o'chiradi.",
      },
      code: `const user = { name: "Ali", age: 25 };
delete user.age;
console.log(user); // { name: "Ali" }`,
    },
    {
      id: "date",
      cat: "objects",
      name: "new Date()",
      keys: ["date", "sana", "дата", "time", "vaqt", "today"],
      desc: {
        en: "Creates a date object; use methods like getFullYear or toLocaleDateString.",
        ru: "Создаёт объект даты; используйте getFullYear или toLocaleDateString.",
        uz: "Sana obyekti yaratadi; getFullYear yoki toLocaleDateString kabi metodlardan foydalaning.",
      },
      code: `const now = new Date();
now.getFullYear();        // 2026
now.toLocaleDateString(); // "8/12/2026"`,
    },

    /* ---------- Numbers ---------- */
    {
      id: "parseint",
      cat: "numbers",
      name: "parseInt()",
      keys: ["parseInt", "parseFloat", "string to number", "convert", "преобразовать"],
      desc: {
        en: "Reads a number from the start of a string.",
        ru: "Читает число из начала строки.",
        uz: "Satr boshidan sonni o'qib oladi.",
      },
      code: `parseInt("42px");    // 42
parseFloat("3.14m"); // 3.14`,
    },
    {
      id: "tofixed",
      cat: "numbers",
      name: "toFixed()",
      keys: ["toFixed", "round", "yaxlitlash", "округлить", "decimal"],
      desc: {
        en: "Formats a number with a fixed number of decimals, returned as a string.",
        ru: "Форматирует число с фиксированным числом знаков после запятой, возвращая строку.",
        uz: "Sonni belgilangan kasr xonalari bilan formatlaydi va satr qaytaradi.",
      },
      code: `(3.14159).toFixed(2); // "3.14"
(2).toFixed(3);       // "2.000"`,
    },
    {
      id: "math",
      cat: "numbers",
      name: "Math",
      keys: ["Math", "round", "random", "max", "min", "matematika", "математика"],
      desc: {
        en: "Math helpers: round, floor, ceil, max, min, random and more.",
        ru: "Математические функции: round, floor, ceil, max, min, random и другие.",
        uz: "Matematik yordamchilar: round, floor, ceil, max, min, random va boshqalar.",
      },
      code: `Math.round(4.6);   // 5
Math.max(1, 9, 4); // 9
Math.random();     // 0.0–1.0`,
    },

    /* ---------- Conditions ---------- */
    {
      id: "if-else",
      cat: "conditions",
      name: "if / else",
      keys: ["if", "else", "shart", "условие", "branch"],
      desc: {
        en: "Runs a block only when a condition is truthy.",
        ru: "Выполняет блок, только если условие истинно.",
        uz: "Blokni faqat shart rost bo'lganda bajaradi.",
      },
      code: `if (age >= 18) {
  console.log("katta");
} else {
  console.log("kichik");
}`,
    },
    {
      id: "ternary",
      cat: "conditions",
      name: "condition ? a : b",
      keys: ["ternary", "shartli operator", "тернарный", "inline if"],
      desc: {
        en: "A compact if/else that returns one of two values.",
        ru: "Компактный if/else, возвращающий одно из двух значений.",
        uz: "Ikki qiymatdan birini qaytaradigan ixcham if/else.",
      },
      code: `const msg = age >= 18 ? "katta" : "kichik";`,
    },
    {
      id: "switch",
      cat: "conditions",
      name: "switch",
      keys: ["switch", "case", "tanlash", "выбор", "branch"],
      desc: {
        en: "Compares one value against several cases.",
        ru: "Сравнивает одно значение с несколькими вариантами.",
        uz: "Bitta qiymatni bir nechta variantlar bilan taqqoslaydi.",
      },
      code: `switch (role) {
  case "admin":
    console.log("full access");
    break;
  default:
    console.log("guest");
}`,
    },
    {
      id: "nullish",
      cat: "conditions",
      name: "??",
      keys: ["??", "nullish", "default", "null", "undefined", "zaxira"],
      desc: {
        en: "Returns the right side only when the left is null or undefined.",
        ru: "Возвращает правое значение, только если левое — null или undefined.",
        uz: "O'ng qiymatni faqat chap tomon null yoki undefined bo'lsa qaytaradi.",
      },
      code: `const name = input ?? "mehmon";`,
    },
    {
      id: "optional-chaining",
      cat: "conditions",
      name: "?.",
      keys: ["?.", "optional chaining", "xavfsiz", "безопасный", "undefined"],
      desc: {
        en: "Safely reads a nested property without throwing when a level is missing.",
        ru: "Безопасно читает вложенное свойство, не падая при отсутствии уровня.",
        uz: "Ichki xossani xavfsiz o'qiydi, oraliq qiymat yo'q bo'lsa xato bermaydi.",
      },
      code: `const city = user?.address?.city;`,
    },

    /* ---------- Loops ---------- */
    {
      id: "for",
      cat: "loops",
      name: "for",
      keys: ["for", "sikl", "цикл", "loop", "index"],
      desc: {
        en: "The classic loop with an index counter.",
        ru: "Классический цикл со счётчиком индекса.",
        uz: "Indeks hisoblagichi bilan klassik sikl.",
      },
      code: `for (let i = 0; i < 3; i++) {
  console.log(i); // 0, 1, 2
}`,
    },
    {
      id: "for-of",
      cat: "loops",
      name: "for...of",
      keys: ["for...of", "for of", "iterate", "aylanish", "перебор", "values"],
      desc: {
        en: "Loops over the values of an array, string or other iterable.",
        ru: "Перебирает значения массива, строки или другого итерируемого объекта.",
        uz: "Massiv, satr yoki boshqa iteratsiyalanuvchi qiymatlarni aylanadi.",
      },
      code: `for (const n of [1, 2, 3]) {
  console.log(n);
}`,
    },
    {
      id: "for-in",
      cat: "loops",
      name: "for...in",
      keys: ["for...in", "for in", "keys", "kalitlar", "ключи"],
      desc: {
        en: "Loops over the keys of an object.",
        ru: "Перебирает ключи объекта.",
        uz: "Obyektning kalitlarini aylanadi.",
      },
      code: `for (const key in user) {
  console.log(key, user[key]);
}`,
    },
    {
      id: "while",
      cat: "loops",
      name: "while",
      keys: ["while", "sikl", "цикл", "loop", "break", "continue"],
      desc: {
        en: "Repeats while a condition stays truthy; break exits early.",
        ru: "Повторяет, пока условие истинно; break завершает цикл досрочно.",
        uz: "Shart rost bo'lguncha takrorlaydi; break siklni erta tugatadi.",
      },
      code: `let i = 0;
while (i < 3) {
  console.log(i);
  i++;
}`,
    },

    /* ---------- Operators ---------- */
    {
      id: "strict-equality",
      cat: "operators",
      name: "=== / !==",
      keys: ["===", "!==", "equality", "taqqoslash", "сравнение", "=="],
      desc: {
        en: "Strict equality compares value and type. Prefer it over ==.",
        ru: "Строгое равенство сравнивает значение и тип. Предпочитайте его оператору ==.",
        uz: "Qat'iy tenglik qiymat va turni taqqoslaydi. == o'rniga shuni ishlating.",
      },
      code: `1 === "1";   // false
1 == "1";    // true (type coercion)
NaN === NaN; // false`,
    },
    {
      id: "logical",
      cat: "operators",
      name: "&& / ||",
      keys: ["&&", "||", "and", "or", "mantiqiy", "логические"],
      desc: {
        en: "Logical AND / OR, often used to pick a fallback value.",
        ru: "Логические И / ИЛИ, часто используются для запасного значения.",
        uz: "Mantiqiy AND / OR, ko'pincha zaxira qiymat tanlashda ishlatiladi.",
      },
      code: `const isAdult = age >= 18 && hasId;
const name = input || "mehmon";`,
    },

    /* ---------- Async ---------- */
    {
      id: "settimeout",
      cat: "async",
      name: "setTimeout()",
      keys: ["setTimeout", "delay", "kechikish", "задержка", "timer"],
      desc: {
        en: "Runs a callback once after a delay in milliseconds.",
        ru: "Вызывает колбэк один раз через заданную задержку в миллисекундах.",
        uz: "Callback'ni berilgan millisekunddan keyin bir marta ishlatadi.",
      },
      code: `setTimeout(() => {
  console.log("2 sekund o'tdi");
}, 2000);`,
    },
    {
      id: "promise",
      cat: "async",
      name: "new Promise()",
      keys: ["Promise", "then", "catch", "обещание", "va'da"],
      desc: {
        en: "A value that will resolve or reject later; chain handlers with then and catch.",
        ru: "Значение, которое станет доступно позже; обработчики через then и catch.",
        uz: "Keyinroq hal bo'ladigan yoki rad etiladigan qiymat; then va catch bilan.",
      },
      code: `const p = new Promise(resolve => {
  resolve("ok");
});
p.then(value => console.log(value)); // "ok"`,
    },
    {
      id: "async-await",
      cat: "async",
      name: "async / await",
      keys: ["async", "await", "asinxron", "асинхронный", "promise"],
      desc: {
        en: "Writes asynchronous code in a synchronous-looking style inside an async function.",
        ru: "Пишет асинхронный код в синхронном стиле внутри async-функции.",
        uz: "Asinxron kodni sinxrondagidek ko'rinishda, async funksiya ichida yozadi.",
      },
      code: `async function load() {
  const data = await getData();
  console.log(data);
}`,
    },
    {
      id: "fetch",
      cat: "async",
      name: "fetch()",
      keys: ["fetch", "api", "request", "so'rov", "запрос", "http"],
      desc: {
        en: "Requests a URL and returns a promise with the response.",
        ru: "Отправляет запрос по URL и возвращает промис с ответом.",
        uz: "URL'ga so'rov yuboradi va javob bilan promise qaytaradi.",
      },
      code: `const res = await fetch("/api/users");
const data = await res.json();
console.log(data);`,
    },

    /* ---------- DOM ---------- */
    {
      id: "queryselector",
      cat: "dom",
      name: "querySelector()",
      keys: ["querySelector", "DOM", "element", "tanlash", "выбрать", "getElementById"],
      desc: {
        en: "Finds the first element that matches a CSS selector.",
        ru: "Находит первый элемент по CSS-селектору.",
        uz: "CSS selektorga mos birinchi elementni topadi.",
      },
      code: `const btn = document.querySelector(".btn");
const title = document.querySelector("#title");`,
    },
    {
      id: "addeventlistener",
      cat: "dom",
      name: "addEventListener()",
      keys: ["addEventListener", "click", "event", "hodisa", "событие", "handler"],
      desc: {
        en: "Attaches an event handler to an element.",
        ru: "Привязывает обработчик события к элементу.",
        uz: "Elementga hodisa ishlovchisini biriktiradi.",
      },
      code: `btn.addEventListener("click", () => {
  console.log("bosildi");
});`,
    },
    {
      id: "classlist",
      cat: "dom",
      name: "classList",
      keys: ["classList", "add", "remove", "toggle", "class", "sinf"],
      desc: {
        en: "Adds, removes or toggles CSS classes on an element.",
        ru: "Добавляет, удаляет или переключает CSS-классы элемента.",
        uz: "Elementning CSS klasslarini qo'shadi, olib tashlaydi yoki almashtiradi.",
      },
      code: `box.classList.add("active");
box.classList.toggle("hidden");`,
    },
    {
      id: "textcontent",
      cat: "dom",
      name: "textContent",
      keys: ["textContent", "innerHTML", "text", "matn", "текст", "content"],
      desc: {
        en: "Reads or replaces an element’s text (use textContent for plain text).",
        ru: "Читает или заменяет текст элемента (для простого текста — textContent).",
        uz: "Element matnini o'qiydi yoki almashtiradi (oddiy matn uchun textContent).",
      },
      code: `title.textContent = "Salom";
// avoid innerHTML with user input (XSS)`,
    },

    /* ---------- Storage / JSON / Errors ---------- */
    {
      id: "localstorage",
      cat: "storage",
      name: "localStorage",
      keys: ["localStorage", "storage", "saqlash", "хранилище", "save", "persist"],
      desc: {
        en: "Stores key–value strings in the browser, persisting after reload.",
        ru: "Хранит строки ключ–значение в браузере, сохраняя их после перезагрузки.",
        uz: "Brauzerda kalit–qiymat satrlarini saqlaydi, sahifa yangilansa ham qoladi.",
      },
      code: `localStorage.setItem("theme", "dark");
localStorage.getItem("theme"); // "dark"
localStorage.removeItem("theme");`,
    },
    {
      id: "json",
      cat: "json",
      name: "JSON.parse()",
      keys: ["JSON", "stringify", "parse", "serialize", "json"],
      desc: {
        en: "Turns objects into JSON strings and back.",
        ru: "Превращает объекты в JSON-строки и обратно.",
        uz: "Obyektlarni JSON satrga va orqaga aylantiradi.",
      },
      code: `JSON.stringify({ a: 1 }); // '{"a":1}'
JSON.parse('{"a":1}');   // { a: 1 }`,
    },
    {
      id: "try-catch",
      cat: "errors",
      name: "try / catch",
      keys: ["try", "catch", "error", "xato", "ошибка", "exception", "throw"],
      desc: {
        en: "Catches runtime errors so the program can keep going.",
        ru: "Перехватывает ошибки выполнения, чтобы программа продолжила работу.",
        uz: "Bajarilish xatolarini ushlab, dastur davom etishiga imkon beradi.",
      },
      code: `try {
  JSON.parse("not json");
} catch (err) {
  console.error(err.message);
}`,
    },
  ],
};
