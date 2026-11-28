// OBJECTS — a small reference example, separate from the app.
// Actual website use is listed in docs/CODE-MAP.md.
// Define the values/function first. The console.log lines call or inspect them.

const learner = {
  name: "Alex",
  points: 20,
  preferences: { theme: "light" }
};
learner.points += 10;
console.log(learner.name, learner["points"]);
