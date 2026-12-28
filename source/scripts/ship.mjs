// Puts the finished site in the root of the repository, where GitHub Pages looks for it.
// Everything it replaces is a built file. The source stays in this folder.
import { cp, readdir, rm } from 'node:fs/promises';
import { basename, join, resolve } from 'node:path';

const root = resolve(process.argv[2] ?? '..');
const keep = new Set(['.git', '.gitattributes', '.gitignore', 'README.md', basename(process.cwd())]);

for (const name of await readdir(root)) if (!keep.has(name)) await rm(join(root, name), { recursive: true });
await cp('out', root, { recursive: true });
console.log(`The site is in ${root}`);
