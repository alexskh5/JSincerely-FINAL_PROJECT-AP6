/* This file runs in a dedicated Web Worker, separate from the page.
 * The parent module stops each run after three seconds.
 * This is an educational execution boundary, not a hardened security sandbox.
 */
self.onmessage = async function (event) {
  const { code, check, syntax } = event.data;
  const logs = [];

  const format = value => {
    if (typeof value === 'bigint') return value.toString() + 'n';
    if (typeof value === 'string') return value;
    if (typeof value === 'undefined') return 'undefined';

    try {
      return JSON.stringify(value, (_, item) => {
        return typeof item === 'bigint' ? item.toString() + 'n' : item;
      }) ?? String(value);
    } catch {
      return String(value);
    }
  };

  // OBJECT METHODS: intercept console output for the playground display.
  const output = {
    log(...values) {
      if (logs.length < 100) {
        logs.push(values.map(format).join(' '));
      }
    },
    error(...values) { this.log(...values); },
    warn(...values) { this.log(...values); },
    info(...values) { this.log(...values); }
  };

  try {
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    const assert = (condition, message) => {
      if (!condition) throw new Error(message);
    };

    // Student code and checks share a scope so checks can inspect their variables.
    const execute = new AsyncFunction(
      'console',
      'assert',
      '"use strict";\n' + code + '\n' + (check || '')
    );
    await execute(output, assert);

    if (check && syntax) {
      for (const pattern of syntax) {
        assert(
          new RegExp(pattern).test(code),
          'Your result works; use the function syntax taught in this lesson.'
        );
      }
    }

    self.postMessage({ ok: true, logs });
  } catch (error) {
    self.postMessage({ ok: false, logs, error: error.name + ': ' + error.message });
  }
};
