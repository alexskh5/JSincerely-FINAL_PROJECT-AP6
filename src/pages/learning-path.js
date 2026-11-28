import { LESSONS } from '../data/lessons.js';
import { profile, storage } from '../state/store.js';
import { lessonById, nextLesson, scheduleText } from '../features/progress.js';
import { escapeHTML } from '../utils/html.js';
import { intro } from '../components/templates.js';
import { toast } from '../utils/notifications.js';

const app = document.querySelector('#app');

function pathItem(id) {
  const learner = profile();
  const lesson = lessonById(id);
  const selected = learner.path.includes(id);
  const index = learner.path.indexOf(id);

  return `
    <div class="path-item">
      <input type="checkbox" id="choose-${id}" data-choose="${id}" ${selected ? 'checked' : ''}>
      <label for="choose-${id}">
        ${escapeHTML(lesson.title)}
        <small>
          ${lesson.group} · ${lesson.minutes} minutes
          ${learner.progress[id] === true ? '· ✓ Complete' : ''}
        </small>
      </label>
      ${selected ? `
        <div class="path-buttons">
          <button class="secondary" data-move="${id}" data-direction="-1"
            aria-label="Move ${escapeHTML(lesson.title)} earlier" ${index === 0 ? 'disabled' : ''}>↑</button>
          <button class="secondary" data-move="${id}" data-direction="1"
            aria-label="Move ${escapeHTML(lesson.title)} later"
            ${index === learner.path.length - 1 ? 'disabled' : ''}>↓</button>
        </div>
      ` : ''}
    </div>
  `;
}

export function renderPath() {
  const learner = profile();
  const unselected = LESSONS.map(lesson => lesson.id).filter(id => !learner.path.includes(id));
  const allIds = [...learner.path, ...unselected];

  app.innerHTML = intro(
    'LEARNING THAT FITS YOUR LIFE',
    'Your path. Your pace.',
    `Choose your topics and put them in an order that works for you. Complete all ${LESSONS.length} to earn your JavaScript Trailblazer medal.`
  ) + `
    <div class="panel">
      <div class="section-heading">
        <div>
          <h3>${learner.path.length} lessons in your path</h3>
          <p>${scheduleText()}.</p>
        </div>
        <button class="secondary" id="restore-path">Restore recommended path</button>
      </div>
      <p class="small">
        Suggested pace: 30 minutes each study day, or 5 days a week for about 3 weeks.
        These are estimates; revisit a topic whenever you need.
      </p>
      <a class="primary" href="#lesson/${nextLesson().id}">Continue my next lesson ↗</a>
    </div>
    <div class="path-builder">${allIds.map(pathItem).join('')}</div>
  `;

  document.querySelectorAll('[data-choose]').forEach(box => {
    box.onchange = () => {
      learner.path = box.checked
        ? [...learner.path, box.dataset.choose]
        : learner.path.filter(id => id !== box.dataset.choose);
      storage.save();
      renderPath();
    };
  });

  document.querySelectorAll('[data-move]').forEach(button => {
    button.onclick = () => {
      const index = learner.path.indexOf(button.dataset.move);
      const target = index + Number(button.dataset.direction);
      if (target < 0 || target >= learner.path.length) {
        return;
      }
      [learner.path[index], learner.path[target]] = [learner.path[target], learner.path[index]];
      storage.save();
      renderPath();
    };
  });

  document.querySelector('#restore-path').onclick = () => {
    learner.path = LESSONS.map(lesson => lesson.id);
    storage.save();
    renderPath();
    toast('Recommended path restored.');
  };
}
