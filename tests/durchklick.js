/* Testbot „Durchklicker“ (seit 21.12.2026, nach Station 6: Kinder haben Teile ohne Lesen durchgeklickt).
   Spielt jeden Teil wie ein Kind, das NICHT liest: nur wahllose Klicks auf Knöpfe/Karten/Zeilen und Pfeiltasten.
   Pro Teil höchstens 40 Aktionen. Wird der Teil dabei gelöst, ist er „durchklickbar“ – dann muss er umgebaut werden
   (Klickziele, die man nur mit Lesen findet; falsche Runden kommen wieder; weniger Auswahl, die man ausprobieren kann).
   Zusätzlich: Wörter, die das Kind lesen muss (Auftrag + Spielfeld). Über 70 Wörter = „textlastig“.
   Aufruf: node tests/durchklick.js [station-id ...]   (Server auf :8765: python3 -m http.server 8765)
   Läuft in Info5 und Info7 gleich (gleiche Datei in beiden Repos). Exit-Code 1, wenn ein Teil durchklickbar ist. */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/';
const MAX=+(process.env.MAX||40),VERSUCHE=+(process.env.VERSUCHE||2);
let seed=11;const zufall=n=>{seed=(seed*1103515245+12345)%2147483648;return seed%n};
const SEL='#body button:not([disabled]),#body [data-k],#body [data-i],#body [data-w],#body a,#body .karte,#body li,#body svg';
(async()=>{
  const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1366,height:657}});const errs=[];
  pg.on('pageerror',e=>errs.push(String(e).slice(0,160)));
  await pg.addInitScript(()=>{try{localStorage.setItem('if7-kampfregel',JSON.stringify({an:false}))}catch(e){}window.alert=()=>{};window.confirm=()=>true;window.prompt=()=>''});
  await pg.goto(URL+'index.html#v');await pg.waitForTimeout(700);
  const ids=process.argv.slice(2).length?process.argv.slice(2):await pg.evaluate(()=>STATIONEN.filter(s=>!s.spiel&&!s.archiv&&!s.entwurf).map(s=>s.id));
  const durch=[],viel=[];let teile=0;
  for(const sid of ids){
    const n=await pg.evaluate(s=>STATIONEN.find(x=>x.id===s)?.schritte.length||0,sid);
    for(let i=0;i<n;i++){teile++;let geloest=false,aktionen=0,woerter=0,titel='';
      for(let v=0;v<VERSUCHE&&!geloest;v++){
        await pg.goto('about:blank');await pg.goto(URL+'index.html#v/s/'+sid);await pg.waitForTimeout(450);   // neu laden: Vorschau-Stand leer
        await pg.evaluate(()=>{try{window.kampfTeilGeschafft=()=>{}}catch(e){}});
        await pg.evaluate(k=>{const e=document.querySelector(`.steps i[data-sp="${k}"]`);e&&e.click()},i);await pg.waitForTimeout(500);
        await pg.evaluate(()=>{document.querySelector('#loesung')?.remove();const ctx=window._ctx;if(ctx)ctx.loesung=null});
        if(!titel){titel=await pg.evaluate(()=>document.querySelector('h1')?.textContent||'');
          woerter=await pg.evaluate(()=>{const t=(document.querySelector('.lp-auftrag')?.innerText||'')+' '+(document.querySelector('#body')?.innerText||'')+' '+(document.querySelector('.merke')?.innerText||'');return t.split(/\s+/).filter(w=>/[A-Za-zÄÖÜäöüß]{2,}/.test(w)).length})}
        if(await pg.evaluate(()=>!!window._ctx?.geloest))continue;
        for(aktionen=0;aktionen<MAX;aktionen++){
          if(zufall(6)===0){await pg.keyboard.press(['ArrowLeft','ArrowRight','Enter'][zufall(3)]).catch(()=>{})}
          else{const k=await pg.evaluate(sel=>[...document.querySelectorAll(sel)].filter(e=>{const r=e.getBoundingClientRect();return r.width>6&&r.height>6&&r.top>=0&&r.bottom<=innerHeight&&!e.closest('#hilfe')}).length,SEL);
            if(!k)break;const z=zufall(k);
            await pg.evaluate(([sel,z])=>{const e=[...document.querySelectorAll(sel)].filter(e=>{const r=e.getBoundingClientRect();return r.width>6&&r.height>6&&r.top>=0&&r.bottom<=innerHeight&&!e.closest('#hilfe')})[z];
              const r=e.getBoundingClientRect(),x=r.left+Math.random()*r.width,y=r.top+Math.random()*r.height,o={bubbles:true,clientX:x,clientY:y,pointerType:'mouse'};
              e.dispatchEvent(new PointerEvent('pointerenter',o));e.dispatchEvent(new PointerEvent('pointerdown',o));e.dispatchEvent(new PointerEvent('pointerup',o));e.dispatchEvent(new MouseEvent('click',{...o,detail:1}))},[SEL,z]).catch(()=>{})}
          await pg.waitForTimeout(90);
          if(await pg.evaluate(()=>!!window._ctx?.geloest)){geloest=true;break}}
      }
      const z=`${sid} Teil ${i+1} „${titel}“`;
      if(geloest)durch.push(`${z}: nach ${aktionen+1} wahllosen Klicks gelöst`);
      if(woerter>70)viel.push(`${z}: ${woerter} Wörter`);
      process.stdout.write(geloest?`\n  X ${z}: nach ${aktionen+1} Klicks gelöst\n`:'.');
    }
    process.stdout.write(' '+sid+'\n');
  }
  console.log(`\n${teile} Teile geprüft.`);
  console.log(`\nDURCHKLICKBAR (${durch.length}):\n`+(durch.join('\n')||'keine'));
  console.log(`\nTEXTLASTIG (${viel.length}):\n`+(viel.join('\n')||'keine'));
  if(errs.length)console.log('\nJS-Fehler:\n'+[...new Set(errs)].join('\n'));
  await b.close();process.exit(durch.length?1:0)})();
