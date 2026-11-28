// CALLBACK FUNCTION — a small reference example, separate from the app.
// Actual website use is listed in docs/CODE-MAP.md.
// Define the values/function first. The console.log lines call or inspect them.

const numbers = [1, 2, 3];
const doubled = numbers.map(function (n) {
  return n * 2;
});
console.log(doubled);
