// Runs after the build (see "build" in package.json). Draws every page of the site to HTML once, with the same React code the
// browser runs, and puts the result into the built page, so search engines, link previews and slow phones get real content
// before any JavaScript runs. The browser then takes the page over (see src/main.tsx).
//
// Usage: node scripts/prerender.mjs [built site folder] [server build folder]   (defaults: dist and dist-ssr)
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const siteDir = path.resolve(root, process.argv[2] ?? 'dist');
const serverDir = path.resolve(root, process.argv[3] ?? 'dist-ssr');

const {render} = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href);

// Every .html file in the built site, with its address on the site
const pages = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) pages.push(full);
  }
};
walk(siteDir);

const empty = '<div id="root"></div>';
let done = 0;

for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  const page = /<body[^>]*\sdata-page="([^"]+)"/.exec(html)?.[1];
  if (!page) continue;
  if (!html.includes(empty)) throw new Error(`${file} has no empty root to fill`);

  const group = /<body[^>]*\sdata-group="([^"]+)"/.exec(html)?.[1];
  const urlPath = '/' + path.relative(siteDir, file).split(path.sep).join('/');
  const content = render(page, group, urlPath);

  if (!/<h1[\s>]/.test(content)) throw new Error(`${urlPath} was drawn without a heading, so something went wrong`);
  fs.writeFileSync(file, html.replace(empty, `<div id="root">${content}</div>`));
  console.log(`prerendered ${urlPath.padEnd(40)} ${(content.length / 1024).toFixed(0).padStart(4)} KB of HTML`);
  done++;
}

if (done === 0) throw new Error('No pages were drawn');
