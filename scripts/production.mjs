import { mkdir, rm, cp } from 'node:fs/promises';
// Publish only visitor-facing routes/assets, never authoring templates or design evidence.
await rm('dist',{recursive:true,force:true});
await mkdir('dist');
for(const file of ['index.html','about.html','experiences.html','faq.html','experience-pause-play.html','experience-rishikesh.html','interest.html']) await cp(file,`dist/${file}`);
await cp('assets','dist/assets',{recursive:true});
