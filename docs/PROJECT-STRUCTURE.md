# Where everything lives

```text
AP6_Act1_DelaPena/
├── index.html                 Shared HTML layout; loads src/main.js
├── README.md                  Start here: setup and project overview
├── START.command              Mac shortcut to start the local website
├── package.json               Optional start, test, and examples commands
├── .editorconfig              Consistent indentation and line endings
├── .gitignore                 Keeps local clutter out of version control
├── assets/
│   └── css/
│       ├── main.css           Imports the stylesheets in order
│       ├── base.css           Colors, fonts, defaults
│       ├── layout.css         Sidebar and header
│       ├── dashboard.css      Shared cards, panels and content patterns
│       ├── landing.css        Landing hero, live code showcase, featured patterns
│       ├── catalog.css        Search and filters
│       ├── lesson.css         Reading area and editor
│       ├── learning-path.css  Path checkboxes and reordering
│       ├── rewards.css        Medal and upcoming chapter previews
│       ├── footer.css        Footer
│       ├── accounts.css      Account dialog and notifications
│       └── responsive.css    Small-screen adjustments
├── src/
│   ├── main.js                Starts the app once (IIFE)
│   ├── router.js              Chooses and calls the current page renderer
│   ├── components/
│   │   ├── templates.js       Reusable lesson cards and page introductions
│   │   └── lesson-explanations.js  Simple definitions and analogy cards
│   ├── data/
│   │   ├── lessons.js         Combines all lesson content
│   │   ├── foundations.js     Variables, data types, objects, arrays
│   │   ├── functions.js       All 14 function lessons
│   │   └── patterns.js        Simple Factory and Singleton lessons
│   ├── models/
│   │   └── learner.js         Learner constructor and its initial properties
│   ├── patterns/             Applied learner factory and storage singleton
│   ├── state/
│   │   └── store.js           Profiles, current login, browser persistence
│   ├── features/
│   │   ├── accounts.js        Register, log in, log out, account form events
│   │   ├── appearance.js      Theme, collapsible sidebar, mobile drawer
│   │   ├── pattern-preview.js Live Factory/Singleton comparison
│   │   ├── progress.js        Completion, durations, lesson selection
│   │   └── playground.js      Run/check code and manage the worker
│   ├── pages/
│   │   ├── dashboard.js       Home page
│   │   ├── catalog.js         Lesson search and browsing
│   │   ├── lesson.js          Lesson explanation, example and coding editor
│   │   ├── learning-path.js   Custom path selection and order
│   │   └── rewards.js         Completion medal and future chapter previews
│   ├── utils/
│   │   ├── html.js            Escapes text before putting it into HTML
│   │   └── notifications.js   Reusable toast notification
│   └── workers/
│       └── code-runner.js     Executes learner JavaScript outside the page
├── examples/
│   ├── 01-variables.js
│   ├── 02-data-types.js
│   ├── 03-objects.js
│   ├── 04-arrays.js
│   ├── functions/             14 numbered examples, one per function type
│   └── run-all.js             Runs every reference example
├── docs/
│   ├── PROJECT-STRUCTURE.md   This folder guide
│   ├── CODE-MAP.md            Requirements → real code → function calls
│   └── DEMO-GUIDE.md          Existing recording notes, updated for these paths
└── tests/
    └── verify.mjs             Checks modules, exercises and application behavior
```

## How the parts connect

1. `index.html` loads `src/main.js` as a JavaScript module.
2. `main.js` connects the account form events and calls `route()`.
3. `router.js` selects a function from `src/pages/` and calls it.
4. Pages read shared learner state and use feature functions to produce behavior.
5. Lesson content comes from `src/data/`; shared HTML fragments come from `src/components/`.
6. The lesson page calls `runExercise()`; it starts the worker and awaits its result.
7. Passing a challenge updates the current learner, then `storage.save()` persists the change.

The application uses explicit imports/exports rather than sharing variables through many global script tags. There are no framework or build dependencies.

## Which files should I edit?

- Change explanations, simple definitions, analogies, or challenges: `src/data/foundations.js` or `src/data/functions.js`.
- Each lesson has `simpleDefinition` plus three `analogies`, with `title`, `story`, and `connection` fields.
- Change the learning-aid layout: `src/components/lesson-explanations.js`.
- Change a page layout: its file under `src/pages/`.
- Change dark/light colors: `assets/css/base.css`.
- Change theme switching or sidebar behavior: `src/features/appearance.js`.
- Change registration behavior: `src/features/accounts.js`.
- Change progress calculations: `src/features/progress.js`.
- Find a small concept to study: `examples/`.
- Find that concept used by the real website: `docs/CODE-MAP.md`.

`examples/` is a reference collection. It is not loaded by the website, and changing an example does not change the application. `src/` contains the real working code.
