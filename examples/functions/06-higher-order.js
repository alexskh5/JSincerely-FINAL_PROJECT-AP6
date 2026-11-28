// HIGHER-ORDER FUNCTION — a small reference example, separate from the app.
// Actual website use is listed in docs/CODE-MAP.md.
// Define the values/function first. The console.log lines call or inspect them.

function applyTwice(action, value) {
  return action(action(value));
}
console.log(applyTwice(n => n + 1, 3)); // 5
