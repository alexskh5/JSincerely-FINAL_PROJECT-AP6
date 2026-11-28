import { LESSONS } from '../data/lessons.js';
import { profile, isMember } from '../state/store.js';
import { doneCount, percentage, nextLesson } from '../features/progress.js';
import { escapeHTML } from '../utils/html.js';
import { intro } from '../components/templates.js';

const app = document.querySelector('#app');

// Completion includes every current lesson, including both design patterns.
export function renderRewards() {
  const completed = doneCount();
  const total = LESSONS.length;
  const earned = completed === total;
  const name = isMember() ? escapeHTML(profile().first + ' ' + profile().last) : 'Curious learner';

  app.innerHTML = intro(
    'SMALL WINS. WELL EARNED.',
    'Your learning deserves a little celebration.',
    'Finish JavaScript Foundations & Patterns to earn your first learning medal.'
  ) + `
    <section class="panel reward-card ${earned ? 'earned' : ''}" aria-labelledby="reward-title">
      <div class="medal ${earned ? '' : 'medal-pending'}" aria-hidden="true">
        <span class="medal-face">${earned ? '★' : '✧'}</span>
      </div>
      <div class="eyebrow">${earned ? 'MEDAL UNLOCKED' : 'YOUR NEXT MILESTONE'}</div>
      <h2 id="reward-title">${earned ? 'JavaScript Trailblazer' : 'A little practice. A shiny reward.'}</h2>
      <p class="reward-recipient">${earned ? name + ', you did it!' : 'Your first medal is waiting for you.'}</p>
      <p>
        ${earned
          ? 'You completed every JavaScript Foundations & Patterns coding challenge. Take a moment to enjoy how far you’ve come.'
          : `Complete all ${total} coding challenges to unlock your JavaScript Trailblazer medal.`}
      </p>
      <div class="progress-track reward-progress"><div style="width:${percentage()}%"></div></div>
      <p class="small">${completed} of ${total} challenges completed · ${percentage()}%</p>
      <a href="${earned ? '#catalog' : '#lesson/' + nextLesson().id}" class="primary">
        ${earned ? 'Revisit your favorite lessons ↗' : 'Keep learning ↗'}
      </a>
    </section>
    <section class="panel upcoming-chapters" aria-label="Design pattern lessons">
      <div class="eyebrow">NOW AVAILABLE</div>
      <h2>Build with design patterns.</h2>
      <p>Continue with two practical approaches to object creation and shared services.</p>
      <div class="upcoming-grid">
        <article class="chapter-preview"><h3>Simple Factory</h3><p>Centralize creation rules and create fresh objects.</p><a class="primary" href="#lesson/factory">Learn Simple Factory</a></article>
        <article class="chapter-preview"><h3>Singleton</h3><p>Provide controlled access to one shared instance.</p><a class="primary" href="#lesson/singleton">Learn Singleton</a></article>
      </div>
    </section>
  `;
}
