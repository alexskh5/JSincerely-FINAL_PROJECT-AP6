// OBJECT METHOD — a small reference example, separate from the app.
// Actual website use is listed in docs/CODE-MAP.md.
// Define the values/function first. The console.log lines call or inspect them.

const learner = {
  name: "Alex",
  greet() {
    return "Hi, " + this.name;
  }
};
console.log(learner.greet());
