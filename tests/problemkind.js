/* Testbot „Problem-Kind“ (Sicherheitsnetz, Talib 19.12.2026): spielt jeden Teil wie ein Kind, das alles falsch macht.
   Pro Teil, an PC (1366×657) und iPad quer (1180×820, Touch):
   1. Teil öffnen, 25 zufällige Klicks/Tipps auf Knöpfe und Felder, Unsinn in Eingabefelder, Code komplett löschen.
   2. Teil neu öffnen (wie Seite neu laden), wieder Chaos.
   3. Danach muss der Teil noch lösbar sein (Lösung zeigen → geschafft) und es darf keinen JS-Fehler geben.
   4. Prüft: Seite scrollt nicht seitlich, Aufgabenfeld ragt nicht aus dem Bildschirm.
   Aufruf: node tests/problemkind.js [station-id ...]   (Server auf :8765, siehe tests/alle.sh)
   Ergebnis: Liste der Probleme, Exit-Code 1 bei Fehlern. Screenshots der Problemfälle in /tmp/problemkind/. */
const {chromium}=require('playwright');
const fs=require('fs');
const URL='http://localhost:8765/';
const GERAETE=[['PC',{viewport:{width:1366,height:657}}],['iPad',{viewport:{width:1180,height:820},hasTouch:true,isMobile:true,deviceScaleFactor:1}]];
let seed=7;const zufall=n=>{seed=(seed*1103515245+12345)%2147483648;return seed%n};
const UNSINN=['','asdf','<<<','</h1>','😀😀','   ','1234567890'.repeat(8),'<script>alert(1)</script>','ÄÖÜß','\n\n\n'];
fs.mkdirSync('/tmp/problemkind',{recursive:true});
async function chaos(pg,runden){
  for(let r=0;r<runden;r++){
    const ziele=await pg.evaluate(()=>{const sel='#body button:not([disabled]),#body [draggable],#body input,#body textarea,#body [contenteditable],#body .lb-ed,#body [data-k],#body [data-i],#body li,#body .karte';
      return [...document.querySelectorAll(sel)].filter(e=>{const b=e.getBoundingClientRect();return b.width>4&&b.height>4&&b.top>=0&&b.bottom<=innerHeight}).length});
    if(!ziele)break;
    const k=zufall(ziele),aktion=zufall(4);
    try{
      const h=await pg.evaluateHandle(([k])=>{const sel='#body button:not([disabled]),#body [draggable],#body input,#body textarea,#body [contenteditable],#body .lb-ed,#body [data-k],#body [data-i],#body li,#body .karte';
        return [...document.querySelectorAll(sel)].filter(e=>{const b=e.getBoundingClientRect();return b.width>4&&b.height>4&&b.top>=0&&b.bottom<=innerHeight})[k]},[k]);
      const el=h.asElement();if(!el)continue;
      const tag=await el.evaluate(e=>e.tagName+(e.isContentEditable?'CE':''));
      if(/INPUT|TEXTAREA|CE/.test(tag)){
        await el.click({timeout:800}).catch(()=>{});
        if(aktion===0){await pg.keyboard.press('Control+A');await pg.keyboard.press('Backspace')}   // alles löschen
        else await pg.keyboard.type(UNSINN[zufall(UNSINN.length)],{delay:0});
        if(aktion===3)await pg.keyboard.press('Enter');
      }else if(aktion===1){const b=await el.boundingBox();if(b){await pg.mouse.move(b.x+b.width/2,b.y+b.height/2);await pg.mouse.down();await pg.mouse.move(b.x+zufall(600)-300,b.y+zufall(400)-200,{steps:4});await pg.mouse.up()}}   // irgendwohin ziehen
      else{await el.click({timeout:800,force:true}).catch(()=>{});if(aktion===2)await el.click({timeout:300,force:true}).catch(()=>{})}   // klicken, manchmal doppelt
    }catch(e){}
    await pg.waitForTimeout(60);
  }
  /* Code in Editoren komplett löschen */
  await pg.evaluate(()=>{document.querySelectorAll('#body textarea').forEach(t=>{t.value='';t.dispatchEvent(new Event('input',{bubbles:true}))})}).catch(()=>{});
}
async function pruefeLayout(pg){return pg.evaluate(()=>{const p=[];const se=document.scrollingElement;
  if(se.scrollWidth>innerWidth+2)p.push(`seitlich scrollbar (${se.scrollWidth}px)`);
  const b=document.querySelector('#body');if(b){const r=b.getBoundingClientRect();if(r.bottom>innerHeight+40)p.push(`Aufgabe ragt ${Math.round(r.bottom-innerHeight)}px nach unten raus`)}
  return p})}
(async()=>{
  const b=await chromium.launch();const probleme=[];
  for(const [gname,opt] of GERAETE){
    const ctxB=await b.newContext(opt);const pg=await ctxB.newPage();const errs=[];
    pg.on('pageerror',e=>errs.push(String(e).slice(0,160)));
    await pg.addInitScript(()=>{try{localStorage.setItem('if7-kampfregel',JSON.stringify({an:false}))}catch(e){}window.alert=()=>{};window.confirm=()=>true;window.prompt=()=>''});
    await pg.goto(URL+'index.html#v');await pg.waitForTimeout(700);
    const ids=process.argv.slice(2).length?process.argv.slice(2):await pg.evaluate(()=>STATIONEN.filter(s=>!s.spiel).map(s=>s.id));
    for(const sid of ids){
      const n=await pg.evaluate(s=>STATIONEN.find(x=>x.id===s).schritte.length,sid);
      await pg.goto(URL+'index.html#v/s/'+sid);await pg.waitForTimeout(600);
      for(let i=0;i<n;i++){
        const e0=errs.length,hier=`${gname} ${sid} Teil ${i+1}`;
        try{
          await pg.evaluate(k=>document.querySelector(`.steps i[data-sp="${k}"]`).click(),i);await pg.waitForTimeout(400);
          const titel=await pg.evaluate(()=>document.querySelector('h1')?.textContent||'');
          for(const l of await pruefeLayout(pg))probleme.push(`${hier} (${titel}): ${l}`);
          await chaos(pg,25);
          /* neu öffnen = Seite neu laden mitten im Teil */
          await pg.evaluate(k=>document.querySelector(`.steps i[data-sp="${k}"]`)?.click(),i);await pg.waitForTimeout(400);
          await chaos(pg,10);
          await pg.evaluate(k=>document.querySelector(`.steps i[data-sp="${k}"]`)?.click(),i);await pg.waitForTimeout(400);
          const r=await pg.evaluate(async()=>{const c=window._ctx;if(!c)return'kein Teil';if(!c.loesung)return'ohne Lösung';
            /* Teile mit mehreren Runden: Lösung bis zu 10-mal zeigen lassen */
            for(let k=0;k<10&&!c.geloest;k++){try{c.loesung()}catch(e){return'Lösung stürzt ab: '+e.message}
              await new Promise(r=>setTimeout(r,1300));
              try{if(!c.geloest&&c.pruefer)c.pruefer()}catch(e){return'Prüfen stürzt ab: '+e.message}
              if(window._ctx!==c)return'ok'}
            return c.geloest?'ok':'nach Chaos nicht mehr lösbar'});
          if(r!=='ok'&&r!=='ohne Lösung')probleme.push(`${hier} (${titel}): ${r}`);
          if(errs.length>e0)probleme.push(`${hier} (${titel}): JS-Fehler ${errs.slice(e0).join(' | ')}`);
          if(r!=='ok'&&r!=='ohne Lösung'||errs.length>e0)await pg.screenshot({path:`/tmp/problemkind/${gname}-${sid}-${i+1}.png`});
        }catch(e){probleme.push(`${hier}: Test hängt (${String(e.message).slice(0,100)})`);await pg.goto(URL+'index.html#v/s/'+sid);await pg.waitForTimeout(600)}
        /* offene Karten/Dialoge schließen */
        await pg.evaluate(()=>{document.querySelectorAll('.ag-ruf,dialog[open]').forEach(d=>d.close?d.close():d.remove())}).catch(()=>{});
      }
      console.log(`${gname} ${sid}: ${n} Teile`);
    }
    await ctxB.close();
  }
  await b.close();
  console.log(probleme.length?probleme.join('\n'):'ALLES OK');
  process.exit(probleme.length?1:0);
})();
