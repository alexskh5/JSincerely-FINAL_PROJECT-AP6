import { createLearner } from '../patterns/learner-factory.js';
import { getStorageService } from '../patterns/storage-singleton.js';
import { LESSONS } from '../data/lessons.js';
const storageService = getStorageService();
import { toast } from '../utils/notifications.js';

// VARIABLES: const keeps this setting fixed; let tracks values that can change.
// STRING: this prefix keeps our localStorage keys together.
const STORAGE = 'scriptly-v1';

// REQUIREMENT 1: FUNCTION DECLARATION
// Definition: read a saved value, or use the fallback for a first-time visitor.
// Calls: the three state declarations immediately below.
export function readStore(key, fallback) {
  return storageService.read(key, fallback);
}

// ARRAY OF OBJECTS: each entry represents one registered learner.
export let accounts = readStore(STORAGE + '-accounts', []);
// STRING or NULL: null means no registered learner is currently signed in.
export let activeEmail = readStore(STORAGE + '-active', null);
export let guest = readStore(
  STORAGE + '-guest',
  createLearner('guest')
);

// Preserve completion dates saved by the previous version of the project.
for (const learner of [...accounts, guest]) {
  learner.completionDate = learner.completionDate ?? learner.certificateDate ?? null;
  delete learner.certificateDate;
  if (learner.curriculumVersion !== 2) {
    learner.path = (learner.path || []).filter(id => LESSONS.some(lesson => lesson.id === id));
    for (const id of ['factory', 'singleton']) {
      if (!learner.path.includes(id)) learner.path.push(id);
    }
    learner.completionDate = null;
    learner.curriculumVersion = 2;
  }
}

// REQUIREMENT 3: ARROW FUNCTIONS
// Definitions: look up the current learner and check whether they are registered.
// Calls: page renderers call profile() and isMember() to personalize the UI.
export const profile = () => {
  return accounts.find(account => account.email === activeEmail) || guest;
};

export const isMember = () => {
  return Boolean(activeEmail && accounts.some(account => account.email === activeEmail));
};

// Mutations stay here so other modules don't reassign imported bindings.
export function signIn(email) {
  activeEmail = email;
}

export function signOut() {
  activeEmail = null;
}

export function resetGuest() {
  guest = createLearner('guest');
}

// REQUIREMENT 12: OBJECT METHOD
// `storage` is an object. `save` is a function owned by that object.
// Call example: storage.save() after a challenge, profile, draft, or path changes.
export const storage = {
  save() {
    try {
      storageService.write(STORAGE + '-accounts', accounts);
      storageService.write(STORAGE + '-guest', guest);
      storageService.write(STORAGE + '-active', activeEmail);
      return true;
    } catch {
      toast('Storage is unavailable or full. Keep this tab open; changes may not survive a reload.');
      return false;
    }
  }
};
