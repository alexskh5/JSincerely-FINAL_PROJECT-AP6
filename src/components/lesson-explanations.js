import { escapeHTML } from '../utils/html.js';

// Keep learning aids separate from editor behavior and page navigation.
// Each analogy connects an everyday situation to a specific JavaScript rule.
export function lessonExplanations(lesson) {
  return `
    <section class="plain-definition" aria-label="Simple definition">
      <div class="eyebrow">IN SIMPLE WORDS</div>
      <p>${escapeHTML(lesson.simpleDefinition)}</p>
    </section>
    <h3>A little more detail</h3>
    <p>${escapeHTML(lesson.explain)}</p>
    <section class="lesson-analogies" aria-label="Real-world analogies">
      <h3>Think of it this way</h3>
      <p class="analogy-intro">Three everyday situations to help the idea click.</p>
      <ol class="analogy-list" role="list">
        ${lesson.analogies.map((analogy, index) => `
          <li class="analogy-card">
            <span class="analogy-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
            <div>
              <h4>${escapeHTML(analogy.title)}</h4>
              <p>${escapeHTML(analogy.story)}</p>
              <p class="analogy-connection"><strong>In JavaScript:</strong> ${escapeHTML(analogy.connection)}</p>
            </div>
          </li>
        `).join('')}
      </ol>
    </section>
  `;
}
