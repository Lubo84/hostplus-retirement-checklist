import { sections } from './content.js';

const storageKey = 'hostplus-retirement-checklist-v1';
const allTasks = sections.flatMap(section => section.tasks);
const main = document.querySelector('#main');
const progress = document.querySelector('#progress');
const announcement = document.querySelector('#announcement');
const mobileNav = document.querySelector('.mobile-nav');
const review = { id: 'review', name: 'Review your checklist' };
const destinations = [...sections, review];
let marks = {};
let recentTopic = sections[0].id;
let storageAvailable = true;

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
  const savedMarks = saved?.marks ?? {};
  marks = Object.fromEntries(allTasks
    .filter(([id]) => savedMarks[id] === 'done' || savedMarks[id] === 'na')
    .map(([id]) => [id, savedMarks[id]]));
  if (sections.some(section => section.id === saved?.recentTopic)) {
    recentTopic = saved.recentTopic;
  }
} catch {
  storageAvailable = false;
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ marks, recentTopic }));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
}

function getRoute() {
  const [requested, task] = location.hash.slice(1).split('/');
  const topic = requested === 'top' ? sections[0] : destinations.find(destination => destination.id === requested);
  return { id: topic?.id ?? recentTopic, task };
}

function announce(message) {
  announcement.textContent = message;
}

function updateProgress(active) {
  const count = Object.keys(marks).length;
  progress.max = allTasks.length;
  progress.value = count;
  document.querySelector('#progress-percent').textContent = Math.round(count / allTasks.length * 100) + '%';
  document.querySelector('#progress-text').textContent = `${count} of ${allTasks.length} actions reviewed`;
  document.querySelector('#storage-note').textContent = storageAvailable
    ? 'Progress is saved in this browser.'
    : 'Progress is available while this page stays open.';

  for (const nav of document.querySelectorAll('#topics, #mobile-topics')) {
    if (!nav.children.length) {
      nav.innerHTML = '<ol>' + destinations.map(destination =>
        `<li><a href="#${destination.id}" data-topic="${destination.id}"><span>${destination.name}</span><span class="nav-count"></span></a></li>`
      ).join('') + '</ol>';
    }

    for (const [index, destination] of destinations.entries()) {
      const link = nav.querySelector(`[data-topic="${destination.id}"]`);
      if (destination.id === active) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');

      const topicCount = link.querySelector('.nav-count');
      if (index < sections.length) {
        const reviewed = destination.tasks.filter(([id]) => marks[id]).length;
        topicCount.textContent = `${reviewed}/${destination.tasks.length}`;
        topicCount.setAttribute('aria-label', `${reviewed} of ${destination.tasks.length} actions reviewed`);
      }
    }
  }
}

function resourceLink(label, url, className = 'resource') {
  return `<a class="${className}" href="${url}" target="_blank" rel="noopener">${label}<span class="sr"> (opens in a new tab)</span></a>`;
}

function taskCard(task) {
  const [id, title, why, action, label, url, source, sourceUrl] = task;
  const status = marks[id];

  return `<li class="task" data-task="${id}" data-mark="${status || ''}">
    <h3 id="task-${id}" tabindex="-1">${title}</h3>
    <p>${why}${source ? ` <span class="citation">(${resourceLink(source, sourceUrl, 'source-link')})</span>` : ''}</p>
    <p class="action"><strong>What you can do</strong> ${action}</p>
    ${url ? resourceLink(label, url) : ''}
    <fieldset class="status-controls">
      <legend class="sr">Progress for ${title}</legend>
      <label class="status-option">
        <input type="radio" name="status-${id}" value="done" ${status === 'done' ? 'checked' : ''}> Done
      </label>
      <label class="status-option">
        <input type="radio" name="status-${id}" value="na" ${status === 'na' ? 'checked' : ''}> Not applicable
      </label>
      <button type="button" class="clear" data-clear="${id}" ${status ? '' : 'hidden'} aria-label="Clear status for ${title}">Clear</button>
    </fieldset>
  </li>`;
}

function renderSection(index) {
  const section = sections[index];
  const back = sections[index - 1];
  const next = destinations[index + 1];
  main.innerHTML = `
    <div class="section-head">
      <p class="section-index">Topic ${index + 1} of ${sections.length}</p>
      <h2 tabindex="-1">${section.title}</h2>
      <p>${section.intro}</p>
    </div>
    <ul class="tasks">${section.tasks.map(taskCard).join('')}</ul>
    <div class="journey-actions">
      ${back ? `<a class="btn secondary" href="#${back.id}">Previous topic</a>` : ''}
      <a class="btn primary" href="#${next.id}">${next === review ? 'Review checklist' : 'Next topic'}</a>
    </div>`;
}

function renderReview() {
  const done = Object.values(marks).filter(mark => mark === 'done').length;
  const na = Object.values(marks).filter(mark => mark === 'na').length;
  const remaining = allTasks.length - done - na;
  const openTopics = sections.map(section => ({
    ...section, tasks: section.tasks.filter(([id]) => !marks[id])
  })).filter(section => section.tasks.length);

  main.innerHTML = `
    <div class="section-head">
      <h2 tabindex="-1">Review your checklist</h2>
      <p>${remaining ? 'Pick up any action you’d like to come back to.' : 'You’ve reviewed every action. You can revisit any topic as your plans change.'}</p>
    </div>
    <dl class="summary-counts">
      <div><dt>Done</dt><dd>${done}</dd></div>
      <div><dt>Not applicable</dt><dd>${na}</dd></div>
      <div><dt>To review</dt><dd>${remaining}</dd></div>
    </dl>
    ${remaining ? `<section aria-labelledby="remaining-title"><h3 id="remaining-title" class="remaining-title">Actions to come back to</h3><div class="review-list">
      ${openTopics.map(section => `<section class="review-topic"><h4>${section.name}</h4><ul>${section.tasks.map(([id, title]) =>
        `<li><a href="#${section.id}/${id}">${title}</a></li>`
      ).join('')}</ul></section>`).join('')}
    </div></section>` : ''}
    <div class="journey-actions">
      <a class="btn secondary" href="#${sections.at(-1).id}">Previous topic</a>
      ${done + na ? '<button class="btn secondary" type="button" data-reset>Reset progress</button>' : ''}
    </div>
    <dialog id="reset-dialog" aria-labelledby="reset-title" aria-describedby="reset-description">
      <h3 id="reset-title">Reset your progress?</h3>
      <p id="reset-description">This clears all Done and Not applicable selections in this browser.</p>
      <form method="dialog" class="dialog-actions">
        <button class="btn secondary" value="cancel" autofocus>Cancel</button>
        <button class="btn primary" value="reset">Reset progress</button>
      </form>
    </dialog>`;

  const dialog = main.querySelector('#reset-dialog');
  dialog.addEventListener('close', () => {
    if (dialog.returnValue !== 'reset') return;
    marks = {};
    recentTopic = sections[0].id;
    saveProgress();
    render(true);
    announce('Checklist progress cleared.');
  });
}

function render(moveFocus = false) {
  const { id, task } = getRoute();
  const index = sections.findIndex(section => section.id === id);
  if (index >= 0) {
    if (recentTopic !== id) {
      recentTopic = id;
      saveProgress();
    }
    renderSection(index);
  } else {
    renderReview();
  }
  updateProgress(id);

  if (moveFocus) {
    mobileNav.open = false;
    const matchingTask = [...main.querySelectorAll('.task h3')].find(heading => heading.id === 'task-' + task);
    const heading = matchingTask ?? main.querySelector('h2');
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: 'start' });
  }
}

function markTask(card, value) {
  const id = card.dataset.task;
  if (value) marks[id] = value;
  else delete marks[id];

  card.dataset.mark = value;
  card.querySelector('[data-clear]').hidden = !value;
  saveProgress();
  updateProgress(getRoute().id);
  const message = { done: 'Marked done.', na: 'Marked not applicable.', '': 'Status cleared.' };
  announce(card.querySelector('h3').textContent + '. ' + message[value]);
}

main.addEventListener('change', event => {
  if (event.target.matches('input[type="radio"]')) {
    markTask(event.target.closest('.task'), event.target.value);
  }
});

main.addEventListener('click', event => {
  const clear = event.target.closest('[data-clear]');
  if (clear) {
    const card = clear.closest('.task');
    const inputs = card.querySelectorAll('input[type="radio"]');
    inputs.forEach(input => { input.checked = false; });
    inputs[0].focus();
    markTask(card, '');
  }

  if (event.target.closest('[data-reset]')) {
    const dialog = main.querySelector('#reset-dialog');
    dialog.returnValue = '';
    dialog.showModal();
  }
});

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (link.hash === location.hash && !['#main', '#top'].includes(link.hash)) {
    event.preventDefault();
    render(true);
  }
});

window.addEventListener('hashchange', () => {
  if (location.hash === '#main') return;
  if (location.hash === '#top') {
    render();
    window.scrollTo(0, 0);
  } else {
    render(true);
  }
});
render(Boolean(getRoute().task));
