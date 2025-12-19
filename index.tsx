import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// HACK: Expose React to the global window object.
// Some third-party libraries that are not distributed as ES modules (like react-globe.gl)
// rely on finding React in the global scope. This makes it available for them.
(window as any).React = React;

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);