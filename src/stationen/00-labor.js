/* =====================================================================
   WP7 · Code-Labor (seit 03.12.2026)
   Bausteine für die HTML-Stationen. Links ein Editor mit Farben, rechts ein Browser mit Live-Vorschau.
   Die Website des Kindes (alle Dateien) liegt stationsweit in prog.web und wird mit dem Stand gespeichert.
   - labor({...})   : Code schreiben, Prüfung am echten DOM (DOMParser), oft mit „jetzt im Browser anklicken“
   - bugJagd({...}) : Fehler im Code anklicken
   - blitz({...})   : schnelle Fragen mit drei bunten Antworten, Blitz-Bonus ohne Strafe
   ===================================================================== */
const LB_ASSETS={
  "bild.png":"data:image/svg+xml;utf8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360"><defs><linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#d8f1ff"/></linearGradient></defs><rect width="600" height="360" fill="url(#h)"/><circle cx="480" cy="80" r="44" fill="#ffd23f"/><path d="M0 260 Q150 180 300 250 T600 230 V360 H0Z" fill="#46c37b"/><path d="M0 300 Q200 240 380 300 T600 290 V360 H0Z" fill="#2fa865"/><rect x="250" y="150" width="34" height="120" rx="6" fill="#ff6b5b"/><circle cx="267" cy="130" r="38" fill="#ff8a4c"/><text x="40" y="70" font-family="Verdana" font-size="34" font-weight="bold" fill="#1b1f3b">bild.png</text></svg>`)
};
const lbKopf=o=>`<div class="lp-auftrag lb-auftrag"><span class="lp-tier">${tierInfo(agentTier()).emoji}</span><div class="lb-at"><b>${lbEsc(o.titel)}</b><p>${lbCode(o.auftrag||"")}</p></div><span class="lp-reakt"></span></div>`;
/* Dateinamen und Tags im Auftrag als Code zeigen */
const lbCode=t=>lbEsc(t).split(/`([^`]+)`/).map((x,k)=>k%2?`<code>${x}</code>`:x.replace(/\b([a-z0-9-]+\.(html|png))\b/g,"<code>$1</code>").replace(/\b(body|head|href|src|alt|style|title|img)\b/g,"<code>$1</code>")).join("");
const lbEsc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");

/* Syntax-Farben für HTML (mit style-Block: CSS bleibt einfarbig hell) */
function lbFarbe(src){
  let out="",i=0;
  while(i<src.length){
    if(src.startsWith("<!--",i)){const e=src.indexOf("-->",i);const j=e<0?src.length:e+3;out+=`<span class="t-cmt">${lbEsc(src.slice(i,j))}</span>`;i=j;continue}
    if(src[i]==="<"&&/[a-zA-Z!/]/.test(src[i+1]||"")){
      let j=i+1;out+=`<span class="t-pun">&lt;${src[j]==="/"?"/":""}</span>`;if(src[j]==="/")j++;
      let n="";while(j<src.length&&/[a-zA-Z0-9!]/.test(src[j]))n+=src[j++];
      out+=`<span class="t-tag">${lbEsc(n)}</span>`;
      while(j<src.length&&src[j]!==">"&&src[j]!=="<"){
        if(src[j]==='"'){let k=src.indexOf('"',j+1);const nl=src.indexOf("\n",j),gt=src.indexOf(">",j);
          if(k<0||(nl>=0&&nl<k))k=Math.min(gt<0?src.length:gt,nl<0?src.length:nl)-1;
          out+=`<span class="t-str">${lbEsc(src.slice(j,k+1))}</span>`;j=k+1}
        else if(/[a-zA-Z-]/.test(src[j])){let a="";while(j<src.length&&/[a-zA-Z-]/.test(src[j]))a+=src[j++];out+=`<span class="t-attr">${a}</span>`}
        else{out+=src[j]==="="?`<span class="t-pun">=</span>`:lbEsc(src[j]);j++}
      }
      if(src[j]===">"){out+=`<span class="t-pun">&gt;</span>`;j++}
      i=j;continue}
    let j=src.indexOf("<",i+1);if(j<0)j=src.length;out+=lbEsc(src.slice(i,j));i=j}
  return out+"\n";
}
const lbDoc=html=>new DOMParser().parseFromString(html||"","text/html");
/* Hat datei einen Link nach ziel (mit sichtbarem Text)? */
function lbLink(files,datei,ziel){if(files[datei]==null)return false;return[...lbDoc(files[datei]).querySelectorAll("a")].some(a=>(a.getAttribute("href")||"").trim()===ziel&&a.textContent.trim().length>0)}

const LB_SEITE404=n=>`<!DOCTYPE html><html><body style="margin:0;font-family:system-ui,sans-serif;display:grid;place-items:center;height:100vh;background:#fafafa;color:#333;text-align:center"><div><div style="font-size:60px">🔍</div><h1 style="font-size:46px;margin:6px 0">404</h1><p style="font-size:19px;margin:6px 16px">Die Datei <b>${n}</b> wurde nicht gefunden.</p><p style="color:#888;margin:6px 16px">Gibt es sie wirklich im Ordner <i>meine-seite</i>?</p></div></body></html>`;
const LB_AUSSEN=u=>`<!DOCTYPE html><html><body style="margin:0;font-family:system-ui,sans-serif;display:grid;place-items:center;height:100vh;background:#eef6ff;text-align:center"><div><div style="font-size:54px">🌍</div><p style="font-size:19px;margin:8px 16px">Dieser Link führt ins Internet:<br><b>${u}</b></p><p style="color:#789">Im Labor bleiben wir hier.</p></div></body></html>`;
/* Skript in der Vorschau: Links melden statt folgen; Breite melden (für den Handy-Test) */
const LB_SKRIPT=`<script>document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;e.preventDefault();parent.postMessage({lb:'link',href:a.getAttribute('href')||''},'*')});
function m(){parent.postMessage({lb:'mass',breit:document.documentElement.scrollWidth,sicht:document.documentElement.clientWidth},'*')}addEventListener('load',function(){m();setTimeout(m,300)});<\/script>`;
function lbVorschauHTML(files,name){
  if(files[name]==null)return /^https?:/i.test(name)?LB_AUSSEN(lbEsc(name)):LB_SEITE404(lbEsc(name));
  let h=files[name].replace(/(<img\b[^>]*?\bsrc\s*=\s*")([^"]*)(")/gi,(m,a,src,c)=>LB_ASSETS[src.trim()]?a+LB_ASSETS[src.trim()]+c:m);
  return h+LB_SKRIPT;
}

/* Stand der Website: stationsweit in laufend.prog.web. Startwert: Vorlage oder Website einer früheren Station (erbe). */
function lbWeb(start){const p=laufend.prog;
  if(!p.web){let f=null;
    if(start.erbe){const alt=meineStaende()[start.erbe];if(alt?.web?.files&&Object.keys(alt.web.files).length)f=JSON.parse(JSON.stringify(alt.web.files))}
    p.web={files:f||JSON.parse(JSON.stringify((typeof start.files==='function'?start.files():start.files)||{}))}}
  return p.web}

/* ---------- labor ----------
   labor({titel,punkte,auftrag,merke,tipp, files (Startdateien der Station), vorher(web) einmalig beim ersten Öffnen,
          offen, ansicht, pruef(files)→bool, teil(files)→Hinweis, ok:"Hinweis, wenn Code stimmt",
          klick:"ziel.html" (danach anklicken) | tour:true (Menü durchklicken) | frage:{q,a:[...],r} (nach Klick auf kaputten Link),
          neueDatei:true, geraet:true (PC/Handy umschalten), handyPruef:true (keine Seite breiter als das Handy), mitHandy:true (Prüfung im Handy-Modus)}) */
function labor(o){return{titel:o.titel,punkte:o.punkte||10,merke:o.merke,tipp:o.tipp,art:o.art||"Code schreiben",auftrag:o.auftrag,labor:true,zeige(el,ctx){
  const web=lbWeb(o),F=web.files,d=ctx.daten;
  if(!d.init){d.init=1;if(o.vorher)o.vorher(F);ctx.speichern()}
  let offen=o.offen&&F[o.offen]!=null?o.offen:Object.keys(F)[0],ansicht=o.ansicht&&F[o.ansicht]!=null?o.ansicht:offen,verlauf=[ansicht],geraet="pc",mass=null,tour=[];
  if(o.geraet&&d.geraet)geraet=d.geraet;
  const fertig=()=>ctx.geloest;
  el.innerHTML=lbKopf(o)+`<div class="lb${o.geraet?" mit-geraet":""}">
    <div class="lb-fenster lb-editor"><div class="lb-tabs" id="lbtabs"></div>
      <div class="lb-body" id="lbbody"><div class="lb-zeilen" id="lbz"></div><div class="lb-code"><pre id="lbpre"></pre><textarea id="lbta" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="HTML-Code"></textarea></div></div>
      <div class="lb-fuss"><span>📁 meine-seite</span>${o.assets?Object.keys(LB_ASSETS).map(n=>`<span>🖼️ ${n}</span>`).join(""):""}<span id="lbst"><b>●</b> gespeichert</span></div></div>
    <div class="lb-fenster lb-browser"><div class="lb-bkopf"><button class="lb-pf" id="lbzur" title="Zurück">←</button><button class="lb-pf" id="lbneu" title="Neu laden">⟳</button><div class="lb-adr" id="lbadr"></div>
      ${o.geraet?`<div class="lb-geraet"><button data-g="pc">💻 PC</button><button data-g="handy">📱 Handy</button></div>`:""}</div>
      <div class="lb-bbody" id="lbbb"><div class="lb-handy" id="lbhandy"><iframe id="lbifr" sandbox="allow-scripts" title="Vorschau"></iframe></div><div class="lb-warn" id="lbwarn"></div></div></div>
  </div><div class="lb-hinweis" id="lbh"></div>`;
  const ta=el.querySelector("#lbta");
  const hinweis=(t,k="")=>{const h=el.querySelector("#lbh");h.className="lb-hinweis "+k;h.innerHTML=t||""};
  const tabs=neu=>{const darf=o.neueDatei&&!fertig();
    el.querySelector("#lbtabs").innerHTML=`<div class="lb-ampel"><i></i><i></i><i></i></div>`+Object.keys(F).map(n=>`<button class="lb-tab${n===offen?" an":""}${n===neu?" neu":""}" data-d="${lbEsc(n)}"><span class="lb-ic"></span>${lbEsc(n)}</button>`).join("")
      
      +(darf?`<button class="lb-plus" id="lbplus" title="Neue Datei">＋</button>`:"");
    el.querySelectorAll(".lb-tab[data-d]").forEach(x=>x.onclick=()=>oeffne(x.dataset.d));
    if(darf)el.querySelector("#lbplus").onclick=()=>{el.querySelector("#lbplus").outerHTML=`<input class="lb-neuname" id="lbnn" placeholder="name.html" maxlength="30" spellcheck="false">`;const n=el.querySelector("#lbnn");n.focus();
      n.onblur=()=>setTimeout(()=>{if(n.isConnected&&!n.value.trim())tabs()},150);
      n.onkeydown=e=>{if(e.key==="Escape")return tabs();if(e.key!=="Enter")return;const v=n.value.trim();
        if(!v)return tabs();
        if(/\s/.test(v))return hinweis("Keine Leerzeichen im Dateinamen! Nimm einen Bindestrich: <code>meine-fotos.html</code>","bad");
        if(v!==v.toLowerCase())return hinweis("Dateinamen immer klein schreiben.","bad");
        if(!/^[a-z0-9_-]+\.html$/.test(v))return hinweis("Eine Webseite braucht am Ende <code>.html</code> – davor nur Buchstaben, Zahlen oder -.","bad");
        if(F[v]!=null)return hinweis("Diese Datei gibt es schon.","bad");
        if(Object.keys(F).length>=6)return hinweis("Mehr Dateien brauchst du nicht.","bad");
        F[v]=(F[offen]||"").replace(/<title>[\s\S]*?<\/title>/i,"<title>Neue Seite</title>");offen=v;ansicht=v;verlauf.push(v);ctx.speichern();tabs(v);oeffne(v);lade(true);
        agentSag("Neue Datei: eine Kopie deiner Seite.","gut");hinweis(`Neue Datei <code>${lbEsc(v)}</code> – eine Kopie deiner Seite. Ändere jetzt <code>title</code> und <code>h1</code>.`,"gut")}}};
  const zeichne=()=>{const v=F[offen]||"";el.querySelector("#lbpre").innerHTML=lbFarbe(v);el.querySelector("#lbz").textContent=v.split("\n").map((_,k)=>k+1).join("\n");
    ta.style.height="0";const hh=Math.max(ta.scrollHeight,el.querySelector("#lbbody").clientHeight);ta.style.height=hh+"px";ta.parentNode.style.minHeight=hh+"px"};
  const oeffne=n=>{offen=n;tabs();ta.value=F[n];zeichne()};
  const lade=blitz=>{const f=el.querySelector("#lbifr");f.srcdoc=lbVorschauHTML(F,ansicht);mass=null;
    el.querySelector("#lbadr").innerHTML=`📄 meine-seite/<b>${lbEsc(ansicht)}</b>`;el.querySelector("#lbzur").disabled=verlauf.length<2;
    if(blitz){const a=el.querySelector("#lbadr");a.classList.add("blitz");setTimeout(()=>a.classList.remove("blitz"),400)}
    geraetSetzen()};
  /* Handy-Modus: ohne viewport-Zeile zeigt das Handy die Seite 980 px breit und verkleinert (wie ein echtes Handy) */
  const hatViewport=()=>{const h=F[ansicht];if(h==null)return true;return[...lbDoc(h).querySelectorAll('meta[name="viewport"]')].some(m=>/width\s*=\s*device-width/i.test(m.getAttribute("content")||""))};
  const geraetSetzen=()=>{if(!o.geraet)return;const bb=el.querySelector("#lbbb"),f=el.querySelector("#lbifr");
    el.querySelectorAll(".lb-geraet button").forEach(b=>b.classList.toggle("an",b.dataset.g===geraet));
    bb.classList.toggle("handy",geraet==="handy");
    const hh=Math.max(340,Math.min(600,bb.clientHeight-24)),ph=el.querySelector("#lbhandy");ph.style.height=geraet==="handy"?hh+"px":"";const ih=hh-20;
    if(geraet==="handy"&&!hatViewport()){f.style.width="980px";f.style.height=(ih*980/280)+"px";f.style.transform=`scale(${280/980})`}
    else if(geraet==="handy"){f.style.width="280px";f.style.height=ih+"px";f.style.transform=""}
    else{f.style.width="";f.style.height="";f.style.transform=""}
    warnung()};
  const warnung=()=>{const w=el.querySelector("#lbwarn");if(!w)return;
    w.textContent=geraet==="handy"&&mass&&mass.breit>mass.sicht+2?"↔ Die Seite ist breiter als das Handy!":"";w.classList.toggle("an",!!w.textContent)};
  const pruefen=()=>{if(fertig())return;
    if(o.pruef(F,{geraet,mass,hatViewport})){
      if(o.frage&&o.frageSofort){setTimeout(frage,700);return}
      if(!o.klick&&!o.tour&&!o.frage){ctx.geschafft(o.punkte||10);hinweis(o.gut||"Stark. Genau so.","gut");tabs();return}
      hinweis(o.ok||"Der Code stimmt. Jetzt klick ihn im Browser an!","gut")}
    else hinweis(o.teil?o.teil(F,{geraet,mass,hatViewport})||"":"")};
  let sp=null;
  ta.addEventListener("input",()=>{F[offen]=ta.value;zeichne();el.querySelector("#lbst").innerHTML="<b>●</b> gespeichert";
    if(offen===ansicht){clearTimeout(lade.t);lade.t=setTimeout(()=>lade(false),250)}
    clearTimeout(sp);sp=setTimeout(()=>ctx.speichern(),1500);pruefen()});
  ta.addEventListener("keydown",e=>{if(e.key==="Tab"){e.preventDefault();ta.setRangeText("  ",ta.selectionStart,ta.selectionEnd,"end");ta.dispatchEvent(new Event("input"))}});
  el.querySelector("#lbzur").onclick=()=>{if(verlauf.length>1){verlauf.pop();ansicht=verlauf[verlauf.length-1];lade(true)}};
  el.querySelector("#lbneu").onclick=()=>lade(true);
  el.querySelectorAll(".lb-geraet button").forEach(b=>b.onclick=()=>{geraet=b.dataset.g;d.geraet=geraet;lade(true);setTimeout(pruefen,450)});
  const frage=()=>{const q=o.frage;if(el.querySelector(".lb-karte"))return;let f=0;
    el.querySelector(".lb-editor").insertAdjacentHTML("beforeend",`<div class="lb-karte"><div class="bz-q">${q.q}</div><div class="bz-ant">${q.a.map((x,k)=>`<button data-k="${k}">${x}</button>`).join("")}</div></div>`);
    el.querySelectorAll(".lb-karte button").forEach(b=>b.onclick=()=>{
      if(+b.dataset.k===q.r){b.classList.add("richtig");setTimeout(()=>{el.querySelector(".lb-karte")?.remove();ctx.geschafft(o.punkte||10);hinweis(q.danach||"Genau.","gut")},600)}
      else{f++;ctx.fehler();b.classList.remove("falsch");void b.offsetWidth;b.classList.add("falsch")}})};
  const melde=e=>{if(!el.isConnected)return removeEventListener("message",melde);const m=e.data;if(!m||!m.lb)return;
    if(m.lb==="mass"){mass={breit:m.breit,sicht:m.sicht};warnung();if(o.handyPruef)pruefen();return}
    const h=String(m.href).trim();ansicht=h;verlauf.push(h);lade(true);
    if(fertig())return;
    const ok=o.pruef(F,{geraet,mass,hatViewport});
    if(o.klick&&ok&&h===o.klick){ctx.geschafft(o.punkte||10);hinweis(o.gut||`Dein Link funktioniert. Du bist auf <code>${lbEsc(h)}</code> gelandet.`,"gut");return}
    if(o.tour&&ok){tour.push(h);if(tour.join(">").includes(o.tour)){ctx.geschafft(o.punkte||10);hinweis(o.gut||"Von überall kommst du jetzt überall hin.","gut")}else hinweis(o.tourText||"Gut. Jetzt über dein Menü zurück.","gut");return}
    if(o.frage&&F[h]==null&&!/^https?:/i.test(h)){agentSag("Ups! Was ist da passiert?","oops");setTimeout(frage,900)}};
  addEventListener("message",melde);ctx.beimVerlassen(()=>removeEventListener("message",melde));
  tabs();oeffne(offen);lade(false);
  if(fertig())hinweis("Schon geschafft. Du kannst weiter ausprobieren oder auf „Weiter“ tippen.","gut");else pruefen();
  ctx.pruefer=()=>{if(fertig())return true;if(o.pruef(F,{geraet,mass,hatViewport})&&(o.klick||o.tour))hinweis(o.ok||"Jetzt klick deinen Link im Browser an!","gut");else if(o.frage)hinweis("Mach den Link kaputt und klick ihn an.","");else toast("Der Code ist noch nicht fertig.");return false};
  ctx.loesung=()=>{if(o.loesung){o.loesung(F);oeffne(offen);lade(true);ctx.speichern()}if(o.pruef(F,{geraet,mass,hatViewport})&&!fertig())ctx.geschafft(o.punkte||10)};
}}}

/* ---------- Bug-Jagd ----------
   bugJagd({titel,punkte,auftrag,ordner:[Dateinamen],zeilen:[[["text"],["falsch","richtig","Erklärung"],…],…]}) */
function bugJagd(o){return{titel:o.titel,punkte:o.punkte||15,merke:o.merke,art:"Fehler finden",auftrag:o.auftrag,labor:true,zeige(el,ctx){
  const d=ctx.daten;d.weg=d.weg||[];
  const N=o.zeilen.flat().filter(t=>t[1]).length;let combo=0;
  el.innerHTML=lbKopf(o)+`<div class="bj"><div class="bj-code" id="bjc"></div><div class="bj-seite">
    ${o.ordner?`<div class="bj-ordner"><div class="k">Im Ordner liegen:</div>${o.ordner.map(n=>`<div>${n}</div>`).join("")}</div>`:""}
    <div class="bj-kaefer" id="bjk">${Array.from({length:N},(_,k)=>`<span class="${k<d.weg.length?"weg":""}">🐞</span>`).join("")}</div><div class="bj-combo" id="bjcombo"></div></div></div><div class="lb-hinweis" id="lbh"></div>`;
  let id=0;
  el.querySelector("#bjc").innerHTML=o.zeilen.map(z=>z.map(t=>{if(!t[0].trim())return t[0];const k=id++;const weg=d.weg.includes(k);
    return`<span class="bj-tok${weg?" gefixt":""}" data-k="${k}" data-f="${t[1]?1:0}">${lbFarbe(weg?t[1]:t[0]).slice(0,-1)}</span>`}).join("")).join("\n");
  const toks=o.zeilen.flat().filter(t=>t[0].trim());
  const h=(t,k)=>{const x=el.querySelector("#lbh");x.className="lb-hinweis "+k;x.innerHTML=t};
  el.querySelectorAll(".bj-tok").forEach(s=>s.onclick=e=>{const k=+s.dataset.k,t=toks[k];
    if(s.classList.contains("gefixt")||ctx.geloest)return;
    if(t[1]){d.weg.push(k);ctx.speichern();combo++;s.classList.add("gefixt");s.innerHTML=lbFarbe(t[1]).slice(0,-1);
      el.querySelector("#bjk").children[d.weg.length-1]?.classList.add("weg");
      el.querySelector("#bjcombo").textContent=combo>1?`Combo ×${combo}!`:"";h(lbEsc(t[2]||"Gefunden!"),"gut");agentSag("Käfer erwischt!","gut");
      if(d.weg.length>=N)setTimeout(()=>ctx.geschafft(o.punkte||15),500)}
    else{combo=0;el.querySelector("#bjcombo").textContent="";s.classList.remove("falsch");void s.offsetWidth;s.classList.add("falsch");setTimeout(()=>s.classList.remove("falsch"),400);ctx.fehler();h("Das stimmt so. Such weiter.","bad")}});
  if(ctx.geloest)h("Alle Käfer erwischt.","gut");
  ctx.pruefer=()=>{if(ctx.geloest)return true;toast(`Noch ${N-d.weg.length} Fehler versteckt.`);return false};
  ctx.loesung=()=>{el.querySelectorAll('.bj-tok[data-f="1"]:not(.gefixt)').forEach(s=>s.click())};
}}}

/* ---------- Blitzrunde ----------
   blitz({titel,punkte,auftrag,fragen:[["Frage",["a","b","c"],richtigIndex],…]}) – Blitz-Bonus: eine Antwort in 8 s ohne Fehler zählt doppelt.
   Punkte: anteilig nach Fragen ohne Fehler (mindestens die Hälfte). */
function blitz(o){return{titel:o.titel,punkte:o.punkte||10,merke:o.merke,art:"Quiz",auftrag:o.auftrag,labor:true,zeige(el,ctx){
  const d=ctx.daten,F=o.fragen;d.i=d.i||0;d.ohne=d.ohne||0;d.bonus=d.bonus||0;
  el.innerHTML=lbKopf(o)+`<div class="bz"><div class="bz-leiste" id="bzl">${F.map((_,k)=>`<i class="${k<d.i?"ok":""}"></i>`).join("")}</div><div class="bz-nr" id="bzn"></div><div class="bz-q" id="bzq"></div><div class="bz-ant" id="bza"></div><div class="bz-uhr"><i id="bzu"></i></div><div class="bj-combo" id="bzc"></div></div>`;
  let t0=0,an=null,f=0;
  const ende=()=>{el.querySelector("#bzq").innerHTML=`${d.ohne} von ${F.length} ohne Fehler!`;el.querySelector("#bza").innerHTML="";el.querySelector("#bzn").textContent=d.bonus?`⚡ ${d.bonus}× Blitz-Bonus`:"";el.querySelector(".bz-uhr").style.visibility="hidden"};
  const zeig=()=>{if(d.i>=F.length)return ende();const [q,a,r]=F[d.i];f=0;t0=Date.now();
    el.querySelector("#bzn").textContent=`Frage ${d.i+1} von ${F.length} · schnell = ⚡ Bonus`;el.querySelector("#bzq").innerHTML=q;
    el.querySelector("#bza").innerHTML=a.map((x,k)=>`<button data-k="${k}">${x}</button>`).join("");
    an&&an.cancel();an=el.querySelector("#bzu").animate([{transform:"scaleX(1)"},{transform:"scaleX(0)"}],{duration:8000,fill:"forwards"});
    el.querySelectorAll("#bza button").forEach(b=>b.onclick=()=>{if(b.classList.contains("richtig")||b.classList.contains("falsch"))return;
      if(+b.dataset.k===r){b.classList.add("richtig");an.pause();
        if(!f){d.ohne++;if(Date.now()-t0<8000){d.bonus++;const z=document.createElement("span");z.className="bz-blitz";z.textContent="⚡";b.append(z)}}
        el.querySelector("#bzl").children[d.i].className="ok";el.querySelector("#bzc").textContent=!f&&d.ohne>1?`${d.ohne} ohne Fehler!`:"";
        d.i++;ctx.speichern();
        setTimeout(()=>{if(d.i>=F.length){ende();const p=Math.max(Math.ceil((o.punkte||10)/2),Math.round((o.punkte||10)*d.ohne/F.length));ctx.daten.letzterFehler=null;
          /* Fehler sind schon in d.ohne eingerechnet: geschafft ohne weiteren Abzug */ctx.geschafft(p)}else zeig()},650)}
      else{f++;b.classList.add("falsch");agentSag("Knapp daneben.","oops")}})};
  if(ctx.geloest)ende();else zeig();
  ctx.pruefer=()=>{if(ctx.geloest)return true;toast("Beantworte erst alle Fragen.");return false};
  ctx.loesung=()=>{const b=el.querySelectorAll("#bza button")[F[d.i]?.[2]];b&&b.click()};
}}}
