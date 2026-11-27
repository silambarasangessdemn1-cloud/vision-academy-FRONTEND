import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {apiUrl} from './config/api';
import './index.css';

// Automatically route relative /api requests to the configured backend endpoint
if (typeof window !== 'undefined' && window.fetch) {
  const originalFetch = window.fetch;
  window.fetch = function (input: RequestInfo | URL, init?: RequestInit) {
    if (typeof input === 'string') {
      if (input.startsWith('/api/') || input === '/api') {
        input = apiUrl(input);
      }
    } else if (input instanceof URL) {
      if (input.pathname.startsWith('/api/') || input.pathname === '/api') {
        if (input.origin === window.location.origin) {
          input = new URL(apiUrl(input.pathname + input.search));
        }
      }
    }
    return originalFetch.call(this, input, init);
  };
}

createRoot(document.getElementById('root')!).render(<App />);
