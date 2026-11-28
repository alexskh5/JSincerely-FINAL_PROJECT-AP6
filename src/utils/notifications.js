let toastTimeout;

// REQUIREMENT 7: DEFAULT PARAMETER FUNCTION
// Definition: the fallback is used when the message is omitted or undefined.
// Calls: features/playground.js supplies a custom message after a challenge.
// To see the default, call toast() without arguments.
export function toast(message = 'Your progress is saved.') {
  const box = document.querySelector('#toast');
  box.textContent = message;
  box.style.display = 'block';

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    box.style.display = 'none';
  }, 3600);
}
