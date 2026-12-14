'use strict';
require('./web/railnova.js');
const fs = require('node:fs');
function run(model,cases){
 const z=cases.map(({id,q,ref})=>{
 const rank=m=>model.ranking.en(q,m),cos=rank('cosine'),bm=rank('bm25'),hit=r=>ref?(r.findIndex(x=>x.id===ref)+1):null;
 const fusion=cos.map((d,i)=>({id:d.id,score:1/(11+i)+1/(11+bm.findIndex(b=>b.id===d.id))})).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
 const topic=model.cards.find(c=>c.id===ref)?.cat;
 const team=cos[0].category,filtered=cos.filter(d=>d.category===team);
 return {id,ref,top:cos.slice(0,3).map(c=>c.id),score:cos[0].score,margin:cos[0].score-cos[1].score,correct:cos[0].id===ref,teamOK:team===topic,cos:hit(cos),bm:hit(bm),rrf:hit(fusion),filter:hit(filtered)||31};});
 const rated=z.filter(o=>o.ref),count=(k,n)=>rated.filter(o=>o[k]<=n).length;
 const summary=Object.fromEntries(['cos','bm','rrf','filter'].map(k=>[k,[count(k,1),count(k,3),rated.reduce((a,x)=>a+(x[k]<=30?1/x[k]:0),0)/rated.length]]));
 const risk=Array.from({length:21},(_,i)=>i/20).map(t=>{const sel=z.filter(o=>o.score>=t),wrong=sel.filter(s=>!s.correct).length;return [t,sel.length,wrong,z.length-sel.length+wrong*5]});
 return {summary,risk,teams:rated.filter(o=>o.teamOK).length,items:z}
}
const sample = JSON.parse(fs.readFileSync(__dirname+'/sample.json','utf8'));
const evaluate = items => run(globalThis.RailNova,items);
if(require.main===module){
  const cases=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2],'utf8')):sample;
  const results=evaluate(cases);
  console.log(JSON.stringify(results,null,2));
}
module.exports=evaluate;

