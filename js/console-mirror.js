'use strict';
/* =====================================================================
   console-mirror.js — дублює вивід console.log / console.table,
   а також alert() і prompt() у панель «Console» на сторінці.
   Справжня вкладка Console у DevTools отримує ті самі повідомлення.
   ===================================================================== */

// Реєстр завдань: lesson-4.js і lesson-5.js додають сюди свої завдання
window.TASKS = [];

(() => {
  const output = () => document.getElementById('console-out');

  // Перетворення значення на рядок у стилі консолі браузера
  const inspect = (value, nested = false) => {
    if (typeof value === 'string') return nested ? `'${value}'` : value;
    if (value instanceof Date) return value.toLocaleString('uk-UA');
    if (Array.isArray(value)) return `[${value.map((v) => inspect(v, true)).join(', ')}]`;
    if (typeof value === 'function') return `ƒ ${value.name || 'anonymous'}()`;
    if (value && typeof value === 'object') {
      const entries = Object.entries(value).map(([key, v]) => `${key}: ${inspect(v, true)}`);
      return `{${entries.join(', ')}}`;
    }
    return String(value);
  };

  const append = (node) => {
    const out = output();
    if (!out) return;
    out.append(node);
    out.scrollTop = out.scrollHeight;
  };

  const addLine = (type, args) => {
    const li = document.createElement('li');
    li.className = `log log--${type}`;
    li.textContent = args.map((a) => inspect(a)).join(' ');
    append(li);
  };

  ['log', 'info', 'warn', 'error'].forEach((type) => {
    const original = console[type].bind(console);
    console[type] = (...args) => {
      original(...args);
      addLine(type, args);
    };
  });

  const originalTable = console.table.bind(console);
  console.table = (data) => {
    originalTable(data);
    const rows = Array.isArray(data) ? data : Object.values(data);
    const isMatrix = rows.every(Array.isArray);
    const columns = isMatrix
      ? rows[0].map((_, i) => i)
      : [...new Set(rows.flatMap((row) => Object.keys(row)))];

    const table = document.createElement('table');
    table.innerHTML = `
      <thead><tr><th>(index)</th>${columns.map((c) => `<th>${c}</th>`).join('')}</tr></thead>
      <tbody>${rows.map((row, i) => `
        <tr><th>${i}</th>${columns.map((c) => `<td>${row[c] === undefined ? '' : inspect(row[c], true)}</td>`).join('')}</tr>`).join('')}
      </tbody>`;
    const li = document.createElement('li');
    li.className = 'log log--table';
    li.append(table);
    append(li);
  };

  const originalAlert = window.alert.bind(window);
  window.alert = (message) => {
    addLine('alert', [`alert: ${message}`]);
    originalAlert(message);
  };

  const originalPrompt = window.prompt.bind(window);
  window.prompt = (message, defaultValue) => {
    const answer = originalPrompt(message, defaultValue);
    addLine('prompt', [`prompt: ${message} → ${answer === null ? 'Скасовано' : `«${answer}»`}`]);
    return answer;
  };

  window.consoleMirror = {
    section(title) { addLine('section', [title]); },
    clear() {
      const out = output();
      if (out) out.innerHTML = '';
    },
  };
})();
