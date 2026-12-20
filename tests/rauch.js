/* Schneller Rauchtest in Node (ohne Python-Playwright): jede Station, jeder Teil öffnen, Lösung zeigen, auf JS-Fehler prüfen.
   Aufruf: node tests/rauch.js [station-id …]  (Server auf :8765) */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:1366,height:768}})).newPage();const errs=[];pg.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await pg.addInitScript(()=>{try{localStorage.setItem('if7-kampfregel',JSON.stringify({an:false}))}catch(e){}});
await pg.goto('http://localhost:8765/index.html#v');await pg.waitForTimeout(800);
const ids=process.argv.slice(2).length?process.argv.slice(2):await pg.evaluate(()=>STATIONEN.filter(s=>!s.spiel).map(s=>s.id));const f=[];
for(const sid of ids){const n=await pg.evaluate(s=>STATIONEN.find(x=>x.id===s).schritte.length,sid);await pg.goto('http://localhost:8765/index.html#v/s/'+sid);await pg.waitForTimeout(500);
 for(let i=0;i<n;i++){const e0=errs.length;await pg.evaluate(k=>document.querySelector(`.steps i[data-sp="${k}"]`).click(),i);await pg.waitForTimeout(350);
  const r=await pg.evaluate(()=>{const c=window._ctx;if(!c||!c.loesung)return'ok';try{c.loesung()}catch(e){return'Lösung: '+e.message}return'ok'});await pg.waitForTimeout(450);
  if(r!=='ok'||errs.length>e0)f.push(`${sid} Teil ${i+1}: ${r} ${errs.slice(e0).join(' | ')}`)}
 console.log(`${sid}: ${n} Teile`)}
await pg.goto('http://localhost:8765/lehrer/');await pg.waitForTimeout(1000);if(errs.length)f.push('Lehrer/sonst: '+errs.slice(-3).join(' | '));
console.log(f.length?f.join('\n'):'ALLES OK');await b.close();process.exit(f.length?1:0)})();
