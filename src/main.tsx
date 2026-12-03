import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// The built pages already contain their HTML (scripts/prerender.mjs puts it there), so the browser takes it over.
// While developing the root is empty and the page is drawn from scratch.
const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App page={document.body.dataset.page ?? 'home'} group={document.body.dataset.group} />
  </StrictMode>
);

if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
