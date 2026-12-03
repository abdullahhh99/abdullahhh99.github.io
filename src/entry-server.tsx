import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

// Used only at build time by scripts/prerender.mjs to turn the React app into
// static HTML, so the page shows instantly and search engines can read it.
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
