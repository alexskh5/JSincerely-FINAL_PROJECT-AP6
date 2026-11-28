import { createLearner } from '../patterns/learner-factory.js';
import { getStorageService } from '../patterns/storage-singleton.js';

// Live landing-page demonstration using the actual application implementations.
// These previews do not save profiles, write storage, or award lesson completion.
export function patternPreview(kind) {
  if (kind === 'factory') {
    const first = createLearner('guest');
    const second = createLearner('guest');
    return {
      code: "const first = createLearner('guest');\nconst second = createLearner('guest');\n\nconsole.log(first === second);",
      result: String(first === second),
      explanation: 'Two requests. Two independent learner objects.',
      lesson: 'factory'
    };
  }
  if (kind === 'singleton') {
    const first = getStorageService();
    const second = getStorageService();
    return {
      code: 'const first = getStorageService();\nconst second = getStorageService();\n\nconsole.log(first === second);',
      result: String(first === second),
      explanation: 'Two requests. The same shared storage service.',
      lesson: 'singleton'
    };
  }
  throw new RangeError('Unsupported preview: ' + kind);
}

export function initializePatternPreview() {
  function show(kind) {
    const preview = patternPreview(kind);
    document.querySelector('#pattern-code').textContent = preview.code;
    document.querySelector('#pattern-result').textContent = preview.result;
    document.querySelector('#pattern-explanation').textContent = preview.explanation;
    document.querySelector('#pattern-lesson-link').href = '#lesson/' + preview.lesson;
    document.querySelector('#preview-factory').setAttribute('aria-pressed', String(kind === 'factory'));
    document.querySelector('#preview-singleton').setAttribute('aria-pressed', String(kind === 'singleton'));
  }
  document.querySelector('#preview-factory').onclick = () => show('factory');
  document.querySelector('#preview-singleton').onclick = () => show('singleton');
  show('factory');
}
