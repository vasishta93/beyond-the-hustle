import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFile(path.join(root,p),'utf8');
const pages = JSON.parse(await read('src/pages.json'));
const components = Object.fromEntries(await Promise.all(['header','footer'].map(async name => [name,await read(`src/components/${name}.html`)])));
for (const [name,config] of Object.entries(pages)) {
 let html = await read(`src/pages/${name}.html`);
 html = html.replace(/<!-- component:(\w+) -->/g, (_,key) => {
  if (!components[key]) throw new Error(`Unknown component ${key}`);
  return components[key];
 });
 html = html.replace(/\{\{footer\.(\w+)\}\}/g, (_,key) => {
  if (!(key in config.footer)) throw new Error(`Missing footer.${key} for ${name}`);
  return config.footer[key];
 });
 html = html.replaceAll(`href="${name}.html"`, `href="${name}.html" aria-current="page"`);
 if (name === 'experience-template') html = html.replace('</head>', '<meta name="robots" content="noindex, nofollow">\n</head>');
 await writeFile(path.join(root,`${name}.html`),html);
}
console.log(`Built ${Object.keys(pages).length} pages from shared sources`);
