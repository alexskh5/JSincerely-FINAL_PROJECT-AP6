import { Learner } from '../models/learner.js';

// SIMPLE FACTORY: callers request a profile kind instead of repeating creation rules.
// This is a Simple Factory, not the inheritance-based GoF Factory Method pattern.
export function createLearner(kind, details = {}) {
  if (kind === 'guest') {
    const learner = new Learner('curious learner', '', '', '');
    learner.kind = 'guest';
    return learner;
  }
  if (kind === 'registered') {
    const first = String(details.first ?? '').trim();
    const last = String(details.last ?? '').trim();
    const email = String(details.email ?? '').trim().toLowerCase();
    if (!first || !last || !email || !details.dob) {
      throw new TypeError('Registered learners require a name, email, and birthday.');
    }
    const learner = new Learner(first, last, email, details.dob);
    learner.kind = 'registered';
    return learner;
  }
  throw new RangeError('Unknown learner kind: ' + kind);
}
