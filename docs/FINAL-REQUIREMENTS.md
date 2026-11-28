# Final project: requirement evidence

This document describes working behavior and evidence, not instructions to an evaluator. The six supplied requirements are covered below. Any additional grading rubric still needs to be checked separately.

| Requirement | Definition / source | Call site and observable feature | Verification |
| --- | --- | --- | --- |
| Arrays | `src/data/lessons.js` exports an array of lesson objects | `src/pages/catalog.js` filters and maps it to cards; `src/pages/learning-path.js` reorders IDs | Browse/filter topics; reorder path; tests check counts and rendering |
| Objects | `src/models/learner.js` initializes named properties | Registration produces a learner with progress, drafts and path | Register a fictional user; verify saved state and guest transfer |
| Functions | `src/main.js`, `src/features/progress.js`, `src/components/templates.js`, `src/features/playground.js` | Startup, callbacks, rendering, duration calculations, async challenges | All 14 function lessons and behavioral exercise checks; see CODE-MAP.md |
| Factory | `src/patterns/learner-factory.js`: createLearner(kind, details) | `src/state/store.js` requests guests; `src/features/accounts.js` requests registered learners | Independent objects/progress; valid registered details; invalid kind and incomplete details throw |
| Variables | `src/pages/catalog.js`: let filter/search and const app; `src/state/store.js`: activeEmail | Typing search, selecting filters and signing in update state | Catalog and account checks; variable/data-type exercises |
| Singleton | `src/patterns/storage-singleton.js`: getStorageService() | Both `src/state/store.js` and `src/features/appearance.js` use it | Repeated calls are ===; shared writes can be read; malformed JSON falls back |

## Pattern distinction

A **Simple Factory** centralizes conditional construction and returns a new learner for each request. It delegates initialization to the existing Learner constructor. It rejects unsupported kinds rather than silently creating invalid profiles.

The **Singleton** keeps its instance in a private module binding. The accessor creates one frozen service interface lazily and returns it on later calls. Service methods read and write JSON to browser storage; freezing the interface does not freeze browser data. Its guarantee is limited to the current module context. Shared mutable state has tradeoffs; it is used for a small common persistence service rather than claiming all domain objects should be global.

## Suggested reviewer walkthrough

1. Launch with Live Server or npm start. On the landing page, switch the live preview between Factory (false) and Singleton (true); the lesson links lead to each topic. Browse all 20 lessons, including the Patterns filter.
2. Open Simple Factory. Read the definition, three analogies and example. Complete its challenge: both kinds work, unknown kinds throw, repeated calls return fresh objects.
3. Open Singleton. Complete its challenge: two calls return the same reference and share notes.
4. Register with fictional details to exercise the application's learner factory. Guest work transfers.
5. Switch theme and complete another challenge, then reload. Appearance and learner state both persist through the shared Singleton storage service.
6. Reorder a learning path, search the catalog and confirm progress reflects actual completed challenges.
7. Inspect the six requirement sources and run npm test and npm run examples.

## Honest limits

The local profile login is a demonstration, the code runner is not a security sandbox, and progress can be changed through browser tools. There is no claim of production security, independent skill certification or guaranteed grading. Formal requirements supplied so far do not specify a database; adding one is unnecessary for this implementation.
