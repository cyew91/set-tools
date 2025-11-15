import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Handle localStorage security errors gracefully
if (typeof window !== 'undefined') {
  try {
    const testKey = '__localStorage_test__';
    window.localStorage.setItem(testKey, 'test');
    window.localStorage.removeItem(testKey);
  } catch (error) {
    console.warn('localStorage is not available:', error);
    // Create a mock localStorage that doesn't persist
    const noopStorage = {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
      clear: () => {},
      length: 0,
      key: () => null
    };
    
    // Replace localStorage with mock if it fails
    try {
      Object.defineProperty(window, 'localStorage', {
        value: noopStorage,
        writable: true
      });
    } catch (e) {
      console.warn('Could not replace localStorage:', e);
    }
  }
}

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
