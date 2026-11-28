import { LESSONS } from '../data/lessons.js';
import { profile, storage } from '../state/store.js';
import { doneCount } from './progress.js';
import { toast } from '../utils/notifications.js';

let currentWorker = null;
let runTimeout;

export function stopRunner() {
  if (currentWorker) {
    currentWorker.terminate();
    currentWorker = null;
    clearTimeout(runTimeout);
  }
}

// REQUIREMENT 11: ASYNC FUNCTION
// Definition: await the worker result without blocking the learning page.
// Calls: the Run code and Check challenge buttons in pages/lesson.js.
export async function runExercise(lesson, grading) {
  const code = document.querySelector('#code-editor').value;
  const buttons = [
    document.querySelector('#run-code'),
    document.querySelector('#check-code')
  ];
  const output = document.querySelector('#output');
  const result = document.querySelector('#check-result');

  buttons.forEach(button => { button.disabled = true; });
  output.textContent = 'Running…';
  result.textContent = '';

  try {
    const response = await executeCode(code, grading ? lesson : null);
    const logs = response.logs.join('\n');
    const emptyMessage = response.ok
      ? 'Code ran successfully. Use console.log() to show values.'
      : '';
    output.textContent = (logs || emptyMessage) + (response.error ? '\n' + response.error : '');

    if (grading && response.ok) {
      profile().progress[lesson.id] = true;
      if (doneCount() === LESSONS.length && !profile().completionDate) {
        profile().completionDate = new Date().toISOString();
      }

      storage.save();
      result.className = 'check-result';
      result.textContent = '✓ Challenge passed! Your progress has been saved. Keep that momentum.';
      toast('Small win unlocked! Challenge completed.');

      const link = document.querySelector(`.lesson-menu a[href="#lesson/${lesson.id}"]`);
      if (link) {
        link.classList.add('completed');
        link.textContent = '✓  ' + lesson.title;
      }
    } else if (grading) {
      result.className = 'check-result error';
      result.textContent = 'Almost there. Read the console message, make a change, and try again.';
    }
  } catch (error) {
    output.textContent = error.message;
    result.className = 'check-result error';
    result.textContent = 'Your code was stopped. Check loops or unfinished promises and try again.';
  } finally {
    buttons.forEach(button => { button.disabled = false; });
  }
}

function executeCode(code, lesson) {
  return new Promise((resolve, reject) => {
    // Resolve relative to this file, so reorganizing folders does not break the worker.
    const worker = new Worker(new URL('../workers/code-runner.js', import.meta.url));
    currentWorker = worker;

    const cleanup = () => {
      clearTimeout(runTimeout);
      worker.terminate();
      if (currentWorker === worker) {
        currentWorker = null;
      }
    };

    runTimeout = setTimeout(() => {
      cleanup();
      reject(new Error('Time limit reached (3 seconds). Make sure your code can finish.'));
    }, 3000);

    worker.onmessage = event => {
      cleanup();
      resolve(event.data);
    };
    worker.onerror = event => {
      cleanup();
      reject(new Error(event.message || 'The runner could not start. Open this site through a local server.'));
    };

    worker.postMessage({ code, check: lesson?.check, syntax: lesson?.syntax });
  });
}
