// CONSTRUCTOR FUNCTION — a small reference example, separate from the app.
// Actual website use is listed in docs/CODE-MAP.md.
// Define the values/function first. The console.log lines call or inspect them.

function Learner(name) {
  this.name = name;
  this.points = 0;
}
const alex = new Learner("Alex");
console.log(alex.name, alex.points);
