// Lesson content: definition → explanation → analogies → code → challenge.
export const FUNCTION_LESSONS = [
  {
    "id": "declaration",
    "title": "Function declaration",
    "group": "Functions",
    "icon": "ƒ",
    "minutes": 20,
    "summary": "Name a reusable action with the function keyword.",
    "explain": "A function declaration defines a named action. Parameters are the inputs; return sends a result back. Declarations are hoisted, so you can call one earlier in its scope than where it is written.",
    "simpleDefinition": "A function declaration names a reusable set of instructions that runs when you call it.",
    "analogies": [
      {
        "title": "A named recipe",
        "story": "A cookbook has a recipe called “make pancakes.” Reading the title does not cook anything; following the recipe does.",
        "connection": "function makePancakes() defines the instructions. makePancakes() calls them."
      },
      {
        "title": "A classroom greeting routine",
        "story": "A teacher uses the same greeting pattern for different students, changing only the student’s name.",
        "connection": "A name parameter lets greet(\"Alex\") and greet(\"Sam\") reuse the same function body."
      },
      {
        "title": "A calculator’s add command",
        "story": "A calculator accepts two numbers and gives you their sum instead of making you repeat the addition steps yourself.",
        "connection": "function add(a, b) declares the operation; return a + b sends the result back to the caller."
      }
    ],
    "example": "function greet(name) {\n  return \"Hello, \" + name + \"!\";\n}\nconsole.log(greet(\"Alex\"));",
    "tip": "Returning a value and printing a value are different. return lets other code use the result.",
    "task": "Declare a function named greet that takes name and returns \"Hello, \" followed by the name and \"!\".",
    "starter": "// Define greet, then call it.\n",
    "solution": "function greet(name) {\n  return \"Hello, \" + name + \"!\";\n}\nconsole.log(greet(\"Alex\"));",
    "check": "assert(greet(\"Alex\") === \"Hello, Alex!\" && greet(\"Sam\") === \"Hello, Sam!\", \"Return a greeting for any name\");",
    "syntax": [
      "function\\s+greet\\s*\\("
    ]
  },
  {
    "id": "expression",
    "title": "Function expression",
    "group": "Functions",
    "icon": "f =",
    "minutes": 20,
    "summary": "Store a function in a variable and use it as a value.",
    "explain": "A function expression creates a function as part of an expression, such as assigning it to a variable. Unlike declarations, a const function expression cannot be called before its assignment runs. Expressions can be named or anonymous.",
    "simpleDefinition": "A function expression creates a function as a value, often storing it in a variable.",
    "analogies": [
      {
        "title": "A recipe placed in a labeled folder",
        "story": "You put a recipe card into a folder labeled “double.” Later, you open that folder and use its instructions.",
        "connection": "const double = function (n) { return n * 2; } stores a function value; double(4) calls it."
      },
      {
        "title": "Assigning someone a task role",
        "story": "You assign a set of instructions to the role “check ticket.” The role now gives you a way to request that task.",
        "connection": "A variable can hold a function just as another variable can hold text or a number."
      },
      {
        "title": "Programming a custom shortcut",
        "story": "You first configure a shortcut with an action, then use that shortcut whenever you need the action.",
        "connection": "The assignment must run before a const function expression can be called. The variable is not ready beforehand."
      }
    ],
    "example": "const double = function (number) {\n  return number * 2;\n};\nconsole.log(double(6));",
    "tip": "A function is a value in JavaScript. You can store it, pass it, or return it.",
    "task": "Create const double using a function expression. It must return its input multiplied by 2.",
    "starter": "// Assign a function to double.\n",
    "solution": "const double = function (number) {\n  return number * 2;\n};\nconsole.log(double(6));",
    "check": "assert(double(6) === 12 && double(-2) === -4, \"double should multiply any number by 2\");",
    "syntax": [
      "\\bconst\\s+double\\s*=\\s*function"
    ]
  },
  {
    "id": "arrow",
    "title": "Arrow function",
    "group": "Functions",
    "icon": "⇒",
    "minutes": 20,
    "summary": "Write a compact function with the arrow syntax.",
    "explain": "Arrow functions use =>. A single expression can be returned without writing return. If you add braces, write return explicitly. Arrows inherit this from their surrounding scope, so use regular methods when you need an object’s own this.",
    "simpleDefinition": "An arrow function is another way to write a function, using => between its inputs and its work.",
    "analogies": [
      {
        "title": "A shortcut on a calculator",
        "story": "A shortcut labeled “square” takes one number and immediately turns it into that number times itself.",
        "connection": "const square = n => n * n is a compact way to express that transformation."
      },
      {
        "title": "A conveyor belt that doubles items",
        "story": "Imagine a station that receives one package and produces twice as many items every time.",
        "connection": "numbers.map(n => n * 2) uses an arrow callback to double each number in an array."
      },
      {
        "title": "A note inside someone else’s notebook",
        "story": "A note written inside your notebook uses the notebook’s existing “owner” label rather than claiming a new owner.",
        "connection": "An arrow inherits this from the surrounding scope. It does not create its own this when called."
      }
    ],
    "example": "const square = number => number * number;\nconsole.log(square(5));",
    "tip": "With braces: n => { return n * n; }. Without braces: n => n * n.",
    "task": "Create an arrow function named square that returns the square of its input.",
    "starter": "// A tiny function with a useful result.\n",
    "solution": "const square = number => number * number;\nconsole.log(square(5));",
    "check": "assert(square(5) === 25 && square(-3) === 9, \"square should multiply the input by itself\");",
    "syntax": [
      "=>"
    ]
  },
  {
    "id": "anonymous",
    "title": "Anonymous function",
    "group": "Functions",
    "icon": "?",
    "minutes": 20,
    "summary": "Use a function without giving the function itself a name.",
    "explain": "An anonymous function has no name after function. It can be stored in a variable or passed directly to another function. These categories overlap: an anonymous function can also be a function expression and a callback.",
    "simpleDefinition": "An anonymous function is a function written without its own declared name.",
    "analogies": [
      {
        "title": "An unsigned instruction card",
        "story": "A card says how to turn a word into uppercase, but it has no title or author name. You can still follow it.",
        "connection": "function (word) { return word.toUpperCase(); } has instructions but no name after function."
      },
      {
        "title": "A nameless recipe in a labeled drawer",
        "story": "A recipe card has no title, but you store it in a drawer labeled “shout” so you can find it.",
        "connection": "const shout = function (word) { ... } uses a variable name, even though the function expression has no declared name."
      },
      {
        "title": "A one-time instruction to a helper",
        "story": "You hand a helper a short instruction directly, without giving that instruction a separate title.",
        "connection": "numbers.map(function (n) { return n * 2; }) passes an anonymous function directly as a callback."
      }
    ],
    "example": "const shout = function (word) {\n  return word.toUpperCase();\n};\nconsole.log(shout(\"hello\"));",
    "tip": "shout is the variable name; function (word) has no declared function name.",
    "task": "Assign an anonymous regular function to shout. Return the input word converted to uppercase.",
    "starter": "// No name between function and its parentheses.\n",
    "solution": "const shout = function (word) {\n  return word.toUpperCase();\n};\nconsole.log(shout(\"hello\"));",
    "check": "assert(shout(\"hello\") === \"HELLO\" && shout(\"Learn\") === \"LEARN\", \"Convert any word to uppercase\");",
    "syntax": [
      "shout\\s*=\\s*function\\s*\\("
    ]
  },
  {
    "id": "callback",
    "title": "Callback function",
    "group": "Functions",
    "icon": "↩",
    "minutes": 25,
    "summary": "Pass a function to another function to run as part of its work.",
    "explain": "A callback is a function passed to another function for that function to call. Array map calls a callback for each element. Callbacks can run immediately or later; being a callback does not automatically make a function asynchronous.",
    "simpleDefinition": "A callback is a function you pass to another function so that function can call it.",
    "analogies": [
      {
        "title": "Instructions left with a delivery service",
        "story": "You leave instructions for what to do when a parcel arrives. The delivery service uses those instructions at the appropriate moment.",
        "connection": "You pass a function reference; the receiving code decides when to invoke it."
      },
      {
        "title": "A task repeated for every student",
        "story": "A teacher asks a helper to perform the same action for every student on a list.",
        "connection": "Array map calls your callback for each item. These callbacks run synchronously; callbacks do not always mean waiting."
      },
      {
        "title": "A doorbell response",
        "story": "You decide what to do when the doorbell rings, then the doorbell system triggers that response on a ring.",
        "connection": "An event listener receives a callback. The browser calls it when the corresponding event happens."
      }
    ],
    "example": "const numbers = [1, 2, 3];\nconst doubled = numbers.map(function (n) {\n  return n * 2;\n});\nconsole.log(doubled);",
    "tip": "Pass the function itself, not the result of calling it, when an API expects a callback.",
    "task": "Create numbers as [1, 2, 3]. Use map with a callback to create doubled as [2, 4, 6].",
    "starter": "const numbers = [1, 2, 3];\n// Pass your callback to map.\n",
    "solution": "const numbers = [1, 2, 3];\nconst doubled = numbers.map(function (n) { return n * 2; });\nconsole.log(doubled);",
    "check": "assert(JSON.stringify(doubled) === \"[2,4,6]\", \"doubled should contain 2, 4, 6\");",
    "syntax": [
      "\\.map\\s*\\("
    ]
  },
  {
    "id": "higher-order",
    "title": "Higher-order function",
    "group": "Functions",
    "icon": "ƒ(ƒ)",
    "minutes": 25,
    "summary": "Build a function that takes or returns another function.",
    "explain": "A higher-order function accepts a function, returns a function, or both. This helps you reuse a general action with different behavior. The function passed in is the callback; the function receiving it is higher-order.",
    "simpleDefinition": "A higher-order function takes another function as an input, returns a function, or does both.",
    "analogies": [
      {
        "title": "A team leader accepting instructions",
        "story": "A leader accepts an instruction from you, then applies it to each team member.",
        "connection": "The leader is like the higher-order function. The instruction you hand over is the callback."
      },
      {
        "title": "A machine with a replaceable tool",
        "story": "One machine can polish or paint, depending on the tool you attach. Its general operation stays the same.",
        "connection": "applyTwice(action, value) keeps its overall process while the supplied action changes the behavior."
      },
      {
        "title": "A coach creating a personal routine",
        "story": "A coach takes your target and gives you a routine you can repeat later.",
        "connection": "A function that returns another function is also higher-order, such as makeMultiplier(3) returning a tripling function."
      }
    ],
    "example": "function applyTwice(action, value) {\n  return action(action(value));\n}\nconsole.log(applyTwice(n => n + 1, 3)); // 5",
    "tip": "map is higher-order because it receives your callback. These are two different roles in the same interaction.",
    "task": "Declare applyTwice(action, value). It must call action on value, then call action on that result and return it.",
    "starter": "// Accept a function as an input.\n",
    "solution": "function applyTwice(action, value) {\n  return action(action(value));\n}\nconsole.log(applyTwice(n => n * 2, 3));",
    "check": "assert(applyTwice(n => n * 2, 3) === 12, \"Apply the doubling action twice\"); assert(applyTwice(n => n + 1, 3) === 5, \"Support other actions too\");"
  },
  {
    "id": "default",
    "title": "Default parameter function",
    "group": "Functions",
    "icon": "= 1",
    "minutes": 20,
    "summary": "Give a parameter a fallback when no value is supplied.",
    "explain": "A default parameter uses a fallback value when its argument is missing or undefined. An explicitly passed null, 0, or empty string does not trigger the default.",
    "simpleDefinition": "A default parameter supplies a fallback value when an argument is missing or undefined.",
    "analogies": [
      {
        "title": "A standard drink size",
        "story": "A café uses its regular cup size when you order without choosing a size. Your explicit size choice takes priority.",
        "connection": "function order(size = \"regular\") uses regular for order(), but order(\"large\") uses large."
      },
      {
        "title": "A printer’s usual copy count",
        "story": "A printer makes one copy unless you request a different number.",
        "connection": "function print(copies = 1) avoids requiring every caller to supply the usual value."
      },
      {
        "title": "A blank guest name",
        "story": "A host says “Welcome, guest” when no name is supplied, but uses your name when you give one.",
        "connection": "function welcome(name = \"guest\") uses the fallback only for missing or undefined arguments, not for an explicit null or empty string."
      }
    ],
    "example": "function welcome(name = \"learner\") {\n  return \"Welcome, \" + name;\n}\nconsole.log(welcome());\nconsole.log(welcome(\"Alex\"));",
    "tip": "Defaults make optional arguments clear without extra if statements.",
    "task": "Write welcome(name = \"learner\") returning \"Welcome, \" plus name. It must work with no argument and with a name.",
    "starter": "// Give name a friendly fallback.\n",
    "solution": "function welcome(name = \"learner\") {\n  return \"Welcome, \" + name;\n}\nconsole.log(welcome(), welcome(\"Alex\"));",
    "check": "assert(welcome() === \"Welcome, learner\", \"Use learner by default\"); assert(welcome(\"Alex\") === \"Welcome, Alex\", \"Use a supplied name\");",
    "syntax": [
      "name\\s*=\\s*[\"']learner[\"']"
    ]
  },
  {
    "id": "rest",
    "title": "Rest parameter function",
    "group": "Functions",
    "icon": "…",
    "minutes": 25,
    "summary": "Collect any number of arguments into one array.",
    "explain": "A rest parameter uses ... to gather remaining arguments into a real array. It must be the final parameter. You can loop over it or use methods like reduce to calculate a total.",
    "simpleDefinition": "A rest parameter uses ... to collect any remaining arguments into one array.",
    "analogies": [
      {
        "title": "A basket for any number of groceries",
        "story": "A cashier puts all the items you bring into one basket, whether you brought two items or ten.",
        "connection": "function total(...prices) collects all supplied prices into the prices array."
      },
      {
        "title": "One attendee list from many names",
        "story": "A host gathers every name you mention into a single list. If you give no names, the list is empty.",
        "connection": "function invite(...names) receives an array. invite() makes names an empty array."
      },
      {
        "title": "A named order plus extra toppings",
        "story": "An order starts with a pizza size, followed by however many toppings you want. The toppings are collected together.",
        "connection": "function order(size, ...toppings) keeps size separate and gathers the remaining arguments. Rest must be the final parameter."
      }
    ],
    "example": "function total(...scores) {\n  return scores.reduce((sum, n) => sum + n, 0);\n}\nconsole.log(total(10, 20, 30));",
    "tip": "Rest collects values in a parameter list; spread expands values in a call or array. They share the ... syntax.",
    "task": "Create total(...scores) that adds all arguments. Calling total() should return 0.",
    "starter": "// Accept as many scores as you need.\n",
    "solution": "function total(...scores) {\n  return scores.reduce((sum, n) => sum + n, 0);\n}\nconsole.log(total(10, 20, 30));",
    "check": "assert(total(10, 20, 30) === 60 && total(2, 3) === 5 && total() === 0, \"Add any number of scores, including none\");",
    "syntax": [
      "\\.\\.\\.scores"
    ]
  },
  {
    "id": "iife",
    "title": "IIFE",
    "group": "Functions",
    "icon": "( )",
    "minutes": 20,
    "summary": "Define a function and execute it immediately.",
    "explain": "IIFE means Immediately Invoked Function Expression. Wrap a function expression in parentheses, then add () to call it right away. It creates a private scope and can return a value for one-time setup.",
    "simpleDefinition": "An IIFE is a function expression that you run immediately after writing it.",
    "analogies": [
      {
        "title": "A checklist you use right now",
        "story": "You write a short setup checklist and immediately follow it instead of putting it away for a later request.",
        "connection": "The final () invokes the function expression as soon as the statement runs."
      },
      {
        "title": "A temporary preparation table",
        "story": "You prepare something at a temporary worktable, then hand out only the finished result.",
        "connection": "Variables inside an IIFE stay in its function scope; a returned result can be used outside."
      },
      {
        "title": "Turning on a display for the day",
        "story": "You define the opening setup steps and run them immediately when the display starts.",
        "connection": "The website’s initialize IIFE connects events and renders the first page on startup. It runs once here because the module loads once."
      }
    ],
    "example": "const message = (function () {\n  const greeting = \"Ready to learn!\";\n  return greeting;\n})();\nconsole.log(message);",
    "tip": "The first parentheses turn it into an expression. The final parentheses invoke it.",
    "task": "Use an IIFE to assign the string \"Ready to learn!\" to message.",
    "starter": "// Define it and call it in the same expression.\n",
    "solution": "const message = (function () {\n  return \"Ready to learn!\";\n})();\nconsole.log(message);",
    "check": "assert(message === \"Ready to learn!\", \"message should contain the IIFE result\");",
    "syntax": [
      "\\(\\s*(?:function|\\([^)]*\\)\\s*=>)",
      "\\)\\s*\\(\\s*\\)"
    ]
  },
  {
    "id": "generator",
    "title": "Generator function",
    "group": "Functions",
    "icon": "*",
    "minutes": 30,
    "summary": "Pause a function and produce values one step at a time.",
    "explain": "A generator uses function* and yield. Calling it creates an iterator without running the whole body. Each next() resumes it until the next yield. The result has value and done properties.",
    "simpleDefinition": "A generator is a function that can pause and yield one value at a time when you ask for the next one.",
    "analogies": [
      {
        "title": "A ticket dispenser",
        "story": "You press a button for the next ticket. It gives one ticket, then waits for another press.",
        "connection": "next() resumes the generator until its next yield; each call can produce one more value."
      },
      {
        "title": "A guided tour with planned stops",
        "story": "A guide moves to the next planned stop, pauses there, and continues only when the group asks to move on.",
        "connection": "yield marks a pause. The generator remembers where it stopped between next() calls."
      },
      {
        "title": "A stack of prepared clue cards",
        "story": "A game leader hands out clues in order. After the last clue, the leader tells you there are no more.",
        "connection": "A generator’s iterator returns { value, done }. Once it has finished, done is true."
      }
    ],
    "example": "function* steps() {\n  yield \"Learn\";\n  yield \"Practice\";\n  yield \"Build\";\n}\nconst journey = steps();\nconsole.log(journey.next().value);\nconsole.log([...steps()]);",
    "tip": "yield pauses. return finishes. After the generator is finished, next().done is true.",
    "task": "Write a generator named steps that yields \"Learn\", then \"Practice\", then \"Build\".",
    "starter": "// Use function* and three yields.\n",
    "solution": "function* steps() {\n  yield \"Learn\";\n  yield \"Practice\";\n  yield \"Build\";\n}\nconsole.log([...steps()]);",
    "check": "assert(JSON.stringify([...steps()]) === '[\"Learn\",\"Practice\",\"Build\"]', \"Yield the three learning steps in order\");",
    "syntax": [
      "function\\s*\\*\\s*steps",
      "\\byield\\b"
    ]
  },
  {
    "id": "async",
    "title": "Async function",
    "group": "Functions",
    "icon": "⏱",
    "minutes": 30,
    "summary": "Work with promises using clear async and await syntax.",
    "explain": "An async function always returns a promise. await pauses that function until a promise settles, without blocking the whole page. Use try/catch to handle rejected promises. Here we use a local promise, so no network or API key is needed.",
    "simpleDefinition": "An async function returns a promise and can use await to wait for a result inside that function.",
    "analogies": [
      {
        "title": "Ordering food while the café stays open",
        "story": "Your order waits for the kitchen, while the café keeps serving other customers.",
        "connection": "await pauses the async function, not the whole page. Other JavaScript work can run while the promise is pending."
      },
      {
        "title": "A parcel tracking promise",
        "story": "A delivery service gives you a promise of a future result. Later, the parcel arrives or a delivery problem is reported.",
        "connection": "A promise can fulfill or reject. An async function returns a promise even when it returns a simple value."
      },
      {
        "title": "Waiting for a library reservation",
        "story": "You request a reserved book and wait for confirmation before collecting it. If the request fails, you handle the problem.",
        "connection": "await lets the next step use a fulfilled value, and try/catch can handle a rejected promise."
      }
    ],
    "example": "async function getLesson() {\n  const title = await Promise.resolve(\"JavaScript\");\n  return title;\n}\nconsole.log(await getLesson());",
    "tip": "This playground supports top-level await for convenience. In a classic script, put await inside an async function.",
    "task": "Write async getLesson() using await Promise.resolve(\"JavaScript\"), and return the resolved title.",
    "starter": "// Await a promise and return its value.\n",
    "solution": "async function getLesson() {\n  const title = await Promise.resolve(\"JavaScript\");\n  return title;\n}\nconsole.log(await getLesson());",
    "check": "assert(getLesson() instanceof Promise, \"getLesson must return a promise\"); assert(await getLesson() === \"JavaScript\", \"Resolve to JavaScript\");",
    "syntax": [
      "\\basync\\s+function\\s+getLesson",
      "\\bawait\\b"
    ]
  },
  {
    "id": "method",
    "title": "Object method",
    "group": "Functions",
    "icon": ".ƒ",
    "minutes": 25,
    "summary": "Give an object behavior that works with its own data.",
    "explain": "A method is a function stored as an object property. In a regular method call such as learner.greet(), this refers to the object before the dot. Shorthand method syntax leaves out the function keyword.",
    "simpleDefinition": "An object method is a function stored on an object that you can call through that object.",
    "analogies": [
      {
        "title": "A car with a start button",
        "story": "A car has information, such as its model, and actions, such as starting its engine.",
        "connection": "A car object can store model and a start() method. car.start() requests that object’s action."
      },
      {
        "title": "A bank account’s deposit action",
        "story": "One account stores a balance and provides a way to add money to that balance.",
        "connection": "account.deposit(amount) can use this.balance to read and update the account that receives the call."
      },
      {
        "title": "A student introducing themselves",
        "story": "Different students use the same introduction pattern, but each says their own name.",
        "connection": "For a regular method called as learner.greet(), this refers to learner, so this.name uses that learner’s data."
      }
    ],
    "example": "const learner = {\n  name: \"Alex\",\n  greet() {\n    return \"Hi, \" + this.name;\n  }\n};\nconsole.log(learner.greet());",
    "tip": "Use a regular function or method shorthand here. An arrow would inherit this from outside the object.",
    "task": "Create learner with name \"Alex\" and a greet() method returning \"Hi, \" plus this.name.",
    "starter": "// An object can hold both data and actions.\n",
    "solution": "const learner = {\n  name: \"Alex\",\n  greet() { return \"Hi, \" + this.name; }\n};\nconsole.log(learner.greet());",
    "check": "assert(learner.greet() === \"Hi, Alex\", \"Greet Alex\"); assert(learner.greet.call({name:\"Sam\"}) === \"Hi, Sam\", \"Use this.name so the method works with different data\");",
    "syntax": [
      "this\\.name"
    ]
  },
  {
    "id": "constructor",
    "title": "Constructor function",
    "group": "Functions",
    "icon": "new",
    "minutes": 25,
    "summary": "Create similar objects from one reusable blueprint.",
    "explain": "A constructor function initializes new objects. By convention its name starts with a capital letter. The new keyword creates an object and sets this to that object during construction.",
    "simpleDefinition": "A constructor function sets up a new object when you call it with new.",
    "analogies": [
      {
        "title": "A student registration template",
        "story": "The same registration template is used to create records for many students, each with a different name.",
        "connection": "new Learner(\"Alex\") and new Learner(\"Sam\") create separate objects initialized by the same constructor."
      },
      {
        "title": "A cookie cutter",
        "story": "One cutter helps you make several cookies of the same general shape, but each cookie is a separate item.",
        "connection": "A constructor initializes a consistent set of properties. Each new call creates its own object."
      },
      {
        "title": "Setting up a new game character",
        "story": "Each new player starts with a chosen name and a score of zero. Later, their scores can change independently.",
        "connection": "function Player(name) { this.name = name; this.score = 0; } initializes each new Player object."
      }
    ],
    "example": "function Learner(name) {\n  this.name = name;\n  this.points = 0;\n}\nconst alex = new Learner(\"Alex\");\nconsole.log(alex.name, alex.points);",
    "tip": "Arrow functions cannot be called with new. Use a regular function for this constructor lesson.",
    "task": "Create constructor Learner(name). Set this.name to name and this.points to 0. Create alex using new Learner(\"Alex\").",
    "starter": "// Make a blueprint, then a learner.\n",
    "solution": "function Learner(name) {\n  this.name = name;\n  this.points = 0;\n}\nconst alex = new Learner(\"Alex\");\nconsole.log(alex);",
    "check": "assert(alex instanceof Learner && alex.name === \"Alex\" && alex.points === 0, \"Create Alex using the constructor\"); assert(new Learner(\"Sam\").name === \"Sam\", \"Support other names\");",
    "syntax": [
      "function\\s+Learner",
      "new\\s+Learner"
    ]
  },
  {
    "id": "recursive",
    "title": "Recursive function",
    "group": "Functions",
    "icon": "↻",
    "minutes": 30,
    "summary": "Solve a smaller version of the same problem until you can stop.",
    "explain": "A recursive function calls itself. It needs a base case that stops the calls and a recursive case that moves toward it. Factorial multiplies all positive integers up to n. For non-negative integers, factorial(0) is 1.",
    "simpleDefinition": "A recursive function calls itself on a smaller problem until it reaches a stopping condition.",
    "analogies": [
      {
        "title": "Opening nested boxes",
        "story": "You open a box. If it contains another box, you repeat the same action until there is no box left to open.",
        "connection": "The repeated action is the recursive call; finding no inner box is the base case that stops it."
      },
      {
        "title": "Counting files in nested folders",
        "story": "To count files, count the current folder’s files and repeat the same process for each folder inside it.",
        "connection": "Each subfolder is a smaller problem. A folder with no subfolders needs no further recursive calls."
      },
      {
        "title": "Walking down stairs",
        "story": "You take one step down and repeat until you reach the ground floor. Each step brings you closer to stopping.",
        "connection": "The recursive case must move toward the base case, as factorial(n - 1) moves toward n <= 1."
      }
    ],
    "example": "function factorial(n) {\n  if (n <= 1) return 1; // base case\n  return n * factorial(n - 1); // smaller problem\n}\nconsole.log(factorial(4)); // 24",
    "tip": "Without a base case or progress toward it, recursion keeps calling until the call stack is exhausted.",
    "task": "Declare factorial(n) using recursion. Support non-negative integers: factorial(0) is 1 and factorial(5) is 120.",
    "starter": "// Start with the stopping rule.\n",
    "solution": "function factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}\nconsole.log(factorial(5));",
    "check": "assert(factorial(0) === 1 && factorial(1) === 1 && factorial(5) === 120 && factorial(6) === 720, \"Check the base case and recursive result\");",
    "syntax": [
      "factorial\\s*\\(\\s*n\\s*-\\s*1\\s*\\)"
    ]
  }
];
