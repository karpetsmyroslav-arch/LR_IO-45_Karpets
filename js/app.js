'use strict';
/* =====================================================================
   app.js — будує картки завдань із реєстру TASKS і запускає їх.
   Кожне завдання запускається своєю кнопкою (prompt/alert не
   вискакують усі одразу при завантаженні сторінки).
   Посилання ?run=lr4-7 відкриває та одразу запускає одне завдання.
   ===================================================================== */
(() => {
  const LABS = { lr4: 'ЛР №4', lr5: 'ЛР №5' };
  const params = new URLSearchParams(window.location.search);
  const only = params.get('run');

  const runTask = (task) => {
    window.consoleMirror.section(`▶ ${LABS[task.lab]} · ${task.title}`);
    try {
      task.run();
    } catch (error) {
      console.error(`Помилка: ${error.message}`);
    }
  };

  const lastGroup = {};

  TASKS.forEach((task) => {
    const list = document.querySelector(`.task-list[data-lab="${task.lab}"]`);
    if (!list) return;

    if (task.group && lastGroup[task.lab] !== task.group) {
      lastGroup[task.lab] = task.group;
      const heading = document.createElement('h3');
      heading.className = 'task-group';
      heading.textContent = task.group;
      heading.dataset.group = task.group;
      list.append(heading);
    }

    const card = document.createElement('article');
    card.className = 'task';
    card.id = task.id;
    card.dataset.group = task.group || '';
    card.innerHTML = `
      <header class="task__head">
        <h4>${task.title}</h4>
        <button type="button" class="btn-run">Запустити</button>
      </header>
      <p class="task__cond">${task.condition}</p>
      <div class="task__extra"></div>`;

    const extra = card.querySelector('.task__extra');
    if (task.html) extra.innerHTML = task.html;
    if (task.init) task.init(extra);

    card.querySelector('.btn-run').addEventListener('click', () => runTask(task));
    list.append(card);
  });

  document.getElementById('console-clear').addEventListener('click', () => window.consoleMirror.clear());

  // Режим одного завдання: …/index.html?run=lr4-7
  if (only) {
    const task = TASKS.find(({ id }) => id === only);
    if (task) {
      document.body.classList.add('single');
      document.querySelectorAll('.task').forEach((card) => { card.hidden = card.id !== only; });
      document.querySelectorAll('.task-group').forEach((h) => { h.hidden = h.dataset.group !== (task.group || ''); });
      document.querySelectorAll('.lab-block').forEach((block) => { block.hidden = !block.querySelector(`#${only}`); });
      document.getElementById('show-all').hidden = false;
      runTask(task);
    }
  }
})();
