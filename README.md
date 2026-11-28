<div align="center">

# JSincerely

### JavaScript, sincerely for you.

Learn the idea. Recognize it in everyday life. Make it work in code.

**20 interactive lessons · 60 real-world analogies · 14 function categories · 2 applied design patterns**

[Explore the source](https://github.com/alexskh5/JSincerely) · [Requirements & evidence](docs/FINAL-REQUIREMENTS.md) · [Setup & submission](docs/GITHUB-SUBMISSION.md)

</div>

![JSincerely landing page with featured design patterns and a live code comparison](assets/images/overview.png)

## About the project

JSincerely is an AP6 final-project website for learning JavaScript fundamentals and design patterns. Every lesson combines a simple definition, a detailed explanation, three everyday analogies, sample code, and a coding challenge. The learner writes and runs JavaScript in the browser instead of only answering multiple-choice questions.

The application is built with **HTML, CSS, and vanilla JavaScript ES modules**. There are no project dependencies, database credentials, or build steps. It can run locally or as a static GitHub Pages site.

## Quick start

### Option A — VS Code Live Server

Open the project folder, right-click `index.html`, and choose **Open with Live Server**.

### Option B — Local server

With Python 3 available, run this from the project root:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open **http://127.0.0.1:4173**. Keep the terminal running. On macOS, `START.command` starts the same server. If Node.js/npm is installed, `npm start` is another shortcut to this Python command.

Use an HTTP server rather than opening `index.html` through `file://`; ES modules and the code worker require it. Use the same address and browser to return to saved local progress.

## What learners can do

- Start as a guest or create a local personal profile.
- Browse and search Foundations, Functions, and Patterns lessons.
- Run code, inspect console output, and check challenge results.
- Save drafts and progress in the current browser.
- Choose and reorder a personal learning route.
- See completion, study estimates, and a medal after all 20 challenges pass.
- Switch light/dark themes and collapse the navigation.
- Try the landing-page Factory/Singleton comparison and open either lesson directly.

The landing comparison executes the **actual application pattern implementations**. It does not create saved accounts, write data, or award challenge completion.

## Required topics and implementation evidence

| Required topic | Where it is taught | Where the website applies it |
| --- | --- | --- |
| Arrays | Arrays & array patterns | `src/data/lessons.js`: lesson collection; `src/pages/catalog.js`: filter/map; custom paths store lesson IDs |
| Objects | Objects | `src/models/learner.js`: profiles with named properties, progress dictionaries, drafts, and paths |
| Functions | All 14 function-category lessons | Startup, routing, UI rendering, filtering, estimates, async code execution, and persistence |
| Factory | Simple Factory | `src/patterns/learner-factory.js`: centralizes guest/registered profile creation |
| JavaScript basics / variables | Variables and Data types | `const` bindings and `let` state in the catalog, account state, and progress calculations |
| Singleton Pattern | Singleton Pattern | `src/patterns/storage-singleton.js`: shared service used by account state and appearance preferences |

[Detailed requirement evidence and reviewer walkthrough](docs/FINAL-REQUIREMENTS.md) · [Definitions and call sites](docs/CODE-MAP.md)

### Factory and Singleton are different on purpose

`createLearner(kind, details)` is a **Simple Factory**: it selects creation rules, validates required details, and returns a fresh learner. It is not the inheritance-based GoF Factory Method pattern.

`getStorageService()` is a **Singleton accessor**: it lazily creates one service in a private module binding and returns that same reference on later calls. Account persistence and appearance preferences use this shared service. The guarantee is per JavaScript module context, not across tabs, workers, or devices.

## Curriculum

| Group | Lessons |
| --- | --- |
| Foundations | Variables; Data types; Objects; Arrays & array patterns |
| Functions | Declaration; Expression; Arrow; Anonymous; Callback; Higher-order; Default parameter; Rest parameter; IIFE; Generator; Async; Object method; Constructor; Recursive |
| Patterns | Simple Factory; Singleton Pattern |

Function categories can overlap. An anonymous function can also be a callback and a function expression. Mixed, homogeneous, multidimensional, and object arrays are common usage patterns, not four distinct built-in array types.

## Project structure

```text
index.html                  Shared shell and module entry point
assets/css/                 Theme, responsive layout, landing page and lesson styles
assets/images/              Repository preview image
src/main.js                 Application initialization
src/router.js               Hash navigation and renderer calls
src/data/                   Lessons, examples, solutions and challenge checks
src/models/                 Learner constructor
src/patterns/               Applied Simple Factory and Singleton
src/state/                  Current learner and persistence adapter
src/features/               Accounts, appearance, progress, playground and pattern preview
src/pages/                  Screen renderers
src/components/             Shared UI templates and learning aids
src/utils/                  Escaping and notifications
src/workers/                Student-code worker
examples/                   Standalone teaching examples
tests/                      Verification suite
docs/                       Architecture, requirement evidence and submission guide
.github/workflows/          Automated project checks
.nojekyll                   Static GitHub Pages compatibility
```

[Full folder guide](docs/PROJECT-STRUCTURE.md)

## Verification

Requires Node.js **20 or later** and npm; no `npm install` is needed.

```sh
npm test
npm run examples
```

The verification suite checks:

- JavaScript syntax, relative imports, HTML entry point, and stylesheet paths.
- All 20 challenge solutions and rejection of empty submissions.
- Three distinct analogies and a simple definition for every lesson.
- Factory object independence, valid creation, and invalid requests.
- Singleton reference identity, shared data, and malformed-JSON fallback.
- Live landing previews, direct pattern links, and unchanged learning progress.
- Completion counts, duration estimates, recursive counts, generators, and the `constructor` property-key regression.
- Page rendering, escaped learner names, medal unlocking, registration/login, and guest progress transfer.
- Appearance preference persistence, desktop collapse, mobile drawer, and Escape handling.
- Migration of previous learner paths to include the two pattern lessons.

`npm run examples` executes the standalone reference examples, including both patterns. GitHub Actions runs both commands on pushes and pull requests. A successful local run is not a claim that a GitHub workflow has already run.

The automated UI checks use lightweight DOM fixtures. Browser checks should also verify the landing preview, lesson links, challenge execution, mobile layout, and both themes. These tests support correctness; they are not an exhaustive security audit or a guarantee of a particular grade.

## Storage and limitations

- **Local classroom prototype:** email-and-birthday login is not secure production authentication. Use fictional details for demonstrations.
- **Browser-local data:** profiles are stored unencrypted in localStorage. Users can inspect or change them, including progress. Different browser origins do not share them, and clearing site data removes them.
- **Learning code runner:** a Web Worker keeps student loops off the UI thread and is terminated after three seconds. It is not a hardened sandbox for hostile code and has no page DOM. Run only learning code you understand.
- **Practice checks:** checks validate expected behavior and selected syntax, but cannot provide tamper-proof assessment.
- **No backend:** no cloud sync, email verification, account recovery, or database is included.
- **Fonts:** Google Fonts is optional; fallback fonts work when it is unavailable.

Existing profiles retain their previous work. The two design-pattern lessons are appended to older paths, and completion now requires all 20 lessons. The legacy `scriptly-v1` storage prefix intentionally remains unchanged to preserve existing profiles.

## GitHub submission and hosting

Repository: **https://github.com/alexskh5/JSincerely**

Follow [the repository-specific upload guide](docs/GITHUB-SUBMISSION.md). For GitHub Pages, publish from the `main` branch and repository root. The site uses relative assets and hash routes to support a repository subpath.

After deployment, copy the live URL shown in Settings → Pages, test it in a fresh browser session, and submit the repository link required by your professor. A repository URL and a live website URL serve different purposes. This README does not claim the site is already deployed.

## Credits and academic context

Created for the AP6 final-project requirements. GitHub's homepage informed the use of a large headline, dark surfaces, and a code-focused showcase; JSincerely uses its own copy, application layout, and teaching content. No GitHub logos or proprietary artwork are bundled.

Follow your course's rules for AI-assisted work and disclose assistance where required. This repository provides ordinary source code, reproducible checks, and implementation evidence—not special instructions intended to influence an evaluator.
