import { LESSONS } from '../data/lessons.js';
import { profile, isMember } from '../state/store.js';
import {
  nextLesson, nextLessons, doneCount, percentage,
  countTopics, curriculumTree, sumMinutes
} from '../features/progress.js';
import { escapeHTML } from '../utils/html.js';
import { initializePatternPreview } from '../features/pattern-preview.js';

const app = document.querySelector('#app');

function readingRow(lesson) {
  const done = profile().progress[lesson.id] === true;
  return `
    <a class="reading-row" href="#lesson/${lesson.id}">
      <span class="reading-icon" aria-hidden="true">${done ? '✓' : '⌘'}</span>
      <span class="reading-title">${escapeHTML(lesson.title)}<small>${lesson.group} · ${lesson.minutes} min</small></span>
      <span class="reading-action">${done ? 'Revisit lesson' : 'Open lesson'}</span>
    </a>
  `;
}

export function renderHome() {
  // GENERATOR CALL: unfinished lessons in the learner's chosen order.
  const next = nextLesson();
  const recommended = [...nextLessons()];
  const readingList = (recommended.length ? recommended : LESSONS).slice(0, 3);
  const completed = doneCount();
  // RECURSIVE CALL: counts the nested curriculum's leaves.
  const totalTopics = countTopics(curriculumTree);
  // REST PARAMETER CALL: supplies all lesson durations.
  const days = Math.ceil(sumMinutes(...LESSONS.map(lesson => lesson.minutes)) / 30);
  const analogies = LESSONS.reduce((sum, lesson) => sum + lesson.analogies.length, 0);
  const greeting = isMember() ? `Welcome back, ${escapeHTML(profile().first)}.` : 'No account needed to start.';

  app.innerHTML = `
    <section class="launch-hero" aria-labelledby="launch-title">
      <div class="hero-glow" aria-hidden="true"></div>
      <a class="release-pill" href="#lesson/factory">Now learning: Factory & Singleton <span>Available today</span></a>
      <h1 id="launch-title">Don't just read the code.<br><span>Make it make sense.</span></h1>
      <p>JavaScript, sincerely for you. Turn everyday ideas into working code—with clear explanations, real-world analogies, and a place to try it yourself.</p>
      <div class="launch-actions">
        <a class="primary" href="#lesson/${next.id}">${completed ? 'Continue learning' : 'Start learning JavaScript'}</a>
        <a class="secondary" href="#catalog">Explore all lessons</a>
      </div>
      <p class="hero-personal">${greeting} Your progress stays in this browser.</p>
    </section>

    <section class="pattern-studio" aria-labelledby="studio-title">
      <div class="studio-copy">
        <span class="eyebrow">FROM THE LESSON TO THE APPLICATION</span>
        <h2 id="studio-title">Same request.<br>Different possibilities.</h2>
        <p>A factory makes something new. A Singleton shares one instance. See the difference using the very functions that power JSincerely.</p>
        <div class="preview-switch" role="group" aria-label="Choose a live pattern preview">
          <button id="preview-factory" aria-pressed="true">Simple Factory</button>
          <button id="preview-singleton" aria-pressed="false">Singleton</button>
        </div>
        <p class="preview-note">Switch patterns to run the comparison. Your lesson progress is unchanged.</p>
      </div>
      <div class="live-code-window">
        <div class="live-code-header"><span aria-hidden="true">● ● ●</span><span>patterns.js</span><span class="live-label">LIVE COMPARISON</span></div>
        <pre id="pattern-code" aria-label="Pattern comparison code"></pre>
        <div class="live-code-output" aria-live="polite" aria-atomic="true">
          <span class="console-label">console</span><output id="pattern-result"></output>
          <p id="pattern-explanation"></p>
        </div>
        <a id="pattern-lesson-link" href="#lesson/factory">Open this lesson</a>
      </div>
    </section>

    <div class="course-facts" aria-label="Course facts">
      <div><strong>${totalTopics}</strong><span>hands-on lessons</span></div>
      <div><strong>${analogies}</strong><span>everyday analogies</span></div>
      <div><strong>14</strong><span>function categories</span></div>
      <div><strong>2</strong><span>design patterns in action</span></div>
    </div>

    <section class="featured-patterns" aria-labelledby="patterns-title">
      <div class="section-heading"><div><span class="eyebrow">THE NEXT STEP IS ALREADY HERE</span><h2 id="patterns-title">Build better. One pattern at a time.</h2></div></div>
      <div class="pattern-feature-grid">
        <article class="pattern-feature factory-feature">
          <span class="pattern-category">OBJECT CREATION</span><span class="pattern-glyph" aria-hidden="true">{ + }</span>
          <h3>Simple Factory</h3><p>One place for your creation rules. Make fresh objects without repeating the setup.</p>
          <div class="pattern-feature-bottom"><span>${profile().progress.factory === true ? 'Completed' : '35 min · 3 analogies · coding challenge'}</span><a href="#lesson/factory">Learn Factory</a></div>
        </article>
        <article class="pattern-feature singleton-feature">
          <span class="pattern-category">SHARED INSTANCE</span><span class="pattern-glyph" aria-hidden="true">{ = }</span>
          <h3>Singleton Pattern</h3><p>One service, shared access. Understand identity, private state, and when sharing makes sense.</p>
          <div class="pattern-feature-bottom"><span>${profile().progress.singleton === true ? 'Completed' : '35 min · 3 analogies · coding challenge'}</span><a href="#lesson/singleton">Learn Singleton</a></div>
        </article>
      </div>
    </section>

    <section class="learning-overview" aria-labelledby="your-learning-title">
      <div class="reading-list"><div class="section-heading"><div><span class="eyebrow">YOUR LEARNING, YOUR WAY</span><h2 id="your-learning-title">${completed ? 'Keep your momentum.' : 'Start with the foundations.'}</h2></div><a href="#catalog">All lessons</a></div>${readingList.map(readingRow).join('')}</div>
      <aside class="learning-status">
        <span class="eyebrow">YOUR PROGRESS</span><strong class="completion-number">${percentage()}<span>%</span></strong>
        <div class="progress-track"><div style="width:${percentage()}%"></div></div>
        <p>${completed} of ${totalTopics} challenges completed.</p>
        <p>Suggested pace: ${days} study days at 30 minutes a day.</p>
        <div class="learning-status-links"><a href="#path">Customize your route</a><a href="#rewards">View your medal progress</a></div>
      </aside>
    </section>
    <section class="landing-close"><span class="eyebrow">UNDERSTAND IT. TRY IT. MAKE IT YOURS.</span><h2>Good code starts<br>with a curious mind.</h2><a class="primary" href="#catalog">Find your next lesson</a></section>
  `;
  initializePatternPreview();
}
