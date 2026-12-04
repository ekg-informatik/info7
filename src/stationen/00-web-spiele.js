/* ---------- Web-Spiele für Informatik 7 (seit 04.12.2026) ----------
   Gleicher Laptop und gleiche Effekte wie die Agenten-Spiele aus Info 5 (00-spiele*.js), Inhalt: HTML und Webseiten.
   webSurfer  – echte kleine Website im Laptop-Browser: Links anklicken, Ziel erreichen, kaputten Link finden
   codeKlick  – eine Code-Zeile, Fragen dazu: auf das richtige Stück klicken
   codePuzzle – Code-Stücke in die richtige Reihenfolge klicken, dann zeigt der Browser das Ergebnis */

const wsEsc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
/* Code-Stück farbig wie im Editor */
function wsFarbe(t){const e=wsEsc(t);
  if(/^&lt;\/?[a-z0-9!]/i.test(e))return e.replace(/^(&lt;\/?)([a-z0-9!]+)/i,'<span class="c-k">$1</span><span class="c-t">$2</span>').replace(/(&gt;)$/,'<span class="c-k">$1</span>');
  if(/^[a-z-]+=/.test(t))return e.replace(/^([a-z-]+)(=)(.*)$/,'<span class="c-a">$1</span><span class="c-k">$2</span><span class="c-s">$3</span>');
  if(/^&gt;$/.test(e))return `<span class="c-k">${e}</span>`;
  if(/^&quot;.*&quot;$/.test(e))return `<span class="c-s">${e}</span>`;
  return `<span class="c-x">${e}</span>`}

/* ===== 1. Web-Surfer: Website im Laptop. Missionen: {ziel:"datei.html", text, max} oder {kaputt:true, text} ===== */
function webSurfer({titel,punkte=10,merke,auftrag,seiten,start="index.html",missionen:M_,art="Surfen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const M=weniger(M_,.7,2),d=ctx.daten.lp||(ctx.daten.lp={});d.m=d.m||0;d.f=d.f||0;let aus=false,akt=start,klicks=0,verlauf=[start],warte=false;
  const fertig=()=>d.m>=M.length;
  const seite=n=>{const s=seiten[n];
    if(!s)return`<div class="ws-404"><b>404</b><p>Seite nicht gefunden</p><small>Die Datei <code>${wsEsc(n)}</code> gibt es nicht im Ordner.</small></div>`;
    return`<div class="ws-seite" style="--f:${s.farbe||"#7a5af5"}"><nav class="ws-menue">${(s.menue||[]).map(([t,z])=>`<a data-z="${wsEsc(z)}">${esc(t)}</a>`).join("")}</nav>
      <div class="ws-hero"><span>${s.emoji||"📄"}</span><h3>${esc(s.titel)}</h3></div><p>${s.text||""}</p>
      ${s.links?.length?`<div class="ws-links">${s.links.map(([t,z])=>`<a data-z="${wsEsc(z)}">${esc(t)}</a>`).join("")}</div>`:""}</div>`};
  const zeichne=()=>{const m=M[Math.min(d.m,M.length-1)];
    el.innerHTML=laptop(`<div class="kb-feld ws">
      <div class="ws-ziel">${fertig()?"🏁 Alles gefunden!":m.kaputt?"🔍 Finde den <b>kaputten Link</b>":`🎯 Ziel: <b>${esc(seiten[m.ziel]?.emoji||"")} ${esc(m.ziel)}</b>`}${!fertig()&&m.max?`<span class="ws-kl" id="wskl">Klicks: <b>${klicks}</b> / ${m.max}</span>`:""}</div>
      <div class="ws-browser"><div class="ws-leiste"><button class="ws-zur" id="wszur" aria-label="Zurück" ${verlauf.length>1?"":"disabled"}>←</button><div class="ws-adr">📄 meine-seite/<b id="wsadr">${wsEsc(akt)}</b></div></div>
        <div class="ws-inhalt" id="wsin">${seite(akt)}</div><div class="ws-status" id="wsst"></div></div></div>`,{leiste:"Browser",fort:[d.m,M.length]});
    if(fertig()){tfFertig(el,"Alle Missionen geschafft! 🏁");return}
    binde()};
  const binde=()=>{const fx=lpFx(el),st=el.querySelector("#wsst");
    el.querySelectorAll(".ws-inhalt a").forEach(a=>{
      a.onmouseenter=()=>{st.textContent="→ "+a.dataset.z;st.classList.add("an")};a.onmouseleave=()=>st.classList.remove("an");
      a.onclick=()=>{if(warte)return;geh(a.dataset.z,a)}});
    el.querySelector("#wszur").onclick=()=>{if(verlauf.length<2||warte)return;verlauf.pop();akt=verlauf[verlauf.length-1];klicks++;neu()};
  };
  const neu=()=>{const i=el.querySelector("#wsin");i.innerHTML=seite(akt);i.classList.remove("rein");void i.offsetWidth;i.classList.add("rein");
    el.querySelector("#wsadr").textContent=akt;el.querySelector("#wszur").disabled=verlauf.length<2;const k=el.querySelector("#wskl b");if(k)k.textContent=klicks;binde();pruef()};
  const geh=(z,a)=>{akt=z;verlauf.push(z);klicks++;neu()};
  const pruef=()=>{const m=M[d.m];const fx=lpFx(el);
    if(m.kaputt&&!seiten[akt]){warte=true;lpSchrei(el,"404 GEFUNDEN!",`${akt} gibt es nicht`,"#f2643b");weiter();return}
    if(m.kaputt)return;
    if(akt===m.ziel){warte=true;lpSchrei(el,"ZIEL ERREICHT!",m.max&&klicks<=m.max?`in ${klicks} Klick${klicks===1?"":"s"}`:"","#19b48f");
      if(m.max&&klicks>m.max){d.f++;ctx.speichern()}weiter();return}
    if(!seiten[akt]){agentSag("Hoppla, 404! Diese Seite gibt es nicht. Geh zurück.","oops")}
    if(m.max&&klicks===m.max+1)agentSag("Das geht auch mit weniger Klicks. Schau dir die Links genau an.","oops")};
  const weiter=()=>{d.m++;ctx.speichern();setTimeout(()=>{if(aus)return;warte=false;akt=start;verlauf=[start];klicks=0;zeichne();if(fertig())ctx.geschafft(tfStrafe(punkte,d.f*2))},1500)};
  ctx.beimVerlassen(()=>{aus=true});
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f*2));return true}meldung(el,false,"Schaff zuerst alle Missionen im Browser.");return false};
  ctx.loesung=()=>{d.m=M.length;ctx.speichern();zeichne()};
}}}

/* ===== 2. Code-Klick: Code-Zeile aus Stücken [text, schlüssel]. Fragen [frage, schlüssel, etikett] → aufs richtige Stück klicken ===== */
function codeKlick({titel,punkte=10,merke,auftrag,runden:R_,art="Code lesen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const R=R_,d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;d.q=d.q||0;d.f=d.f||0;let warte=false;
  const fertig=()=>d.r>=R.length;
  const zeichne=()=>{const r=R[Math.min(d.r,R.length-1)];
    if(fertig()){el.innerHTML=laptop(`<div class="kb-feld ck"></div>`,{leiste:"Code-Leser",fort:[R.length,R.length]});tfFertig(el,"Code gelesen wie ein Profi! 🧠");return}
    const q=r.fragen[d.q],gezeigt=r.fragen.slice(0,d.q);
    el.innerHTML=laptop(`<div class="kb-feld ck"><div class="ck-frage rein" id="ckf">${q[0]}</div>
      <div class="ck-editor"><div class="ck-kopf"><i></i><i></i><i></i><span>${esc(r.datei||"index.html")}</span></div>
      <div class="ck-zeile">${r.teile.map(([t,k],i)=>{const g=gezeigt.find(x=>x[1]===k);return`<button class="ck-t${g?" ok":""}" data-k="${k}" data-i="${i}">${wsFarbe(t)}${g?`<em>${g[2]||""}</em>`:""}</button>`}).join("")}</div></div>
      ${r.zeigt?`<div class="ck-vorschau"><small>Im Browser:</small><div>${r.zeigt}</div></div>`:""}</div>`,{leiste:"Code-Leser",fort:[d.r,R.length]});
    const fx=lpFx(el);
    el.querySelectorAll(".ck-t").forEach(b=>b.onclick=()=>{if(warte||b.classList.contains("ok"))return;
      if(b.dataset.k===q[1]){warte=true;el.querySelectorAll(`.ck-t[data-k="${q[1]}"]`).forEach(x=>{x.classList.add("ok");x.insertAdjacentHTML("beforeend",`<em>${q[2]||""}</em>`)});
        fx.jubel(b,lpZuf(["Genau!","Richtig!","Stark!"]));const m=fx.rel(b);lpFunken(el,m.x,m.y,8);d.q++;
        if(d.q>=r.fragen.length){d.q=0;d.r++;ctx.speichern();setTimeout(()=>{warte=false;if(d.r>=R.length){lpSchrei(el,"CODE GEKNACKT!","","#19b48f");zeichne();ctx.geschafft(tfStrafe(punkte,d.f))}else{lpSchrei(el,"NÄCHSTE ZEILE!","","#7a5af5",true);zeichne()}},900)}
        else{ctx.speichern();setTimeout(()=>{warte=false;zeichne()},650)}}
      else{d.f++;ctx.speichern();ctx.fehler();fx.nein(b,"Nicht das!");if(q[3])agentSag(q[3],"oops")}})};
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Beantworte zuerst alle Fragen zum Code.");return false};
  ctx.loesung=()=>{d.r=R.length;ctx.speichern();zeichne()};
}}}

/* ===== 3. Code-Puzzle: Stücke in der richtigen Reihenfolge anklicken. runden:[{text, teile:[...], extra:[...], zeigt:"HTML fürs Ergebnis"}] ===== */
function codePuzzle({titel,punkte=10,merke,auftrag,runden:R_,art="Code bauen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const R=R_,d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;d.f=d.f||0;let gelegt=[],warte=false,mix=null;
  const fertig=()=>d.r>=R.length;
  const zeichne=()=>{const r=R[Math.min(d.r,R.length-1)];
    if(fertig()){el.innerHTML=laptop(`<div class="kb-feld cp"></div>`,{leiste:"Code-Baukasten",fort:[R.length,R.length]});tfFertig(el,"Alles gebaut! 🧩");return}
    if(!mix)mix=lpMisch([...r.teile.map((t,i)=>({t,i})),...(r.extra||[]).map(t=>({t,i:-1}))]);
    el.innerHTML=laptop(`<div class="kb-feld cp"><div class="cp-auftrag">${r.text}</div>
      <div class="cp-zeile" id="cpz">${gelegt.length?gelegt.map((m,k)=>`<button class="cp-t gelegt" data-g="${k}">${wsFarbe(mix[m].t)}</button>`).join(""):`<span class="cp-leer">Klick die Stücke unten der Reihe nach an …</span>`}<i class="cp-cursor"></i></div>
      <div class="cp-vorrat">${mix.map((m,k)=>`<button class="cp-t${gelegt.includes(k)?" weg":""}" data-m="${k}">${wsFarbe(m.t)}</button>`).join("")}</div>
      <div class="cp-ergebnis" id="cpe"></div></div>`,{leiste:"Code-Baukasten",fort:[d.r,R.length]});
    const fx=lpFx(el);
    el.querySelectorAll(".cp-vorrat .cp-t").forEach(b=>b.onclick=()=>{if(warte||b.classList.contains("weg"))return;const k=+b.dataset.m,soll=gelegt.length;
      if(mix[k].i===soll||(mix[k].i>=0&&r.teile[mix[k].i]===r.teile[soll])){gelegt.push(k);
        if(gelegt.length===r.teile.length){warte=true;zeichne();const z=el.querySelector("#cpz");z.classList.add("fertig");const e=el.querySelector("#cpe");
          e.innerHTML=`<small>Im Browser:</small><div class="cp-zeigt">${r.zeigt||""}</div>`;e.classList.add("an");lpSchrei(el,"PASST!","","#19b48f",true);
          d.r++;ctx.speichern();setTimeout(()=>{gelegt=[];mix=null;warte=false;zeichne();if(fertig()){lpSchrei(el,"BAUMEISTER!","","#19b48f");ctx.geschafft(tfStrafe(punkte,d.f))}},1900)}
        else{zeichne();const g=el.querySelectorAll(".cp-zeile .cp-t");const n=g[g.length-1];n?.classList.add("plopp")}}
      else{d.f++;ctx.speichern();ctx.fehler();fx.nein(b,mix[k].i<0?"Das gehört nicht rein!":"Noch nicht dran!");if(mix[k].i<0&&r.warum)agentSag(r.warum,"oops")}});
    el.querySelectorAll(".cp-zeile .cp-t").forEach(b=>b.onclick=()=>{if(warte)return;gelegt=gelegt.slice(0,+b.dataset.g);zeichne()})};
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Bau zuerst alle Code-Zeilen.");return false};
  ctx.loesung=()=>{d.r=R.length;ctx.speichern();zeichne()};
}}}

/* ===== 4. Web-Wisch: Karte mit Code oder Dateiname → links / rechts. karten:[[anzeige(HTML), rechts?, grund]] ===== */
const webWisch=({titel,punkte=10,merke,auftrag,karten,links=["💥","kaputt"],rechts=["✅","klappt"],klein="Code",art="Prüfen"})=>wischSpiel({titel,punkte,merke,auftrag,art,karten,leiste:"Code-Check",fertigText:"Alles geprüft! 🔍",kls:"ww-karte",
  links,rechts,html:k=>`<small>${klein}</small><b class="ww-code">${k[0]}</b>`,istRechts:k=>k[1],grund:k=>k[2],
  okText:w=>w?lpZuf(["Klappt! ✅","Richtig!"]):lpZuf(["Erwischt! 💥","Kaputt erkannt!"]),fehlText:k=>k[2]?k[2].replace(/<[^>]+>/g,""):"Schau noch mal genau hin."});

/* ===== 5. Code-Invasion: UFOs tragen Code-Stücke. Abtippen = Laser. Übt die Sonderzeichen < > / = " ===== */
const CI_HILFE=`<div class="ci-hilfe"><span><kbd>&lt;</kbd> Taste links neben Y</span><span><kbd>&gt;</kbd> ⇧ + &lt;</span><span><kbd>/</kbd> ⇧ + 7</span><span><kbd>=</kbd> ⇧ + 0</span><span><kbd>"</kbd> ⇧ + 2</span></div>`;
function codeInvasion({titel,punkte=15,merke,auftrag,wellen:W_,boss,art="Tippen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const L=leicht(),W=[...W_.map(w=>({...w,n:L?Math.ceil(w.n*.6):w.n})),...(boss?[{s:"MUTTERSCHIFF!",sub:"Tipp die ganze Zeile!",boss}]:[])];
  const d=ctx.daten.lp||(ctx.daten.lp={});d.f=d.f||0;let w=-1,treffer=0,us=[],raf=0,letzt=performance.now(),live=false,aus=false,lock=null;const tims=[];
  el.innerHTML=laptop(`<div class="kb-feld ti ci"><div class="ti-feld" id="tif">${Array.from({length:40},(_,i)=>`<i class="ti-stern" style="left:${(i*53)%100}%;top:${(i*37)%92}%;--v:${(i%7)*.3}s"></i>`).join("")}<div class="ti-kanone" id="tik">🚀</div></div><div class="ar-zahl" id="tiz">🛸 bereit</div>${CI_HILFE}</div>`,{leiste:"Code-Invasion"});
  const F=el.querySelector("#tif"),fx=lpFx(el),z=el.querySelector("#tiz"),FARB=["#ff9fb8","#8fe0a8","#ffbf7a","#c3a6ff","#8fb8ff"];
  if(d.fertig){tfFertig(el,"Code-Invasion abgewehrt! 🌍");ctx.pruefer=()=>{ctx.geschafft(punkte);return true};return}
  const wort=(t,i)=>[...t].map((c,k)=>`<span class="${k<i?"ok":k===i?"jetzt":""}">${c===" "?"&nbsp;":wsEsc(c)}</span>`).join("");
  const neu=()=>{const W0=W[w],frei=W0.woerter.filter(t=>!us.some(u=>u.t[0]===t[0])),t=lpZuf(frei.length?frei:W0.woerter),b=document.createElement("div");b.className="ti-ufo ci-ufo";
    b.innerHTML=UFO(lpZuf(FARB))+`<b class="ci-wort">${wort(t,0)}</b>`;const u={el:b,t,i:0,x:20+Math.random()*(F.clientWidth-200),y:-80};F.append(b);us.push(u)};
  const laser=u=>{const k=el.querySelector("#tik"),a=fx.rel(k),b=fx.rel(u.el),s=document.createElement("i");s.className="ti-laser";
    const len=Math.hypot(b.x-a.x,b.y-a.y),ang=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;s.style.cssText=`left:${a.x}px;top:${a.y}px;width:${len}px;transform:rotate(${ang}deg)`;fx.schirm.append(s);setTimeout(()=>s.remove(),180);
    k.style.transform=`rotate(${ang+45}deg)`};
  const weiter=()=>{live=false;lock=null;us.forEach(u=>u.el.remove());us=[];
    if(w===W.length-1){lpSchrei(el,"INVASION GESTOPPT!","Du tippst Code wie ein Profi!","#19b48f");d.fertig=true;ctx.speichern();tims.push(setTimeout(()=>{tfFertig(el,"Code-Invasion abgewehrt! 🌍");ctx.geschafft(tfStrafe(punkte,d.f))},1500));return}
    if(w>=0)lpSchrei(el,"WELLE GESCHAFFT!","","#19b48f",true);tims.push(setTimeout(welle,w>=0?1100:0))};
  const welle=()=>{if(aus)return;w++;treffer=0;const W0=W[w];lpSchrei(el,W0.s,W0.sub);
    tims.push(setTimeout(()=>{live=true;if(W0.boss){const b=document.createElement("div");b.className="ti-ufo ci-ufo boss ci-boss";b.innerHTML=UFO("#7a5af5")+`<b class="ci-wort">${wort(W0.boss,0)}</b>`;
      const u={el:b,t:W0.boss,i:0,x:Math.max(10,F.clientWidth/2-200),y:24,boss:true};F.append(b);us.push(u);lock=u;z.innerHTML=`🛸 <b>0</b> / ${W0.boss.length} Zeichen`}else z.innerHTML=`🛸 <b>0</b> / ${W0.n}`},1500))};
  const schleife=t=>{if(aus)return;const dt=Math.min(.05,(t-letzt)/1000);letzt=t;
    if(live&&!W[w].boss&&us.length<2&&treffer+us.length<W[w].n)neu();
    const H=F.clientHeight;for(const u of us.slice()){if(!u.boss){u.y+=(L?12:17+w*5)*dt;if(u.y>H-70){u.el.classList.add("weg");us=us.filter(x=>x!==u);if(lock===u)lock=null;setTimeout(()=>u.el.remove(),300);agentSag("Eins ist durch! Weiter so!","oops")}}
      u.el.style.transform=`translate(${u.x}px,${u.y}px)`}
    raf=requestAnimationFrame(schleife)};
  const tipp=e=>{if(!live||aus)return;if(e.ctrlKey||e.metaKey||e.key.length!==1)return;if(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;e.preventDefault();const k=e.key,W0=W[w];
    let u=lock;if(!u){u=us.filter(x=>x.t[0]===k).sort((a,b)=>b.y-a.y)[0];if(u){lock=u;u.el.classList.add("lock")}}
    if(!u||u.t[u.i]!==k){d.f++;ctx.speichern();fx.blitz();const soll=u?u.t[u.i]:null;agentSag(soll?`Gesucht: ${soll===" "?"Leertaste":soll}`:`Kein UFO fängt mit ${k} an.`,"oops");return}
    u.i++;laser(u);u.el.querySelector(".ci-wort").innerHTML=wort(u.t,u.i);
    if(W0.boss)z.innerHTML=`🛸 <b>${u.i}</b> / ${u.t.length} Zeichen`;
    if(u.i>=u.t.length){const m=fx.rel(u.el);lock=null;us=us.filter(x=>x!==u);u.el.classList.add("platzt");setTimeout(()=>u.el.remove(),300);lpFunken(el,m.x,m.y,u.boss?24:10,u.boss?"#ff4d4d":"#ffd54a");
      fx.pop(m.x,m.y-40,lpZuf(["Treffer!","ZAP!","Weg!","BÄM!"]),"#0f7a5f");
      if(W0.boss){weiter();return}treffer++;z.innerHTML=`🛸 <b>${treffer}</b> / ${W0.n}`;if(treffer>=W0.n)weiter()}};
  document.addEventListener("keydown",tipp);
  ctx.beimVerlassen(()=>{aus=true;cancelAnimationFrame(raf);tims.forEach(clearTimeout);document.removeEventListener("keydown",tipp)});
  lpLos(el,()=>{raf=requestAnimationFrame(schleife);weiter()},()=>aus);
  ctx.pruefer=()=>{if(d.fertig){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Wehr zuerst alle Wellen ab.");return false};
  ctx.loesung=()=>{d.fertig=true;ctx.speichern()};
}}}
