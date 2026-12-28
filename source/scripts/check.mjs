// Reads every built page and looks for broken links, missing files, repeated ids and missing descriptions.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BASE = '/joel-paul';
const files = (dir) => readdirSync(dir).flatMap((name) => { const path = join(dir, name); return statSync(path).isDirectory() ? files(path) : [path]; });
const pages = files('out').filter((path) => path.endsWith('.html'));
const ids = new Map(pages.map((path) => [path, [...readFileSync(path, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])]));
const problems = [];

for (const path of pages) {
  const html = readFileSync(path, 'utf8');
  const say = (what) => problems.push(`${path}: ${what}`);
  if (!/<title>[^<]+/.test(html)) say('no title');
  if (/http-equiv="refresh"/.test(html)) continue;
  if (!/name="description"/.test(html)) say('no description');
  if ((html.match(/<h1/g) ?? []).length !== 1) say('needs exactly one h1');
  const twice = ids.get(path).filter((id, i, all) => all.indexOf(id) !== i);
  if (twice.length) say(`ids used twice: ${twice}`);
  for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:)/.test(link)) continue;
    const [address, hash] = link.split('#');
    if (address && !address.startsWith(BASE)) { say(`${link} leaves ${BASE}`); continue; }
    let target = address ? join('out', address.slice(BASE.length)) : path;
    if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
    if (!existsSync(target)) say(`${link} leads nowhere`);
    else if (hash && !ids.get(target)?.includes(hash)) say(`${link}: no such part`);
  }
}
console.log(problems.length ? problems.join('\n') : `${pages.length} pages, no problems`);
process.exit(problems.length ? 1 : 0);
