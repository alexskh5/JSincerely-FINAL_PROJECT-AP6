// Final-project pattern lessons, examples, analogies and behavioral checks.
export const PATTERN_LESSONS = [
  {
    "id": "factory",
    "title": "Simple Factory",
    "group": "Patterns",
    "icon": "⚒",
    "minutes": 35,
    "summary": "Create different objects through one reusable creation function.",
    "simpleDefinition": "A factory is a function that creates and returns objects for you.",
    "explain": "A Simple Factory centralizes object creation. The caller supplies a kind and the factory selects the creation rules. Each call can return a fresh object. This reduces duplicated setup when several parts of a program create the same kinds of records. A Simple Factory is different from the inheritance-based Factory Method pattern.",
    "analogies": [
      {
        "title": "A drink counter",
        "story": "You order tea or coffee at one counter rather than entering different kitchens.",
        "connection": "The kind argument selects which object the factory creates."
      },
      {
        "title": "A school registration desk",
        "story": "One desk prepares either a visitor pass or a student record according to the request.",
        "connection": "Our learner factory creates guest or registered profiles using shared initialization rules."
      },
      {
        "title": "A custom notebook shop",
        "story": "You choose a notebook style and title; the shop returns a newly prepared notebook.",
        "connection": "A factory takes inputs and returns a fresh object. Creating two objects does not make them the same reference."
      }
    ],
    "example": "function createLesson(kind, title) {\n  if (kind === \"reading\") return { kind, title, minutes: 10 };\n  if (kind === \"practice\") return { kind, title, minutes: 20 };\n  throw new Error(\"Unknown lesson kind\");\n}\nconst reading = createLesson(\"reading\", \"Variables\");\nconst practice = createLesson(\"practice\", \"Arrays\");\nconsole.log(reading, practice);",
    "tip": "Use a factory when creation rules are repeated or vary by kind. Handle unsupported kinds explicitly.",
    "task": "Write createLesson(kind, title). Return { kind, title, minutes: 10 } for reading or { kind, title, minutes: 20 } for practice. Throw an error for any other kind. Every call must return a fresh object.",
    "starter": "// One creation function, two kinds of lesson.\n",
    "solution": "function createLesson(kind, title) {\n  if (kind === \"reading\") return { kind, title, minutes: 10 };\n  if (kind === \"practice\") return { kind, title, minutes: 20 };\n  throw new Error(\"Unknown lesson kind\");\n}\nconst reading = createLesson(\"reading\", \"Variables\");\nconst practice = createLesson(\"practice\", \"Arrays\");\nconsole.log(reading, practice);",
    "check": "const a = createLesson(\"reading\", \"Variables\"); const b = createLesson(\"practice\", \"Arrays\"); assert(a.kind === \"reading\" && a.title === \"Variables\" && a.minutes === 10, \"Check reading lesson fields\"); assert(b.kind === \"practice\" && b.title === \"Arrays\" && b.minutes === 20, \"Check practice lesson fields\"); assert(a !== createLesson(\"reading\", \"Variables\"), \"Return a new object per call\"); let rejected = false; try { createLesson(\"unknown\", \"Test\"); } catch { rejected = true; } assert(rejected, \"Reject unsupported lesson kinds\");"
  },
  {
    "id": "singleton",
    "title": "Singleton Pattern",
    "group": "Patterns",
    "icon": "◎",
    "minutes": 35,
    "summary": "Share one instance through a controlled access function.",
    "simpleDefinition": "A Singleton provides one shared instance every time you ask for it.",
    "explain": "The Singleton pattern controls creation so repeated access returns the same object. Keep the instance private and expose an accessor that creates it only when needed. This is useful for a shared service, but shared mutable state can make testing harder. Here the guarantee applies to this module or closure context, not every browser tab, worker, or device.",
    "analogies": [
      {
        "title": "One classroom noticeboard",
        "story": "Everyone reads and updates the same noticeboard instead of receiving a separate board.",
        "connection": "Repeated accessor calls return the same object reference, so changes are shared."
      },
      {
        "title": "A shared reception desk",
        "story": "Different departments contact the same reception desk for a central service.",
        "connection": "Account storage and appearance preferences use the same storage-service instance in this app."
      },
      {
        "title": "A room key kept at reception",
        "story": "Reception prepares one shared key record when first requested and returns that record on later requests.",
        "connection": "Lazy initialization creates the instance once; the private binding prevents ordinary callers from replacing it."
      }
    ],
    "example": "const getNotebook = (function () {\n  let instance;\n  return function () {\n    if (!instance) instance = { notes: [] };\n    return instance;\n  };\n})();\nconst first = getNotebook();\nconst second = getNotebook();\nfirst.notes.push(\"Keep practicing\");\nconsole.log(first === second, second.notes);",
    "tip": "Returning objects with equal contents is not enough. Check strict reference equality with ===. A factory normally creates fresh objects; a Singleton reuses one.",
    "task": "Create getNotebook using a private closure. Each call must return the same object with a notes array. A note added through one reference must be visible through another.",
    "starter": "// Keep instance private and return an accessor.\n",
    "solution": "const getNotebook = (function () {\n  let instance;\n  return function () {\n    if (!instance) instance = { notes: [] };\n    return instance;\n  };\n})();\nconst first = getNotebook();\nconst second = getNotebook();\nfirst.notes.push(\"Keep practicing\");\nconsole.log(first === second, second.notes);",
    "check": "const a = getNotebook(); const b = getNotebook(); assert(a === b, \"Both calls must return the identical object\"); assert(Array.isArray(a.notes), \"The shared object needs a notes array\"); const marker = \"shared-check-\" + a.notes.length; a.notes.push(marker); assert(b.notes.includes(marker), \"Changes must be visible through both references\");"
  }
];
