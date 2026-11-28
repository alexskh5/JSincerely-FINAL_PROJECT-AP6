// GENERATOR FUNCTION — a small reference example, separate from the app.
// Actual website use is listed in docs/CODE-MAP.md.
// Define the values/function first. The console.log lines call or inspect them.

function* steps() {
  yield "Learn";
  yield "Practice";
  yield "Build";
}
const journey = steps();
console.log(journey.next().value);
console.log([...steps()]);
