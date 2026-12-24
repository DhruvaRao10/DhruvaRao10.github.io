// fails the build if a page links to something that isnt there
import fs from 'node:fs';
import path from 'node:path';
const root = 'dist', pages = [], bad = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = path.join(d, e.name);
  e.isDirectory() ? walk(p) : p.endsWith('.html') && pages.push(p);
});
walk(root);
for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8');
  for (const [, raw] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:|tel:)/.test(raw)) continue;
    const [url, hash] = raw.split('#');
    let file = url === '' ? page : path.join(url.startsWith('/') ? root : path.dirname(page), decodeURIComponent(url));
    if (file.endsWith('/') || (fs.existsSync(file) && fs.statSync(file).isDirectory())) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) bad.push(`${page} -> ${raw}`);
    else if (hash && file.endsWith('.html') && !fs.readFileSync(file, 'utf8').includes(`id="${hash}"`)) bad.push(`${page} -> ${raw}`);
  }
}
if (bad.length) { console.error('broken links:\n' + bad.join('\n')); process.exit(1); }
console.log(`${pages.length} pages, all internal links fine`);
