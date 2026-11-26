'use strict';
/* =====================================================================
   ЛАБОРАТОРНА РОБОТА №4
   Основи JavaScript у HTML-документі. Шаблонні рядки. Керування
   порядком обчислень. Масиви. Методи масивів. Функції.

   Виконав: Карпець Мирослав, ІО-45
   Номер у списку непарний → завдання №1–№6 та №8 для непарних номерів;
   завдання №7 і №9 — варіант 5.
   ===================================================================== */

//#region lr4-1
/* ЗАВДАННЯ 1
   Збережіть введене значення (використати метод prompt()) у змінну value.
   Вивести це значення у Console, використовуючи шаблонний рядок.
   Перевірити: введене значення від'ємне? Додатнє? Дорівнює нулю?
   Відповідь вивести за допомогою alert().
   Наприклад: при введенні 80 виведе «Число додатнє».
   Підказка: при введенні значень не забудьте зробити ряд перевірок. */
function task1() {
  const value = prompt('Введіть число:');
  console.log(`Введене значення: ${value}`);

  if (value === null) {
    alert('Введення скасовано');
    return;
  }

  const normalized = value.trim().replace(',', '.');
  if (normalized === '') {
    alert('Ви нічого не ввели');
    return;
  }

  const number = Number(normalized);
  if (Number.isNaN(number)) {
    alert(`«${value}» — це не число`);
    return;
  }

  if (number > 0) {
    alert('Число додатнє');
  } else if (number < 0) {
    alert('Число від’ємне');
  } else {
    alert('Число дорівнює нулю');
  }
}
//#endregion

//#region lr4-2
/* ЗАВДАННЯ 2
   Змінна number може набувати 4 значення: '1', '2', '3' або '4'
   (запитуй це значення у користувача через prompt).
   Якщо вона має значення '1', то у змінну result запишіть 'зима',
   якщо має значення '2' — 'весна' і так далі.
   Розв'яжіть завдання через switch-case.
   Не забудьте про дефолтне значення, на випадок, якщо користувач введе в prompt щось інше.
   Значення змінної result виведіть в консоль. */
function task2() {
  const number = prompt('Введіть номер пори року (1, 2, 3 або 4):');
  let result;

  switch (number?.trim()) {
    case '1':
      result = 'зима';
      break;
    case '2':
      result = 'весна';
      break;
    case '3':
      result = 'літо';
      break;
    case '4':
      result = 'осінь';
      break;
    default:
      result = 'невідоме значення — потрібно ввести 1, 2, 3 або 4';
  }

  console.log(`result: ${result}`);
}
//#endregion

//#region lr4-3
/* ЗАВДАННЯ 3
   Є Admin та User, з відповідними паролями (об'явити, проініціалізувати).
   Написати програмний код, який запитуватиме у користувача логін (використати prompt)
   і виводить результат в консоль браузера, використовуючи шаблонний рядок.
   Після цього додайте перевірку введеного користувачем значення:
   — якщо відвідувач вводить "Admin", то prompt запитує пароль.
     У випадку вдалої ідентифікації в alert вивести «Hello, Admin»;
   — якщо нічого не ввели або натиснули Cancel, то вивести в alert рядок "Cancelled";
   — в іншому випадку вивести в alert рядок "I don't know you".
   Те саме виконати з User. */
const ACCOUNTS = {
  Admin: 'Adm1nPass',
  User: 'Us3rPass',
};

function task3() {
  const login = prompt('Введіть логін (Admin або User):');
  console.log(`Введений логін: ${login}`);

  if (login === null || login.trim() === '') {
    alert('Cancelled');
    return;
  }

  const name = login.trim();
  if (!Object.hasOwn(ACCOUNTS, name)) {
    alert("I don't know you");
    return;
  }

  const password = prompt(`Введіть пароль для ${name}:`);
  if (password === null || password === '') {
    alert('Cancelled');
    return;
  }

  if (password === ACCOUNTS[name]) {
    alert(`Hello, ${name}`);
  } else {
    alert('Wrong password');
  }
}
//#endregion

//#region lr4-4
/* ЗАВДАННЯ 4
   Станція з продажу ремонтних дроїдів.
   Оголоси функцію makeTransaction, яка очікує два параметри:
   • quantity — кількість замовлених дроїдів;
   • pricePerDroid — вартість одного дроїда.
   Функція повертає рядок: "You ordered <quantity> droids worth <totalPrice> credits!",
   де <totalPrice> — загальна вартість замовлення. */
function makeTransaction(quantity, pricePerDroid) {
  const totalPrice = quantity * pricePerDroid;
  return `You ordered ${quantity} droids worth ${totalPrice} credits!`;
}

function task4() {
  console.log(makeTransaction(5, 3000));
  console.log(makeTransaction(3, 1000));
  console.log(makeTransaction(10, 500));
}
//#endregion

//#region lr4-5
/* ЗАВДАННЯ 5
   Функція checkForSpam(message) приймає рядок (параметр message), перевіряє його
   на вміст заборонених слів spam і sale, і повертає результат перевірки.
   Слова в рядку можуть бути в довільному регістрі, наприклад SPAM або sAlE.
   • Якщо знайдено заборонене слово (spam або sale), функція повертає true.
   • Якщо в рядку відсутні заборонені слова, функція повертає false. */
function checkForSpam(message) {
  const normalized = message.toLowerCase();
  return normalized.includes('spam') || normalized.includes('sale');
}

function task5() {
  const messages = [
    'Latest technology news',
    'JavaScript weekly newsletter',
    'Get best sale offers now!',
    'Amazing SalE, only tonight!',
    'Trust me, this is not a spam message',
    '[SPAM] How to earn fast money?',
  ];
  messages.forEach((message) => console.log(`${checkForSpam(message)} ← "${message}"`));
}
//#endregion

//#region lr4-6
/* ЗАВДАННЯ 6
   Напиши функцію filterArray(numbers, value), яка приймає масив чисел (numbers)
   та значення (value) як параметри. Функція повинна повертати новий масив лише тих
   чисел із масиву numbers, які більші за значення value.
   Усередині функції:
   • створи порожній масив, у який будеш додавати підходящі числа;
   • використай цикл для ітерації кожного елемента масиву numbers;
   • використовуй умовний оператор if усередині циклу для перевірки кожного елемента
     й додавання до свого масиву.
   Поверни свій новий масив з підходящими числами як результат. */
function filterArray(numbers, value) {
  const filtered = [];

  for (let i = 0; i < numbers.length; i += 1) {
    if (numbers[i] > value) {
      filtered.push(numbers[i]);
    }
  }

  return filtered;
}

function task6() {
  console.log(filterArray([1, 2, 3, 4, 5], 3));
  console.log(filterArray([1, 2, 3, 4, 5], 4));
  console.log(filterArray([1, 2, 3, 4, 5], 5));
  console.log(filterArray([12, 24, 8, 41, 76], 38));
  console.log(filterArray([12, 24, 8, 41, 76], 20));
}
//#endregion

//#region lr4-7
/* ЗАВДАННЯ 7 (варіант 5)
   1. Створити одновимірний масив, кількість елементів якого задана користувачем.
      Визначити максимальне та мінімальне значення серед елементів із парними
      та непарними номерами. Застосувати функції.
   2. Упорядкувати масив у порядку зменшення методом вибору.
      Надрукувати вхідний та вихідний масив. Застосувати функції.
   Номер елемента = індекс + 1 (перший елемент має номер 1). */
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Запитує кількість елементів, доки не буде введено ціле число від 1 до 30
function readArrayLength() {
  while (true) {
    const answer = prompt('Кількість елементів масиву (1–30):');
    if (answer === null) return null;
    const length = Number(answer.trim());
    if (Number.isInteger(length) && length >= 1 && length <= 30) return length;
    alert('Потрібне ціле число від 1 до 30');
  }
}

function createRandomArray(length, min = -50, max = 50) {
  return Array.from({ length }, () => randomInt(min, max));
}

function findMinMaxByNumber(array) {
  const result = {
    even: { min: Infinity, max: -Infinity },
    odd: { min: Infinity, max: -Infinity },
  };

  array.forEach((value, index) => {
    const group = (index + 1) % 2 === 0 ? result.even : result.odd;
    group.min = Math.min(group.min, value);
    group.max = Math.max(group.max, value);
  });

  return result;
}

// Сортування вибором за спаданням: шукаємо найбільший елемент і ставимо його на місце i
function selectionSortDesc(array) {
  const sorted = [...array];

  for (let i = 0; i < sorted.length - 1; i += 1) {
    let maxIndex = i;
    for (let j = i + 1; j < sorted.length; j += 1) {
      if (sorted[j] > sorted[maxIndex]) maxIndex = j;
    }
    if (maxIndex !== i) {
      [sorted[i], sorted[maxIndex]] = [sorted[maxIndex], sorted[i]];
    }
  }

  return sorted;
}

const describeGroup = ({ min, max }) => (min === Infinity ? 'елементів немає' : `max = ${max}, min = ${min}`);

function task7() {
  const length = readArrayLength();
  if (length === null) {
    console.log('Введення скасовано');
    return;
  }

  const array = createRandomArray(length);
  const { even, odd } = findMinMaxByNumber(array);

  console.log('Вхідний масив:', array);
  console.log(`Елементи з парними номерами: ${describeGroup(even)}`);
  console.log(`Елементи з непарними номерами: ${describeGroup(odd)}`);
  console.log('Вихідний масив (метод вибору, за спаданням):', selectionSortDesc(array));
}
//#endregion

//#region lr4-8
/* ЗАВДАННЯ 8
   Є двовимірний масив додатніх і від'ємних чисел
   (об'явити, проініціалізувати генератором випадкових чисел). Вивести у Console браузера.
   Створити два масиви: масив додатніх чисел і масив від'ємних чисел.
   Третій елемент у додатньому масиві заміни на від'ємне значення,
   яке буде введено за допомогою prompt.
   Вивести у Console браузера. */
function createMatrix(rows, cols, min, max) {
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => randomInt(min, max)));
}

function readNegativeNumber() {
  while (true) {
    const answer = prompt('Введіть від’ємне число для заміни 3-го елемента:');
    if (answer === null) return null;
    const number = Number(answer.trim().replace(',', '.'));
    if (answer.trim() !== '' && number < 0) return number;
    alert('Потрібне саме від’ємне число');
  }
}

function task8() {
  const matrix = createMatrix(4, 5, -20, 20);
  console.log('Двовимірний масив:');
  console.table(matrix);

  const numbers = matrix.flat();
  const positives = numbers.filter((n) => n > 0);
  const negatives = numbers.filter((n) => n < 0);

  console.log('Масив додатніх чисел:', positives);
  console.log('Масив від’ємних чисел:', negatives);

  if (positives.length < 3) {
    console.log('У масиві менше трьох додатніх чисел — замінювати нічого');
    return;
  }

  const replacement = readNegativeNumber();
  if (replacement === null) {
    console.log('Заміну скасовано');
    return;
  }

  positives[2] = replacement;
  console.log('Додатній масив після заміни 3-го елемента:', positives);
}
//#endregion

//#region lr4-9
/* ЗАВДАННЯ 9 (варіант 5) — Слайд-шоу
   Реалізувати можливість перегляду зображень за таймером, врахувати можливість
   налаштування розміру зображень, циклічність перегляду, а також часу між переключеннями. */
const SLIDES = [
  { src: 'images/slides/fighter.svg', caption: 'Воїн', color: '#9b2c2c' },
  { src: 'images/slides/wizard.svg', caption: 'Чарівник', color: '#3d4aa8' },
  { src: 'images/slides/rogue.svg', caption: 'Пройдисвіт', color: '#2f4f4f' },
  { src: 'images/slides/cleric.svg', caption: 'Жрець', color: '#a87a1d' },
  { src: 'images/slides/ranger.svg', caption: 'Слідопит', color: '#2f6b3f' },
  { src: 'images/slides/warlock.svg', caption: 'Чорнокнижник', color: '#5a2a6e' },
];

function initSlideshow(root) {
  root.innerHTML = `
    <div class="slideshow">
      <figure class="slideshow__stage">
        <img class="slideshow__img" src="" alt="">
        <figcaption class="slideshow__caption"></figcaption>
      </figure>
      <div class="slideshow__dots"></div>
      <div class="slideshow__controls">
        <button type="button" data-action="prev" aria-label="Попередній слайд">◀</button>
        <button type="button" data-action="toggle">Старт</button>
        <button type="button" data-action="next" aria-label="Наступний слайд">▶</button>
        <label>Інтервал, с <input type="number" data-option="interval" min="0.5" max="10" step="0.5" value="2"></label>
        <label>Розмір <input type="range" data-option="size" min="30" max="100" value="70"></label>
        <label><input type="checkbox" data-option="loop" checked> Циклічно</label>
      </div>
    </div>`;

  const stage = root.querySelector('.slideshow__stage');
  const img = root.querySelector('.slideshow__img');
  const caption = root.querySelector('.slideshow__caption');
  const dots = root.querySelector('.slideshow__dots');
  const toggleBtn = root.querySelector('[data-action="toggle"]');
  const intervalInput = root.querySelector('[data-option="interval"]');
  const sizeInput = root.querySelector('[data-option="size"]');
  const loopInput = root.querySelector('[data-option="loop"]');

  let index = 0;
  let timer = null;

  dots.innerHTML = SLIDES.map((_, i) => `<button type="button" data-slide="${i}" aria-label="Слайд ${i + 1}"></button>`).join('');

  const show = (i) => {
    index = i;
    const { src, caption: text, color } = SLIDES[index];
    img.src = src;
    img.alt = text;
    caption.textContent = `${index + 1} / ${SLIDES.length} — ${text}`;
    stage.style.background = `radial-gradient(circle at 50% 40%, ${color}, #15110d)`;
    dots.querySelectorAll('button').forEach((dot, n) => dot.classList.toggle('is-active', n === index));
  };

  const stop = () => {
    clearInterval(timer);
    timer = null;
    toggleBtn.textContent = 'Старт';
  };

  const next = () => {
    const isLast = index === SLIDES.length - 1;
    if (isLast && !loopInput.checked) {
      stop();
      console.log('Показ завершено: циклічність вимкнено');
      return;
    }
    show((index + 1) % SLIDES.length);
    console.log(`Слайд ${index + 1}/${SLIDES.length}: ${SLIDES[index].caption}`);
  };

  const play = () => {
    stop();
    const seconds = Math.min(10, Math.max(0.5, Number(intervalInput.value) || 2));
    timer = setInterval(next, seconds * 1000);
    toggleBtn.textContent = 'Пауза';
    console.log(`Показ запущено: інтервал ${seconds} с, циклічно — ${loopInput.checked ? 'так' : 'ні'}`);
  };

  root.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.slide) show(Number(button.dataset.slide));
    if (button.dataset.action === 'prev') show((index - 1 + SLIDES.length) % SLIDES.length);
    if (button.dataset.action === 'next') show((index + 1) % SLIDES.length);
    if (button.dataset.action === 'toggle') {
      if (timer) stop();
      else play();
    }
  });

  intervalInput.addEventListener('change', () => { if (timer) play(); });
  sizeInput.addEventListener('input', () => { img.style.width = `${sizeInput.value}%`; });

  img.style.width = `${sizeInput.value}%`;
  show(0);

  return { play, stop };
}
//#endregion

/* ---------- Реєстрація завдань для сторінки ---------- */
let slideshow = null;

TASKS.push(
  { id: 'lr4-1', lab: 'lr4', title: 'Завдання 1. Додатнє, від’ємне чи нуль', run: task1,
    condition: 'prompt() → змінна value; вивести її в Console шаблонним рядком; перевірити, чи число додатнє, від’ємне або нуль, і вивести відповідь через alert().' },
  { id: 'lr4-2', lab: 'lr4', title: 'Завдання 2. Пора року через switch', run: task2,
    condition: 'Значення 1–4 з prompt → у змінну result записати «зима», «весна», «літо» або «осінь» через switch-case з default; вивести result у консоль.' },
  { id: 'lr4-3', lab: 'lr4', title: 'Завдання 3. Вхід Admin / User', run: task3,
    condition: 'Запитати логін (prompt), вивести його в консоль. Admin або User → запит пароля, «Hello, Admin» / «Hello, User»; порожньо чи Cancel → «Cancelled»; інакше → «I don’t know you». Паролі: Adm1nPass, Us3rPass.' },
  { id: 'lr4-4', lab: 'lr4', title: 'Завдання 4. makeTransaction', run: task4,
    condition: 'Функція makeTransaction(quantity, pricePerDroid) повертає рядок «You ordered <quantity> droids worth <totalPrice> credits!».' },
  { id: 'lr4-5', lab: 'lr4', title: 'Завдання 5. checkForSpam', run: task5,
    condition: 'Функція checkForSpam(message) повертає true, якщо рядок містить слова spam або sale у будь-якому регістрі, інакше false.' },
  { id: 'lr4-6', lab: 'lr4', title: 'Завдання 6. filterArray', run: task6,
    condition: 'Функція filterArray(numbers, value) за допомогою циклу та if повертає новий масив чисел, більших за value.' },
  { id: 'lr4-7', lab: 'lr4', title: 'Завдання 7 (варіант 5). Мін/макс і сортування вибором', run: task7,
    condition: 'Масив заданої користувачем довжини: max і min серед елементів з парними та непарними номерами; сортування за спаданням методом вибору; вивести вхідний і вихідний масиви.' },
  { id: 'lr4-8', lab: 'lr4', title: 'Завдання 8. Двовимірний масив', run: task8,
    condition: 'Двовимірний масив випадкових чисел → масиви додатніх і від’ємних чисел; 3-й елемент додатнього масиву замінити від’ємним числом із prompt; вивести в Console.' },
  { id: 'lr4-9', lab: 'lr4', title: 'Завдання 9 (варіант 5). Слайд-шоу',
    condition: 'Перегляд зображень за таймером з налаштуванням розміру зображень, циклічності та часу між переключеннями.',
    init: (root) => { slideshow = initSlideshow(root); },
    run: () => slideshow.play() },
);
