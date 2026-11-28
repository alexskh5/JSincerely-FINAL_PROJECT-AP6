import { LESSONS } from '../data/lessons.js';
import { selectLessons } from '../features/progress.js';
import { lessonCard, intro } from '../components/templates.js';
import { escapeHTML } from '../utils/html.js';

const app = document.querySelector('#app');
let filter = 'All';
let search = '';

// CALLBACK DEFINITION: this condition is passed into the higher-order selector.
function matchesSelection(lesson) {
  const matchesGroup = filter === 'All' || lesson.group === filter;
  const searchableText = (lesson.title + ' ' + lesson.summary).toLowerCase();
  return matchesGroup && searchableText.includes(search.toLowerCase());
}

function resultsMarkup() {
  // HIGHER-ORDER FUNCTION CALL: selectLessons receives a function as an argument.
  const filtered = selectLessons(matchesSelection);
  return filtered.map(lessonCard).join('')
    || '<div class="empty">No matching lessons. Try “array” or “function”.</div>';
}

export function renderCatalog() {
  const filters = ['All', 'Foundations', 'Functions', 'Patterns'];

  app.innerHTML = intro(
    'FOLLOW YOUR CURIOSITY',
    'Small lessons. Lasting skills.',
    'Build a solid foundation, then explore 14 function types, Simple Factory, and Singleton.'
  ) + `
    <div class="filters">
      ${filters.map(item => `
        <button class="filter ${filter === item ? 'active' : ''}" data-filter="${item}">
          ${item}${item === 'All' ? ' · ' + LESSONS.length : ''}
        </button>
      `).join('')}
      <input class="search" id="lesson-search" type="search"
        placeholder="Search a topic…" aria-label="Search lessons"
        value="${escapeHTML(search)}">
    </div>
    <div class="grid" id="catalog-grid">${resultsMarkup()}</div>
  `;

  document.querySelectorAll('[data-filter]').forEach(button => {
    button.onclick = () => {
      filter = button.dataset.filter;
      renderCatalog();
    };
  });

  document.querySelector('#lesson-search').oninput = event => {
    search = event.target.value;
    document.querySelector('#catalog-grid').innerHTML = resultsMarkup();
  };
}
