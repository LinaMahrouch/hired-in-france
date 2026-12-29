#!/usr/bin/env node
// node scripts/build.mjs out.html my.interview.json   Checks an interview and makes the page.
import fs from 'fs';
const [out,file]=process.argv.slice(2);if(!out||!file){console.error('Usage: node build.mjs out.html my.interview.json');process.exit(1)}
let d;try{d=JSON.parse(fs.readFileSync(file,'utf8'))}catch(e){console.error('Not valid JSON: '+e.message);process.exit(1)}
const bad=[],r=d.recruiter||{},qs=Array.isArray(d.questions)?d.questions:[];
for(const k of ['role','company'])if(!d[k])bad.push(`missing "${k}"`);
if(!['en','fr'].includes(d.lang))bad.push('"lang" must be "en" or "fr": it is the language of the interview');
if(!r.name)bad.push('recruiter needs a "name"');if(!['warm','rushed','sceptical'].includes(r.style))bad.push('recruiter "style" must be warm, rushed or sceptical');if(r.look&&![1,2,3].includes(r.look))bad.push('recruiter "look" must be 1, 2 or 3');
if(qs.length<2||qs.length>8)bad.push('needs 2 to 8 questions');
qs.forEach((q,i)=>{const w='question '+(i+1);if(!q.ask)bad.push(w+': missing "ask"');if(!Array.isArray(q.points)||!q.points.length||q.points.length>4){bad.push(w+': needs 1 to 4 points');return}
 q.points.forEach(p=>{if(!p.label||p.label.length>22)bad.push(`${w}: each point needs a "label" of 22 characters or fewer ("${p.label||''}")`);if(!Array.isArray(p.words)||p.words.length<(p.words?.[0]==='#'?1:3))bad.push(`${w}, "${p.label}": give at least 3 "words" to listen for, or "#" for any number`);(p.words||[]).forEach(x=>{if(x!=='#'&&x.length<3)bad.push(`${w}, "${p.label}": "${x}" is too short and would match by accident`)})})});
const n=qs.reduce((a,q)=>a+(q.points?.length||0),0);if(n>18)bad.push(`${n} points is too many for the desk. Keep to 18`);
if(d.example&&(d.example.hit||[]).length!==qs.length)bad.push('"example.hit" needs one list per question');
if(bad.length){console.error('Not built:\n- '+bad.join('\n- '));process.exit(1)}
fs.writeFileSync(out,fs.readFileSync(new URL('../assets/interview.html',import.meta.url),'utf8').replace('__INTERVIEW__',()=>JSON.stringify(d).replace(/</g,'\\u003c')));console.log(`${out}: ${qs.length} questions, ${n} points, ${r.name} (${r.style})`);
