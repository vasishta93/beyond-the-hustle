import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const escape = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

// Balanced-tag extraction keeps stories tied to production HTML, including nested divs.
// Registry selectors intentionally support tag, tag.class and tag#id only.
export function extract(html, selector) {
  const match = /^([a-z][\w-]*)(?:([.#])([\w-]+))?$/.exec(selector);
  if (!match) throw new Error(`Unsupported story selector: ${selector}`);
  const [,tag,kind,value] = match;
  const tokens = [...html.matchAll(/<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>/g)];
  let start = -1, depth = 0;
  for (const token of tokens) {
    const text = token[0];
    if (!new RegExp(`^<\\/?${tag}(?:\\s|>)`, 'i').test(text)) continue;
    const closing = /^<\//.test(text);
    if (start < 0) {
      if (closing) continue;
      const attrs = Object.fromEntries([...text.matchAll(/([\w-]+)\s*=\s*["']([^"']*)["']/g)].map(m => [m[1],m[2]]));
      if (kind === '.' && !(attrs.class || '').split(/\s+/).includes(value)) continue;
      if (kind === '#' && attrs.id !== value) continue;
      start = token.index;
    }
    depth += closing ? -1 : 1;
    if (!depth) return html.slice(start, token.index + text.length);
  }
  throw new Error(`Could not extract ${selector}`);
}

export function generate() {
  const manifest = JSON.parse(read('stories/manifest.json'));
  const output = path.join(root, 'stories/generated');
  fs.mkdirSync(output, {recursive:true});
  for (const file of fs.readdirSync(output)) if (file.endsWith('.html')) fs.unlinkSync(path.join(output,file));
  for (const story of manifest.stories) {
    const source = read(story.source);
    let html;
    if (story.kind === 'page') {
      html = source.replace(/<head([^>]*)>/i, '<head$1><base href="../../">');
    } else {
      const head = source.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1] || '';
      const bodyAttributes = source.match(/<body([^>]*)>/i)?.[1] || '';
      const fragments = story.selectors.map(selector => extract(source, selector));
      const gap = story.kind === 'shell' ? '<main style="min-height:35vh;padding:3rem" aria-label="Page content slot"><p>Page content slot</p></main>' : '';
      html = `<!doctype html><html lang="en"><head><base href="../../">${head.replace(/<title>[\s\S]*?<\/title>/i,`<title>${escape(story.title)} — design story</title>`)}</head><body${bodyAttributes}>${fragments.join(gap)}</body></html>`;
    }
    fs.writeFileSync(path.join(output, story.id+'.html'), html);
  }
  const groups = ['page','shell','component'].map(kind => `<h2>${kind[0].toUpperCase()+kind.slice(1)}s</h2>${manifest.stories.filter(s=>s.kind===kind).map(s=>`<a href="generated/${s.id}.html" target="story" data-id="${s.id}">${escape(s.title)}</a>`).join('')}`).join('');
  fs.writeFileSync(path.join(root,'stories/index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Beyond the Hustle · Design stories</title><style>*{box-sizing:border-box}body{margin:0;font:14px/1.5 system-ui;background:#eee;color:#172b27}header{padding:16px 24px;background:#fff;border-bottom:1px solid #ccc;display:flex;flex-wrap:wrap;gap:12px;align-items:center}h1{font-size:18px;margin:0 auto 0 0}button{font:inherit;padding:8px 12px;border:1px solid #777;border-radius:4px;background:white;cursor:pointer}button:focus-visible,a:focus-visible{outline:3px solid #116c59;outline-offset:3px}.layout{display:grid;grid-template-columns:250px minmax(0,1fr);height:calc(100vh - 74px)}nav{padding:20px;overflow:auto;background:#fafaf7}nav h2{font-size:12px;text-transform:uppercase;letter-spacing:.1em;margin:24px 0 8px}nav a{display:block;padding:7px 8px;color:inherit;text-decoration:none;border-radius:3px}nav a:hover,nav a[aria-current]{background:#d9e6de}.preview{overflow:auto;padding:20px}iframe{display:block;border:0;background:white;width:100%;height:calc(100vh - 118px);margin:auto}.note{font-size:12px;color:#485c55;margin-top:24px}@media(max-width:700px){.layout{grid-template-columns:1fr;height:auto}nav{max-height:220px}.preview{padding:8px}iframe{height:75vh}}</style></head><body><header><h1>Beyond the Hustle / Design stories</h1><button data-width="360">Mobile 360</button><button data-width="768">Tablet 768</button><button data-width="1440">Desktop 1440</button><button data-width="100%">Fit</button><a id="open" href="generated/page-home.html" target="_blank" rel="noopener">Open story ↗</a></header><div class="layout"><nav aria-label="Story catalog">${groups}<p class="note">Production markup and styles<br>Baseline is evidence, not approval<br><a href="../design-system/GRAPH.md">Design system graph</a></p></nav><div class="preview"><iframe name="story" title="Selected design story" src="generated/page-home.html"></iframe></div></div><script>const frame=document.querySelector('iframe');document.querySelectorAll('[data-width]').forEach(button=>button.onclick=()=>{frame.style.width=button.dataset.width==='100%'?'100%':button.dataset.width+'px'});document.querySelectorAll('[data-id]').forEach(link=>link.onclick=()=>{document.querySelectorAll('[aria-current]').forEach(x=>x.removeAttribute('aria-current'));link.setAttribute('aria-current','page');document.querySelector('#open').href=link.href;frame.title=link.textContent+' design story';history.replaceState(null,'','#'+link.dataset.id)});const selected=document.querySelector('[data-id="'+location.hash.slice(1).replace(/[^a-z0-9-]/g,'')+'"]');if(selected){selected.click();frame.src=selected.href}</script></body></html>`);
  if (process.argv.includes('--baseline')) {
    const files = new Set(manifest.stories.map(s=>s.source));
    function walk(dir) { if (!fs.existsSync(path.join(root,dir))) return; for (const item of fs.readdirSync(path.join(root,dir),{withFileTypes:true})) { const p=dir+'/'+item.name; if(item.isDirectory()) walk(p); else files.add(p); } }
    walk('src'); walk('assets'); walk('scripts'); files.add('stories/manifest.json');
    const sourceHashes = Object.fromEntries([...files].sort().map(p=>[p,crypto.createHash('sha256').update(fs.readFileSync(path.join(root,p))).digest('hex')]));
    let gitCommit=null;try{gitCommit=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim()}catch{}
    const baseline={schemaVersion:1,capturedAt:new Date().toISOString(),reviewStatus:'needs-review',gitCommit,viewports:[360,768,1440],sourceHashes,stories:manifest.stories.map(s=>s.id)};
    fs.mkdirSync(path.join(root,'stories/baselines'),{recursive:true});
    fs.writeFileSync(path.join(root,'stories/baselines/current.json'),JSON.stringify(baseline,null,2)+'\n');
  }
  console.log(`Built ${manifest.stories.length} stories → stories/index.html${process.argv.includes('--baseline')?' and baseline snapshot':''}`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) generate();
