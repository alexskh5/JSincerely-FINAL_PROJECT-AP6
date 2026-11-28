// Simple Factory reference example
function createLesson(kind, title) {
  if (kind === "reading") return { kind, title, minutes: 10 };
  if (kind === "practice") return { kind, title, minutes: 20 };
  throw new Error("Unknown lesson kind");
}
const reading = createLesson("reading", "Variables");
const practice = createLesson("practice", "Arrays");
console.log(reading, practice);
