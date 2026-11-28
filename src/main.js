import { initializeAccounts } from './features/accounts.js';
import { initializeAppearance } from './features/appearance.js';
import { route } from './router.js';

// APPLICATION ENTRY POINT: index.html loads only this module.
// REQUIREMENT 9: IIFE — defined and immediately called once on page load.
(function initialize() {
  initializeAppearance();
  // FUNCTION CALL: set up the form events, with route passed as a callback.
  initializeAccounts(route);

  // REQUIREMENTS 4 & 5: ANONYMOUS FUNCTION + CALLBACK FUNCTION.
  // Definition: a function with no name, passed to the browser's event system.
  // Call: the browser invokes it after the user follows a navigation link.
  window.addEventListener('hashchange', function () {
    route();
  });

  // FUNCTION CALL: display the initial page immediately.
  route();
})();
