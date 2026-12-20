/* =====================================================================
   WP7 · Code-Labor (seit 03.12.2026)
   Bausteine für die HTML-Stationen. Links ein Editor mit Farben, rechts ein Browser mit Live-Vorschau.
   Die Website des Kindes (alle Dateien) liegt stationsweit in prog.web und wird mit dem Stand gespeichert.
   - labor({...})   : Code schreiben, Prüfung am echten DOM (DOMParser), oft mit „jetzt im Browser anklicken“
   - bugJagd({...}) : Fehler im Code anklicken
   - blitz({...})   : schnelle Fragen mit drei bunten Antworten, Blitz-Bonus ohne Strafe
   ===================================================================== */
const LB_ASSETS={
  "bild.png":"data:image/svg+xml;utf8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360"><defs><linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#d8f1ff"/></linearGradient></defs><rect width="600" height="360" fill="url(#h)"/><circle cx="480" cy="80" r="44" fill="#ffd23f"/><path d="M0 260 Q150 180 300 250 T600 230 V360 H0Z" fill="#46c37b"/><path d="M0 300 Q200 240 380 300 T600 290 V360 H0Z" fill="#2fa865"/><rect x="250" y="150" width="34" height="120" rx="6" fill="#ff6b5b"/><circle cx="267" cy="130" r="38" fill="#ff8a4c"/><text x="40" y="70" font-family="Verdana" font-size="34" font-weight="bold" fill="#1f2340">bild.png</text></svg>`)
};
/* Weitere Bilder für das Projekt (Stunde 21): einfache, freundliche Zeichnungen */
{const sv=(bg,inh)=>"data:image/svg+xml;utf8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320"><rect width="480" height="320" rx="0" fill="${bg}"/>${inh}</svg>`);
 Object.assign(LB_ASSETS,{
  "ball.png":sv("#d9f3e4",`<rect y="230" width="480" height="90" fill="#46c37b"/><circle cx="240" cy="170" r="80" fill="#fff" stroke="#1f2340" stroke-width="6"/><path d="M240 130l30 22-12 36h-36l-12-36z" fill="#1f2340"/><path d="M240 90v40M270 152l55-15M258 188l30 45M222 188l-30 45M210 152l-55-15" stroke="#1f2340" stroke-width="5"/>`),
  "gitarre.png":sv("#ffe2d6",`<g transform="rotate(-30 240 170)"><rect x="228" y="20" width="24" height="170" rx="6" fill="#8a5a33"/><rect x="220" y="6" width="40" height="34" rx="8" fill="#5b3a20"/><ellipse cx="240" cy="230" rx="78" ry="70" fill="#f2643b"/><ellipse cx="240" cy="170" rx="56" ry="50" fill="#f2643b"/><circle cx="240" cy="205" r="20" fill="#1f2340"/><path d="M234 30v230M246 30v230" stroke="#fff" stroke-width="2"/></g>`),
  "controller.png":sv("#e6e0ff",`<path d="M120 130q20-40 70-30h100q50-10 70 30l30 110q8 40-30 40-25 0-45-40h-150q-20 40-45 40-38 0-30-40z" fill="#1f2340"/><rect x="160" y="150" width="50" height="16" rx="4" fill="#fff"/><rect x="177" y="133" width="16" height="50" rx="4" fill="#fff"/><circle cx="310" cy="145" r="12" fill="#ff6b5b"/><circle cx="340" cy="170" r="12" fill="#19b48f"/><circle cx="280" cy="170" r="12" fill="#2f9bff"/><circle cx="310" cy="195" r="12" fill="#ffd23f"/>`),
  "katze.png":sv("#fff1c4",`<path d="M150 120l20-80 50 50h40l50-50 20 80q30 40 10 100-30 70-100 70t-100-70q-20-60 10-100z" fill="#f0a04b"/><circle cx="205" cy="170" r="14" fill="#1f2340"/><circle cx="275" cy="170" r="14" fill="#1f2340"/><path d="M228 205l12 10 12-10z" fill="#ff6b8a"/><path d="M240 215q-10 18-28 12M240 215q10 18 28 12M170 205h-50M170 215l-45 15M310 205h50M310 215l45 15" stroke="#1f2340" stroke-width="4" fill="none"/>`),
  "auto.png":sv("#d6ecff",`<rect y="250" width="480" height="70" fill="#9aa3b5"/><path d="M60 230v-50q0-20 20-25l60-15 50-50h120l60 55 50 10q20 5 20 25v50z" fill="#ff6b5b"/><path d="M200 100h70l45 45h-145z" fill="#bfe6ff"/><circle cx="140" cy="235" r="35" fill="#1f2340"/><circle cx="340" cy="235" r="35" fill="#1f2340"/><circle cx="140" cy="235" r="14" fill="#ddd"/><circle cx="340" cy="235" r="14" fill="#ddd"/>`),
  "erde.png":sv("#1b1e33",`<circle cx="70" cy="60" r="3" fill="#fff"/><circle cx="400" cy="80" r="2" fill="#fff"/><circle cx="420" cy="260" r="3" fill="#fff"/><circle cx="240" cy="160" r="110" fill="#2f9bff"/><path d="M170 90q40-20 60 10t-20 50 10 60-60 20q-30-30-10-80t20-60zM280 120q40 0 50 40t-30 60-40-20 20-80z" fill="#46c37b"/>`)})}
const lbRahmen=h=>`<div class="lp-szene lb-szene"><div class="os-buehne"><div class="os-kamera"></div><div class="os-schirm lb-schirm" id="oss">${h}</div></div>${LP_TISCH}</div>`;
const lbKopf=o=>`<div class="lp-auftrag lb-auftrag"><span class="lp-tier">${tierInfo(agentTier()).bild}</span><div class="lb-at"><b>${wortMarken(lbEsc(o.titel))}</b><p>${wortMarken(lbCode(o.auftrag||""))}</p></div><span class="lp-reakt"></span></div>`;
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
/* Lücken-Zeilen (seit 09.12.2026, Talib: Konzepte verstehen statt frei tippen). Fügt einmal pro Teil eine Zeile mit Lücke ein.
   lbLuecke(F,datei,zeile,{vor:/<\/body>/ oder nach:/<\/title>/},fertig(F)) – halbe Zeilen mit demselben Tag-Anfang werden vorher entfernt. */
function lbLuecke(F,datei,zeile,wo,fertig){if(F[datei]==null||(fertig&&fertig(F)))return;const tag=(zeile.trim().match(/^<\w+/)||[""])[0];
  let z=F[datei].split("\n").filter(x=>!(tag&&x.trim().startsWith(tag)&&!/>\s*$/.test(x.trim())));
  if(z.some(x=>x.trim()===zeile.trim()))return;
  const k=z.findIndex(x=>(wo.vor||wo.nach).test(x));if(k<0)return;z.splice(wo.vor?k:k+1,0,zeile);F[datei]=z.join("\n")}
/* Menü-Format (Talib 09.12.2026 abends: kein „|“, ein Link pro Zeile, ordentlich untereinander).
   Intern arbeiten luecke/sauber mit der Ein-Zeilen-Form; vor dem Anzeigen klappt lbMenueAuf jede Menüzeile zum Block auf. */
const LB_MZ=x=>/^\s*<p>\s*<a\b.*<\/a>\s*<\/p>\s*$/i.test(x)&&/>Start<\/a>/.test(x)&&!x.replace(/<a\b[^>]*>[^<]*<\/a>/gi,"").replace(/<\/?p>|\||\s/gi,"");
const LB_AZ=/^\s*<a\b[^>]*>[^<]*<\/a>\s*$/i;
function lbMenueZu(F){Object.keys(F).forEach(d=>{const h=F[d];if(typeof h!=="string")return;const z=h.split("\n"),o=[];
  for(let i=0;i<z.length;i++){if(LB_AZ.test(z[i])){let j=i;const L=[];while(j<z.length&&LB_AZ.test(z[j])){L.push(z[j].trim());j++}
      if(L.length>=2&&L.some(x=>/>Start<\/a>/.test(x))){o.push(z[i].match(/^\s*/)[0]+"<p>"+L.join(" | ")+"</p>");i=j-1;continue}}
    /* ältere Block-Form mit <p> drumherum ebenfalls zusammenfassen */
    if(/^\s*<p>\s*$/.test(z[i])){let j=i+1;const L=[];while(j<z.length&&LB_AZ.test(z[j])){L.push(z[j].trim());j++}
      if(L.length>=2&&j<z.length&&/^\s*<\/p>\s*$/.test(z[j])&&L.some(x=>/>Start<\/a>/.test(x))){o.push(z[i].match(/^\s*/)[0]+"<p>"+L.join(" | ")+"</p>");i=j;continue}}
    o.push(z[i])}F[d]=o.join("\n")})}
function lbMenueAuf(F){Object.keys(F).forEach(d=>{const h=F[d];if(typeof h!=="string")return;F[d]=h.split("\n").map(x=>{if(!LB_MZ(x))return x;const e=x.match(/^\s*/)[0],L=x.match(/<a\b[^>]*>[^<]*<\/a>/gi)||[];
  return L.map(a=>e+a).join("\n")}).join("\n")})}
const LB_ZOOM=1.15;
const LB_LUECKE=/=""|: ;|<(\w+)[^>]*><\/\1>|: <\/li>/;
const lbLueckePos=x=>{const m=x.match(LB_LUECKE);if(!m)return -1;return m[0].startsWith("=")||m[0].startsWith(":")?m.index+2:m.index+m[0].indexOf("></")+1};
const lbLueckeZeile=(F,datei)=>{const z=(F[datei]||"").split("\n"),k=z.findIndex(x=>LB_LUECKE.test(x));return k>=0?k+1:null};
function lbLink(files,datei,ziel){if(files[datei]==null)return false;return[...lbDoc(files[datei]).querySelectorAll("a")].some(a=>(a.getAttribute("href")||"").trim()===ziel&&a.textContent.trim().length>0)}

const LB_SEITE404=n=>`<!DOCTYPE html><html><body style="margin:0;font-family:system-ui,sans-serif;display:grid;place-items:center;height:100vh;background:#fafafa;color:#333;text-align:center"><div><div style="font-size:60px">🔍</div><h1 style="font-size:46px;margin:6px 0">404</h1><p style="font-size:19px;margin:6px 16px">Die Datei <b>${n}</b> wurde nicht gefunden.</p><p style="color:#888;margin:6px 16px">Gibt es sie wirklich im Ordner <i>meine-seite</i>?</p></div></body></html>`;
const LB_AUSSEN=u=>`<!DOCTYPE html><html><body style="margin:0;font-family:system-ui,sans-serif;display:grid;place-items:center;height:100vh;background:#f6f5fb;text-align:center"><div><div style="font-size:54px">🌍</div><p style="font-size:19px;margin:8px 16px">Dieser Link führt ins Internet:<br><b>${u}</b></p><p style="color:#789">Im Labor bleiben wir hier.</p></div></body></html>`;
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
  else if(!start.erbe&&start.files&&typeof start.files!=='function')for(const k in start.files)if(p.web.files[k]==null)p.web.files[k]=start.files[k];
  return p.web}

/* ---------- labor ----------
   labor({titel,punkte,auftrag,merke,tipp, files (Startdateien der Station), vorher(web) einmalig beim ersten Öffnen,
          offen, ansicht, pruef(files)→bool, teil(files)→Hinweis, ok:"Hinweis, wenn Code stimmt",
          klick:"ziel.html" (danach anklicken) | tour:true (Menü durchklicken) | frage:{q,a:[...],r} (nach Klick auf kaputten Link),
          neueDatei:true, geraet:true (PC/Handy umschalten), handyPruef:true (keine Seite breiter als das Handy), mitHandy:true (Prüfung im Handy-Modus)}) */
function labor(o){return{titel:o.titel,punkte:o.punkte||10,merke:o.merke,tipp:o.tipp,art:o.art||"Code schreiben",auftrag:o.auftrag,labor:true,zeige(el,ctx){
  const web=lbWeb(o),F=web.files,d=ctx.daten;
  if(!d.init){d.init=1;if(o.vorher)o.vorher(F);ctx.speichern()}
  /* Lücken-Vorlage (09.12.2026, Talib: Kinder schaffen es nicht, einen Link frei zu tippen): einmal pro Teil, auch wenn der Teil schon offen war */
  /* sauber(F): läuft bei JEDEM Öffnen (09.12.2026 abends: alte Stände mit doppeltem Menü/kaputtem Link reparieren), muss idempotent sein */
  {const vor=JSON.stringify(F);lbMenueZu(F);if(o.sauber)o.sauber(F);
    /* 10.12.2026 (Kind hatte hobbys.html komplett gelöscht): leere Datei aus den Startdateien zurückholen, Lücke neu */
    let leer=false;{const sf=(typeof o.files==="function"?o.files():o.files)||{};const n=o.offen;if(n&&typeof F[n]==="string"&&!F[n].trim()&&sf[n]){F[n]=sf[n];leer=true}}
    let neuL=false;if(o.luecke&&(!d.luecke||leer)){if(!d.luecke)neuL=true;d.luecke=1;o.luecke(F);delete d.init2}
    if(o.sauber)o.sauber(F);lbMenueAuf(F);
    /* 10.12.2026 (Kinder zerstören die Lückenzeile): Stand beim ersten Öffnen merken, für „Code von vorn“ */
    if(neuL&&!d.startF)d.startF=JSON.parse(JSON.stringify(F));
    if(JSON.stringify(F)!==vor)ctx.speichern()}
  if(o.zeileF)o.zeile=o.zeileF(F)||o.zeile;
  let offen=o.offen&&F[o.offen]!=null?o.offen:Object.keys(F)[0],ansicht=o.ansicht&&F[o.ansicht]!=null?o.ansicht:offen,verlauf=[ansicht],geraet="pc",mass=null,tour=[];
  if(o.geraet&&d.geraet)geraet=d.geraet;
  const fertig=()=>ctx.geloest;
  el.innerHTML=lbRahmen(lbKopf(o)+`<div class="lb${o.geraet?" mit-geraet":""}${o.pflicht?" mit-pf":""}">
    <div class="lb-fenster lb-editor"><div class="lb-tabs" id="lbtabs"></div>
      <div class="lb-body" id="lbbody"><div class="lb-zeilen" id="lbz"></div><div class="lb-code"><div class="lb-mess" id="lbmess" aria-hidden="true"></div><pre id="lbpre"></pre><textarea id="lbta" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="HTML-Code"></textarea></div></div>
      <div class="lb-fuss"><span>📁 meine-seite</span>${o.assets?(Array.isArray(o.assets)?`<button class="lb-bilder" id="lbbild">🖼️ ${o.assets.length} ${o.assets.length===1?"Bild":"Bilder"} im Ordner</button>`:`<span>🖼️ bild.png</span>`):""}<span id="lbst"><b>●</b> gespeichert</span></div></div>
    <div class="lb-fenster lb-browser"><div class="lb-bkopf"><button class="lb-pf" id="lbzur" title="Zurück">←</button><button class="lb-pf" id="lbneu" title="Neu laden">⟳</button>${o.luecke?`<button class="lb-pf lb-vorn" id="lbvorn" title="Code dieser Datei auf den Anfang zurücksetzen">↺ Code von vorn</button>`:""}<div class="lb-adr" id="lbadr"></div>
      ${o.geraet?`<div class="lb-geraet"><button data-g="pc">💻 PC</button><button data-g="handy">📱 Handy</button></div>`:""}</div>
      <div class="lb-bbody" id="lbbb"><div class="lb-handy" id="lbhandy"><iframe id="lbifr" sandbox="allow-scripts" title="Vorschau"></iframe></div><div class="lb-warn" id="lbwarn"></div></div></div>
  </div>${o.pflicht?`<div class="lb-pflicht" id="lbpf"></div>`:""}<div class="lb-hinweis" id="lbh"></div>`);
  if(o.schritte)el.querySelector(".lb-auftrag").insertAdjacentHTML("afterend",`<ol class="lb-schritte" id="lbs"></ol>`);
  const geklickt=[];d.sOk=d.sOk||[];
  /* Schritt-Begleiter: jeder Schritt hakt sich von selbst ab. schritte:[[text, (F,{ansicht,geklickt,geraet})=>bool, datei?]] */
  let schrittAlt=null;
  const schritteZeigen=()=>{const e=el.querySelector("#lbs");if(!e)return;const st={ansicht,geklickt,geraet,mass,offen};
    o.schritte.forEach(([t,f],k)=>{if(!d.sOk.includes(k)&&(fertig()||f(F,st)))d.sOk.push(k)});
    const jetzt=fertig()?-1:o.schritte.findIndex((_,k)=>!d.sOk.includes(k));
    /* Seit 09.12.2026 (Talib): Schrittwechsel deutlich zeigen – große Karte „Geschafft! Jetzt Schritt 2“ in der Mitte, dann leuchtet der neue Schritt */
    const neuJetzt=jetzt>0&&schrittAlt!=null&&jetzt!==schrittAlt;const okNeu=neuJetzt?jetzt-1:-1;schrittAlt=jetzt;
    if(jetzt<0)zoomAus();if(neuJetzt){zoomAus();if(typeof agentKonfetti==="function")agentKonfetti(50)}
    /* Neuer Schritt in einer anderen Datei (3. Eintrag im Schritt): Tab selbst öffnen und dort die Lücke gelb markieren */
    const sDatei=neuJetzt?o.schritte[jetzt][2]:null;
    if(sDatei&&F[sDatei]!=null)setTimeout(()=>{if(!el.isConnected)return;mOffen=sDatei;mZeile=lbLueckeZeile(F,sDatei)||mZeile;markeAus=!mZeile;marke.gesetzt=0;if(sDatei!==offen)oeffne(sDatei);else marke()},1400);
    e.innerHTML=o.schritte.map(([t],k)=>`<li class="${d.sOk.includes(k)?"ok"+(k===okNeu?" lb-okneu":""):k===jetzt?"jetzt"+(neuJetzt?" lb-neu":""):""}" title="${lbEsc(t.replace(/`/g,""))}"><span class="lb-sn">${d.sOk.includes(k)?"✓":k+1}</span><span>${lbCode(t)}</span></li>`).join("");
    const datei=jetzt>=0?o.schritte[jetzt][2]:null;el.querySelectorAll(".lb-tab").forEach(x=>x.classList.toggle("ruf",!!datei&&x.dataset.d===datei&&x.dataset.d!==offen));
    /* Knopf, den der aktuelle Schritt braucht (Handy/PC, Bilder-Ordner), leuchtet; Klick auf den Schritt zeigt ihn */
    el.querySelectorAll(".lb-ruf").forEach(x=>x.classList.remove("lb-ruf"));const zk=jetzt>=0?lbZiel(o.schritte[jetzt][0]):null;if(zk)zk.classList.add("lb-ruf");
    if(neuJetzt){el.querySelector(".lb-next")?.remove();const c=document.createElement("div");c.className="lb-next";c.setAttribute("role","status");
      c.innerHTML=`<div><small>Geschafft! Jetzt Schritt ${jetzt+1}</small><b>${lbCode(o.schritte[jetzt][0])}</b></div>`;c.onclick=()=>c.remove();
      (el.querySelector(".lb-editor")||el).append(c);setTimeout(()=>c.remove(),3300)}
    const li=e.querySelector("li.jetzt");if(li&&zk){li.classList.add("zeigbar");li.onclick=()=>lbSpot(zk,lbZielText(zk))}};
  const lbZiel=t=>{t=String(t);
    if(o.geraet&&/Handy/.test(t)&&geraet!=="handy")return el.querySelector('.lb-geraet button[data-g="handy"]');
    if(o.geraet&&/\bPC\b/.test(t)&&geraet!=="pc")return el.querySelector('.lb-geraet button[data-g="pc"]');
    if(/Bild|🖼/.test(t)&&el.querySelector("#lbbild")&&!d.galerie)return el.querySelector("#lbbild");
    return null};
  const lbZielText=z=>z.dataset.g==="handy"?"Hier umschalten auf 📱 Handy":z.dataset.g==="pc"?"Hier zurück auf 💻 PC":z.id==="lbbild"?"Hier siehst du alle Bilder im Ordner":"Hier klicken";
  const ta=el.querySelector("#lbta");
  /* Spotlight: alles abdunkeln außer dem Knopf, Sprechblase dazu (Talib 04.12.: Kinder sehen die Knöpfe sonst nicht) */
  const lbSpot=(z,text,ms=2600)=>new Promise(fertig=>{if(!z||!z.isConnected)return fertig();document.querySelector(".lb-spot")?.remove();const r=z.getBoundingClientRect(),s=document.createElement("div");s.className="lb-spot";
    s.style.cssText=`left:${r.left-6}px;top:${r.top-6}px;width:${r.width+12}px;height:${r.height+12}px`;
    const unten=r.top<160;s.innerHTML=`<div class="lb-spot-b${unten?" unten":""}">👆 ${text}</div>`;document.body.append(s);
    const weg=()=>{if(!s.isConnected)return;s.remove();fertig()};s.onclick=weg;setTimeout(weg,ms)});
  ctx.beimVerlassen(()=>document.querySelector(".lb-spot")?.remove());
  const lbEinfuehrung=async()=>{let gesehen={};try{gesehen=JSON.parse(localStorage.getItem("if7-lbtour")||"{}")}catch(e){}
    const L=[];if(o.geraet&&!gesehen.geraet)L.push(["geraet",el.querySelector('.lb-geraet button[data-g="handy"]'),"Hier schaltest du zwischen 💻 PC und 📱 Handy um"]);
    if(el.querySelector("#lbbild")&&!gesehen.bild)L.push(["bild",el.querySelector("#lbbild"),"Hier findest du die Bilder für deine Seite"]);
    if(Object.keys(F).length>1&&!gesehen.tabs)L.push(["tabs",el.querySelector(".lb-tab[data-d]:not(.an)")||el.querySelector(".lb-tab[data-d]"),"Oben wechselst du zwischen deinen Dateien"]);
    for(const [k,z,t] of L){await new Promise(r=>setTimeout(r,350));if(!el.isConnected)return;await lbSpot(z,t,2800);gesehen[k]=1;try{localStorage.setItem("if7-lbtour",JSON.stringify(gesehen))}catch(e){}}};
  if(o.geraet||o.assets)setTimeout(()=>{if(el.isConnected)lbEinfuehrung()},900);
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
  let hoehen=[];
  /* Kopf einklappen: Wenn der Code nicht ins Fenster passt und die Aufgabe nichts im <head> verlangt, werden die Zeilen zwischen <head> und </head> versteckt – kein Scrollen. */
  const kopfThema=/title|meta|<head|viewport|charset|<style/i.test(JSON.stringify([o.auftrag,o.titel,(o.schritte||[]).map(x=>x[0])]));
  let zu=null;/* {a: Index der <head>-Zeile, h:[versteckte Zeilen]} */
  const zeigText=v=>{if(!zu)return v;const z=v.split("\n");return z.slice(0,zu.a+1).concat(z.slice(zu.a+1+zu.h.length)).join("\n")};
  const vollText=v=>{if(!zu)return v;const z=v.split("\n");let a=z.findIndex(x=>/<head[\s>]/i.test(x));if(a<0)a=Math.min(zu.a,z.length-1);zu.a=a;z.splice(a+1,0,...zu.h);return z.join("\n")};
  const einklappen=()=>{zu=null;if(kopfThema)return false;const z=(F[offen]||"").split("\n"),a=z.findIndex(x=>/<head[\s>]/i.test(x)),b=z.findIndex(x=>/<\/head>/i.test(x));
    if(a<0||b-a<2)return false;if(z.slice(a+1,b).some(x=>LB_LUECKE.test(x)))return false;   // Lücke im head: nicht einklappen
    zu={a,h:z.slice(a+1,b)};return true};
  const zeilenNr=k=>zu&&k>zu.a?k+1+zu.h.length:k+1;
  const zeichne=()=>{const v=zeigText(F[offen]||"");el.querySelector("#lbpre").innerHTML=lbFarbe(v).split("\n").map((x,k)=>zu&&k===zu.a?x+`<span class="lb-zu">▸ ${zu.h.length} ${zu.h.length===1?"Zeile":"Zeilen"} versteckt</span>`:x).join("\n");/* Zeilen brechen um (kein Seitwärts-Scrollen): Höhe jeder Zeile messen, Zeilennummern passend setzen */
    const ms=el.querySelector("#lbmess");ms.innerHTML=v.split("\n").map(z=>`<div>${lbEsc(z)||"\u200b"}</div>`).join("");hoehen=[...ms.children].map(x=>x.getBoundingClientRect().height);
    el.querySelector("#lbz").innerHTML=hoehen.map((h,k)=>`<div style="height:${h}px">${zeilenNr(k)}</div>`).join("");
    ta.style.height="0";const hh=Math.max(ta.scrollHeight,el.querySelector("#lbbody").clientHeight);ta.style.height=hh+"px";ta.parentNode.style.minHeight=hh+"px"};
  /* Beim Öffnen automatisch dorthin scrollen, wo gearbeitet wird (Schreib-Zeile, sonst <body>) – Kinder müssen nicht selbst suchen */
  const hinScrollen=()=>{const b=el.querySelector("#lbbody");if(!b||b.scrollHeight<=b.clientHeight+2)return;const z=(F[offen]||"").split("\n");
    let ziel=!markeAus&&o.zeile&&offen===(o.offen||offen)?o.zeile-1:z.findIndex(x=>/<body/i.test(x));if(ziel<0)ziel=0;if(zu&&ziel>zu.a)ziel=Math.max(zu.a,ziel-zu.h.length);
    const unten=hoehen.slice(0,ziel+1).reduce((x,y)=>x+y,0)+20;if(unten<=b.clientHeight)return;/* Ziel-Zeile schon sichtbar: oben bleiben */
    const y=hoehen.slice(0,Math.max(0,ziel-2)).reduce((x,y)=>x+y,0);b.scrollTop=y};
  const oeffne=n=>{offen=n;tabs();zu=null;ta.value=F[n];zeichne();{const b=el.querySelector("#lbbody"),lc=el.querySelector(".lb-editor"),zuviel=()=>b&&b.scrollHeight>b.clientHeight+2;lc.classList.remove("eng","enger");
      if(zuviel()&&einklappen()){ta.value=zeigText(F[n]);zeichne()}
      /* passt es immer noch nicht: Schrift etwas kleiner statt Scrollen */
      if(zuviel()){lc.classList.add("eng");zeichne()}if(zuviel()){lc.classList.add("enger");zeichne()}}schritteZeigen();marke();requestAnimationFrame(hinScrollen)};
  {let bw=0;const lc=el.querySelector(".lb-code");if(lc&&window.ResizeObserver){const ro=new ResizeObserver(()=>{const w=lc.clientWidth;if(w===bw)return;bw=w;zeichne();marke()});ro.observe(lc);ctx.beimVerlassen(()=>ro.disconnect())}}
  /* Hier-schreiben-Marke: zeile:n (in der Datei o.offen), verschwindet beim ersten Tippen */
  let markeAus=!o.zeile||!!d.init2,mOffen=o.offen,mZeile=o.zeile;
  /* Zoom (Talib 09.12.2026 abends): erst die ganze Datei, dann ruhig auf die gelbe Zeile heranzoomen, Rest abgedunkelt; nach dem Schritt wieder heraus.
     Abschalten: LB_ZOOM=0 (dann nur Abdunkeln). */
  let zKey=null,zT=0;
  function zoomAus(){clearTimeout(zT);zKey=null;const b=el.querySelector("#lbbody");if(b){b.classList.remove("lb-zoom");b.style.transform=""}}
  function zoomRein(y,h,zi){const b=el.querySelector("#lbbody"),code=el.querySelector(".lb-code");if(!b||!code)return;const key=offen+":"+mZeile;
    b.style.setProperty("--mt",y+"px");b.style.setProperty("--mb",(y+h)+"px");if(zKey===key)return;zKey=key;clearTimeout(zT);b.classList.remove("lb-zoom");b.style.transform="";
    zT=setTimeout(()=>{if(!el.isConnected||zKey!==key)return;const roh=ta.value.split("\n")[zi]||"",lp=lbLueckePos(roh),col=lp>=0?lp:roh.length;
      const cw=0.6*(parseFloat(getComputedStyle(el.querySelector("#lbpre")).fontSize)||14),cpl=Math.max(10,Math.floor((code.clientWidth-18)/cw)),cx=(col%cpl)*cw;
      const ox=0,oy=code.offsetTop+y+h/2-b.scrollTop;
      b.style.transformOrigin=`${ox}px ${oy}px`;b.classList.add("lb-zoom");
      if(typeof LB_ZOOM!=="undefined"&&LB_ZOOM>1&&!matchMedia("(prefers-reduced-motion: reduce)").matches)b.style.transform=`scale(${LB_ZOOM})`},1000)}
  const marke=()=>{el.querySelector(".lb-marke")?.remove();if(markeAus||fertig()||offen!==(mOffen||offen)){zoomAus();return}
    const pre=el.querySelector("#lbpre"),cs=getComputedStyle(pre),lh=parseFloat(cs.lineHeight)||22,pt=parseFloat(cs.paddingTop)||0;
    const zl=zu&&mZeile-1>zu.a?mZeile-zu.h.length:mZeile;
    const top=hoehen.length>=zl?hoehen.slice(0,zl-1).reduce((x,y)=>x+y,0):(zl-1)*lh,hz=hoehen[zl-1]||lh;
    pre.parentNode.insertAdjacentHTML("beforeend",`<div class="lb-marke" style="top:${pt+top}px;height:${hz}px"><i class="lb-mpfeil" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M3 10h11m-4-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></i><span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16l1-4 8-8 3 3-8 8z" fill="#fff" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M11 6l3 3" stroke="currentColor" stroke-width="1.8"/></svg>Hier schreiben</span></div>`);
    /* Schreibmarke gleich in die gelbe Zeile setzen (Talib 09.12.: Kinder finden die Zeile nicht). Am PC mit Fokus, am iPad ohne (sonst springt die Tastatur auf). */
    {const zi=Math.min(mZeile-1-(zu&&mZeile-1>zu.a?zu.h.length:0),ta.value.split("\n").length-1);zoomRein(pt+top,hz,zi)}
    if(!marke.gesetzt){marke.gesetzt=1;const roh=ta.value.split("\n"),zi=Math.min(mZeile-1-(zu&&mZeile-1>zu.a?zu.h.length:0),roh.length-1);
      if(zi>=0){const lp=lbLueckePos(roh[zi]),pos=roh.slice(0,zi).reduce((a,x)=>a+x.length+1,0)+(lp>=0?lp:roh[zi].length);try{ta.setSelectionRange(pos,pos);if(!(typeof CI_TOUCH!=="undefined"&&CI_TOUCH))ta.focus({preventScroll:true})}catch(e){}}}};
  const lade=blitz=>{const f=el.querySelector("#lbifr");f.srcdoc=lbVorschauHTML(F,ansicht);mass=null;
    el.querySelector("#lbadr").innerHTML=`📄 meine-seite/<b>${lbEsc(ansicht)}</b>`;el.querySelector("#lbzur").disabled=verlauf.length<2;
    if(blitz){const a=el.querySelector("#lbadr");a.classList.add("blitz");setTimeout(()=>a.classList.remove("blitz"),400)}
    geraetSetzen()};
  /* Handy-Modus: ohne viewport-Zeile zeigt das Handy die Seite 980 px breit und verkleinert (wie ein echtes Handy) */
  const hatViewport=()=>{const h=F[ansicht];if(h==null)return true;return[...lbDoc(h).querySelectorAll('meta[name="viewport"]')].some(m=>/width\s*=\s*device-width/i.test(m.getAttribute("content")||""))};
  const geraetSetzen=()=>{if(!o.geraet)return;const bb=el.querySelector("#lbbb"),f=el.querySelector("#lbifr");
    el.querySelectorAll(".lb-geraet button").forEach(b=>b.classList.toggle("an",b.dataset.g===geraet));
    bb.classList.toggle("handy",geraet==="handy");
    const hh=Math.max(240,Math.min(600,bb.clientHeight-24)),ph=el.querySelector("#lbhandy");ph.style.height=geraet==="handy"?hh+"px":"";const ih=hh-20;
    if(geraet==="handy"&&!hatViewport()){f.style.width="980px";f.style.height=(ih*980/320)+"px";f.style.transform=`scale(${320/980})`}
    else if(geraet==="handy"){f.style.width="320px";f.style.height=ih+"px";f.style.transform=""}
    else{f.style.width="";f.style.height="";f.style.transform=""}
    warnung()};
  const warnung=()=>{const w=el.querySelector("#lbwarn");if(!w)return;
    w.textContent=geraet==="handy"&&mass&&mass.breit>mass.sicht+2?"↔ Die Seite ist breiter als das Handy!":geraet==="handy"&&!hatViewport()?"🔍 Alles winzig? Im <head> fehlt die viewport-Zeile.":"";w.classList.toggle("an",!!w.textContent)};
  const pflichtZeigen=()=>{const e=el.querySelector("#lbpf");if(!e)return;const L=lbPflicht(F);e.innerHTML=`<b>Pflichtliste ${L.filter(x=>x[1]).length}/${L.length}</b>`+L.map(([t,ok])=>`<span class="${ok?"ok":""}">${ok?"✓":"○"} ${t}</span>`).join("")};
  const pruefen=()=>{pflichtZeigen();schritteZeigen();if(fertig())return;
    if(o.pruef(F,{geraet,mass,hatViewport})){
      if(o.frage&&o.frageSofort){setTimeout(frage,700);return}
      if(!o.klick&&!o.tour&&!o.frage){ctx.geschafft(o.punkte||10);hinweis(o.gut||"Stark. Genau so.","gut");tabs();schritteZeigen();return}
      /* Seit 10.12.2026 (Teil 8 hing): Klick-Runde ist nicht gespeichert, die Schritt-Haken schon. Sind alle Haken grün, gilt der Teil als geschafft. */
      if(o.tour&&o.schritte&&o.schritte.every((_,k)=>d.sOk.includes(k))){ctx.geschafft(o.punkte||10);hinweis(o.gut||"Von überall kommst du jetzt überall hin.","gut");setTimeout(schritteZeigen,60);return}
      hinweis(o.ok||"Der Code stimmt. Jetzt klick ihn im Browser an!","gut")}
    else hinweis(o.teil?o.teil(F,{geraet,mass,hatViewport})||"":"")};
  let sp=null;
  ta.addEventListener("input",()=>{if(!markeAus){markeAus=true;d.init2=1;el.querySelector(".lb-marke")?.remove()}F[offen]=vollText(ta.value);zeichne();el.querySelector("#lbst").innerHTML="<b>●</b> gespeichert";
    if(offen===ansicht){clearTimeout(lade.t);lade.t=setTimeout(()=>lade(false),250)}
    clearTimeout(sp);sp=setTimeout(()=>ctx.speichern(),1500);pruefen()});
  /* iPad: Zeichen-Leiste über dem Code, weil die Bildschirm-Tastatur < > / = " gut versteckt */
  if(typeof CI_TOUCH!=="undefined"&&CI_TOUCH){const ed=el.querySelector(".lb-editor .lb-body");ed.insertAdjacentHTML("beforebegin",`<div class="lb-symbole">${["<",">","/","=",'"',"#","</","\u21b5"].map(c=>`<button data-c="${lbEsc(c)}">${c==="\u21b5"?"↵":lbEsc(c)}</button>`).join("")}</div>`);
    el.querySelectorAll(".lb-symbole button").forEach(b=>b.onpointerdown=e=>{e.preventDefault();const c=b.dataset.c==="\u21b5"?"\n":b.dataset.c;ta.focus();ta.setRangeText(c,ta.selectionStart,ta.selectionEnd,"end");ta.dispatchEvent(new Event("input"))})}
  ta.addEventListener("keydown",e=>{if(e.key==="Tab"){e.preventDefault();ta.setRangeText("  ",ta.selectionStart,ta.selectionEnd,"end");ta.dispatchEvent(new Event("input"))}});
  el.querySelector("#lbzur").onclick=()=>{if(verlauf.length>1){verlauf.pop();ansicht=verlauf[verlauf.length-1];lade(true)}};
  el.querySelector("#lbneu").onclick=()=>lade(true);
  /* 10.12.2026: Rettung, wenn die Lückenzeile kaputt getippt ist: offene Datei auf den Anfang dieses Teils (sonst Startdatei) zurück, Lücke neu */
  /* Datei auf den Anfang dieses Teils zurück (Knopf „Code von vorn“ und Lösung zeigen nach zerstörtem Code) */
  const vonVorn=()=>{const sf=(typeof o.files==="function"?o.files():o.files)||{};
    const basis=d.startF&&d.startF[offen]!=null?d.startF[offen]:sf[offen];if(basis==null)return false;
    const ausStart=!(d.startF&&d.startF[offen]!=null);F[offen]=basis;lbMenueZu(F);if(o.sauber)o.sauber(F);if(o.luecke&&ausStart)o.luecke(F);if(o.sauber)o.sauber(F);lbMenueAuf(F);
    if(o.zeileF){o.zeile=o.zeileF(F)||o.zeile;mZeile=o.zeile;mOffen=offen;markeAus=false;delete d.init2;marke.gesetzt=0}
    return true};
  const vorn=el.querySelector("#lbvorn");if(vorn)vorn.onclick=()=>{if(!confirmVorn())return;
    if(!vonVorn())return toast("Diese Datei kann nicht zurückgesetzt werden.");
    oeffne(offen);lade(true);ctx.speichern();pruefen();toast("Code zurückgesetzt. Tipp nur in die gelbe Lücke.")};
  const confirmVorn=()=>{if(vorn.dataset.sicher){delete vorn.dataset.sicher;vorn.textContent="↺ Code von vorn";return true}vorn.dataset.sicher=1;vorn.textContent="Wirklich? Nochmal klicken";setTimeout(()=>{if(vorn.isConnected){delete vorn.dataset.sicher;vorn.textContent="↺ Code von vorn"}},3000);return false};
  const bb=el.querySelector("#lbbild");if(bb)bb.onclick=()=>{if(!d.galerie){d.galerie=1;ctx.speichern();schritteZeigen()}if(el.querySelector(".lb-galerie"))return el.querySelector(".lb-galerie").remove();
    el.querySelector(".lb-editor").insertAdjacentHTML("beforeend",`<div class="lb-galerie"><div class="lb-gk"><b>Bilder im Ordner meine-seite</b><button class="lb-pf" id="lbgz">✕</button></div><div class="lb-gg">${o.assets.map(n=>`<figure><img src="${LB_ASSETS[n]}" alt=""><figcaption>${n}</figcaption></figure>`).join("")}</div></div>`);
    el.querySelector("#lbgz").onclick=()=>el.querySelector(".lb-galerie").remove()};
  el.querySelectorAll(".lb-geraet button").forEach(b=>b.onclick=()=>{geraet=b.dataset.g;d.geraet=geraet;lade(true);setTimeout(pruefen,450)});
  const frage=()=>{const q=o.frage;if(el.querySelector(".lb-karte"))return;let f=0;
    el.querySelector(".lb-editor").insertAdjacentHTML("beforeend",`<div class="lb-karte"><div class="bz-q">${q.q}</div><div class="bz-ant">${q.a.map((x,k)=>`<button data-k="${k}">${x}</button>`).join("")}</div></div>`);
    el.querySelectorAll(".lb-karte button").forEach(b=>b.onclick=()=>{
      if(+b.dataset.k===q.r){b.classList.add("richtig");setTimeout(()=>{el.querySelector(".lb-karte")?.remove();ctx.geschafft(o.punkte||10);hinweis(q.danach||"Genau.","gut");schritteZeigen()},600)}
      else{f++;ctx.fehler();b.classList.remove("falsch");void b.offsetWidth;b.classList.add("falsch")}})};
  const melde=e=>{if(!el.isConnected)return removeEventListener("message",melde);const m=e.data;if(!m||!m.lb)return;
    if(m.lb==="mass"){mass={breit:m.breit,sicht:m.sicht};warnung();if(o.handyPruef)pruefen();return}
    const h=String(m.href).trim();ansicht=h;verlauf.push(h);geklickt.push(h);lade(true);setTimeout(schritteZeigen,50);
    if(fertig())return;
    const ok=o.pruef(F,{geraet,mass,hatViewport});
    if(o.klick&&ok&&(typeof o.klick==='function'?o.klick(h):h===o.klick)){ctx.geschafft(o.punkte||10);setTimeout(schritteZeigen,60);hinweis(o.gut||`Dein Link funktioniert. Du bist auf <code>${lbEsc(h)}</code> gelandet.`,"gut");return}
    if(o.tour&&ok){tour.push(h);if(tour.join(">").includes(o.tour)){ctx.geschafft(o.punkte||10);setTimeout(schritteZeigen,60);hinweis(o.gut||"Von überall kommst du jetzt überall hin.","gut")}else hinweis(o.tourText||"Gut. Jetzt über dein Menü zurück.","gut");return}
    if(o.frage&&F[h]==null&&!/^https?:/i.test(h)){agentSag("Ups! Was ist da passiert?","oops");setTimeout(frage,900)}};
  addEventListener("message",melde);ctx.beimVerlassen(()=>removeEventListener("message",melde));
  tabs();oeffne(offen);lade(false);
  if(fertig())hinweis("Schon geschafft. Du kannst weiter ausprobieren oder auf „Weiter“ tippen.","gut");else pruefen();
  ctx.pruefer=()=>{if(fertig())return true;if(o.tour){pruefen();if(fertig())return true}if(o.weiterFrei){ctx.geschafft(o.punkte||10);return true}if(o.pruef(F,{geraet,mass,hatViewport})&&(o.klick||o.tour))hinweis(o.ok||"Jetzt klick deinen Link im Browser an!","gut");else if(o.frage)hinweis("Mach den Link kaputt und klick ihn an.","");else toast("Der Code ist noch nicht fertig.");return false};
  /* 19.12.2026 (Testbot „Problem-Kind“): Hat das Kind den Code zerstört, findet die Lösung keine Lücke mehr → erst zurücksetzen, dann lösen */
  ctx.loesung=()=>{if(o.loesung){o.loesung(F);if(!o.pruef(F,{geraet,mass,hatViewport})&&vonVorn())o.loesung(F);oeffne(offen);lade(true);ctx.speichern()}if(o.pruef(F,{geraet,mass,hatViewport})&&!fertig())ctx.geschafft(o.punkte||10)};
}}}

/* ---------- Bug-Jagd ----------
   bugJagd({titel,punkte,auftrag,ordner:[Dateinamen],zeilen:[[["text"],["falsch","richtig","Erklärung"],…],…]}) */
/* Bug-Jagd v2 (04.12. abends): Code als Zeilen mit Markierung [[falsch|richtig|warum]]. Jedes Wort ist einzeln anklickbar,
   nur die genaue Fehlerstelle zählt. Treffer: Käfer krabbelt in die Sammelleiste, die Stelle wird repariert. */
function bjZerlege(z){const out=[];let r=/\[\[([\s\S]*?)\|([\s\S]*?)\|([\s\S]*?)\]\]/g,m,last=0;
  const teile=t=>{const re=/(\s+)|(<\/?[a-zA-Z0-9!]+)|([a-zA-Z-]+(?==))|(=)|("[^"]*")|(>)|([^\s<>="]+|")/g;let x;while((x=re.exec(t)))out.push({t:x[0],leer:!!x[1]})};
  while((m=r.exec(z))){teile(z.slice(last,m.index));out.push({t:m[1],fix:m[2],warum:m[3]});last=r.lastIndex}teile(z.slice(last));return out}
function bugJagd2(o){return{titel:o.titel,punkte:o.punkte||15,merke:o.merke,art:"Fehler finden",auftrag:o.auftrag,labor:true,zeige(el,ctx){
  const d=ctx.daten;d.weg=d.weg||[];const Z=o.code.map(bjZerlege);let id=0;Z.forEach(z=>z.forEach(t=>{if(!t.leer)t.k=id++}));
  const fehler=Z.flat().filter(t=>t.fix!=null),N=fehler.length;
  const zaehler=()=>`${i7Ico("kaefer","gross")}<b><span id="bjn">${d.weg.length}</span> / ${N}</b><small>Käfer gefangen</small>`;
  el.innerHTML=lbRahmen(lbKopf(o)+`<div class="lbj bj2"><div class="bj-links"><div class="bj-hud" id="bjhud"><span class="bj-jagd">${i7Ico("lupe","mini")} Fehlersuche</span><div class="bj-zahl">${zaehler()}</div>
      <div class="bj-kaefer" id="bjk">${fehler.map(t=>`<span class="${d.weg.includes(t.k)?"weg":""}">${i7Ico("kaefer")}</span>`).join("")}</div></div>
    <div class="bj-code" id="bjc"></div></div><div class="bj-seite">
    ${o.ordner?`<div class="bj-ordner"><div class="k">${i7Ico("ordner","mini")} Im Ordner liegen:</div>${o.ordner.map(n=>`<div>${i7Ico("datei","mini")} ${n}</div>`).join("")}</div>`:""}
    <div class="bj-erkl" id="bjerkl"><b>${i7Ico("lupe","mini")} Klick genau auf den Fehler</b><span>Nicht die ganze Zeile – nur das Stück, das falsch ist.</span></div></div></div>`);
  /* Start-Schild: ohne Lesen klar, dass Fehler gesucht werden (Talib 04.12.) */
  if(!ctx.geloest&&!d.weg.length&&!d.intro){const sch=document.createElement("div");sch.className="bj-intro";
    sch.innerHTML=`<div class="bj-intro-k">${i7Ico("kaefer","riesig")}<b>${N} ${N===1?"Fehler versteckt":"Fehler verstecken"} sich im Code!</b><span>Finde sie und klick genau drauf.</span><button class="btn" id="bjlos">${i7Ico("lupe","mini")} Jagd starten</button></div>`;
    el.querySelector(".bj2").append(sch);sch.querySelector("#bjlos").onclick=()=>{d.intro=1;ctx.speichern();sch.classList.add("weg");setTimeout(()=>sch.remove(),400);
      const c=el.querySelector("#bjc");c.classList.add("scan");setTimeout(()=>c.classList.remove("scan"),1400)}}
  const tokHTML=t=>{if(t.leer)return t.t;const g=t.fix!=null&&d.weg.includes(t.k);return`<span class="bj-tok${g?" gefixt":""}" data-k="${t.k}">${lbFarbe(g?t.fix:t.t).replace(/\n$/,"")}</span>`};
  el.querySelector("#bjc").innerHTML=Z.map(z=>`<div class="bj-zeile">${z.map(tokHTML).join("")}</div>`).join("");
  const alle=Object.fromEntries(Z.flat().filter(t=>!t.leer).map(t=>[t.k,t])),erkl=el.querySelector("#bjerkl"),fx=lpFx(el);
  const zeigErkl=(kopf,text,art)=>{erkl.className="bj-erkl "+art;erkl.innerHTML=`<b>${kopf}</b><span>${text}</span>`;erkl.classList.remove("neu");void erkl.offsetWidth;erkl.classList.add("neu")};
  el.querySelectorAll(".bj-tok").forEach(s=>s.onclick=()=>{const t=alle[s.dataset.k];if(s.classList.contains("gefixt")||ctx.geloest)return;
    if(t.fix!=null){d.weg.push(t.k);ctx.speichern();s.classList.add("gefixt","plopp");s.innerHTML=lbFarbe(t.fix).replace(/\n$/,"");
      const ziel=el.querySelector("#bjk").children[fehler.indexOf(t)];
      const kf=document.createElement("b");kf.className="bj-flieg";kf.innerHTML=i7Ico("kaefer");const a=fx.rel(s),z=fx.rel(ziel);kf.style.left=a.x+"px";kf.style.top=a.y+"px";fx.schirm.append(kf);
      requestAnimationFrame(()=>{kf.style.transform=`translate(${z.x-a.x}px,${z.y-a.y}px) rotate(540deg) scale(.8)`});
      setTimeout(()=>{kf.remove();ziel.classList.add("weg");const n=el.querySelector("#bjn");if(n){n.textContent=d.weg.length;const z=el.querySelector(".bj-zahl");z.classList.remove("plopp");void z.offsetWidth;z.classList.add("plopp")}},650);
      zeigErkl(`Käfer ${d.weg.length} von ${N} gefangen!`,lbEsc(t.warum||""),"gut");
      if(d.weg.length>=N){setTimeout(()=>{lpSchrei(el,"ALLE KÄFER GEFANGEN!","","#19b48f",true);ctx.geschafft(o.punkte||15)},700)}}
    else{s.classList.remove("falsch");void s.offsetWidth;s.classList.add("falsch");setTimeout(()=>s.classList.remove("falsch"),450);ctx.fehler();
      zeigErkl("❌ Das stimmt so","Schau dir die anderen Stücke genau an.","bad")}});
  if(ctx.geloest)zeigErkl("✅ Alle Käfer gefangen","","gut");
  ctx.pruefer=()=>{if(ctx.geloest)return true;toast(`Noch ${N-d.weg.length} Käfer versteckt.`);return false};
  ctx.loesung=()=>{fehler.forEach(t=>{if(!d.weg.includes(t.k))el.querySelector(`.bj-tok[data-k="${t.k}"]`)?.click()})};
}}}
function bugJagd(o){if(o.code)return bugJagd2(o);return{titel:o.titel,punkte:o.punkte||15,merke:o.merke,art:"Fehler finden",auftrag:o.auftrag,labor:true,zeige(el,ctx){
  const d=ctx.daten;d.weg=d.weg||[];
  const N=o.zeilen.flat().filter(t=>t[1]).length;let combo=0;
  el.innerHTML=lbRahmen(lbKopf(o)+`<div class="lbj"><div class="bj-code" id="bjc"></div><div class="bj-seite">
    ${o.ordner?`<div class="bj-ordner"><div class="k">Im Ordner liegen:</div>${o.ordner.map(n=>`<div>${n}</div>`).join("")}</div>`:""}
    <div class="bj-kaefer" id="bjk">${Array.from({length:N},(_,k)=>`<span class="${k<d.weg.length?"weg":""}">🐞</span>`).join("")}</div><div class="bj-combo" id="bjcombo"></div></div></div><div class="lb-hinweis" id="lbh"></div>`);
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
  /* Blitz-Show (Talib 04.12.: „viel zu langweilig“): Bühne mit Scheinwerfer, Countdown-Ring, Serie, Blitzschlag bei richtiger Antwort.
     Falsch: gewählte Antwort rot, richtige leuchtet mit „Richtig wäre: …“, dann geht es weiter. */
  const d=ctx.daten,F=o.fragen,T=8000;d.i=d.i||0;d.ohne=d.ohne||0;d.bonus=d.bonus||0;d.serie=d.serie||0;
  const BL=`<svg viewBox="0 0 24 24"><path d="M13.5 2L4.5 13.5h6L9 22l10-12.5h-6.2z" fill="#ffd23f" stroke="#1f2340" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
  el.innerHTML=lbRahmen(lbKopf(o)+`<div class="bz bz2"><div class="bz2-licht"></div>
    <div class="bz2-kopf"><div class="bz-leiste" id="bzl">${F.map((_,k)=>`<i class="${k<d.i?"ok":""}">${BL}</i>`).join("")}</div>
      <div class="bz2-ring" id="bzr"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19" class="h"/><circle cx="22" cy="22" r="19" class="v" id="bzu"/></svg><b id="bzs">8</b></div>
      <div class="bz2-serie" id="bzc"><small>Serie</small><b>${d.serie}</b></div></div>
    <div class="bz2-buehne"><div class="bz-nr" id="bzn"></div><div class="bz-q" id="bzq"></div></div>
    <div class="bz-ant" id="bza"></div><div class="bz2-info" id="bzi"></div></div>`);
  let t0=0,an=null,tick=0,warte=false;const fx=lpFx(el);ctx.beimVerlassen(()=>{clearInterval(tick);an&&an.cancel()});
  const serie=()=>{const c=el.querySelector("#bzc");c.querySelector("b").textContent=d.serie;c.classList.toggle("heiss",d.serie>=3);c.classList.remove("plopp");void c.offsetWidth;c.classList.add("plopp")};
  const ende=()=>{clearInterval(tick);el.querySelector(".bz2").classList.add("fertig");el.querySelector("#bzq").innerHTML=`${d.ohne} von ${F.length} ohne Fehler!`;el.querySelector("#bza").innerHTML="";
    el.querySelector("#bzn").innerHTML=d.bonus?`${BL} ${d.bonus}× Blitz-Bonus`:"";el.querySelector("#bzr").style.visibility="hidden";el.querySelector("#bzi").innerHTML=""};
  let rJetzt=0;const zeig=()=>{if(d.i>=F.length)return ende();const [q,a0,r0]=F[d.i],ord=lpMisch(a0.map((_,k)=>k)),a=ord.map(k=>a0[k]),r=ord.indexOf(r0);rJetzt=r;/* Antworten gemischt (20.12.), damit die Richtige nicht immer an derselben Stelle steht */t0=Date.now();warte=false;
    el.querySelector("#bzn").textContent=`Frage ${d.i+1} von ${F.length}`;const qq=el.querySelector("#bzq");qq.innerHTML=q;qq.classList.remove("rein");void qq.offsetWidth;qq.classList.add("rein");
    el.querySelector("#bzi").innerHTML=`${BL} Schnell antworten = Blitz-Bonus`;el.querySelector("#bzi").className="bz2-info";
    const A=el.querySelector("#bza");A.innerHTML=a.map((x,k)=>`<button data-k="${k}" style="--v:${k*90}ms"><span class="bz2-bu">${"ABCD"[k]}</span><span class="bz2-t">${x}</span></button>`).join("");A.style.gridTemplateColumns=`repeat(${a.length},1fr)`;
    const R=el.querySelector("#bzr");R.classList.remove("aus","stopp");an&&an.cancel();an=el.querySelector("#bzu").animate([{strokeDashoffset:0},{strokeDashoffset:119.4}],{duration:T,fill:"forwards"});
    clearInterval(tick);tick=setInterval(()=>{const rest=Math.max(0,Math.ceil((T-(Date.now()-t0))/1000));el.querySelector("#bzs").textContent=rest;R.classList.toggle("knapp",rest<=3&&rest>0);
      if(rest===0){clearInterval(tick);R.classList.add("aus");el.querySelector("#bzs").textContent="0";const i=el.querySelector("#bzi");i.textContent="⏱ Zeit um – kein Bonus mehr, aber antworten kannst du noch.";i.className="bz2-info aus"}},200);
    el.querySelectorAll("#bza button").forEach(b=>b.onclick=()=>{if(warte)return;warte=true;clearInterval(tick);an.pause();R.classList.add("stopp");
      const rk=el.querySelectorAll("#bza button")[r];
      if(+b.dataset.k===r){b.classList.add("richtig");d.ohne++;d.serie++;const schnell=Date.now()-t0<T;
        /* Energie: Blitzschlag von oben in den Knopf, Ring, Funken, Bildschirm-Puls */
        const p=fx.rel(b),z=document.createElement("div");z.className="bz2-schlag";z.style.left=p.x+"px";z.style.height=Math.max(40,p.y-20)+"px";z.innerHTML=`<svg viewBox="0 0 40 200" preserveAspectRatio="none"><path d="M24 0L10 80h14L8 200l26-120H20L30 0z" fill="#ffd23f"/></svg>`;fx.schirm.append(z);setTimeout(()=>z.remove(),600);
        b.insertAdjacentHTML("beforeend",`<i class="bz2-welle"></i>`);lpFunken(el,p.x,p.y,14,"#ffd23f");
        if(schnell){d.bonus++;b.insertAdjacentHTML("beforeend",`<span class="bz-blitz">${BL}</span>`);fx.popAn(b,"BLITZ-BONUS!","#ffd23f",0,-46);el.querySelector(".bz2").classList.remove("puls");void el.offsetWidth;el.querySelector(".bz2").classList.add("puls")}
        else fx.popAn(b,lpZuf(["Richtig!","Genau!"]),"#0f7a5f",0,-40);
        serie();el.querySelector("#bzl").children[d.i].className="ok neu";
        if(d.serie>=3)agentSag(`${d.serie} richtig hintereinander!`,"gut")}
      else{b.classList.add("falsch");rk.classList.add("loesung");d.serie=0;serie();ctx.fehler();
        const i=el.querySelector("#bzi");i.innerHTML=`<b>Richtig wäre:</b> ${rk.querySelector(".bz2-t").innerHTML}`;i.className="bz2-info falsch";
        el.querySelector("#bzl").children[d.i].className="nein";agentSag("Nicht ganz – schau, was richtig ist.","oops")}
      if(typeof lpBeispiel==="function"&&o.fragen[d.i][3])lpBeispiel(el,o.fragen[d.i][3],rk);
      d.i++;ctx.speichern();
      setTimeout(()=>{if(d.i>=F.length){ende();const p=Math.max(Math.ceil((o.punkte||10)/2),Math.round((o.punkte||10)*d.ohne/F.length));ctx.daten.letzterFehler=null;ctx.geschafft(p)}else zeig()},+b.dataset.k===r?1100:2600)})};
  if(ctx.geloest)ende();else zeig();
  ctx.pruefer=()=>{if(ctx.geloest)return true;toast("Beantworte erst alle Fragen.");return false};
  ctx.loesung=()=>{const b=el.querySelectorAll("#bza button")[rJetzt];b&&b.click()};
}}}

/* ---------- Pflichtliste des Projekts (Blatt 19–21) ---------- */
function lbPflicht(F){
  const n=Object.keys(F),docs=n.map(k=>lbDoc(F[k]));
  const alle=sel=>docs.reduce((a,d)=>a+d.querySelectorAll(sel).length,0);
  const css=docs.map(d=>[...d.querySelectorAll("style")].map(x=>x.textContent).join("\n")).join("\n");
  return[
    ["3 Seiten verlinkt",n.length>=3&&n.every(d=>n.every(z=>lbLink(F,d,z)))],
    ["h1 auf jeder Seite",n.length>0&&docs.every(d=>[...d.querySelectorAll("h1")].some(h=>h.textContent.trim()))],
    ["3 Absätze",[...docs].reduce((a,d)=>a+[...d.querySelectorAll("p")].filter(p=>!p.querySelector("a")&&p.textContent.trim().length>=10).length,0)>=3],
    ["Liste",docs.some(d=>[...d.querySelectorAll("ul,ol")].some(l=>l.querySelectorAll("li").length>=2))],
    ["Bild mit alt",docs.some(d=>[...d.querySelectorAll("img")].some(i=>(i.getAttribute("alt")||"").trim()&&LB_ASSETS[(i.getAttribute("src")||"").trim()]))],
    ["Farbe + Schrift",/(^|[^-])color\s*:/.test(css)&&/font-family\s*:/.test(css)],
    ["Link ins Internet",docs.some(d=>[...d.querySelectorAll("a")].some(a=>/^https?:\/\/\S+\.\S+/.test((a.getAttribute("href")||"").trim())))],
  ]}
