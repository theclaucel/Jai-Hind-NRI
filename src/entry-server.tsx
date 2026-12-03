import {renderToString} from 'react-dom/server';
import App from './App.tsx';
import {setRenderPath} from './links.ts';

// Renders one page to HTML for the build: scripts/prerender.mjs puts the result into the built page.
// urlPath is the page's address on the site, for example /services/property-management.html.
export function render(page: string, group: string | undefined, urlPath: string) {
  setRenderPath(urlPath);
  return renderToString(<App page={page} group={group} />);
}
