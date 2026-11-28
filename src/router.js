import { renderHome } from './pages/dashboard.js';
import { renderCatalog } from './pages/catalog.js';
import { renderLesson } from './pages/lesson.js';
import { renderPath } from './pages/learning-path.js';
import { renderRewards } from './pages/rewards.js';
import { updateHeader } from './features/accounts.js';
import { stopRunner } from './features/playground.js';

// FUNCTION CALLS: route() chooses a page and invokes that page's renderer.
export function route() {
  stopRunner();

  const [requestedPage, id] = location.hash.slice(1).split('/');
  // Keep previously bookmarked completion links working.
  const page = requestedPage === 'certificate' ? 'rewards' : requestedPage;
  const selected = ['catalog', 'path', 'rewards', 'lesson'].includes(page)
    ? page
    : 'home';

  document.querySelectorAll('[data-nav]').forEach(link => {
    const section = selected === 'lesson' ? 'catalog' : selected;
    link.classList.toggle('active', link.dataset.nav === section);
  });

  const labels = {
    home: 'Overview',
    catalog: 'The chapters',
    path: 'Your own route',
    rewards: 'Little victories',
    lesson: 'Reading room'
  };
  document.querySelector('#page-label').textContent = labels[selected];
  updateHeader();

  const pages = {
    home: renderHome,
    catalog: renderCatalog,
    path: renderPath,
    rewards: renderRewards,
    lesson: () => renderLesson(id)
  };

  pages[selected]();
  window.scrollTo(0, 0);
}
