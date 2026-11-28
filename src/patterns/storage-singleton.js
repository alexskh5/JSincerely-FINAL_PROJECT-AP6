// SINGLETON: a private module binding holds the only service created by this accessor.
// Its lifetime is this JavaScript module context, not all browser tabs or devices.
let instance;

export function getStorageService() {
  if (!instance) {
    instance = Object.freeze({
      read(key, fallback) {
        try {
          return JSON.parse(localStorage.getItem(key)) ?? fallback;
        } catch {
          return fallback;
        }
      },
      write(key, value) {
        // Let the caller handle unavailable storage and quota errors visibly.
        localStorage.setItem(key, JSON.stringify(value));
      }
    });
  }
  return instance;
}
