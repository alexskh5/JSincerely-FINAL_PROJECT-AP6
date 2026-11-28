import { profile } from '../state/store.js';
import { escapeHTML } from '../utils/html.js';

// REQUIREMENT 2: FUNCTION EXPRESSION
// Definition: assign a function value to lessonCard.
// Call: the catalog uses lessons.map(lessonCard) to build a card for each lesson.
export const lessonCard = function (lesson) {
  const done = profile().progress[lesson.id] === true;
  const label = lesson.group === 'Foundations' ? 'FOUNDATION' : 'FUNCTION LAB';

  return `
    <article class="lesson-card">
      <div class="card-top">
        <span class="lesson-icon">${lesson.icon}</span>
        <span class="level">${label}</span>
      </div>
      <h3>${escapeHTML(lesson.title)}</h3>
      <p>${escapeHTML(lesson.summary)}</p>
      <div class="card-meta">
        <span>◷ ${lesson.minutes} min</span>
        <span>⌘ 1 coding challenge</span>
      </div>
      <div class="card-bottom">
        <span class="status ${done ? 'done' : ''}">
          ${done ? '✓ Completed' : '○ Ready when you are'}
        </span>
        <a href="#lesson/${lesson.id}">${done ? 'Revisit' : 'Start lesson'} ↗</a>
      </div>
    </article>
  `;
};

export function intro(eyebrow, title, text, extra = '') {
  return `
    <div class="page-intro">
      <div>
        <div class="eyebrow">${eyebrow}</div>
        <h1>${title}</h1>
        <p>${text}</p>
      </div>
      ${extra}
    </div>
  `;
}
