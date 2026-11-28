// REST PARAMETER FUNCTION — a small reference example, separate from the app.
// Actual website use is listed in docs/CODE-MAP.md.
// Define the values/function first. The console.log lines call or inspect them.

function total(...scores) {
  return scores.reduce((sum, n) => sum + n, 0);
}
console.log(total(10, 20, 30));
