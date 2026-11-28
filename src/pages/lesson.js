import { LESSONS } from '../data/lessons.js';
import { profile, storage } from '../state/store.js';
import { lessonById } from '../features/progress.js';
import { escapeHTML } from '../utils/html.js';
import { lessonExplanations } from '../components/lesson-explanations.js';
import { runExercise } from '../features/playground.js';

const app = document.querySelector('#app');

function lessonMenu(currentId) {
  return LESSONS.map((lesson, index) => {
    const done = profile().progress[lesson.id] === true;
    const classes = [lesson.id === currentId ? 'current' : '', done ? 'completed' : ''];
    const number = done ? '✓' : String(index + 1).padStart(2, '0');

    return `
      <a class="${classes.join(' ')}" href="#lesson/${lesson.id}">
        ${number} &nbsp;${escapeHTML(lesson.title)}
      </a>
    `;
  }).join('');
}

export function renderLesson(id) {
  const lesson = lessonById(id);
  if (!lesson) {
    location.hash = 'catalog';
    return;
  }

  const index = LESSONS.indexOf(lesson);
  const last = index === LESSONS.length - 1;
  const draft = Object.hasOwn(profile().drafts, id) ? profile().drafts[id] : lesson.starter;
  const previousLink = index ? '#lesson/' + LESSONS[index - 1].id : '#catalog';
  const nextLink = last ? '#rewards' : '#lesson/' + LESSONS[index + 1].id;

  app.innerHTML = `
    <div class="section-heading">
      <a href="#catalog">← All lessons</a>
      <span class="small">Lesson ${index + 1} of ${LESSONS.length} · ${lesson.minutes} min</span>
    </div>
    <div class="lesson-layout">
      <aside class="lesson-menu" aria-label="Lesson navigation">${lessonMenu(id)}</aside>
      <article class="reading">
        <div class="eyebrow">${lesson.group.toUpperCase()} / LEARN BY DOING</div>
        <h2>${escapeHTML(lesson.title)}</h2>
        ${lessonExplanations(lesson)}
        <h3>See it in action</h3>
        <pre class="code-example">${escapeHTML(lesson.example)}</pre>
        <div class="tip">✳ &nbsp;${escapeHTML(lesson.tip)}</div>
        <h3>Your turn to build</h3>
        <div class="exercise">
          <strong class="small">THE CHALLENGE</strong>
          <p>${escapeHTML(lesson.task)}</p>
        </div>
        <section class="playground" aria-label="JavaScript playground">
          <div class="editor-head">
            practice.js <span>JavaScript · runs locally · 3 second limit</span>
          </div>
          <textarea class="editor" id="code-editor" aria-label="JavaScript code editor"
            spellcheck="false" autocapitalize="off">${escapeHTML(draft)}</textarea>
          <div class="editor-actions">
            <button class="run-button" id="run-code">▷ Run code</button>
            <button class="secondary" id="check-code">Check challenge ✓</button>
            <button class="secondary" id="reset-code">Reset</button>
          </div>
          <div class="output" id="output" role="log">Your console output will appear here.</div>
        </section>
        <div id="check-result" class="check-result" role="status">
          ${profile().progress[id] === true
            ? '✓ You have passed this challenge. Revisit it anytime.'
            : 'Run your code to explore. Check your challenge to earn completion.'}
        </div>
        <details>
          <summary class="small" style="cursor:pointer">Need a little help? View a possible solution</summary>
          <pre class="code-example">${escapeHTML(lesson.solution)}</pre>
          <p class="small">Try typing and understanding the solution yourself, then check your challenge.</p>
        </details>
        <div class="lesson-actions">
          <a class="secondary" href="${previousLink}">← ${index ? 'Previous lesson' : 'All lessons'}</a>
          <a class="primary" href="${nextLink}">${last ? 'View my medal ↗' : 'Next lesson →'}</a>
        </div>
      </article>
    </div>
  `;

  bindEditorEvents(lesson);
}

function bindEditorEvents(lesson) {
  const editor = document.querySelector('#code-editor');

  editor.oninput = () => {
    profile().drafts[lesson.id] = editor.value;
    storage.save();
  };

  editor.onkeydown = event => {
    if (event.key === 'Tab') {
      event.preventDefault();
      editor.setRangeText('  ', editor.selectionStart, editor.selectionEnd, 'end');
      editor.dispatchEvent(new Event('input'));
    }
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      runExercise(lesson, false);
    }
  };

  // ASYNC FUNCTION CALLS: the callback runs when the learner clicks a button.
  document.querySelector('#run-code').onclick = () => runExercise(lesson, false);
  document.querySelector('#check-code').onclick = () => runExercise(lesson, true);

  document.querySelector('#reset-code').onclick = () => {
    editor.value = lesson.starter;
    profile().drafts[lesson.id] = lesson.starter;
    storage.save();
    document.querySelector('#output').textContent = 'Editor reset. Your completed progress is kept.';
  };
}
