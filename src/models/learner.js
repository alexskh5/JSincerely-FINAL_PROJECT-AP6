import { LESSONS } from '../data/lessons.js';

// REQUIREMENT 13: CONSTRUCTOR FUNCTION
// Definition: this blueprint gives each new learner the same starting fields.
// Called with `new Learner(...)` inside patterns/learner-factory.js.
export function Learner(first, last, email, dob) {
  this.curriculumVersion = 2; // Version 2 adds the two final-project pattern lessons.
  this.first = first;
  this.last = last;
  this.email = email;
  this.dob = dob;

  // OBJECTS: keys connect lesson IDs to saved progress and code drafts.
  this.progress = {};
  this.drafts = {};

  // ARRAY OF STRINGS: a personal sequence of lesson IDs.
  this.path = LESSONS.map(lesson => lesson.id);
  this.started = new Date().toISOString();
  this.completionDate = null;
}
