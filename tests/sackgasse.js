/* Sackgassen-Test (Talib 25.12.2026): Kommt ein Kind aus jedem Labor wieder heraus, wenn es den Code löscht oder überschreibt?
   Pro Labor, einmal ohne die Teile davor („frisch“) und einmal der Reihe nach („reihe“):
   1. Alles markieren + löschen, dann Unsinn darüber tippen, Zeilen am Rand löschen: Code muss fest bleiben oder „Zurückholen“ muss kommen und helfen.
   2. Nur über die Lücken lösbar? Echte Tastatur, Werte aus den Schritten.
   3. „Von vorn“ (zweimal tippen) bringt den Anfang des Teils zurück.
   In allen anderen Teilen: „Von vorn“ ist da, geht ohne Fehler und der Teil steht wieder am Anfang.
   Aufruf: node tests/sackgasse.js [station-id …]   (Server auf :8765) */
const {chromium}=require('playwright');
const URL='http://localhost:8765/';
(async()=>{
  const b=await chromium.launch(),probleme=[],zahl={fest:0,frei:0,andere:0};
  const ctxB=await b.newContext({viewport:{width:1366,height:657},serviceWorkers:'block'});const pg=await ctxB.newPage();const errs=[];pg.on('pageerror',e=>/serviceWorker/.test(e)||errs.push(String(e).slice(0,160)));
  await pg.addInitScript(()=>{try{localStorage.setItem('if7-kampfregel',JSON.stringify({an:false}));localStorage.setItem('if7-lbtour',JSON.stringify({geraet:1,bild:1,tabs:1}))}catch(e){}});
  /* Optionen der Labore für den Test sichtbar machen */
  await pg.route(/index\.html/,async r=>{const a=await r.fetch();let t=await a.text();t=t.replace('function labor(o){return{','function labor(o){return{_o:o,').replace(/zeige\(el,ctx\)\{labor\(\{/,'zeige(el,ctx){window._wk=labor({').replace(/schritte:w\(o\.schritte\)\}\)\.zeige\(el,ctx\)/,'schritte:w(o.schritte)});window._wk.zeige(el,ctx)');await r.fulfill({response:a,body:t})});
  const auf=async k=>{await pg.evaluate(k=>document.querySelector(`.steps i[data-sp="${k}"]`).click(),k);await pg.waitForTimeout(250)};
  const stand=()=>pg.evaluate(()=>JSON.stringify(laufend.prog.web.files));
  const vorn=async()=>{await pg.click('#vorn');await pg.click('#vorn');await pg.waitForTimeout(250)};
  await pg.goto(URL+'index.html#v');await pg.waitForTimeout(700);
  const ids=process.argv.slice(2).length?process.argv.slice(2):await pg.evaluate(()=>STATIONEN.filter(s=>!s.spiel).map(s=>s.id));
  for(const sid of ids)for(const modus of process.env.MODUS?[process.env.MODUS]:['frisch','reihe']){
    const n=await pg.evaluate(s=>STATIONEN.find(x=>x.id===s).schritte.length,sid);
    await pg.goto(URL+'index.html?'+modus+'#v/s/'+sid);await pg.waitForTimeout(600);
    for(let i=0;i<n;i++){const e0=errs.length;let wo=`${sid} Teil ${i+1} (${modus})`;const p=t=>probleme.push(`${wo}: ${t}`);
      try{
        if(modus==='frisch')await pg.evaluate(()=>{delete laufend.prog.web;laufend.prog.daten={};laufend.prog.punkte={}});
        await pg.evaluate(()=>{window._wk=null});await auf(i);
        const info=await pg.evaluate(()=>({titel:document.querySelector('h1').textContent,ta:!!document.querySelector('#lbta'),vorn:!!document.querySelector('#vorn'),fertig:!!window._ctx.geloest}));
        wo+=` „${info.titel}“`;
        if(info.fertig)continue;
        if(!info.vorn){p('kein Knopf „Von vorn“');continue}
        if(!info.ta){if(modus==='reihe')continue;zahl.andere++;
          /* ein paar Klicks, dann von vorn */
          const vorher=await pg.evaluate(()=>document.querySelectorAll('#body button').length);
          for(let k=0;k<6;k++){await pg.evaluate(k=>{const L=[...document.querySelectorAll('#body button:not([disabled])')];if(L.length)L[k*3%L.length].click()},k);await pg.waitForTimeout(80)}
          if(await pg.$('#vorn')){await pg.evaluate(()=>{document.querySelector('#vorn').click();document.querySelector('#vorn').click()});await pg.waitForTimeout(300);
            const j=await pg.evaluate(()=>document.querySelectorAll('#body button').length);if(vorher&&!j)p('nach „Von vorn“ leer')}
          if(errs.length>e0)p('JS-Fehler '+errs.slice(e0).join(' | '));continue}
        const S0=await stand();
        const fest=await pg.evaluate(()=>{const d=window._ctx.daten,o=(window._wk||STATIONEN.find(s=>s.id===laufend.st.id).schritte[laufend.prog.schritt])._o;return !!((o.luecke||o.zeileF||o.fest)&&d.fest&&lbSchloss(d.startF,o.auch,o.fest))});
        zahl[fest?'fest':'frei']++;
        const alles=async t=>{await pg.focus('#lbta');await pg.keyboard.press('Control+A');if(t)await pg.keyboard.insertText(t);else await pg.keyboard.press('Backspace');await pg.waitForTimeout(60)};
        for(const t of ['','asdf',"</h1>\n\n"]){await alles(t);
          if(fest){if(await stand()!==S0){p('Schloss hält nicht bei '+JSON.stringify(t));break}}
          else{await pg.waitForTimeout(400);const k=await pg.$('.lb-melder button');if(!k){p('kein „Zurückholen“ bei '+JSON.stringify(t));break}
            await k.click();await pg.waitForTimeout(80);if(await stand()!==S0){p('Zurückholen stellt nicht her');break}}}
        if(fest&&!await pg.$('.lb-melder'))p('kein Hinweis beim Schloss');
        /* Teil verlassen und wiederkommen: heil? (freie Labore: vorher alles löschen) */
        if(!fest){await alles('');await auf(i);if(await stand()!==S0)p('Wiederkommen heilt nicht')}
        /* nur über die Lücken lösbar */
        if(fest){const W=await pg.evaluate(()=>{const o=(window._wk||STATIONEN.find(s=>s.id===laufend.st.id).schritte[laufend.prog.schritt])._o,F0=laufend.prog.web.files,st=lbSchloss(window._ctx.daten.startF,o.auch,o.fest);
            const L=[];for(const n in st){const m=st[n].exec(F0[n]);for(let k=2;k<m.length-1;k+=2)L.push([n,k,m[k]])}
            const tok=[...new Set((o.schritte||[]).flatMap(s=>[...String(s[0]).matchAll(/`([^`]+)`/g)].map(x=>x[1])).filter(x=>!/^</.test(x)))];
            const kand=l=>l[2]?[l[2],'',l[2].replace('hobbys','hobby').replace(/^ul$/,'ol')]:[...tok,'Ein ganzer Satz zum Testen',''];
            const mass={breit:1,sicht:1},x={geraet:'handy',mass,hatViewport:()=>true};
            const bau=w=>{const F={...F0};for(const n in st){const m=st[n].exec(F0[n]);let r='';for(let k=1;k<m.length;k++){const j=L.findIndex(l=>l[0]===n&&l[1]===k);r+=j>=0?w[j]:m[k]}F[n]=r}return F};
            const S=(o.schritte||[]).slice(0).map(s=>s[1]);
            const gut=w=>{const F=bau(w);let p=0;try{p=S.filter(f=>{try{return f(F,{...x,geklickt:[],ansicht:''})}catch(e){return false}}).length+(o.pruef(F,x)?50:0)}catch(e){}return p};
            const frage=o.frage&&!o.frageSofort;const ok=w=>gut(w)>=50&&(!frage||S[0](bau(w),{geklickt:[]}));
            let best=null;let r=7;const z=n=>{r=(r*1103515245+12345)%2147483648;return r%n};
            for(let t=0;t<400&&!best;t++){let w=L.map(l=>{const k=kand(l);return k[z(k.length)]}),g=gut(w);
              for(let u=0;u<4&&!ok(w);u++)for(let j=0;j<L.length;j++)for(const c of kand(L[j])){const v=[...w];v[j]=c;const h=gut(v);if(h>g||(frage&&ok(v))){w=v;g=h}}
              if(ok(w))best=w}
            return best?{w:best.map((v,j)=>({d:L[j][0],k:L[j][1],alt:L[j][2],v})),auf:!!(o.tour||o.klick||o.frage)}:{fehlt:L.map(l=>l.join('|')),tok}});
          if(!W.w)p('nicht über die Lücken lösbar: '+JSON.stringify(W));
          else{for(const g of W.w){if(g.v===g.alt)continue;
              await pg.evaluate(g=>{const t=[...document.querySelectorAll('.lb-tab[data-d]')].find(x=>x.dataset.d===g.d);if(!t.classList.contains('an'))t.click();
                const o=(window._wk||STATIONEN.find(s=>s.id===laufend.st.id).schritte[laufend.prog.schritt])._o,m=lbSchloss(window._ctx.daten.startF,o.auch,o.fest)[g.d].exec(laufend.prog.web.files[g.d]);let a=0;for(let k=1;k<g.k;k++)a+=m[k].length;
                const T=document.querySelector('#lbta');const voll=laufend.prog.web.files[g.d];if(T.value.length!==voll.length&&a>voll.indexOf('</head>'))a-=voll.length-T.value.length;T.focus();T.setSelectionRange(a,a+m[g.k].length)},g);
              if(g.v)await pg.keyboard.type(g.v);else await pg.keyboard.press('Backspace')}
            await pg.waitForTimeout(1300);
            const hin=await pg.evaluate(()=>document.querySelector('.lb-melder')?.textContent||'');if(/bleibt so|anderen Tab/.test(hin))p('Schloss stört beim richtigen Tippen');
            if(await pg.$('.lb-geraet button[data-g="handy"]')){await pg.click('.lb-geraet button[data-g="handy"]');await pg.waitForTimeout(900)}
            const ge=await pg.evaluate(()=>window._ctx.geloest);if(!ge&&!W.auf)p('richtig ausgefüllt, aber nicht geschafft: '+JSON.stringify(W.w))}}
        /* von vorn */
        if(await pg.$('#vorn')){await alles('xx');await vorn();if(await stand()!==S0)p('„Von vorn“ bringt nicht den Anfang zurück')}
        else await pg.evaluate(()=>document.querySelectorAll('.ag-ruf').forEach(x=>x.remove()));
        if(modus==='reihe'){await pg.evaluate(()=>{if(!window._ctx.geloest)window._ctx.loesung&&window._ctx.loesung()});await pg.waitForTimeout(150)}
        if(errs.length>e0)p('JS-Fehler '+errs.slice(e0).join(' | '));
      }catch(e){p('Test hängt: '+String(e.message).slice(0,160));await pg.goto(URL+'index.html?x'+i+'#v/s/'+sid);await pg.waitForTimeout(500)}
      await pg.evaluate(()=>document.querySelectorAll('.ag-ruf,dialog[open]').forEach(d=>d.close?d.close():d.remove())).catch(()=>{});
    }
    console.log(sid,modus,'fertig')}
  console.log(`Labore mit Schloss ${zahl.fest}, freie Labore ${zahl.frei}, andere Teile ${zahl.andere}`);
  console.log(probleme.length?probleme.join('\n'):'ALLES OK');await b.close();process.exit(probleme.length?1:0)})();
