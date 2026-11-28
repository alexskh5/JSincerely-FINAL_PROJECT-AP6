// Run with: node examples/run-all.js
// Each file is its own module, so examples can reuse simple names safely.
const examples = [
  "./01-variables.js",
  "./02-data-types.js",
  "./03-objects.js",
  "./04-arrays.js",
  "./functions/01-declaration.js",
  "./functions/02-expression.js",
  "./functions/03-arrow.js",
  "./functions/04-anonymous.js",
  "./functions/05-callback.js",
  "./functions/06-higher-order.js",
  "./functions/07-default.js",
  "./functions/08-rest.js",
  "./functions/09-iife.js",
  "./functions/10-generator.js",
  "./functions/11-async.js",
  "./functions/12-method.js",
  "./functions/13-constructor.js",
  "./functions/14-recursive.js",
  "./factory.js",
  "./singleton.js"
];

for (const file of examples) {
  console.log('\n--- ' + file + ' ---');
  await import(file);
}
