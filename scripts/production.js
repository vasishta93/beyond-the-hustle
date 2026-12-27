// Copy only the pages and assets visitors need. The authoring template stays out.
import { cp, mkdir, readdir, rm } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await mkdir('dist');
const pages = (await readdir('.')).filter(f => f.endsWith('.html') && f !== 'experience-template.html');
for (const page of pages) await cp(page, `dist/${page}`);
await cp('assets', 'dist/assets', { recursive: true });
