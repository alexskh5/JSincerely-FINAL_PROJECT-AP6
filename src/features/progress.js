import { LESSONS } from '../data/lessons.js';
import { profile } from '../state/store.js';

export const lessonById = id => LESSONS.find(lesson => lesson.id === id);

export const doneCount = () => {
  // Compare to true: a lesson named "constructor" must not match an inherited property.
  return LESSONS.filter(lesson => profile().progress[lesson.id] === true).length;
};

export const percentage = () => Math.round(doneCount() / LESSONS.length * 100);

// REQUIREMENT 8: REST PARAMETER FUNCTION
// Definition: collect all supplied durations into an array named minutes.
// Call: scheduleText() spreads the selected durations into sumMinutes(...).
export function sumMinutes(...minutes) {
  return minutes.reduce((sum, value) => sum + value, 0);
}

// REQUIREMENT 6: HIGHER-ORDER FUNCTION
// Definition: receives another function (predicate) and uses it to select lessons.
// Call: pages/catalog.js supplies the search/filter condition as a callback.
export function selectLessons(predicate) {
  return LESSONS.filter(predicate);
}

// MULTIDIMENSIONAL ARRAY: two groups, each containing an array of lesson IDs.
export const curriculumTree = [
  LESSONS.filter(lesson => lesson.group === 'Foundations').map(lesson => lesson.id),
  LESSONS.filter(lesson => lesson.group === 'Functions').map(lesson => lesson.id),
  LESSONS.filter(lesson => lesson.group === 'Patterns').map(lesson => lesson.id)
];

// REQUIREMENT 14: RECURSIVE FUNCTION
// Definition: an array contains smaller branches; a single topic is a leaf.
// Base case: a leaf returns 1. Recursive case: countTopics(child).
// Call: pages/dashboard.js uses countTopics(curriculumTree) for the lesson total.
export function countTopics(node) {
  if (!Array.isArray(node)) {
    return 1;
  }

  return node.reduce((sum, child) => sum + countTopics(child), 0);
}

// REQUIREMENT 10: GENERATOR FUNCTION
// Definition: yield the next unfinished lesson without building a separate list.
// Calls: nextLesson() requests one item; the dashboard spreads all yielded items.
export function* nextLessons() {
  for (const id of profile().path) {
    if (profile().progress[id] !== true && lessonById(id)) {
      yield lessonById(id);
    }
  }
}

export function nextLesson() {
  return nextLessons().next().value
    || LESSONS.find(lesson => profile().progress[lesson.id] !== true)
    || LESSONS[0];
}

export function scheduleText(ids = profile().path) {
  const durations = ids.map(id => lessonById(id)?.minutes || 0);
  const minutes = sumMinutes(...durations);
  const studyDays = Math.ceil(minutes / 30);

  return `${minutes} min · ${studyDays} study days at 30 min/day`;
}
