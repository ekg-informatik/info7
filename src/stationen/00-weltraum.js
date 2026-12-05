/* ===== Weltraum-Baukasten (WP7 Stunde 19, 05.12.2026) =====
   Festes Thema (Talib 04.12.): jedes Kind wählt einen Planeten oder den Mond und baut daraus eine Infoseite.
   Alle Texte sind vorbereitet – kein freier Text. Bausteine per Ziehen (oder Tippen, fürs iPad). */
const WK={
  merkur:{name:"Merkur",h1:"Der Merkur",farbe:"#9a948c",
    steck:[["📍","Platz","1. Planet"],["📏","Durchmesser","4.879 km"],["🌗","Ein Tag","176 Erdtage"],["🔄","Ein Jahr","88 Erdtage"],["🌑","Monde","keine"],["🌡️","Temperatur","−170 bis 430 °C"]],
    saetze:[["Der Merkur ist","der kleinste Planet und der Sonne am nächsten."],["Ein Jahr auf dem Merkur dauert","nur 88 Erdtage."],["Besonders am Merkur ist:","Tagsüber ist es über 400 °C heiß, nachts minus 170 °C kalt."],["Ein Tag auf dem Merkur dauert","176 Erdtage – länger als sein Jahr!"]]},
  venus:{name:"Venus",h1:"Die Venus",farbe:"#e0a94a",
    steck:[["📍","Platz","2. Planet"],["📏","Durchmesser","12.104 km"],["🌗","Ein Tag","117 Erdtage"],["🔄","Ein Jahr","225 Erdtage"],["🌑","Monde","keine"],["🌡️","Temperatur","etwa 465 °C"]],
    saetze:[["Die Venus ist","der heißeste Planet im Sonnensystem."],["Ein Jahr auf der Venus dauert","225 Erdtage."],["Besonders an der Venus ist:","Sie dreht sich andersherum als fast alle anderen Planeten."],["Ein Tag auf der Venus dauert","117 Erdtage."]]},
  erde:{name:"Erde",h1:"Die Erde",farbe:"#2a78d0",
    steck:[["📍","Platz","3. Planet"],["📏","Durchmesser","12.742 km"],["🌗","Ein Tag","24 Stunden"],["🔄","Ein Jahr","365 Tage"],["🌑","Monde","1"],["🌡️","Temperatur","etwa 15 °C"]],
    saetze:[["Die Erde ist","der einzige Planet, auf dem wir Leben kennen."],["Ein Jahr auf der Erde dauert","365 Tage."],["Besonders an der Erde ist:","Fast drei Viertel sind mit Wasser bedeckt."],["Ein Tag auf der Erde dauert","24 Stunden."]]},
  mars:{name:"Mars",h1:"Der Mars",farbe:"#cf5530",
    steck:[["📍","Platz","4. Planet"],["📏","Durchmesser","6.779 km"],["🌗","Ein Tag","24 Std. 37 Min."],["🔄","Ein Jahr","687 Erdtage"],["🌑","Monde","2"],["🌡️","Temperatur","etwa −63 °C"]],
    saetze:[["Der Mars ist","der rote Planet – sein Boden ist voller Rost."],["Ein Jahr auf dem Mars dauert","687 Erdtage."],["Besonders am Mars ist:","Dort steht der höchste Vulkan im Sonnensystem, der Olympus Mons."],["Ein Tag auf dem Mars dauert","24 Stunden und 37 Minuten."]]},
  jupiter:{name:"Jupiter",h1:"Der Jupiter",farbe:"#c98e5a",
    steck:[["📍","Platz","5. Planet"],["📏","Durchmesser","139.820 km"],["🌗","Ein Tag","knapp 10 Stunden"],["🔄","Ein Jahr","fast 12 Erdjahre"],["🌑","Monde","über 90"],["🌡️","Temperatur","etwa −110 °C"]],
    saetze:[["Der Jupiter ist","der größte Planet im Sonnensystem."],["Ein Jahr auf dem Jupiter dauert","fast 12 Erdjahre."],["Besonders am Jupiter ist:","Der Große Rote Fleck ist ein Sturm, größer als die Erde."],["Ein Tag auf dem Jupiter dauert","nur knapp 10 Stunden."]]},
  saturn:{name:"Saturn",h1:"Der Saturn",farbe:"#d6b36a",
    steck:[["📍","Platz","6. Planet"],["📏","Durchmesser","116.460 km"],["🌗","Ein Tag","etwa 10,5 Stunden"],["🔄","Ein Jahr","etwa 29 Erdjahre"],["🌑","Monde","über 200"],["🌡️","Temperatur","etwa −140 °C"]],
    saetze:[["Der Saturn ist","der Planet mit den größten Ringen aus Eis und Gestein."],["Ein Jahr auf dem Saturn dauert","etwa 29 Erdjahre."],["Besonders am Saturn ist:","Er ist so leicht, dass er in einer riesigen Badewanne schwimmen würde."],["Ein Tag auf dem Saturn dauert","etwa zehneinhalb Stunden."]]},
  uranus:{name:"Uranus",h1:"Der Uranus",farbe:"#5fc1cc",
    steck:[["📍","Platz","7. Planet"],["📏","Durchmesser","50.724 km"],["🌗","Ein Tag","etwa 17 Stunden"],["🔄","Ein Jahr","84 Erdjahre"],["🌑","Monde","über 25"],["🌡️","Temperatur","etwa −195 °C"]],
    saetze:[["Der Uranus ist","ein eisblauer Planet, der auf der Seite liegt."],["Ein Jahr auf dem Uranus dauert","84 Erdjahre."],["Besonders am Uranus ist:","Dort wird es bis zu minus 224 °C kalt."],["Ein Tag auf dem Uranus dauert","etwa 17 Stunden."]]},
  neptun:{name:"Neptun",h1:"Der Neptun",farbe:"#3557d6",
    steck:[["📍","Platz","8. Planet"],["📏","Durchmesser","49.244 km"],["🌗","Ein Tag","etwa 16 Stunden"],["🔄","Ein Jahr","165 Erdjahre"],["🌑","Monde","über 10"],["🌡️","Temperatur","etwa −200 °C"]],
    saetze:[["Der Neptun ist","der Planet, der am weitesten von der Sonne entfernt ist."],["Ein Jahr auf dem Neptun dauert","165 Erdjahre."],["Besonders am Neptun ist:","Dort wehen die stärksten Winde im Sonnensystem, über 2.000 km/h."],["Ein Tag auf dem Neptun dauert","etwa 16 Stunden."]]},
  mond:{name:"Mond",h1:"Der Mond",farbe:"#9b9b9b",
    steck:[["📍","Platz","Begleiter der Erde"],["📏","Durchmesser","3.474 km"],["🌗","Ein Tag","etwa 29 Erdtage"],["🔄","Runde um die Erde","etwa 27 Tage"],["🛰️","Abstand zur Erde","384.400 km"],["🌡️","Temperatur","−170 bis 120 °C"]],
    saetze:[["Der Mond ist","der einzige Ort im All, den Menschen schon betreten haben."],["Eine Runde um die Erde dauert","etwa 27 Tage."],["Besonders am Mond ist:","Er zeigt uns immer dieselbe Seite."],["Ein Tag auf dem Mond dauert","etwa einen Monat."]]}};
const WK_IDS=Object.keys(WK);
const wkP=id=>WK[id]||WK.mars;
const wkDatei=id=>id+".png";

/* ---------- Planeten-Zeichnungen (SVG, eigens gezeichnet) ---------- */
let wkZ=0;
function planetSVG(id,px){const u="wk"+(++wkZ),K='stroke="#1f2340" stroke-width="2.2"';
  const R=id==="saturn"?34:44,clip=`clip-path="url(#${u}c)"`;
  const licht=`<circle cx="60" cy="60" r="${R}" fill="url(#${u}s)"/><circle cx="60" cy="60" r="${R}" fill="none" ${K}/>`;
  const defs=`<defs><radialGradient id="${u}s" cx="36%" cy="30%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset=".78" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient><clipPath id="${u}c"><circle cx="60" cy="60" r="${R}"/></clipPath><clipPath id="${u}v"><rect x="0" y="60" width="120" height="60"/></clipPath></defs>`;
  const krater=(l)=>l.map(([x,y,r,f="#000",o=.18])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${o}"/><circle cx="${x-r*.15}" cy="${y-r*.15}" r="${r*.7}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.2"/>`).join("");
  const streifen=(l)=>l.map(([y,h,f,o=1])=>`<rect x="0" y="${y}" width="120" height="${h}" fill="${f}" opacity="${o}"/>`).join("");
  let innen="",hinten="",vorn="";
  switch(id){
    case"merkur":innen=`<circle cx="60" cy="60" r="44" fill="#a7a097"/>${krater([[44,44,8],[72,38,5],[70,70,10],[42,76,6],[86,58,4],[56,90,5]])}`;break;
    case"venus":innen=`<circle cx="60" cy="60" r="44" fill="#e5b866"/><path d="M10 40q25-10 50 0t50 0v10q-25 8-50-2t-50 2z" fill="#f4d89a" opacity=".8"/><path d="M10 66q25-12 50-2t50-2v10q-25 10-50 0t-50 2z" fill="#f4d89a" opacity=".6"/><path d="M10 86q30-8 60 0t40 0v8H10z" fill="#c99645" opacity=".5"/>`;break;
    case"erde":innen=`<circle cx="60" cy="60" r="44" fill="#2a78d0"/><path d="M30 34q10-10 22-4q6 8-2 14q-8 2-6 10q-6 8-14 2q-6-10 0-22z" fill="#3ba55c"/><path d="M64 46q14-6 24 4q6 12-4 18q-4 10-12 8q-10-4-8-14q-6-8 0-16z" fill="#3ba55c"/><path d="M44 80q10-4 16 4q-2 8-10 8q-8-4-6-12z" fill="#3ba55c"/><path d="M24 54q20-6 36 0M58 30q16-4 30 4M40 70q20 6 44-4" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".75"/><ellipse cx="60" cy="17" rx="20" ry="5" fill="#fff"/>`;break;
    case"mars":innen=`<circle cx="60" cy="60" r="44" fill="#d2582f"/><path d="M18 50q14-8 26 0t20 6q8 10-4 14q-16 2-24-6q-14 0-18-14z" fill="#a8401f" opacity=".75"/><path d="M66 74q12-6 26 2q8 10-2 14q-14 2-24-16z" fill="#a8401f" opacity=".6"/><path d="M40 62q20 4 46-4" stroke="#8f3417" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="58" cy="19" rx="16" ry="5" fill="#fff"/>${krater([[80,40,4],[34,82,5]])}`;break;
    case"jupiter":innen=`<circle cx="60" cy="60" r="44" fill="#e8cfa6"/>${streifen([[16,8,"#c98e5a"],[30,6,"#f3e3c6"],[38,8,"#b9774a"],[52,6,"#f3e3c6"],[62,8,"#c98e5a"],[76,5,"#e2b98a"],[84,8,"#b9774a"],[96,8,"#d9a877"]])}<ellipse cx="76" cy="72" rx="11" ry="6.5" fill="#c4452b" stroke="#8f2d1b" stroke-width="1.6"/>`;break;
    case"saturn":hinten=`<ellipse cx="60" cy="60" rx="58" ry="15" fill="none" stroke="#c9ad73" stroke-width="7" transform="rotate(-14 60 60)"/><ellipse cx="60" cy="60" rx="48" ry="11" fill="none" stroke="#e8d4a2" stroke-width="4" transform="rotate(-14 60 60)"/>`;
      innen=`<circle cx="60" cy="60" r="34" fill="#e6c98a"/>${streifen([[30,6,"#cfa560"],[42,5,"#f2dfae"],[52,7,"#cfa560"],[66,5,"#f2dfae"],[76,6,"#c39350"]])}`;
      vorn=`<g clip-path="url(#${u}v)"><ellipse cx="60" cy="60" rx="58" ry="15" fill="none" stroke="#c9ad73" stroke-width="7" transform="rotate(-14 60 60)"/><ellipse cx="60" cy="60" rx="48" ry="11" fill="none" stroke="#e8d4a2" stroke-width="4" transform="rotate(-14 60 60)"/></g>`;break;
    case"uranus":hinten=`<ellipse cx="60" cy="60" rx="9" ry="56" fill="none" stroke="#bfeaf0" stroke-width="2.5" opacity=".8" transform="rotate(8 60 60)"/>`;
      innen=`<circle cx="60" cy="60" r="44" fill="#8ad4dc"/><path d="M48 16q6 44 0 88" stroke="#a9e3ea" stroke-width="10" fill="none" opacity=".7"/><path d="M74 18q-6 42 2 86" stroke="#72c3cd" stroke-width="7" fill="none" opacity=".6"/>`;
      vorn=`<g clip-path="url(#${u}v)"><ellipse cx="60" cy="60" rx="9" ry="56" fill="none" stroke="#bfeaf0" stroke-width="2.5" opacity=".8" transform="rotate(8 60 60)"/></g>`;break;
    case"neptun":innen=`<circle cx="60" cy="60" r="44" fill="#3157d4"/>${streifen([[28,6,"#4a72ea",.8],[48,8,"#2546b8",.7],[70,6,"#4a72ea",.8],[86,8,"#2546b8",.6]])}<ellipse cx="44" cy="58" rx="9" ry="5.5" fill="#1d3590"/><path d="M36 50q10-5 20 0" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".85"/><path d="M66 80q10-4 18 0" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".6"/>`;break;
    default:innen=`<circle cx="60" cy="60" r="44" fill="#cfcfcf"/><path d="M30 40q12-8 22 0q4 10-6 14q-14 2-16-14z" fill="#a8a8a8"/><path d="M62 58q14-6 22 4q2 12-10 12q-12-2-12-16z" fill="#a8a8a8"/><path d="M42 74q8-2 12 4q-2 8-10 6q-6-4-2-10z" fill="#a8a8a8"/>${krater([[78,34,5],[30,64,4],[66,88,6],[88,72,3]])}`}
  return`<svg class="wk-planet" viewBox="0 0 120 120"${px?` width="${px}" height="${px}"`:""} aria-hidden="true">${defs}${hinten}<g ${clip}>${innen}</g>${licht}${vorn}</svg>`}
/* Planetenbilder auch als Dateien im Ordner (für Stunde 20/21: <img src="mars.png">) */
WK_IDS.forEach(id=>{LB_ASSETS[wkDatei(id)]="data:image/svg+xml;utf8,"+encodeURIComponent(planetSVG(id,240).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '))});

/* ---------- gespeicherte Wahl über die Teile hinweg ---------- */
const wkStand=()=>laufend?.st?.id==="projekt1"?laufend.prog:meineStaende().projekt1;
const wkFinde=k=>{const d=wkStand()?.daten||{};for(const x of Object.values(d))if(x&&x[k]!=null)return x[k];return null};
const wkMein=()=>wkFinde("planet")||"mars";
const wkSaetze=()=>{const s=wkFinde("saetze");const P=wkP(wkMein());return s&&s.length?s:P.saetze.map(([a,b])=>a+" "+b)};

/* Kopf-Karte mit Weltraum-Hintergrund */
const WK_STERNE=`<div class="wk-sterne" aria-hidden="true"></div>`;

/* ===== 1. Planet wählen ===== */
function planetWahl({titel,punkte=5,merke,auftrag,art="Mission"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten;let blick=d.planet||null;
  const karte=id=>{const P=wkP(id);return`<div class="wk-akte" style="--pf:${P.farbe}"><div class="wk-akte-bild">${planetSVG(id)}</div>
      <div class="wk-akte-text"><small>Steckbrief</small><b>${P.h1}</b><ul>${P.steck.map(([i,l,w])=>`<li><span>${i}</span>${l}<em>${w}</em></li>`).join("")}</ul>
      <button class="btn wk-nimm${d.planet===id?" gewaehlt":""}" id="wkn">${d.planet===id?"✓ Dein Planet":`🚀 ${P.name} nehme ich`}</button></div></div>`};
  const zeichne=()=>{el.innerHTML=laptop(`<div class="kb-feld wk wk-wahl">${WK_STERNE}<div class="wk-bahn"><span class="wk-sonne"></span>${WK_IDS.map(id=>`<button class="wk-pl${blick===id?" an":""}${d.planet===id?" mein":""}" data-p="${id}" style="--g:${id==="jupiter"||id==="saturn"?1.25:id==="uranus"||id==="neptun"?1.05:id==="merkur"||id==="mond"?.7:.88}">${planetSVG(id)}<span>${wkP(id).name}</span></button>`).join("")}</div>
      <div class="wk-unten" id="wku">${blick?karte(blick):`<div class="wk-leer">👆 Tipp einen Planeten an und lies seinen Steckbrief.</div>`}</div></div>`,{leiste:"Weltraum-Agentur"});
    el.querySelectorAll(".wk-pl").forEach(b=>b.onclick=()=>{blick=b.dataset.p;el.querySelectorAll(".wk-pl").forEach(x=>x.classList.toggle("an",x===b));const u=el.querySelector("#wku");u.innerHTML=karte(blick);binde()});
    binde()};
  const binde=()=>{const n=el.querySelector("#wkn");if(!n)return;n.onclick=()=>{d.planet=blick;d.thema=wkP(blick).name;ctx.speichern();
      el.querySelectorAll(".wk-pl").forEach(x=>x.classList.toggle("mein",x.dataset.p===blick));n.classList.add("gewaehlt");n.textContent="✓ Dein Planet";
      const fx=lpFx(el),m=fx.rel(n);lpFunken(el,m.x,m.y,12);lpSchrei(el,"MISSION: "+wkP(blick).name.toUpperCase(),"Du baust die Infoseite","#7a5af5",true);ctx.geschafft(punkte)}};
  zeichne();
  ctx.pruefer=()=>{if(d.planet){ctx.geschafft(punkte);return true}meldung(el,false,"Wähl zuerst deinen Planeten.");return false};
  ctx.loesung=()=>{blick="mars";zeichne();el.querySelector("#wkn").click()};
}}}

/* ===== 2. Satz-Werkstatt: Satzanfang + passendes Ende. Falsche Enden gehören zu anderen Planeten. ===== */
function satzWerkstatt({titel,punkte=10,merke,auftrag,art="Sätze bauen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten;d.i=d.i||0;d.f=d.f||0;let warte=false;
  const id=wkMein(),P=wkP(id),N=P.saetze.length;
  if(d.fuer!==id){d.fuer=id;d.i=0;d.saetze=[];d.mix=null}
  d.saetze=d.saetze||[];
  if(!d.mix){d.mix=P.saetze.map((s,k)=>{const andere=lpMisch(WK_IDS.filter(x=>x!==id&&wkP(x).saetze[k][1]!==s[1])).slice(0,2);return lpMisch([[s[1],null],...andere.map(x=>[wkP(x).saetze[k][1],x])])});ctx.speichern()}
  const fertig=()=>d.i>=N;
  const zeichne=()=>{const s=P.saetze[Math.min(d.i,N-1)];
    el.innerHTML=laptop(`<div class="kb-feld wk wk-satz">${WK_STERNE}<div class="wk-mini" style="--pf:${P.farbe}">${planetSVG(id,64)}<b>${P.h1}</b><ul>${P.steck.map(([i,l,w])=>`<li><span>${i}</span>${l}<em>${w}</em></li>`).join("")}</ul></div>
      <div class="wk-werk${fertig()?" fertig":""}">${fertig()?`<div class="wk-satzfertig">🎉 Vier Sätze für deine Seite!</div>`:`<div class="wk-satzkarte"><small>Satz ${d.i+1} von ${N}</small><p><b>${s[0]}</b> <span class="wk-luecke" id="wkl">…</span></p></div>
        <div class="wk-enden">${d.mix[d.i].map(([t,x],k)=>`<button class="wk-ende" data-k="${k}">${t}</button>`).join("")}</div>`}
        <div class="wk-meine"><small>Deine Sätze</small>${d.saetze.map(t=>`<p>📝 ${t}</p>`).join("")||`<p class="leer">Noch keiner – such das passende Ende!</p>`}</div></div></div>`,{leiste:"Satz-Werkstatt",fort:[d.i,N]});
    const fx=lpFx(el);
    el.querySelectorAll(".wk-ende").forEach(b=>b.onclick=()=>{if(warte||b.disabled)return;const [t,x]=d.mix[d.i][+b.dataset.k];
      if(x==null){warte=true;b.classList.add("gut");const l=el.querySelector("#wkl");l.textContent=t;l.classList.add("voll");
        const m=fx.rel(b);lpFunken(el,m.x,m.y,8);fx.jubel(b);d.saetze.push(s[0]+" "+t);d.i++;ctx.speichern();
        setTimeout(()=>{warte=false;zeichne();if(fertig())ctx.geschafft(tfStrafe(punkte,d.f*2))},1300)}
      else{d.f++;ctx.speichern();ctx.fehler();b.disabled=true;b.classList.add("falsch");fx.wackel(b);agentSag(`Das stimmt für ${wkP(x).h1.replace(/^(Der|Die) /,"")}, nicht für ${P.name}. Schau in den Steckbrief!`,"oops")}})};
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f*2));return true}meldung(el,false,"Bau zuerst alle vier Sätze.");return false};
  ctx.loesung=()=>{d.saetze=P.saetze.map(([a,b])=>a+" "+b);d.i=N;ctx.speichern();zeichne()};
}}}

/* ===== Seite aus Bausteinen: Inhalt, HTML-Code und Design ===== */
const WK_BAU={
  h1:{ico:"🔠",name:"Überschrift",tag:"<h1>"},
  img:{ico:"🖼️",name:"Bild",tag:"<img>"},
  p:{ico:"📝",name:"Absatz",tag:"<p>"},
  ul:{ico:"📋",name:"Liste",tag:"<ul>"},
  a:{ico:"🔗",name:"Link",tag:"<a>"}};
const WK_SEITEN={
  "index.html":{titel:P=>P.name,h1:P=>P.h1,liste:P=>[P.steck[0],P.steck[4],P.steck[5]],link:["rekorde.html","Zu den Rekorden →"],satz0:0},
  "rekorde.html":{titel:P=>"Rekorde: "+P.name,h1:P=>"Zahlen und Rekorde",liste:P=>[P.steck[1],P.steck[2],P.steck[3]],link:["index.html","← Zurück zur Startseite"],satz0:2}};
const WK_DESIGN_START={bg:"white",fg:"black",h1:"black",font:"Times New Roman"};
function wkInhalt(b,seite,P,S){const W=WK_SEITEN[seite];
  if(b.t==="h1")return W.h1(P);if(b.t==="p")return S[(b.i||0)%S.length];if(b.t==="a")return W.link[1];return""}
function wkSeiteHTML(bl,seite,id,des){const P=wkP(id),S=wkSaetze(),W=WK_SEITEN[seite],D=des||WK_DESIGN_START;
  return`<div class="wk-web" style="background:${D.bg};color:${D.fg};font-family:${D.font==="Times New Roman"?'"Times New Roman",Times,serif':D.font+",sans-serif"}">${bl.map((b,k)=>{let h;
    if(b.t==="h1")h=`<h1 style="color:${D.h1}">${esc(W.h1(P))}</h1>`;
    else if(b.t==="img")h=`<div class="wk-web-img">${planetSVG(id)}</div>`;
    else if(b.t==="p")h=`<p>${esc(wkInhalt(b,seite,P,S))}</p>`;
    else if(b.t==="ul")h=`<ul>${W.liste(P).map(([,l,w])=>`<li>${esc(l)}: ${esc(w)}</li>`).join("")}</ul>`;
    else h=`<p><a>${esc(W.link[1])}</a></p>`;
    return`<div class="wk-blk" data-k="${k}" data-t="${b.t}">${h}<span class="wk-blk-tag">${esc(WK_BAU[b.t].tag)}</span><button class="wk-x" data-x="${k}" aria-label="Entfernen">✕</button></div>`}).join("")||`<div class="wk-web-leer">⬅ Zieh Bausteine hierher<br><small>oder tipp sie an</small></div>`}</div>`}
function wkCode(bl,seite,id,des){const P=wkP(id),S=wkSaetze(),W=WK_SEITEN[seite];
  const st=des?`\n    <style>\n      body { background-color: ${des.bg}; color: ${des.fg}; font-family: ${des.font}; }\n      h1 { color: ${des.h1}; }\n    </style>`:"";
  const body=bl.map(b=>b.t==="h1"?`<h1>${W.h1(P)}</h1>`:b.t==="img"?`<img src="${wkDatei(id)}" alt="${P.h1}">`:b.t==="p"?`<p>${wkInhalt(b,seite,P,S)}</p>`:b.t==="ul"?`<ul>\n${W.liste(P).map(([,l,w])=>`      <li>${l}: ${w}</li>`).join("\n")}\n    </ul>`:`<a href="${W.link[0]}">${W.link[1]}</a>`).map(z=>"    "+z).join("\n");
  return`<!DOCTYPE html>\n<html>\n  <head>\n    <title>${W.titel(P)}</title>${st}\n  </head>\n  <body>\n${body}\n  </body>\n</html>`}
/* Seite so verkleinern, dass alles ohne Scrollen hineinpasst */
function wkEinpassen(rahmen){const w=rahmen.firstElementChild;if(!w)return;w.style.transform="";w.style.width="";
  const h=w.scrollHeight,H=rahmen.clientHeight;if(h>H&&H>0){const s=Math.max(.45,H/h);w.style.transform=`scale(${s})`;w.style.width=(100/s)+"%"}}

/* ===== 3. Seiten-Baukasten: Bausteine ziehen (oder antippen), sortieren, entfernen; Bauplan hakt sich selbst ab ===== */
function seitenBaukasten({titel,punkte=20,merke,auftrag,seite="index.html",bauplan,art="Baukasten"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten,K="bl_"+seite.replace(".html","");d[K]=d[K]||[];const bl=d[K];let code=false;
  const id=wkMein(),des=wkFinde("design");
  const plan=()=>bauplan.map(([t,f])=>[t,f(bl)]);
  const zeichne=()=>{const P=wkP(id);
    el.innerHTML=laptop(`<div class="kb-feld wk wk-bau"><div class="wk-kasten"><small>Bausteine</small><div class="wk-steine">${Object.entries(WK_BAU).map(([t,b])=>`<button class="wk-stein" data-t="${t}"><span>${b.ico}</span><b>${b.name}</b><code>${esc(b.tag)}</code></button>`).join("")}</div>
        <div class="wk-plan" id="wkpl"></div></div>
      <div class="wk-browser"><div class="wk-bl"><i></i><i></i><i></i><span class="wk-adr">🔒 weltraum-agentur.de/${id}/${seite}</span><button class="wk-cb${code?" an":""}" id="wkcb">${code?"👀 Seite":"&lt;/&gt; Code"}</button></div>
        <div class="wk-rahmen" id="wkr">${code?`<pre class="wk-code">${lbFarbe(wkCode(bl,seite,id,des))}</pre>`:wkSeiteHTML(bl,seite,id,des)}</div></div></div>`,{leiste:"Seiten-Baukasten · "+P.name});
    planZeigen();requestAnimationFrame(()=>{const r=el.querySelector("#wkr");if(r)wkEinpassen(r)});binde()};
  const planZeigen=()=>{const pl=el.querySelector("#wkpl");if(!pl)return;const p=plan();
    pl.innerHTML=`<small>Bauplan</small>${p.map(([t,ok])=>`<p class="${ok?"ok":""}">${ok?"✅":"⬜"} ${t}</p>`).join("")}`;
    if(p.every(x=>x[1])&&!ctx.geloest)ctx.geschafft(punkte)};
  const neu=t=>{if(t==="h1"&&bl.some(x=>x.t==="h1")){agentSag("Eine Seite hat nur EINE Hauptüberschrift <h1>.","oops");return false}
    if(bl.length>=7){agentSag("Mehr passt nicht auf die Seite. Nimm erst etwas weg (✕).","oops");return false}
    const b={t};if(t==="p")b.i=WK_SEITEN[seite].satz0+bl.filter(x=>x.t==="p").length;return b};
  const binde=()=>{const fx=lpFx(el),R=el.querySelector("#wkr");
    el.querySelector("#wkcb").onclick=()=>{code=!code;zeichne()};
    /* Einfügestelle aus der Zeigerhöhe */
    const stelle=y=>{const bs=[...R.querySelectorAll(".wk-blk")];for(let k=0;k<bs.length;k++){const r=bs[k].getBoundingClientRect();if(y<r.top+r.height/2)return k}return bs.length};
    let marke=null;const zeigeMarke=k=>{if(!marke){marke=document.createElement("div");marke.className="wk-marke";R.append(marke)}
      const bs=[...R.querySelectorAll(".wk-blk")],rr=R.getBoundingClientRect();let y;if(!bs.length)y=8;else if(k<bs.length)y=bs[k].getBoundingClientRect().top-rr.top-3;else y=bs[bs.length-1].getBoundingClientRect().bottom-rr.top+2;marke.style.transform=`translateY(${y}px)`};
    const ziehen=(e,quelle,{neuTyp,altK})=>{if(code)return;e.preventDefault();const x0=e.clientX,y0=e.clientY;let geist=null,bewegt=false;
      const mv=ev=>{const dx=ev.clientX-x0,dy=ev.clientY-y0;if(!bewegt&&Math.hypot(dx,dy)<7)return;
        if(!bewegt){bewegt=true;geist=quelle.cloneNode(true);geist.className="wk-geist";const r=quelle.getBoundingClientRect();geist.style.width=Math.min(r.width,260)+"px";document.body.append(geist);if(altK!=null)quelle.classList.add("weg")}
        geist.style.transform=`translate(${ev.clientX-20}px,${ev.clientY-20}px) rotate(-3deg)`;
        const rr=R.getBoundingClientRect(),drin=ev.clientX>rr.left&&ev.clientX<rr.right&&ev.clientY>rr.top&&ev.clientY<rr.bottom;
        R.classList.toggle("ziel",drin);if(drin)zeigeMarke(stelle(ev.clientY));else if(marke){marke.remove();marke=null}};
      const up=ev=>{removeEventListener("pointermove",mv);removeEventListener("pointerup",up);R.classList.remove("ziel");if(marke){marke.remove();marke=null}geist?.remove();
        if(!bewegt){if(neuTyp){const b=neu(neuTyp);if(b){bl.push(b);ctx.speichern();zeichne();fx.jubel(R.querySelector(".wk-blk:last-child")||R,"Rein!")}}
          else if(altK!=null&&bl[altK].t==="p"){bl[altK].i=(bl[altK].i||0)+1;ctx.speichern();zeichne()}return}
        const rr=R.getBoundingClientRect(),drin=ev.clientX>rr.left&&ev.clientX<rr.right&&ev.clientY>rr.top&&ev.clientY<rr.bottom;
        if(altK!=null){quelle.classList.remove("weg");if(!drin)return;let k=stelle(ev.clientY);const [b]=bl.splice(altK,1);if(k>altK)k--;bl.splice(k,0,b);ctx.speichern();zeichne();return}
        if(drin){const b=neu(neuTyp);if(b){bl.splice(stelle(ev.clientY),0,b);ctx.speichern();zeichne()}}};
      addEventListener("pointermove",mv);addEventListener("pointerup",up)};
    el.querySelectorAll(".wk-stein").forEach(s=>s.onpointerdown=e=>ziehen(e,s,{neuTyp:s.dataset.t}));
    R.querySelectorAll(".wk-blk").forEach(b=>b.onpointerdown=e=>{if(e.target.closest(".wk-x"))return;ziehen(e,b,{altK:+b.dataset.k})});
    R.querySelectorAll(".wk-x").forEach(x=>x.onclick=()=>{bl.splice(+x.dataset.x,1);ctx.speichern();zeichne()})};
  zeichne();
  ctx.pruefer=()=>{const offen=plan().filter(x=>!x[1]).map(x=>x[0]);if(!offen.length){ctx.geschafft(punkte);return true}meldung(el,false,"Noch offen: "+offen.join(" · "));return false};
  ctx.loesung=()=>{bl.length=0;bauplan.loesung.forEach(t=>{const b=neu(t);if(b)bl.push(b)});ctx.speichern();zeichne()};
}}}

/* ===== 4. Design-Studio: Farben und Schrift wählen, Kontrast-Messer passt auf ===== */
const WK_FARBEN={bg:[["midnightblue","#191970"],["black","#000000"],["indigo","#4b0082"],["darkslategray","#2f4f4f"],["white","#ffffff"],["lightyellow","#ffffe0"],["lavender","#e6e6fa"],["lightblue","#add8e6"]],
  fg:[["white","#ffffff"],["black","#000000"],["gold","#ffd700"],["lightblue","#add8e6"],["navy","#000080"],["gray","#808080"]],
  h1:[["gold","#ffd700"],["orange","#ffa500"],["tomato","#ff6347"],["deepskyblue","#00bfff"],["white","#ffffff"],["purple","#800080"]]};
const WK_SCHRIFT=["Verdana","Georgia","Courier New","Trebuchet MS"];
const wkHex=n=>{for(const l of Object.values(WK_FARBEN)){const f=l.find(x=>x[0]===n);if(f)return f[1]}return"#000000"};
const wkLum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const wkKontrast=(a,b)=>{const x=wkLum(wkHex(a)),y=wkLum(wkHex(b));return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
function designStudio({titel,punkte=15,merke,auftrag,art="Design"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten;d.design=d.design||{...WK_DESIGN_START};d.gew=d.gew||{};const D=d.design;let zuletzt="",zeigCss=false;
  const id=wkMein(),bl=wkFinde("bl_index")||[{t:"h1"},{t:"img"},{t:"p",i:0},{t:"ul"}];
  const ok=()=>["bg","fg","h1","font"].every(k=>d.gew[k])&&wkKontrast(D.bg,D.fg)>=4.5&&wkKontrast(D.bg,D.h1)>=3;
  const zeile=(k,titel)=>`<div class="wk-dz"><small>${titel}</small><div class="wk-swa">${WK_FARBEN[k].map(([n,h])=>`<button class="wk-sw${D[k]===n&&d.gew[k]?" an":""}" data-k="${k}" data-n="${n}" style="background:${h}" title="${n}"></button>`).join("")}</div></div>`;
  const meter=(a,b,min,was)=>{const r=wkKontrast(a,b),p=Math.min(100,r/10*100),g=r>=min?(r>=7?"super":"gut"):r>=min*.66?"mau":"schlecht";
    return`<div class="wk-meter ${g}"><span>${was}</span><i><u style="width:${p}%"></u></i><b>${g==="super"?"😎 super lesbar":g==="gut"?"🙂 gut lesbar":g==="mau"?"😕 schwer lesbar":"😵 kaum lesbar"}</b></div>`};
  const css=()=>{const m=k=>zuletzt===k?' class="neu"':"";return`&lt;<span class="c-t">style</span>&gt;\n  body {\n    background-color: <span${m("bg")}>${D.bg}</span>;\n    color: <span${m("fg")}>${D.fg}</span>;\n    font-family: <span${m("font")}>${D.font}</span>;\n  }\n  h1 { color: <span${m("h1")}>${D.h1}</span>; }\n&lt;/<span class="c-t">style</span>&gt;`};
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld wk wk-design"><div class="wk-regler">${zeile("bg","🎨 Hintergrund")}${zeile("fg","✏️ Textfarbe")}${zeile("h1","🔠 Überschrift")}
        <div class="wk-dz"><small>🔤 Schrift</small><div class="wk-fonts">${WK_SCHRIFT.map(f=>`<button class="wk-font${D.font===f&&d.gew.font?" an":""}" data-f="${f}" style="font-family:'${f}'">${f.replace(" New","").replace(" MS","")}</button>`).join("")}</div></div>
        </div>
      <div class="wk-rechts"><div class="wk-browser"><div class="wk-bl"><i></i><i></i><i></i><span class="wk-adr">🔒 weltraum-agentur.de/${id}/index.html</span><button class="wk-cb wk-cssb${zeigCss?" an":""}" id="wkcs">${zeigCss?"👀 Seite":"&lt;/&gt; CSS"}</button></div><div class="wk-rahmen" id="wkr">${zeigCss?`<pre class="wk-code">${css()}</pre>`:wkSeiteHTML(bl,"index.html",id,D)}</div></div>
        <div class="wk-unter"><pre class="wk-css">${css()}</pre><div class="wk-meters"><small>👓 Lesbarkeit</small>${meter(D.bg,D.fg,4.5,"Text")}${meter(D.bg,D.h1,3,"Überschrift")}</div></div></div></div>`,{leiste:"Design-Studio"});
    requestAnimationFrame(()=>{const r=el.querySelector("#wkr");if(r)wkEinpassen(r)});
    el.querySelector("#wkcs").onclick=()=>{zeigCss=!zeigCss;zeichne()};
    el.querySelectorAll(".wk-sw").forEach(b=>b.onclick=()=>{D[b.dataset.k]=b.dataset.n;d.gew[b.dataset.k]=1;zuletzt=b.dataset.k;ctx.speichern();zeichne();pruef()});
    el.querySelectorAll(".wk-font").forEach(b=>b.onclick=()=>{D.font=b.dataset.f;d.gew.font=1;zuletzt="font";ctx.speichern();zeichne();pruef()})};
  const pruef=()=>{if(ok()&&!ctx.geloest)ctx.geschafft(punkte)
    else if(["bg","fg","h1"].every(k=>d.gew[k])&&wkKontrast(D.bg,D.fg)<4.5)agentSag("Den Text kann man kaum lesen. Mehr Unterschied zwischen Hintergrund und Textfarbe!","oops")};
  zeichne();
  ctx.pruefer=()=>{if(ok()){ctx.geschafft(punkte);return true}const f=["bg","fg","h1","font"].filter(k=>!d.gew[k]);
    meldung(el,false,f.length?"Wähl noch: "+f.map(k=>({bg:"Hintergrund",fg:"Textfarbe",h1:"Überschrift-Farbe",font:"Schrift"})[k]).join(", "):"Der Text ist schlecht lesbar. Wähl Farben mit mehr Unterschied.");return false};
  ctx.loesung=()=>{Object.assign(D,{bg:"midnightblue",fg:"white",h1:"gold",font:"Verdana"});d.gew={bg:1,fg:1,h1:1,font:1};ctx.speichern();zeichne();pruef()};
}}}

/* Endergebnis der Stunde: die fertige Seite (für die Ergebnis-Seite) */
function wkErgebnis(daten){let id=null,bl=null,des=null;for(const x of Object.values(daten||{})){if(x?.planet)id=x.planet;if(x?.bl_index)bl=x.bl_index;if(x?.design)des=x.design}
  if(!id||!bl?.length)return"";return`<div class="wk-erg"><b>🚀 Deine Infoseite: ${esc(wkP(id).h1)}</b><div class="wk-browser"><div class="wk-rahmen">${wkSeiteHTML(bl,"index.html",id,des)}</div></div></div>`}

/* ===================== Stunde 20 (05.12.): die eigene Planetenseite selbst coden ===================== */
/* Labor mit Inhalten, die erst beim Öffnen feststehen (Planet und Sätze des Kindes aus Stunde 19) */
function wkLabor(o){const w=x=>typeof x==="function"?x():x;
  return{titel:o.titel,punkte:o.punkte||10,merke:o.merke,art:o.art||"Code schreiben",labor:true,
    get auftrag(){return w(o.auftrag)},get tipp(){return w(o.tipp)},
    zeige(el,ctx){labor({...o,auftrag:w(o.auftrag),tipp:w(o.tipp),assets:w(o.assets),schritte:w(o.schritte)}).zeige(el,ctx)}}}
const wkDes=()=>wkFinde("design")||{bg:"midnightblue",fg:"white",h1:"gold",font:"Verdana"};
const wkSpick=(titel,zeilen)=>`<div class="wk-spick"><b>📋 ${titel}</b>${zeilen.map(z=>`<code>${lbEsc(z)}</code>`).join("")}</div>`;

/* ===== Lücken-Code: das Grundgerüst mit Lücken, Kind tippt die fehlenden Stücke. runden:["Code mit [[Antwort]]-Lücken", …] ===== */
function lueckenCode({titel,punkte=10,merke,auftrag,runden:R,art="Lücken"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten;d.r=d.r||0;d.f=d.f||0;const fertig=()=>d.r>=R.length;
  const zeichne=()=>{if(fertig()){el.innerHTML=laptop(`<div class="kb-feld lc"></div>`,{leiste:"Lücken-Code",fort:[R.length,R.length]});tfFertig(el,"Alle Lücken gefüllt! 🧩");return}
    const teile=R[d.r].split(/\[\[|\]\]/);let n=0;
    const html=teile.map((t,k)=>k%2?`<input class="lc-in" data-a="${lbEsc(t)}" data-n="${n++}" style="width:${t.length+1.5}ch" autocomplete="off" autocapitalize="off" spellcheck="false">`:lbEsc(t).replace(/&lt;(\/?)([a-zA-Z!]+)/g,'&lt;$1<span class="lc-t">$2</span>')).join("");
    el.innerHTML=laptop(`<div class="kb-feld lc"><div class="lc-kopf"><span>Runde ${d.r+1} von ${R.length}</span><b>${n} Lücken</b></div><pre class="lc-code">${html}</pre><div class="lc-tipp">⌨️ Tipp in jede Lücke das fehlende Stück. Richtig = grün, dann springt der Cursor weiter.</div></div>`,{leiste:"Lücken-Code",fort:[d.r,R.length]});
    const ins=[...el.querySelectorAll(".lc-in")],fx=lpFx(el);ins[0]?.focus();
    ins.forEach((i,k)=>{let falschGemeldet=false;i.oninput=()=>{const a=i.dataset.a,v=i.value;
      if(v.trim().toLowerCase()===a.toLowerCase()){i.value=a;i.disabled=true;i.classList.add("ok");const n2=ins.find(x=>!x.disabled);if(n2)n2.focus();
        if(ins.every(x=>x.disabled)){fx.banner("Gerüst steht!");d.r++;ctx.speichern();setTimeout(()=>{zeichne();if(fertig())ctx.geschafft(tfStrafe(punkte,d.f))},1100)}}
      else if(v.length>=a.length&&!falschGemeldet){falschGemeldet=true;d.f++;ctx.speichern();fx.wackel(i);i.classList.add("falsch");agentSag("Schau genau: Klammern, Schrägstrich, Schreibweise.","oops")}
      else if(v.length<a.length){falschGemeldet=false;i.classList.remove("falsch")}}})};
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Füll zuerst alle Lücken.");return false};
  ctx.loesung=()=>{d.r=R.length;ctx.speichern();zeichne()};
}}}
