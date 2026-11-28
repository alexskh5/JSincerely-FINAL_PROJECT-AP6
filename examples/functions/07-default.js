// DEFAULT PARAMETER FUNCTION — a small reference example, separate from the app.
// Actual website use is listed in docs/CODE-MAP.md.
// Define the values/function first. The console.log lines call or inspect them.

function welcome(name = "learner") {
  return "Welcome, " + name;
}
console.log(welcome());
console.log(welcome("Alex"));
