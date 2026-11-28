// Singleton Pattern reference example
const getNotebook = (function () {
  let instance;
  return function () {
    if (!instance) instance = { notes: [] };
    return instance;
  };
})();
const first = getNotebook();
const second = getNotebook();
first.notes.push("Keep practicing");
console.log(first === second, second.notes);
