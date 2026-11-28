// RECURSIVE FUNCTION — a small reference example, separate from the app.
// Actual website use is listed in docs/CODE-MAP.md.
// Define the values/function first. The console.log lines call or inspect them.

function factorial(n) {
  if (n <= 1) return 1; // base case
  return n * factorial(n - 1); // smaller problem
}
console.log(factorial(4)); // 24
