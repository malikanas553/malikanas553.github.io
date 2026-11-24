import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '../App';
import '../index.css';

// The /preview/ build is for review only: keep it out of search engines.
if (import.meta.env.BASE_URL === '/preview/') {
  const m = document.createElement('meta');
  m.name = 'robots';
  m.content = 'noindex';
  document.head.appendChild(m);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
