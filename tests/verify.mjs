import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { LESSONS } from '../src/data/lessons.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const workerSource = fs.readFileSync(new URL('../src/workers/code-runner.js', import.meta.url), 'utf8');

function allFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(directory, entry.name);
    return entry.isDirectory() ? allFiles(full) : [full];
  });
}

// Verify JavaScript syntax and each relative module dependency after moving files.
for (const file of allFiles(root).filter(file => /\.(m?js)$/.test(file))) {
  execFileSync(process.execPath, ['--check', file]);
  const source = fs.readFileSync(file, 'utf8');
  for (const match of source.matchAll(/\bfrom\s+['"](\.[^'"]+)['"]/g)) {
    assert.ok(fs.existsSync(path.resolve(path.dirname(file), match[1])), `Missing import in ${file}`);
  }
}
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.match(html, /type="module" src="src\/main.js"/);
assert.match(html, /href="assets\/css\/main\.css(?:\?v=\d+)?"/);
for (const match of fs.readFileSync(path.join(root, 'assets/css/main.css'), 'utf8').matchAll(/url\("(\.[^"]+)"\)/g)) {
  assert.ok(fs.existsSync(path.resolve(root, 'assets/css', match[1].split('?')[0])), `Missing CSS: ${match[1]}`);
}
console.log('PASS module syntax, relative imports, HTML entry point and CSS paths.');

async function run(data) {
  let result;
  const context = vm.createContext({ self: { postMessage(value) { result = value; } } });
  vm.runInContext(workerSource, context);
  await context.self.onmessage({ data });
  return result;
}

for (const lesson of LESSONS) {
  const good = await run({ code: lesson.solution, check: lesson.check, syntax: lesson.syntax });
  assert.equal(good.ok, true, lesson.id + ': ' + good.error);
  const empty = await run({ code: '', check: lesson.check, syntax: lesson.syntax });
  assert.equal(empty.ok, false, 'Empty code must not pass ' + lesson.id);
}
console.log('PASS all 20 exercise solutions and rejection of empty submissions.');

// Lightweight DOM/storage fixtures: use the actual modules and their exports.
const nodes = new Map();
function node(selector) {
  if (!nodes.has(selector)) {
    nodes.set(selector, {
      innerHTML: '', textContent: '', style: {}, dataset: {},
      attributes: {},
      classList: {
        values: new Set(),
        toggle(name, enabled) { enabled ? this.values.add(name) : this.values.delete(name); },
        add(name) { this.values.add(name); },
        contains(name) { return this.values.has(name); }
      },
      setAttribute(name, value) { this.attributes[name] = value; },
      getAttribute(name) { return this.attributes[name]; },
      addEventListener() {},
      focus() { this.focused = true; },
      showModal() { this.open = true; },
      close() { this.open = false; }
    });
  }
  return nodes.get(selector);
}
const saved = new Map();
saved.set('scriptly-v1-accounts', JSON.stringify([{
  first: 'Legacy', last: 'Learner', email: 'legacy@example.com', dob: '2000-01-01',
  progress: {}, drafts: {}, path: LESSONS.map(lesson => lesson.id),
  certificateDate: '2026-10-17T12:00:00.000Z'
}]));
globalThis.localStorage = {
  getItem(key) { return saved.get(key) ?? null; },
  setItem(key, value) { saved.set(key, value); }
};
globalThis.document = { querySelector: node, querySelectorAll() { return []; }, documentElement: { dataset: {} }, body: node('body') };
globalThis.location = { hash: '#home' };
const events = {};
const mobileQuery = { matches: false, addEventListener(name, handler) { this.onchange = handler; } };
globalThis.window = {
  scrollTo() {},
  matchMedia() { return mobileQuery; },
  addEventListener(name, handler) { events[name] = handler; }
};
globalThis.FormData = class {
  constructor(form) { this.data = form.data; }
  get(key) { return this.data[key] ?? null; }
};

const store = await import('../src/state/store.js');
assert.equal(store.accounts[0].completionDate, null);
assert.equal(Object.hasOwn(store.accounts[0], 'certificateDate'), false);
const progress = await import('../src/features/progress.js');
const { Learner } = await import('../src/models/learner.js');
const { createLearner } = await import('../src/patterns/learner-factory.js');
const { getStorageService } = await import('../src/patterns/storage-singleton.js');
const guestA = createLearner('guest');
const guestB = createLearner('guest');
assert.notEqual(guestA, guestB);
assert.notEqual(guestA.progress, guestB.progress);
guestA.progress.variables = true;
assert.equal(guestB.progress.variables, undefined);
assert.equal(createLearner('registered', { first: ' Test ', last: 'Person', email: 'TEST@EXAMPLE.COM', dob: '2000-01-01' }).email, 'test@example.com');
assert.throws(() => createLearner('unknown'), RangeError);
assert.throws(() => createLearner('registered'), TypeError);
assert.equal(getStorageService(), getStorageService());
assert.equal(Object.isFrozen(getStorageService()), true);
getStorageService().write('shared-service-test', { value: 42 });
assert.equal(getStorageService().read('shared-service-test', null).value, 42);
saved.set('broken-json', '{');
assert.equal(getStorageService().read('broken-json', 'fallback'), 'fallback');
assert.ok(store.accounts[0].path.includes('factory') && store.accounts[0].path.includes('singleton'));
console.log('PASS real Factory freshness, validation, Singleton identity, shared data and curriculum migration.');
assert.equal(progress.doneCount(), 0);
assert.equal(progress.countTopics(progress.curriculumTree), 20);
assert.equal(progress.sumMinutes(20, 25, 30), 75);
assert.equal(progress.sumMinutes(), 0);
assert.equal([...progress.nextLessons()].length, 20);
store.guest.progress.constructor = true;
assert.equal(progress.doneCount(), 1);
assert.equal([...progress.nextLessons()].length, 19);
store.storage.save();
assert.equal(JSON.parse(saved.get('scriptly-v1-guest')).progress.constructor, true);
console.log('PASS state persistence, constructor-key regression, duration, recursion and generator.');

const { renderHome } = await import('../src/pages/dashboard.js');
const { renderCatalog } = await import('../src/pages/catalog.js');
const { renderLesson } = await import('../src/pages/lesson.js');
const { renderPath } = await import('../src/pages/learning-path.js');
const { renderRewards } = await import('../src/pages/rewards.js');
renderHome();
const { patternPreview } = await import('../src/features/pattern-preview.js');
const progressBeforePreview = JSON.stringify(store.profile().progress);
assert.equal(patternPreview('factory').result, 'false');
assert.equal(patternPreview('singleton').result, 'true');
assert.throws(() => patternPreview('unknown'), RangeError);
node('#preview-singleton').onclick();
assert.equal(node('#pattern-result').textContent, 'true');
assert.equal(node('#pattern-lesson-link').href, '#lesson/singleton');
assert.equal(node('#preview-singleton').getAttribute('aria-pressed'), 'true');
node('#preview-factory').onclick();
assert.equal(node('#pattern-result').textContent, 'false');
assert.equal(node('#pattern-lesson-link').href, '#lesson/factory');
assert.equal(JSON.stringify(store.profile().progress), progressBeforePreview);
assert.match(node('#app').innerHTML, /Learn Factory/);
assert.match(node('#app').innerHTML, /Learn Singleton/);
console.log('PASS live landing previews, direct pattern links, and unchanged learning progress.');
assert.match(node('#app').innerHTML, /Make it make sense/);
renderCatalog();
assert.match(node('#app').innerHTML, /Recursive function/);
// Every current lesson must contain all requested learning aids and retain its code.
for (const lesson of LESSONS) {
  assert.equal(typeof lesson.simpleDefinition, 'string', lesson.id + ': needs a simple definition');
  assert.ok(lesson.simpleDefinition.trim().length > 0);
  assert.ok(lesson.analogies.length >= 3, lesson.id + ': needs at least three analogies');
  assert.equal(new Set(lesson.analogies.map(analogy => analogy.title)).size, lesson.analogies.length);
  renderLesson(lesson.id);
  const markup = node('#app').innerHTML;
  assert.match(markup, /IN SIMPLE WORDS/);
  assert.match(markup, /A little more detail/);
  assert.match(markup, /Think of it this way/);
  assert.equal((markup.match(/class="analogy-card"/g) || []).length, lesson.analogies.length);
  for (const analogy of lesson.analogies) {
    assert.ok(analogy.title.trim() && analogy.story.trim() && analogy.connection.trim());
    assert.ok(markup.includes(analogy.title), lesson.id + ': analogy should be visible');
  }
  assert.match(markup, /Your turn to build/);
}
console.log('PASS simple definitions, three distinct analogies, and lesson rendering for all 20 lessons.');
renderLesson('constructor');
assert.match(node('#app').innerHTML, /Make a blueprint/);
assert.doesNotMatch(node('#app').innerHTML, /native code/);
renderPath();
assert.match(node('#app').innerHTML, /505 min/);
renderRewards();
assert.match(node('#app').innerHTML, /A little practice/);
const learner = new Learner('Test', '<Student>', 'test@example.com', '2000-01-01');
store.accounts.push(learner);
store.signIn(learner.email);
LESSONS.forEach(lesson => { learner.progress[lesson.id] = true; });
renderRewards();
assert.match(node('#app').innerHTML, /Test &lt;Student&gt;/);
assert.match(node('#app').innerHTML, /JavaScript Trailblazer/);
assert.doesNotMatch(node('#app').innerHTML, /Print|certificate|save as PDF/i);
assert.match(node('#app').innerHTML, /Simple Factory/);
assert.match(node('#app').innerHTML, /Singleton/);
assert.match(node('#app').innerHTML, /NOW AVAILABLE/);
assert.equal(LESSONS.length, 20, 'Both design-pattern lessons must be included');
store.signOut();
LESSONS.forEach(lesson => { store.guest.progress[lesson.id] = true; });
renderRewards();
assert.match(node('#app').innerHTML, /MEDAL UNLOCKED/);
assert.match(node('#app').innerHTML, /Curious learner/);
store.guest.progress = { constructor: true };
console.log('PASS page rendering, initial constructor draft, medal gate and escaped learner name.');

await import('../src/main.js');
assert.equal(document.documentElement.dataset.theme, 'dark');
const originalHash = location.hash;
node('.skip-link').onclick({ preventDefault() {} });
assert.equal(location.hash, originalHash);
assert.equal(node('#app').focused, true);
node('#theme-toggle').onclick();
assert.equal(document.documentElement.dataset.theme, 'light');
assert.equal(JSON.parse(saved.get('jsincerely-appearance')).theme, 'light');
node('#menu-toggle').onclick();
assert.equal(node('#menu-toggle').getAttribute('aria-expanded'), 'false');
assert.equal(document.body.classList.contains('nav-collapsed'), true);
mobileQuery.matches = true;
mobileQuery.onchange();
assert.equal(node('#app-sidebar').inert, true);
node('#menu-toggle').onclick();
assert.equal(node('#app-sidebar').inert, false);
assert.equal(node('#nav-backdrop').hidden, false);
events.keydown({ key: 'Escape' });
assert.equal(node('#app-sidebar').inert, true);
assert.equal(node('#menu-toggle').focused, true);
mobileQuery.matches = false;
mobileQuery.onchange();
const { initializeAppearance } = await import('../src/features/appearance.js');
initializeAppearance();
assert.equal(document.documentElement.dataset.theme, 'light');
assert.equal(node('#menu-toggle').getAttribute('aria-expanded'), 'false');
console.log('PASS themes, preference persistence, desktop collapse, mobile drawer and Escape.');
assert.equal(typeof events.hashchange, 'function');
location.hash = '#catalog';
events.hashchange();
assert.match(node('#app').innerHTML, /Small lessons/);
location.hash = '#rewards';
events.hashchange();
assert.match(node('#app').innerHTML, /YOUR NEXT MILESTONE/);
location.hash = '#certificate';
events.hashchange();
assert.match(node('#app').innerHTML, /YOUR NEXT MILESTONE/);
location.hash = '#catalog';
events.hashchange();

const form = { data: { first: 'Demo', last: 'Learner', email: 'demo@example.com', dob: '2000-01-01' }, reset() {} };
node('#account-form').onsubmit({ preventDefault() {}, target: form });
assert.equal(store.profile().first, 'Demo');
assert.equal(store.profile().progress.constructor, true);
node('#profile-button').onclick();
assert.equal(store.isMember(), false);
node('#profile-button').onclick();
node('#toggle-account').onclick();
node('#account-form').onsubmit({ preventDefault() {}, target: form });
assert.equal(store.isMember(), true);
assert.equal(store.profile().email, 'demo@example.com');
console.log('PASS startup, route callbacks, registration, guest transfer, logout and login.');
console.log('All checks passed.');
