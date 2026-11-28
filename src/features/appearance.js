import { getStorageService } from '../patterns/storage-singleton.js';
// Appearance preferences are independent of account and learning-progress data.
const PREFERENCE_KEY = 'jsincerely-appearance';

export function initializeAppearance() {
  let saved = {};
  try {
    saved = getStorageService().read(PREFERENCE_KEY, {}) || {};
  } catch {
    // A blocked or malformed preference should not prevent the site from opening.
  }

  let theme = saved.theme === 'light' ? 'light' : 'dark';
  let collapsed = saved.collapsed === true;
  let mobileOpen = false;
  const mobile = window.matchMedia('(max-width: 800px)');
  const menuButton = document.querySelector('#menu-toggle');
  const themeButton = document.querySelector('#theme-toggle');
  const sidebar = document.querySelector('#app-sidebar');
  const backdrop = document.querySelector('#nav-backdrop');

  function persist() {
    try {
      getStorageService().write(PREFERENCE_KEY, { theme, collapsed });
    } catch {
      // Controls still work for this visit when storage is unavailable.
    }
  }

  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    const target = theme === 'dark' ? 'light' : 'dark';
    themeButton.setAttribute('aria-label', `Switch to ${target} mode`);
    themeButton.innerHTML = `${theme === 'dark' ? '☼' : '☾'} <span>${target === 'light' ? 'Light' : 'Dark'} mode</span>`;
  }

  function applyNavigation() {
    const expanded = mobile.matches ? mobileOpen : !collapsed;
    document.body.classList.toggle('nav-collapsed', collapsed);
    document.body.classList.toggle('mobile-nav-open', mobile.matches && mobileOpen);
    menuButton.setAttribute('aria-expanded', String(expanded));
    menuButton.setAttribute('aria-label', `${expanded ? 'Collapse' : 'Expand'} navigation`);
    sidebar.inert = mobile.matches && !mobileOpen;
    backdrop.hidden = !mobile.matches || !mobileOpen;
  }

  function closeMobileNavigation() {
    if (mobileOpen) {
      mobileOpen = false;
      applyNavigation();
      menuButton.focus();
    }
  }

  menuButton.onclick = () => {
    if (mobile.matches) {
      mobileOpen = !mobileOpen;
    } else {
      collapsed = !collapsed;
      persist();
    }
    applyNavigation();
  };

  themeButton.onclick = () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    persist();
  };

  // Move keyboard focus to the current page without changing its route.
  document.querySelector('.skip-link').onclick = event => {
    event.preventDefault();
    document.querySelector('#app').focus();
  };

  backdrop.onclick = closeMobileNavigation;
  document.querySelectorAll('[data-nav], .brand').forEach(link => {
    link.addEventListener('click', closeMobileNavigation);
  });
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMobileNavigation();
  });
  mobile.addEventListener('change', () => {
    mobileOpen = false;
    applyNavigation();
  });

  applyTheme();
  applyNavigation();
}
