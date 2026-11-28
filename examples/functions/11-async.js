// ASYNC FUNCTION — a small reference example, separate from the app.
// Actual website use is listed in docs/CODE-MAP.md.
// Define the values/function first. The console.log lines call or inspect them.

async function getLesson() {
  const title = await Promise.resolve("JavaScript");
  return title;
}
console.log(await getLesson());
