import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App.jsx';
import '@/index.css';

const rootEl = document.getElementById('root');

if (rootEl.hasChildNodes() && rootEl.innerHTML.trim() !== '<!--ssr-outlet-->') {
  ReactDOM.hydrateRoot(rootEl, <App />);
} else {
  ReactDOM.createRoot(rootEl).render(<App />);
}
