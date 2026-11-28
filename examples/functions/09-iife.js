// IIFE — a small reference example, separate from the app.
// Actual website use is listed in docs/CODE-MAP.md.
// Define the values/function first. The console.log lines call or inspect them.

const message = (function () {
  const greeting = "Ready to learn!";
  return greeting;
})();
console.log(message);
