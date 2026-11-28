// Lesson content: definition → explanation → analogies → code → challenge.
export const FOUNDATION_LESSONS = [
  {
    "id": "variables",
    "title": "Variables",
    "group": "Foundations",
    "icon": "x =",
    "minutes": 20,
    "summary": "Give your ideas a name. Store values with let, const, and var.",
    "explain": "A variable is a labeled box for a value. Use const when you will not reassign that box. Use let when the value will change. The older var is function-scoped, while let and const are block-scoped. Prefer const and let in new code.",
    "simpleDefinition": "A variable is a name you use to store a value and refer to it later.",
    "analogies": [
      {
        "title": "A labeled jar",
        "story": "You label a jar “savings” so you know where your saved money goes. The amount inside can change.",
        "connection": "The label is the variable name, and the amount is its value. Use let when you plan to replace the value."
      },
      {
        "title": "A game scoreboard",
        "story": "A scoreboard has a spot labeled “score.” Each point updates the number in that spot.",
        "connection": "let score = 0 stores the starting number; score++ changes it after a point."
      },
      {
        "title": "A printed event date",
        "story": "An event program prints a date that you intend to keep fixed while preparing the schedule.",
        "connection": "const eventDate stores a value you will not reassign. Unlike let, its binding cannot be reassigned later."
      }
    ],
    "example": "const course = \"JavaScript\";\nlet lessonsFinished = 0;\nlessonsFinished = lessonsFinished + 1;\nvar legacyMessage = \"Hello!\";\nconsole.log(course, lessonsFinished);",
    "tip": "const prevents reassignment. It does not freeze the contents of an array or object.",
    "task": "Declare const courseName as \"JavaScript\". Declare let completed as 0, then increase it by 1. Print both values.",
    "starter": "// Name your course and track a small win.\n",
    "solution": "const courseName = \"JavaScript\";\nlet completed = 0;\ncompleted++;\nconsole.log(courseName, completed);",
    "check": "assert(courseName === \"JavaScript\", \"courseName should be JavaScript\"); assert(completed === 1, \"completed should be 1\");",
    "syntax": [
      "\\bconst\\s+courseName",
      "\\blet\\s+completed"
    ]
  },
  {
    "id": "data-types",
    "title": "Data types",
    "group": "Foundations",
    "icon": "Aa",
    "minutes": 25,
    "summary": "Meet strings, numbers, booleans, and the rest of JavaScript’s value family.",
    "explain": "JavaScript has seven primitive data types: string, number, boolean, undefined, null, bigint, and symbol. Objects are the non-primitive type; arrays and functions are special objects. typeof helps inspect values, but typeof null returns \"object\" because of a historical quirk. Use value === null to check null.",
    "simpleDefinition": "A data type tells you what kind of value you have, such as text, a number, or true or false.",
    "analogies": [
      {
        "title": "A school registration form",
        "story": "A form asks for your name, your age, and whether you have submitted a requirement. These answers have different meanings.",
        "connection": "A name can be a string, age a number, and the submitted flag a boolean."
      },
      {
        "title": "Money versus a price tag",
        "story": "You can add actual amounts of money. Writing “10” and “5” beside each other on a sign instead makes the text “105.”",
        "connection": "Numbers 10 + 5 give 15; strings \"10\" + \"5\" give \"105\". The value type changes what + does."
      },
      {
        "title": "An unanswered question versus “none”",
        "story": "A form field nobody has filled in differs from a field deliberately marked “no assigned adviser.”",
        "connection": "undefined can mean a value has not been assigned; null can represent an intentionally absent adviser."
      }
    ],
    "example": "const name = \"Alex\"; // string\nconst score = 10; // number\nconst ready = true; // boolean\nlet nextLesson; // undefined\nconst mentor = null; // intentional absence\nconst big = 9007199254740993n; // bigint\nconst uniqueId = Symbol(\"learner\"); // symbol\nconsole.log(typeof score, typeof ready);",
    "tip": "\"10\" is a string; 10 is a number. They can look alike on screen but behave differently in calculations.",
    "task": "Create learnerName (a string), score (the number 10), isReady (true), and missing (null). Log typeof for the first three.",
    "starter": "// Four values, four meanings.\n",
    "solution": "const learnerName = \"Alex\";\nconst score = 10;\nconst isReady = true;\nconst missing = null;\nconsole.log(typeof learnerName, typeof score, typeof isReady);",
    "check": "assert(typeof learnerName === \"string\", \"learnerName must be a string\"); assert(score === 10, \"score must be the number 10\"); assert(isReady === true, \"isReady should be true\"); assert(missing === null, \"missing should be null\");"
  },
  {
    "id": "objects",
    "title": "Objects",
    "group": "Foundations",
    "icon": "{ }",
    "minutes": 25,
    "summary": "Keep related information together with properties and values.",
    "explain": "An object groups related values into named properties. A learner can have a name, a score, and preferences in one object. Read a property with dot notation or brackets. Properties can contain other objects, arrays, or functions.",
    "simpleDefinition": "An object keeps related information together using named properties.",
    "analogies": [
      {
        "title": "A student ID record",
        "story": "One student record holds a name, a student number, and a course. Each field has its own label.",
        "connection": "A learner object can store name, studentNumber, and course as properties."
      },
      {
        "title": "A contact in your phone",
        "story": "A single contact groups a person’s name, phone number, and email address.",
        "connection": "contact.email reads one named property without having to manage three unrelated variables."
      },
      {
        "title": "A product listing",
        "story": "A store groups a product’s title, price, and stock count into one listing.",
        "connection": "A product object holds these properties together, and product.stock can change when an item sells."
      }
    ],
    "example": "const learner = {\n  name: \"Alex\",\n  points: 20,\n  preferences: { theme: \"light\" }\n};\nlearner.points += 10;\nconsole.log(learner.name, learner[\"points\"]);",
    "tip": "Objects use keys to name values. Arrays use numeric positions to order values.",
    "task": "Create a learner object with name \"Alex\" and points 20. Increase its points to 30, then print learner.name and learner.points.",
    "starter": "// Build your learner profile.\n",
    "solution": "const learner = { name: \"Alex\", points: 20 };\nlearner.points += 10;\nconsole.log(learner.name, learner.points);",
    "check": "assert(learner.name === \"Alex\", \"learner.name should be Alex\"); assert(learner.points === 30, \"learner.points should be 30\");"
  },
  {
    "id": "arrays",
    "title": "Arrays & array patterns",
    "group": "Foundations",
    "icon": "[ ]",
    "minutes": 30,
    "summary": "Work with ordered lists, mixed values, nested arrays, and arrays of objects.",
    "explain": "An array is an ordered list starting at index 0. JavaScript does not define separate array types for each element type. Common patterns are homogeneous arrays (similar values), mixed arrays (different types), multidimensional arrays (arrays inside arrays), and arrays of objects. Use push to add, map to transform, and filter to select.",
    "simpleDefinition": "An array is an ordered list of values that you access using positions starting at zero.",
    "analogies": [
      {
        "title": "A music playlist",
        "story": "A playlist keeps songs in an order. You can add a song at the end or select one by its position.",
        "connection": "A songs array preserves that order; songs[0] is the first song, and push adds another."
      },
      {
        "title": "Seats arranged in rows",
        "story": "A classroom seating chart groups seats into rows, and each row has its own positions.",
        "connection": "A nested array models rows and seats. seats[1][0] selects the first seat in the second row."
      },
      {
        "title": "A shopping list with details",
        "story": "Your shopping list can contain several products, each with a name and a quantity.",
        "connection": "An array of objects keeps the products ordered while each object holds that product’s named details."
      }
    ],
    "example": "const topics = [\"Variables\", \"Objects\"]; // homogeneous\nconst mixed = [\"Alex\", 20, true]; // mixed\nconst grid = [[1, 2], [3, 4]]; // multidimensional\nconst learners = [{ name: \"Alex\" }, { name: \"Sam\" }];\ntopics.push(\"Arrays\");\nconsole.log(topics[0], grid[1][0], learners[0].name);",
    "tip": "Use Array.isArray(value) to check an array. typeof anArray returns \"object\".",
    "task": "Create topics as [\"Variables\", \"Objects\"], then push \"Arrays\". Create mixed as [\"Alex\", 20, true], grid as [[1, 2], [3, 4]], and learners as [{ name: \"Alex\" }].",
    "starter": "// Try four useful array patterns.\n",
    "solution": "const topics = [\"Variables\", \"Objects\"];\ntopics.push(\"Arrays\");\nconst mixed = [\"Alex\", 20, true];\nconst grid = [[1, 2], [3, 4]];\nconst learners = [{ name: \"Alex\" }];\nconsole.log(topics, mixed, grid[1][0], learners[0].name);",
    "check": "assert(Array.isArray(topics) && topics.join(\",\") === \"Variables,Objects,Arrays\", \"Add Arrays to topics\"); assert(mixed[0] === \"Alex\" && mixed[1] === 20 && mixed[2] === true, \"Check mixed values\"); assert(grid[0][1] === 2 && grid[1][0] === 3, \"Check the nested grid\"); assert(learners[0].name === \"Alex\", \"Create an array of learner objects\");"
  }
];
