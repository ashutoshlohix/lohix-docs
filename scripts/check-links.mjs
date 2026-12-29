// Fails the build if any page links to a page or heading that doesn't exist.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const html = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'));
const read = (f) => readFileSync(join('dist', f), 'utf8');
const problems = [];
let count = 0;
for (const file of html) {
  const from = '/' + file.replace(/index\.html$/, '');
  for (const [, href] of read(file).matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    if (/^(https?:|mailto:)/.test(href)) continue;
    count++;
    const url = new URL(href.replaceAll('&#39;', "'"), 'https://x' + from);
    const target = join('dist', url.pathname, url.pathname.endsWith('/') ? 'index.html' : '');
    if (!existsSync(target)) problems.push(`${file}: ${href} (no page)`);
    else if (url.hash) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (!readFileSync(target, 'utf8').includes(`id="${id}"`)) problems.push(`${file}: ${href} (no heading)`);
    }
  }
}
console.log(`${count} links checked in ${html.length} pages`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
