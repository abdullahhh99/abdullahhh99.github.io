// Build step: render the React app to HTML and put it inside dist/index.html.
// Runs after `vite build` (browser bundle) and `vite build --ssr` (server bundle).
import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distHtml = path.join(root, 'dist', 'index.html');
const serverEntry = path.join(root, 'dist-ssr', 'entry-server.js');

const template = await readFile(distHtml, 'utf8');
if (!template.includes('<!--app-->')) {
  throw new Error('dist/index.html has no <!--app--> placeholder; check index.html');
}

const { render } = await import(pathToFileURL(serverEntry).href);
const appHtml = render();
await writeFile(distHtml, template.replace('<!--app-->', appHtml));
await rm(path.join(root, 'dist-ssr'), { recursive: true, force: true });

console.log(`Pre-rendered ${(appHtml.length / 1024).toFixed(1)} KB of HTML into dist/index.html`);
