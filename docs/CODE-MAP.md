See [FINAL-REQUIREMENTS.md](FINAL-REQUIREMENTS.md) for the six final requirements, including applied Factory and Singleton.

# Source-code map

Use this as a source navigation guide. The `examples/` files are short learning references; the `src/` files below are the actual application implementation.

## Landing-page pattern demonstration

`src/features/pattern-preview.js` calls the actual learner factory and Singleton accessor, compares the returned references, and updates the landing-page code panel. `src/pages/dashboard.js` displays the featured Factory and Singleton links. The preview does not award lesson completion or save accounts.

## Appearance and navigation

`src/features/appearance.js` controls dark/light mode, the desktop icon rail, and the mobile navigation drawer. `src/main.js` calls `initializeAppearance()` on startup. The theme uses shared color roles in `assets/css/base.css`; saved appearance preferences are separate from learner progress. The dashboard layout lives in `src/pages/dashboard.js` and `assets/css/dashboard.css`.

## Lesson explanations and analogies

Every lesson in `src/data/foundations.js` and `src/data/functions.js` includes its original explanation, a `simpleDefinition`, and three `analogies`. Each analogy has a title, an everyday story, and a connection to JavaScript. `src/components/lesson-explanations.js` renders these learning aids, and `src/pages/lesson.js` calls it for the selected lesson.

## Variables, data types, objects, and arrays

| Topic | Small reference | Actual website code |
|---|---|---|
| Variables: const, let, var | `examples/01-variables.js` | `src/state/store.js`: const STORAGE and let accounts/activeEmail/guest. `var` is taught and executed in the variables lesson; application code prefers const/let. |
| Data types | `examples/02-data-types.js` | `src/state/store.js`: string storage keys, null active login, boolean isMember(). `src/features/progress.js`: numeric counts. The foundations lesson demonstrates all seven primitive types, including bigint and symbol. |
| Objects and properties | `examples/03-objects.js` | `src/models/learner.js`: learner fields; `src/state/store.js`: storage object; `src/data/`: lesson objects. |
| Homogeneous array | `examples/04-arrays.js` | `src/models/learner.js`: path is an array of lesson ID strings. |
| Array of objects | `examples/04-arrays.js` | `src/data/lessons.js`: LESSONS; `src/state/store.js`: accounts. |
| Multidimensional array | `examples/04-arrays.js` | `src/features/progress.js`: curriculumTree is an array containing arrays of lesson IDs. |
| Mixed-value array | `examples/04-arrays.js` | `src/data/foundations.js`: arrays lesson example and coding challenge. |

An array is an object in JavaScript; these are common usage patterns, not separate built-in array types. The mixed array, bigint, and symbol examples are teaching content, not invented application features.

## All 14 function types

| # | Type | Real definition | Where/how it is called |
|---|---|---|---|
| 1 | Declaration | `src/state/store.js` → readStore | Same file: readStore(...) loads accounts, login, and guest progress. |
| 2 | Expression | `src/components/templates.js` → const lessonCard = function | The catalog passes lessonCard into map; map calls it for each lesson. |
| 3 | Arrow | `src/state/store.js` → profile / isMember | Pages call profile() and isMember() to show the right learner's information. |
| 4 | Anonymous | `src/main.js` → function () passed to addEventListener | The browser invokes the unnamed handler when the URL hash changes. |
| 5 | Callback | `src/main.js` → same event handler; route passed to initializeAccounts | Browser navigation invokes the event callback; account handlers call onAccountChange(). |
| 6 | Higher-order | `src/features/progress.js` → selectLessons(predicate) | `src/pages/catalog.js`: selectLessons(matchesSelection). |
| 7 | Default parameter | `src/utils/notifications.js` → toast(message = ...) | Features call toast(message). Omitting the argument uses its default. |
| 8 | Rest parameter | `src/features/progress.js` → sumMinutes(...minutes) | scheduleText() and dashboard call sumMinutes(...durations). |
| 9 | IIFE | `src/main.js` → (function initialize() { ... })() | Final () immediately invokes initialization when this module loads. |
| 10 | Generator | `src/features/progress.js` → function* nextLessons() | nextLesson() calls nextLessons().next(); dashboard uses [...nextLessons()]. |
| 11 | Async | `src/features/playground.js` → async runExercise | `src/pages/lesson.js`: Run/Check buttons call runExercise(lesson, false/true). |
| 12 | Object method | `src/state/store.js` → storage.save | Account, path and playground code call storage.save() after changes. |
| 13 | Constructor | `src/models/learner.js` → function Learner | `src/patterns/learner-factory.js`: new Learner(...). |
| 14 | Recursive | `src/features/progress.js` → countTopics | Dashboard calls countTopics(curriculumTree); countTopics calls itself for each child. |

The numbered reference files under `examples/functions/` follow this exact order.

## A definition is different from a call

```js
// DEFINITION: declares the reusable action. It does not run the body yet.
function greet(name) {
  return 'Hello, ' + name;
}

// CALL: parentheses run the function and provide an argument.
const message = greet('Alex');
console.log(message);
```

In `src/router.js`, the `pages` object stores function references such as `renderHome`. The statement `pages[selected]()` calls the selected function.

In `src/pages/catalog.js`, `selectLessons(matchesSelection)` passes a function reference. Inside `selectLessons`, `filter(predicate)` calls that function for each lesson. This is the relationship between a higher-order function and a callback.

In `src/pages/lesson.js`, `onclick = () => runExercise(lesson, true)` sets a callback. The browser calls the callback on a click, and the callback then calls runExercise.

Function categories can overlap. The unnamed event handler in main.js is both anonymous and a callback. A function expression can also be anonymous. Explain syntax and usage separately.

## Run the small examples

With Node.js available, use one of these from the project folder:

```sh
node examples/01-variables.js
node examples/functions/01-declaration.js
node examples/run-all.js
```

These examples print to the terminal. The website's coding playground remains available for interactive practice. No example files are needed for the website to start.
