'use strict';
const assert=require('node:assert/strict');
require('./web/railnova.js');
const engine=globalThis.RailNova;
const questions = {
 fr:["Mon train est arrivé avec 75 minutes de retard. J’ai payé 80 €. Quelle indemnité demander ?","Je souhaite voyager avec un vélo non plié. Comment réserver une place vélo ?","Mon train a été annulé par RailNova. Mon billet Saver est-il remboursable ?","Mon retard m’a fait manquer un concert. Qui rembourse mon entrée ?"],
 en:["I paid EUR 80 and arrived 75 minutes late. What compensation can I request?","How do I reserve a space for a full-size bicycle?","RailNova cancelled my train. Can I get a refund for my Saver ticket?","My train was late and I missed a concert. Who pays me back?"]
};
for(const [lang,rows] of Object.entries(questions)){
 const run=q=>engine.analyse(q,lang);
 assert.match(run(rows[0]).answer,/20[.,]00/);
 assert.equal(run(rows[1]).shown[0].id,'P16');
 assert.equal(run(rows[2]).shown[0].id,'P30');
 assert.equal(run(rows[3]).pass,false);
 assert.equal(run('').pass,false);
 for(const [minutes,amount] of [[60,0],[61,20],[119,20],[120,40]]){
   const decision=run(rows[0].replace('75',minutes));
   assert.ok(decision.answer.includes(amount+(lang==='fr'?',00':'.00')),decision.answer);
   assert.equal(decision.pass,false);
 }
}
console.log('Bilingual examples and boundary checks passed.');
