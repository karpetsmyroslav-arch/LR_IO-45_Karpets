'use strict';
/* =====================================================================
   ЛАБОРАТОРНА РОБОТА №5
   Об'єкт. Методи об'єкта. Масив об'єктів. Деструктуризація об'єктів.
   Callback. Стрілочні функції. Стрілочні функції як колбеки.
   Перебираючі методи масиву.

   Виконав: Карпець Мирослав, ІО-45. Варіант 5.
   1.1 Об'єкт — 5, 9            1.5 Callback — 5, 7
   1.2 Методи об'єкта — 5, 8    1.6 Стрілочні функції — 5, 8
   1.3 Масив об'єктів — 5, 10   1.7 Стрілочні функції як колбеки — 2, 5, 8
   1.4 Деструктуризація — 1, 5, 8   1.8 Перебираючі методи — 1, 5, 9
   ===================================================================== */

/* ======================= 1.1 ОБ'ЄКТ ======================= */

//#region lr5-1-5
/* Завдання 5. Зміна властивостей об'єкта
   Створіть об'єкт car із властивостями brand, model, year, color.
   Змініть рік випуску та колір автомобіля.
   Виведіть початкові та оновлені значення властивостей. */
function task1_5() {
  const car = {
    brand: 'Toyota',
    model: 'Corolla',
    year: 2018,
    color: 'сріблястий',
  };

  console.log(`Початкові значення: рік — ${car.year}, колір — ${car.color}`);

  car.year = 2022;
  car.color = 'синій';

  console.log(`Оновлені значення: рік — ${car.year}, колір — ${car.color}`);
  console.log('Об’єкт car:', car);
}
//#endregion

//#region lr5-1-9
/* Завдання 9. Вкладені об'єкти
   Створіть об'єкт user, який містить інформацію про користувача: ім'я, прізвище, вік
   та вкладений об'єкт address. Об'єкт address повинен містити місто, вулицю, номер будинку
   та поштовий індекс. Виведіть у консоль місто та вулицю проживання користувача. */
function task1_9() {
  const user = {
    firstName: 'Олена',
    lastName: 'Петренко',
    age: 20,
    address: {
      city: 'Київ',
      street: 'вул. Політехнічна',
      house: 14,
      postalCode: '03056',
    },
  };

  console.log(`Місто: ${user.address.city}`);
  console.log(`Вулиця: ${user.address.street}`);
}
//#endregion

/* =================== 1.2 МЕТОДИ ОБ'ЄКТА =================== */

//#region lr5-2-5
/* Завдання 5. Обчислення суми числових значень
   Створіть об'єкт order, який містить властивості product1, product2, product3, product4.
   Значеннями властивостей мають бути числові ціни товарів.
   Використовуючи Object.values(), отримайте всі значення та обчисліть їхню суму. */
function task2_5() {
  const order = {
    product1: 1250,
    product2: 480,
    product3: 2399.5,
    product4: 99,
  };

  const prices = Object.values(order);
  let sum = 0;
  for (const price of prices) {
    sum += price;
  }

  console.log('Ціни товарів:', prices);
  console.log(`Сума замовлення: ${sum} грн`);
}
//#endregion

//#region lr5-2-8
/* Завдання 8. Створення копії об'єкта
   Створіть об'єкт product із властивостями name, price, category.
   Створіть його поверхневу копію за допомогою Object.assign().
   Змініть значення властивості price у копії. Перевірте, чи змінився початковий об'єкт. */
function task2_8() {
  const product = { name: 'Ноутбук', price: 32000, category: 'Електроніка' };
  const copy = Object.assign({}, product);

  copy.price = 29999;

  console.log('Початковий об’єкт:', product);
  console.log('Копія:', copy);
  console.log(`Чи змінився початковий об’єкт? ${product.price === 32000 ? 'Ні' : 'Так'}`);
}
//#endregion

/* =================== 1.3 МАСИВ ОБ'ЄКТІВ =================== */

//#region lr5-3-5
/* Завдання 5. Видалення об'єкта з масиву
   Створіть масив об'єктів employees, кожен із яких містить id, name та position.
   Видаліть останній елемент масиву за допомогою методу pop().
   Виведіть масив до та після видалення. */
function task3_5() {
  const employees = [
    { id: 1, name: 'Ірина', position: 'Frontend-розробниця' },
    { id: 2, name: 'Богдан', position: 'Backend-розробник' },
    { id: 3, name: 'Марта', position: 'UI/UX-дизайнерка' },
    { id: 4, name: 'Тарас', position: 'QA-інженер' },
  ];

  console.log('До видалення:');
  console.table(employees);

  const removed = employees.pop();

  console.log('Видалено:', removed);
  console.log('Після видалення:');
  console.table(employees);
}
//#endregion

//#region lr5-3-10
/* Завдання 10. Створення нового масиву з властивостей об'єктів
   Створіть масив об'єктів студентів із властивостями id, name, age, group.
   За допомогою циклу for...of створіть новий масив, який містить лише імена студентів.
   Виведіть обидва масиви в консоль. */
function task3_10() {
  const students = [
    { id: 1, name: 'Олена', age: 20, group: 'ІО-45' },
    { id: 2, name: 'Андрій', age: 19, group: 'ІО-45' },
    { id: 3, name: 'Марія', age: 21, group: 'ІО-44' },
    { id: 4, name: 'Іван', age: 20, group: 'ІО-43' },
  ];

  const names = [];
  for (const student of students) {
    names.push(student.name);
  }

  console.log('Масив студентів:');
  console.table(students);
  console.log('Масив імен:', names);
}
//#endregion

/* ================ 1.4 ДЕСТРУКТУРИЗАЦІЯ ОБ'ЄКТІВ ================ */

//#region lr5-4-1
/* Завдання 1. Базова деструктуризація об'єкта
   Створіть об'єкт student із властивостями name, age, group, course.
   Використовуючи деструктуризацію, створіть окремі змінні для отримання значень
   цих властивостей. Виведіть змінні в консоль. */
function task4_1() {
  const student = { name: 'Олена', age: 20, group: 'ІО-45', course: 2 };
  const { name, age, group, course } = student;

  console.log(name);
  console.log(age);
  console.log(group);
  console.log(course);
}
//#endregion

//#region lr5-4-5
/* Завдання 5. Отримання решти властивостей об'єкта
   Створіть об'єкт student із властивостями name, age, group, email, phone, course.
   За допомогою деструктуризації отримайте значення name та group, а оператор rest (...)
   використайте для збереження решти властивостей в окремий об'єкт. Виведіть усі результати. */
function task4_5() {
  const student = {
    name: 'Андрій',
    age: 19,
    group: 'ІО-45',
    email: 'andrii@example.com',
    phone: '+380 50 000 00 00',
    course: 2,
  };

  const { name, group, ...rest } = student;

  console.log(`name: ${name}`);
  console.log(`group: ${group}`);
  console.log('Решта властивостей:', rest);
}
//#endregion

//#region lr5-4-8
/* Завдання 8. Деструктуризація зі значеннями за замовчуванням у функції
   Створіть функцію createUser(), яка приймає об'єкт із властивостями name, email, role.
   Використайте деструктуризацію параметрів функції. Для властивості role задайте значення
   за замовчуванням "user". Перевірте роботу функції з об'єктом, який не містить властивості role. */
function createUser({ name, email, role = 'user' }) {
  return { name, email, role };
}

function task4_8() {
  console.log(createUser({ name: 'Марія', email: 'maria@example.com', role: 'admin' }));
  console.log(createUser({ name: 'Іван', email: 'ivan@example.com' }));
}
//#endregion

/* ================= 1.5 CALLBACK-ФУНКЦІЇ ================= */

//#region lr5-5-5
/* Завдання 5. Повторне виконання функції
   Створіть функцію repeatAction(), яка приймає кількість повторень та функцію зворотного
   виклику. За допомогою циклу викличте callback задану кількість разів.
   Передайте функцію, яка виводить повідомлення "JavaScript — цікаво!". */
function repeatAction(times, callback) {
  for (let i = 1; i <= times; i += 1) {
    callback(i);
  }
}

function printInteresting(step) {
  console.log(`${step}. JavaScript — цікаво!`);
}

function task5_5() {
  repeatAction(3, printInteresting);
}
//#endregion

//#region lr5-5-7
/* Завдання 7. Відкладене виконання повідомлення
   Створіть функцію showMessage(), яка приймає текст повідомлення та функцію зворотного виклику.
   Використовуючи setTimeout(), організуйте виклик callback через 3 секунди.
   Передайте функцію, яка виводить повідомлення в консоль. */
function showMessage(text, callback) {
  console.log('Повідомлення з’явиться через 3 секунди…');
  setTimeout(() => callback(text), 3000);
}

function printMessage(text) {
  console.log(`Повідомлення: ${text}`);
}

function task5_7() {
  showMessage('Відкладений колбек виконано!', printMessage);
}
//#endregion

/* ================= 1.6 СТРІЛОЧНІ ФУНКЦІЇ ================= */

//#region lr5-6-5
/* Завдання 5. Обчислення вартості товару зі знижкою
   Створіть стрілочну функцію calculateDiscount, яка приймає початкову ціну товару
   та відсоток знижки. Функція повинна обчислювати та повертати кінцеву вартість товару. */
const calculateDiscount = (price, discountPercent) => Number((price * (1 - discountPercent / 100)).toFixed(2));

function task6_5() {
  console.log(`1200 грн, знижка 15% → ${calculateDiscount(1200, 15)} грн`);
  console.log(`899.99 грн, знижка 10% → ${calculateDiscount(899.99, 10)} грн`);
  console.log(`500 грн, знижка 0% → ${calculateDiscount(500, 0)} грн`);
}
//#endregion

//#region lr5-6-8
/* Завдання 8. Стрілочна функція з кількома інструкціями
   Створіть стрілочну функцію calculateArea, яка приймає довжину та ширину прямокутника.
   Усередині функції обчисліть площу та периметр. Поверніть результати у вигляді об'єкта. */
const calculateArea = (length, width) => {
  const area = length * width;
  const perimeter = 2 * (length + width);
  return { area, perimeter };
};

function task6_8() {
  console.log('5 × 3:', calculateArea(5, 3));
  console.log('12.5 × 4:', calculateArea(12.5, 4));
}
//#endregion

/* ============ 1.7 СТРІЛОЧНІ ФУНКЦІЇ ЯК КОЛБЕКИ ============ */

//#region lr5-7-2
/* Завдання 2. Використання callback для математичних операцій
   Створіть функцію calculate(), яка приймає два числа та функцію операції.
   Передайте у функцію стрілочні функції для виконання додавання, віднімання та множення.
   Перевірте роботу кожної операції. */
function calculate(a, b, operation) {
  return operation(a, b);
}

function task7_2() {
  console.log(`12 + 4 = ${calculate(12, 4, (x, y) => x + y)}`);
  console.log(`12 - 4 = ${calculate(12, 4, (x, y) => x - y)}`);
  console.log(`12 * 4 = ${calculate(12, 4, (x, y) => x * y)}`);
}
//#endregion

//#region lr5-7-5
/* Завдання 5. Обробка натискання кнопки
   Створіть HTML-сторінку з кнопкою button та підключеним JavaScript-файлом.
   За допомогою addEventListener() додайте обробник події click.
   Для обробника використайте стрілочну функцію, яка виводить повідомлення
   на сторінці або в консолі. */
function task7_5() {
  const button = document.getElementById('hello-btn');
  const output = document.getElementById('hello-out');

  if (button.dataset.ready) {
    console.log('Обробник уже підключено — натисніть кнопку «Натисни мене»');
    return;
  }
  button.dataset.ready = 'true';

  let clicks = 0;
  button.addEventListener('click', () => {
    clicks += 1;
    const text = `Кнопку натиснуто ${clicks} раз(и)`;
    output.textContent = text;
    console.log(text);
  });

  console.log('Обробник події click підключено. Натисніть кнопку «Натисни мене».');
}
//#endregion

//#region lr5-7-8
/* Завдання 8. Повторне виконання стрілочної функції
   Використовуючи setInterval(), створіть програму, яка щосекунди виводить у консоль
   поточне значення лічильника. Callback реалізуйте за допомогою стрілочної функції.
   Після п'яти повторень зупиніть виконання через clearInterval(). */
function task7_8() {
  let counter = 0;
  console.log('Лічильник запущено');

  const intervalId = setInterval(() => {
    counter += 1;
    console.log(`Лічильник: ${counter}`);

    if (counter === 5) {
      clearInterval(intervalId);
      console.log('Інтервал зупинено через clearInterval()');
    }
  }, 1000);
}
//#endregion

/* ============== 1.8 ПЕРЕБИРАЮЧІ МЕТОДИ МАСИВУ ============== */

//#region lr5-8-1
/* Завдання 1. Перебір масиву за допомогою forEach()
   Створіть масив об'єктів students, кожен із яких містить властивості name, age, group.
   Використовуючи метод forEach() та стрілочну функцію, виведіть інформацію
   про кожного студента в консоль. */
function task8_1() {
  const students = [
    { name: 'Олена', age: 20, group: 'ІО-45' },
    { name: 'Андрій', age: 19, group: 'ІО-45' },
    { name: 'Марія', age: 21, group: 'ІО-44' },
  ];

  students.forEach(({ name, age, group }, index) => {
    console.log(`${index + 1}. ${name}, ${age} р., група ${group}`);
  });
}
//#endregion

//#region lr5-8-5
/* Завдання 5. Пошук індексу елемента за допомогою findIndex()
   Створіть масив об'єктів товарів із властивостями id, name, price.
   Використовуючи метод findIndex(), знайдіть індекс товару з визначеним ідентифікатором.
   Виведіть індекс у консоль. Якщо товар не знайдено, виведіть повідомлення. */
function task8_5() {
  const products = [
    { id: 101, name: 'Клавіатура', price: 1499 },
    { id: 102, name: 'Миша', price: 699 },
    { id: 103, name: 'Монітор', price: 7999 },
    { id: 104, name: 'Навушники', price: 2199 },
  ];

  const findProduct = (id) => {
    const index = products.findIndex((product) => product.id === id);
    if (index === -1) {
      console.log(`Товар з id ${id} не знайдено`);
    } else {
      console.log(`Товар з id ${id} («${products[index].name}») має індекс ${index}`);
    }
  };

  findProduct(103);
  findProduct(101);
  findProduct(999);
}
//#endregion

//#region lr5-8-9
/* Завдання 9. Перетворення масиву за допомогою flatMap()
   Створіть масив об'єктів students, кожен із яких містить властивості name
   та subjects (масив навчальних дисциплін). Використовуючи метод flatMap(),
   сформуйте один загальний масив усіх навчальних дисциплін студентів. Виведіть отриманий масив. */
function task8_9() {
  const students = [
    { name: 'Олена', subjects: ['JavaScript', 'Бази даних'] },
    { name: 'Андрій', subjects: ['Python', 'JavaScript', 'Алгоритми'] },
    { name: 'Марія', subjects: ['Дизайн інтерфейсів', 'Бази даних'] },
  ];

  const allSubjects = students.flatMap((student) => student.subjects);

  console.log('Усі дисципліни:', allSubjects);
  console.log('Без повторень:', [...new Set(allSubjects)]);
}
//#endregion

/* ---------- Реєстрація завдань для сторінки ---------- */
TASKS.push(
  { id: 'lr5-1-5', lab: 'lr5', group: '1.1 Об’єкт', title: 'Завдання 5. Зміна властивостей об’єкта', run: task1_5,
    condition: 'Об’єкт car (brand, model, year, color): змінити рік і колір, вивести початкові та оновлені значення.' },
  { id: 'lr5-1-9', lab: 'lr5', group: '1.1 Об’єкт', title: 'Завдання 9. Вкладені об’єкти', run: task1_9,
    condition: 'Об’єкт user з вкладеним address (місто, вулиця, будинок, індекс): вивести місто та вулицю.' },
  { id: 'lr5-2-5', lab: 'lr5', group: '1.2 Методи об’єкта', title: 'Завдання 5. Сума числових значень', run: task2_5,
    condition: 'Об’єкт order з цінами product1–product4: отримати значення через Object.values() і обчислити суму.' },
  { id: 'lr5-2-8', lab: 'lr5', group: '1.2 Методи об’єкта', title: 'Завдання 8. Копія об’єкта', run: task2_8,
    condition: 'Поверхнева копія product через Object.assign(); змінити price у копії й перевірити, чи змінився оригінал.' },
  { id: 'lr5-3-5', lab: 'lr5', group: '1.3 Масив об’єктів', title: 'Завдання 5. Видалення об’єкта з масиву', run: task3_5,
    condition: 'Масив employees (id, name, position): видалити останній елемент методом pop(), вивести масив до та після.' },
  { id: 'lr5-3-10', lab: 'lr5', group: '1.3 Масив об’єктів', title: 'Завдання 10. Масив імен', run: task3_10,
    condition: 'Масив студентів (id, name, age, group): циклом for...of створити масив лише з імен, вивести обидва масиви.' },
  { id: 'lr5-4-1', lab: 'lr5', group: '1.4 Деструктуризація', title: 'Завдання 1. Базова деструктуризація', run: task4_1,
    condition: 'Об’єкт student (name, age, group, course): деструктуризацією створити окремі змінні й вивести їх.' },
  { id: 'lr5-4-5', lab: 'lr5', group: '1.4 Деструктуризація', title: 'Завдання 5. Решта властивостей (rest)', run: task4_5,
    condition: 'З об’єкта student отримати name і group, а решту властивостей зібрати оператором rest в окремий об’єкт.' },
  { id: 'lr5-4-8', lab: 'lr5', group: '1.4 Деструктуризація', title: 'Завдання 8. Значення за замовчуванням', run: task4_8,
    condition: 'Функція createUser({ name, email, role = "user" }); перевірити з об’єктом без role.' },
  { id: 'lr5-5-5', lab: 'lr5', group: '1.5 Callback-функції', title: 'Завдання 5. Повторне виконання', run: task5_5,
    condition: 'Функція repeatAction(times, callback) викликає callback задану кількість разів; callback виводить «JavaScript — цікаво!».' },
  { id: 'lr5-5-7', lab: 'lr5', group: '1.5 Callback-функції', title: 'Завдання 7. Відкладене повідомлення', run: task5_7,
    condition: 'Функція showMessage(text, callback) викликає callback через 3 секунди за допомогою setTimeout().' },
  { id: 'lr5-6-5', lab: 'lr5', group: '1.6 Стрілочні функції', title: 'Завдання 5. Ціна зі знижкою', run: task6_5,
    condition: 'Стрілочна функція calculateDiscount(price, percent) повертає кінцеву вартість товару.' },
  { id: 'lr5-6-8', lab: 'lr5', group: '1.6 Стрілочні функції', title: 'Завдання 8. Площа та периметр', run: task6_8,
    condition: 'Стрілочна функція calculateArea(length, width) з кількома інструкціями повертає об’єкт { area, perimeter }.' },
  { id: 'lr5-7-2', lab: 'lr5', group: '1.7 Стрілочні функції як колбеки', title: 'Завдання 2. Математичні операції', run: task7_2,
    condition: 'Функція calculate(a, b, operation); передати стрілочні функції додавання, віднімання та множення.' },
  { id: 'lr5-7-5', lab: 'lr5', group: '1.7 Стрілочні функції як колбеки', title: 'Завдання 5. Натискання кнопки', run: task7_5,
    condition: 'Кнопка на сторінці + addEventListener("click") зі стрілочною функцією, що виводить повідомлення на сторінці та в консолі.',
    html: '<p><button type="button" id="hello-btn" class="btn-secondary">Натисни мене</button> <span id="hello-out" class="hello-out"></span></p>' },
  { id: 'lr5-7-8', lab: 'lr5', group: '1.7 Стрілочні функції як колбеки', title: 'Завдання 8. setInterval і clearInterval', run: task7_8,
    condition: 'Щосекунди виводити значення лічильника (стрілочна функція в setInterval), після п’яти повторень зупинити clearInterval().' },
  { id: 'lr5-8-1', lab: 'lr5', group: '1.8 Перебираючі методи масиву', title: 'Завдання 1. forEach()', run: task8_1,
    condition: 'Масив students (name, age, group): вивести інформацію про кожного студента методом forEach() зі стрілочною функцією.' },
  { id: 'lr5-8-5', lab: 'lr5', group: '1.8 Перебираючі методи масиву', title: 'Завдання 5. findIndex()', run: task8_5,
    condition: 'Масив товарів (id, name, price): знайти індекс товару за id методом findIndex(); якщо не знайдено — повідомлення.' },
  { id: 'lr5-8-9', lab: 'lr5', group: '1.8 Перебираючі методи масиву', title: 'Завдання 9. flatMap()', run: task8_9,
    condition: 'Масив students з масивами subjects: методом flatMap() сформувати один масив усіх дисциплін.' },
);
