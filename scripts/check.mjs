import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {extract} from './stories.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'stories/manifest.json'),'utf8'));
const pages=['index.html','about.html','experiences.html','faq.html','experience-pause-play.html','experience-rishikesh.html','experience-template.html'];
const issues=[];
const fail=message=>issues.push(message);
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const ids=new Set();
for(const story of manifest.stories){
  if(ids.has(story.id)) fail(`Duplicate story ID ${story.id}`);ids.add(story.id);
  if(!fs.existsSync(path.join(root,story.source))){fail(`${story.id}: missing source ${story.source}`);continue}
  if(!fs.existsSync(path.join(root,'stories/generated',story.id+'.html'))) fail(`${story.id}: missing generated story; run npm run stories`);
  for(const selector of story.selectors||[])try{extract(read(story.source),selector)}catch(error){fail(`${story.id}: ${error.message}`)}
}
for(const page of pages){
  if(!manifest.stories.some(s=>s.source===page&&s.kind==='page')) fail(`${page}: missing page story`);
  const html=read(page);
  if(page!=='experience-template.html' && /\{\{[\s\S]*?\}\}/.test(html)) fail(`${page}: unresolved template placeholder`);
  for(const component of ['header','footer']){
    const source=read('src/pages/'+page);
    const markers=source.match(new RegExp(`<!-- component:${component} -->`,'g'))||[];
    const rendered=html.match(new RegExp(`<${component}(?:\\s|>)`,'g'))||[];
    if(rendered.length!==1) fail(`${page}: expected one rendered ${component}, found ${rendered.length}`);
    if(markers.length!==1) fail(`${page}: expected one shared ${component} marker, found ${markers.length}`);
  }
  const allIds=[...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]);
  if(new Set(allIds).size!==allIds.length) fail(`${page}: duplicate HTML IDs`);
  for(const match of html.matchAll(/\b(href|src)=["']([^"']*)["']/g)){
    let ref=match[2].replaceAll('&amp;','&');
    if(!ref || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(ref) || ref.includes('{{')) continue;
    const [pathname,fragment]=ref.split('#');
    const bare=decodeURIComponent(pathname.split('?')[0]);
    const target=bare?path.resolve(root,bare.replace(/^\//,'')):path.join(root,page);
    if(!target.startsWith(root+path.sep)){fail(`${page}: local reference escapes root: ${ref}`);continue}
    if(!fs.existsSync(target)){fail(`${page}: missing local reference ${ref}`);continue}
    if(fragment && target.endsWith('.html')) {
      const targetHtml=fs.readFileSync(target,'utf8');
      const targetIds=new Set([...targetHtml.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]));
      if(!targetIds.has(decodeURIComponent(fragment))) fail(`${page}: unknown anchor ${ref}`);
    }
  }
}
for(const kind of ['page','shell','component']) if(!manifest.stories.some(s=>s.kind===kind))fail(`Missing ${kind} story coverage`);
if(issues.length){console.error(issues.map(x=>'✗ '+x).join('\n'));process.exitCode=1}else console.log(`✓ ${pages.length} pages, ${manifest.stories.length} stories: references, anchors, shared shells and placeholder checks passed`);
