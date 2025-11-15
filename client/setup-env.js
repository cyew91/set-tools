// Setup localStorage polyfill for Node.js (webpack/html-webpack-plugin)
// This MUST be loaded before ANY webpack code runs
// Node.js v25+ has a built-in localStorage that requires --localstorage-file flag

const storage = {};

// Create localStorage implementation
const localStorageImpl = {
  getItem: function(key) {
    return storage[key] || null;
  },
  setItem: function(key, value) {
    storage[key] = String(value);
  },
  removeItem: function(key) {
    delete storage[key];
  },
  clear: function() {
    Object.keys(storage).forEach(function(key) {
      delete storage[key];
    });
  },
  get length() {
    return Object.keys(storage).length;
  },
  key: function(index) {
    const keys = Object.keys(storage);
    return keys[index] || null;
  }
};

// CRITICAL: Override localStorage WITHOUT accessing it first
// Use Object.defineProperty to replace it directly
try {
  // Try to delete first (won't work if it's a getter, but that's ok)
  delete global.localStorage;
} catch (e) {
  // Ignore - it might be a getter that throws
}

// Define our polyfill on global - this must happen before webpack loads
Object.defineProperty(global, 'localStorage', {
  value: localStorageImpl,
  writable: true,
  configurable: true,
  enumerable: true
});

// Also set it on window if it exists
if (typeof window !== 'undefined') {
  try {
    delete window.localStorage;
  } catch (e) {
    // Ignore
  }
  Object.defineProperty(window, 'localStorage', {
    value: localStorageImpl,
    writable: true,
    configurable: true,
    enumerable: true
  });
}

// Also override it on the globalThis object
if (typeof globalThis !== 'undefined') {
  try {
    delete globalThis.localStorage;
  } catch (e) {
    // Ignore
  }
  Object.defineProperty(globalThis, 'localStorage', {
    value: localStorageImpl,
    writable: true,
    configurable: true,
    enumerable: true
  });
}
