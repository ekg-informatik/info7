/* Bau deinen Bot – Meister-Zone Informatik 7 (Dezember 2026).
   Eigenes 2D-Abenteuer von oben: Haus in Bitdorf, Bauteile sammeln (Fachwörter), Roboter an der Werkbank bauen,
   Bit-Tor öffnen, Glitch-Drohne reparieren. Alle Bilder sind hier im Code gezeichnet (Canvas und SVG), keine Töne.
   Freischaltung: Die Info7-Startseite schreibt „if7-meister“ ins localStorage, wenn die Station von heute geschafft ist.
   Vorschau für die Lehrkraft: bot/?vorschau (alles offen, eigener Spielstand). */
"use strict";
const $=s=>document.querySelector(s);
const VORSCHAU=/[?&]vorschau/.test(location.search);
const TS=32,R=2;                 // Weltmaß: 32 Einheiten je Kachel; Hintergrund wird doppelt so fein vorgezeichnet
const G=0,P=1,WA=2,HG=3,BL=4,BR=5,HO=10,WD=11,TE=12,MA=13,FL=14;
const FARBE={tinte:"#1f2340",koralle:"#f2643b",sonne:"#ffd23f",minze:"#19b48f",lila:"#7a5af5",blau:"#2f6fd6",rot:"#ff5a4f",code:"#1b1e33"};
const UM="rgba(31,35,64,.9)";

/* ---------- Zugang und Spielstand ---------- */
const MEISTER=(()=>{try{return JSON.parse(localStorage.getItem("if7-meister"))}catch(e){return null}})();
const ZUGANG=VORSCHAU||(MEISTER&&Date.now()-MEISTER.ab<14*3600e3);
const GEBIETE=VORSCHAU?99:(MEISTER?.n||0);      // geschaffte Stationen = freie Gebiete
const SKEY="if7-bot-"+(VORSCHAU?"vorschau":(MEISTER?.t||"gast"));
const NEU=()=>({karte:"haus",x:2,y:4,dir:"d",f:{},teile:{},name:"",kom:{},start:Date.now()});
let S=(()=>{try{return JSON.parse(localStorage.getItem(SKEY))}catch(e){return null}})()||NEU();
let speicherT=0;
function sichern(){try{localStorage.setItem(SKEY,JSON.stringify(S))}catch(e){}}

/* ---------- Bauteile (Fachwörter) ---------- */
const TEILE={
  prozessor:{name:"Prozessor",wo:"denkt",text:"Das Gehirn des Roboters. Er rechnet und entscheidet, was als Nächstes passiert.",
    boah:"Ein Handy-Prozessor schafft Milliarden Rechnungen pro Sekunde. Alle 8 Milliarden Menschen zusammen wären langsamer, wenn jeder eine Rechnung pro Sekunde löst."},
  speicher:{name:"Speicher",wo:"merkt sich",text:"Hier merkt sich der Roboter alles: Wege, Namen, Bilder. So wie du dir gerade den Code gemerkt hast.",
    boah:"Auf eine Speicherkarte so groß wie dein Fingernagel passen über 100.000 Fotos."},
  akku:{name:"Akku",wo:"Energie",text:"Der Akku speichert Energie. Ohne ihn läuft nichts, auch nicht der klügste Prozessor.",
    boah:"Ein Akku ist kein Strom-Eimer: Er speichert Energie chemisch und macht erst beim Benutzen wieder Strom daraus."},
  sensor:{name:"Sensor",wo:"spürt",text:"Ein Sensor misst etwas aus der Umwelt: Wärme, Licht oder Abstand. So spürt der Roboter, was um ihn herum passiert.",
    boah:"In deinem Handy stecken über zehn Sensoren. Einer merkt zum Beispiel, wenn du es drehst, und dreht dann das Bild mit."},
  kamera:{name:"Kamera",wo:"sieht",text:"Die Augen des Roboters. Sie macht aus Licht ganz viele kleine Pixel, die der Prozessor auswerten kann.",
    boah:"Eine Handykamera hat oft über 12 Millionen Pixel. Jedes Pixel ist nur eine Zahl für eine Farbe."}
};
const REIHE=["prozessor","speicher","akku","sensor","kamera"];
function teilSvg(id,leer){
  const o=`stroke="${FARBE.tinte}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
  if(id==="prozessor")return`<svg viewBox="0 0 64 64"><g ${o}>${[16,26,36,46].map(v=>`<path d="M${v+1} 6v8M${v+1} 50v8M6 ${v+1}h8M50 ${v+1}h8" fill="none"/>`).join("")}<rect x="13" y="13" width="38" height="38" rx="7" fill="#7a5af5"/><rect x="21" y="21" width="22" height="22" rx="4" fill="#c3a6ff"/></g><path d="M26 32h12M32 26v12" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`;
  if(id==="speicher")return`<svg viewBox="0 0 64 64"><g ${o}><rect x="5" y="18" width="54" height="26" rx="5" fill="#2f6fd6"/><rect x="11" y="23" width="11" height="12" rx="2" fill="#1b1e33"/><rect x="26.5" y="23" width="11" height="12" rx="2" fill="#1b1e33"/><rect x="42" y="23" width="11" height="12" rx="2" fill="#1b1e33"/></g><path d="M11 44v6M17 44v6M23 44v6M29 44v6M35 44v6M41 44v6M47 44v6M53 44v6" stroke="#ffd23f" stroke-width="3"/></svg>`;
  if(id==="akku")return`<svg viewBox="0 0 64 64"><g ${o}><rect x="7" y="17" width="46" height="30" rx="7" fill="#fff"/><rect x="53" y="26" width="6" height="12" rx="2" fill="${FARBE.tinte}"/></g>${leer?`<rect x="12" y="22" width="7" height="20" rx="3" fill="#ff5a4f"/>`:`<rect x="12" y="22" width="9" height="20" rx="3" fill="#19b48f"/><rect x="24" y="22" width="9" height="20" rx="3" fill="#19b48f"/><rect x="36" y="22" width="12" height="20" rx="3" fill="#19b48f"/><path d="M33 20l-7 13h7l-4 11" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`}</svg>`;
  if(id==="sensor")return`<svg viewBox="0 0 64 64"><g ${o}><path d="M32 30v24" fill="none"/><rect x="22" y="50" width="20" height="8" rx="3" fill="#9a98b0"/><circle cx="32" cy="24" r="8" fill="#f2643b"/></g><path d="M18 14a20 20 0 0 0 0 20M46 14a20 20 0 0 1 0 20M11 8a29 29 0 0 0 0 32M53 8a29 29 0 0 1 0 32" fill="none" stroke="#f2643b" stroke-width="3" stroke-linecap="round" opacity=".7"/><circle cx="29.5" cy="21.5" r="2.4" fill="#fff"/></svg>`;
  if(id==="kamera")return`<svg viewBox="0 0 64 64"><g ${o}><path d="M8 22a5 5 0 0 1 5-5h8l4-6h14l4 6h8a5 5 0 0 1 5 5v24a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5z" fill="#ffd23f"/><circle cx="32" cy="34" r="12" fill="#1b1e33"/><circle cx="32" cy="34" r="6" fill="#2f6fd6"/></g><circle cx="28.5" cy="30.5" r="2.5" fill="#fff"/><circle cx="50" cy="24" r="2.5" fill="#f2643b"/></svg>`;
  return"";
}
/* Roboter als SVG (Werkbank, Kampf, Titel). teile: welche Teile eingebaut sind; wach: Augen an */
function botSvg(teile={},wach=true,farbe="#19b48f"){
  const o=`stroke="${FARBE.tinte}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  return`<svg viewBox="0 0 200 220">
  <ellipse cx="100" cy="208" rx="46" ry="8" fill="rgba(0,0,0,.18)"/>
  <g ${o}>
    ${teile.sensor?`<path d="M100 40V18" fill="none"/><circle cx="100" cy="14" r="9" fill="#f2643b"/>`:`<path d="M100 40V26" fill="none" stroke-dasharray="4 5" opacity=".4"/>`}
    <rect x="40" y="38" width="120" height="86" rx="30" fill="#f6f5fb"/>
    <rect x="54" y="52" width="92" height="56" rx="18" fill="#1b1e33"/>
    <rect x="28" y="70" width="14" height="28" rx="6" fill="${farbe}"/><rect x="158" y="70" width="14" height="28" rx="6" fill="${farbe}"/>
    <rect x="62" y="128" width="76" height="56" rx="20" fill="#f6f5fb"/>
    <path d="M70 184l-6 14h72l-6-14" fill="${farbe}"/>
  </g>
  <g class="augen" opacity="${wach&&teile.kamera?1:.25}">
    <ellipse cx="82" cy="80" rx="11" ry="${wach&&teile.kamera?12:3}" fill="${teile.kamera?"#7be0c2":"#4a4f7a"}"/>
    <ellipse cx="118" cy="80" rx="11" ry="${wach&&teile.kamera?12:3}" fill="${teile.kamera?"#7be0c2":"#4a4f7a"}"/>
    ${wach&&teile.kamera?`<circle cx="86" cy="75" r="3.5" fill="#fff"/><circle cx="122" cy="75" r="3.5" fill="#fff"/>`:""}
  </g>
  ${wach&&teile.kamera?`<path d="M88 98q12 8 24 0" fill="none" stroke="#7be0c2" stroke-width="3.5" stroke-linecap="round"/>`:""}
  ${teile.prozessor?`<rect x="86" y="140" width="28" height="22" rx="5" fill="#7a5af5" stroke="${FARBE.tinte}" stroke-width="2.5"/><path d="M94 151h12M100 145v12" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`:""}
  ${teile.speicher?`<rect x="118" y="142" width="12" height="18" rx="3" fill="#2f6fd6" stroke="${FARBE.tinte}" stroke-width="2.5"/>`:""}
  ${teile.akku?`<g><rect x="70" y="164" width="60" height="10" rx="4" fill="#fff" stroke="${FARBE.tinte}" stroke-width="2.5"/><rect x="73" y="166.5" width="${teile.akku===true?54:12}" height="5" rx="2" fill="${teile.akku===true?"#19b48f":"#ff5a4f"}"/></g>`:""}
</svg>`}
function drohneSvg(gut){
  const k=gut?"#19b48f":"#ff5a4f",o=`stroke="${FARBE.tinte}" stroke-width="3" stroke-linejoin="round"`;
  return`<svg viewBox="0 0 200 160"><g ${o}>
  <path d="M60 70L30 44M140 70l30-26M60 96l-30 26M140 96l30 26" fill="none" stroke-width="6" stroke-linecap="round"/>
  ${[[30,40],[170,40],[30,124],[170,124]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="28" ry="7" fill="rgba(255,255,255,.75)"/><circle cx="${x}" cy="${y}" r="5" fill="${FARBE.tinte}"/>`).join("")}
  <rect x="58" y="52" width="84" height="62" rx="24" fill="${k}"/>
  <rect x="74" y="66" width="52" height="30" rx="12" fill="#1b1e33"/></g>
  ${gut?`<circle cx="90" cy="81" r="6" fill="#7be0c2"/><circle cx="110" cy="81" r="6" fill="#7be0c2"/>`:`<path d="M84 75l10 8M116 75l-10 8" stroke="#ff5a4f" stroke-width="4" stroke-linecap="round"/><rect x="88" y="86" width="24" height="4" rx="2" fill="#ff5a4f"/>`}
</svg>`}
const FORM={kreis:`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="#2f6fd6" stroke="#fff" stroke-width="3"/></svg>`,
  dreieck:`<svg viewBox="0 0 40 40"><path d="M20 5l16 29H4z" fill="#f2643b" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>`,
  quadrat:`<svg viewBox="0 0 40 40"><rect x="7" y="7" width="26" height="26" rx="4" fill="#19b48f" stroke="#fff" stroke-width="3"/></svg>`,
  stern:`<svg viewBox="0 0 40 40"><path d="M20 4l4.7 10 10.8 1.2-8 7.4 2.3 10.7L20 27.8l-9.8 5.5 2.3-10.7-8-7.4 10.8-1.2z" fill="#ffd23f" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>`};
const FORMEN=["kreis","dreieck","quadrat","stern"],CODE=["dreieck","kreis","quadrat"];
const PFEIL_R=`<svg viewBox="0 0 20 20"><path d="M4 10h11M11 5l5 5-5 5"/></svg>`;

/* ---------- Zufall mit Startwert (gleiche Welt bei jedem Laden) ---------- */
const hash=(x,y,s=0)=>{let h=(x*374761393+y*668265263+s*982451653)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296};

/* ---------- Karten ---------- */
function neueKarte(id,w,h,boden,name,draussen){
  const m={id,w,h,name,draussen,t:[],obj:[],warps:[]};
  for(let y=0;y<h;y++)m.t.push(new Array(w).fill(boden));return m}
const setT=(m,x,y,v)=>{if(x>=0&&y>=0&&x<m.w&&y<m.h)m.t[y][x]=v};
const flaeche=(m,x0,y0,w,h,v)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)setT(m,x,y,v)};
const ellipse=(m,cx,cy,rx,ry,v)=>{for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;if(dx*dx+dy*dy<=1)m.t[y][x]=v}};
const obj=(m,o)=>{o.w=o.w||1;o.h=o.h||1;if(o.fest===undefined)o.fest=true;m.obj.push(o);return o};
const baum=(m,x,y)=>obj(m,{art:"baum",x,y,v:Math.floor(hash(x,y,7)*3)});
function rand(m,ausnahmen){for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){
  if(!(x<2||y<2||x>=m.w-2||y>=m.h-2))continue;if(ausnahmen(x,y))continue;if(m.t[y][x]===WA)continue;baum(m,x,y)}}
function blumen(m,p){for(let y=2;y<m.h-2;y++)for(let x=2;x<m.w-2;x++)if(m.t[y][x]===G&&hash(x,y,3)<p)m.t[y][x]=BL}
function frei0(m,x,y){return!m.obj.some(o=>x>=o.x&&x<o.x+o.w&&y>=o.y&&y<o.y+o.h)}

function baueDorf(){
  const m=neueKarte("dorf",44,30,G,"Bitdorf",true);
  ellipse(m,9,22,4.6,3.4,WA);
  ellipse(m,27.6,22.2,4.6,3.3,HG);
  flaeche(m,3,14,41,2,P);flaeche(m,6,8,1,6,P);flaeche(m,20,8,1,6,P);flaeche(m,32,9,1,5,P);flaeche(m,36,16,1,4,P);
  flaeche(m,15,16,1,2,P);
  blumen(m,.07);
  rand(m,(x,y)=>x>=40&&(y===14||y===15));
  // Hecke mit Bit-Tor im Osten
  for(let y=2;y<28;y++)if(y!==14&&y!==15)obj(m,{art:"busch",x:41,y});
  obj(m,{art:"tor",x:41,y:14,h:2,akt:"tor"});
  m.warps.push({x:43,y:14,ziel:"wiese",zx:1,zy:10,dir:"r",wiese:1},{x:43,y:15,ziel:"wiese",zx:1,zy:11,dir:"r",wiese:1});
  obj(m,{art:"haus",x:4,y:4,w:5,h:4,dach:"#f2643b",tuer:6,name:"",kom:"haus"});
  obj(m,{art:"haus",x:17,y:3,w:7,h:5,dach:"#7a5af5",tuer:20,name:"WERKSTATT",kom:"werkstatt"});
  obj(m,{art:"haus",x:30,y:5,w:5,h:4,dach:"#2f6fd6",tuer:32,name:"OHMS LADEN"});
  m.warps.push({x:6,y:7,ziel:"haus",zx:5,zy:7,dir:"u"},{x:20,y:7,ziel:"werk",zx:7,zy:8,dir:"u"});
  obj(m,{art:"tuerzu",x:32,y:8,akt:"laden",fest:true,unsichtbar:true});
  obj(m,{art:"zaun",x:3,y:9,w:3});obj(m,{art:"zaun",x:7,y:9,w:3});
  obj(m,{art:"zaun",x:17,y:9,w:3});obj(m,{art:"zaun",x:21,y:9,w:3});
  obj(m,{art:"brunnen",x:13,y:10,akt:"brunnen"});
  obj(m,{art:"schild",x:11,y:11,akt:"merkschild"});
  obj(m,{art:"schild",x:4,y:13,akt:"dorfschild"});
  obj(m,{art:"truhe",x:15,y:22,akt:"truhe"});
  obj(m,{art:"stand",x:34,y:10,w:2,akt:"stand"});
  obj(m,{art:"npc",x:33,y:11,wer:"ohm",dir:"d",akt:"ohm"});
  obj(m,{art:"npc",x:16,y:18,wer:"juna",dir:"d",akt:"juna"});
  obj(m,{art:"beet",x:17,y:19,w:3});
  obj(m,{art:"windrad",x:36,y:20,akt:"windrad",kom:"windrad"});
  obj(m,{art:"funkeln",x:29,y:23,fest:false,akt:"sensor"});
  [[10,13],[26,13],[38,13]].forEach(([x,y])=>obj(m,{art:"laterne",x,y,kom:"laterne"}));
  obj(m,{art:"stein",x:15,y:6});obj(m,{art:"stein",x:28,y:11});obj(m,{art:"stein",x:23,y:20});obj(m,{art:"stein",x:11,y:26});
  [[12,4],[13,6],[26,4],[27,3],[37,4],[38,6],[3,18],[21,25],[22,27],[33,25],[18,26],[25,8],[35,26],[39,9],[2.9,26]].forEach(([x,y])=>{x=Math.round(x);if(frei0(m,x,y)&&m.t[y][x]!==P)baum(m,x,y)});
  m.kommentare=[{x:9,y:21,id:"teich",r:3.2}];
  return m}
function baueHaus(){
  const m=neueKarte("haus",11,9,HO,"Dein Haus",false);
  for(let x=0;x<11;x++){setT(m,x,0,WD);setT(m,x,1,WD);setT(m,x,8,WD)}for(let y=0;y<9;y++){setT(m,0,y,WD);setT(m,10,y,WD)}
  setT(m,5,8,MA);flaeche(m,3,5,5,2,TE);
  m.warps.push({x:5,y:8,ziel:"dorf",zx:6,zy:8,dir:"d"});
  obj(m,{art:"bett",x:1,y:2,h:2});obj(m,{art:"tisch",x:5,y:3,w:2,akt:"brief"});obj(m,{art:"regal",x:8,y:2,w:2});
  obj(m,{art:"pflanze",x:9,y:6});obj(m,{art:"pflanze",x:1,y:7});obj(m,{art:"fenster",x:3,y:0,fest:false,wand:true});obj(m,{art:"fenster",x:6,y:0,fest:false,wand:true});
  return m}
function baueWerk(){
  const m=neueKarte("werk",15,10,FL,"Lumis Werkstatt",false);
  for(let x=0;x<15;x++){setT(m,x,0,WD);setT(m,x,1,WD);setT(m,x,9,WD)}for(let y=0;y<10;y++){setT(m,0,y,WD);setT(m,14,y,WD)}
  setT(m,7,9,MA);flaeche(m,5,5,5,3,TE);
  m.warps.push({x:7,y:9,ziel:"dorf",zx:20,zy:8,dir:"d"});
  obj(m,{art:"npc",x:5,y:3,wer:"lumi",dir:"d",akt:"lumi"});
  obj(m,{art:"werkbank",x:9,y:2,w:3,h:2,akt:"werkbank"});
  obj(m,{art:"regal",x:1,y:2,w:2});obj(m,{art:"regal",x:12,y:2,w:2});
  obj(m,{art:"kiste",x:12,y:7});obj(m,{art:"kiste",x:13,y:7});obj(m,{art:"kiste",x:13,y:6});obj(m,{art:"pflanze",x:1,y:7});
  obj(m,{art:"plakat",x:4,y:0,fest:false,wand:true});obj(m,{art:"fenster",x:9,y:0,fest:false,wand:true});
  return m}
function baueWiese(){
  const m=neueKarte("wiese",34,22,G,"Drohnen-Wiese",true);
  flaeche(m,20,0,3,22,WA);flaeche(m,0,10,20,2,P);flaeche(m,23,10,6,2,P);flaeche(m,20,10,3,2,BR);
  ellipse(m,9,16,4,2.4,HG);
  blumen(m,.14);
  rand(m,(x,y)=>x<2&&(y===10||y===11));
  m.warps.push({x:0,y:10,ziel:"dorf",zx:42,zy:14,dir:"l"},{x:0,y:11,ziel:"dorf",zx:42,zy:15,dir:"l"});
  obj(m,{art:"drohne",x:19,y:10,h:2,akt:"drohne"});
  obj(m,{art:"schild",x:26,y:8,akt:"nebelschild"});
  obj(m,{art:"nebel",x:29,y:2,w:3,h:18});
  [[5,5],[8,4],[12,6],[4,15],[14,15],[16,4],[25,4],[26,16],[24,14],[17,17],[6,8]].forEach(([x,y])=>{if(frei0(m,x,y)&&m.t[y][x]!==P&&m.t[y][x]!==WA)baum(m,x,y)});
  obj(m,{art:"stein",x:11,y:8});obj(m,{art:"stein",x:24,y:6});obj(m,{art:"stein",x:15,y:13});
  m.kommentare=[{x:21,y:6,id:"fluss",r:3.5}];
  return m}
const KARTEN={dorf:baueDorf(),haus:baueHaus(),werk:baueWerk(),wiese:baueWiese()};
const WAS_FEST=t=>t===WA||t===WD;

/* ---------- Zeichen-Helfer ---------- */
function rr(c,x,y,w,h,r){c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)}
function ell(c,x,y,rx,ry){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2)}
function kreis(c,x,y,r){c.beginPath();c.arc(x,y,r,0,Math.PI*2)}
function fs(c,f,lw=1.4){c.fillStyle=f;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=UM;c.stroke()}}

/* Personen: Füße bei (x,y), Blickrichtung d/u/l/r, ph = Laufphase */
const LOOK={
  ich:{haut:"#f1c9a5",haar:"#3b2a20",jacke:"#f2643b",hose:"#2f3b66",kappe:"#ffd23f"},
  lumi:{haut:"#e9b98f",haar:"#eef0f6",jacke:"#7a5af5",hose:"#3d3360",dutt:1,brille:1,lang:1},
  ohm:{haut:"#c98c62",haar:"#2a2a2a",jacke:"#19b48f",hose:"#6b4a33",bart:1,schuerze:1},
  juna:{haut:"#f5d3b5",haar:"#a0522d",jacke:"#ffd23f",hose:"#2f6fd6",zoepfe:1}
};
function person(c,x,y,dir,ph,L){
  const lauf=ph>0,sw=lauf?Math.sin(ph*Math.PI*2):0,bob=lauf?Math.abs(Math.sin(ph*Math.PI*2))*1.1:0;
  c.fillStyle="rgba(20,30,40,.22)";ell(c,x,y-1,9,3);c.fill();
  // Beine
  if(dir==="l"||dir==="r"){rr(c,x-3+sw*2.5,y-8,4.5,7.5,2);fs(c,L.hose,1.1);rr(c,x-1.5-sw*2.5,y-8,4.5,7.5,2);fs(c,L.hose,1.1)}
  else{rr(c,x-5,y-8-Math.max(0,sw)*1.4,4.5,7.5,2);fs(c,L.hose,1.1);rr(c,x+.5,y-8-Math.max(0,-sw)*1.4,4.5,7.5,2);fs(c,L.hose,1.1)}
  y-=bob;
  // Zöpfe/Dutt hinten
  if(L.dutt&&dir!=="d"){kreis(c,x+(dir==="l"?3:dir==="r"?-3:0),y-29,4);fs(c,L.haar,1.2)}
  // Arme hinter dem Körper bei Seitenansicht
  if(dir==="l"||dir==="r"){const s=dir==="l"?1:-1;rr(c,x+s*2-2+sw*-2.5,y-15,4,9,2);fs(c,L.jacke,1.1)}
  // Körper
  rr(c,x-6.8,y-16.5,13.6,L.lang?12.5:10.5,5);fs(c,L.jacke,1.3);
  if(L.schuerze&&dir!=="u"){rr(c,x-4.5,y-13,9,8,2);fs(c,"#f6f5fb",1)}
  if(dir==="d"||dir==="u"){rr(c,x-9.3,y-15.5+sw*1.3,4,9,2);fs(c,L.jacke,1.1);rr(c,x+5.3,y-15.5-sw*1.3,4,9,2);fs(c,L.jacke,1.1)}
  else{const s=dir==="l"?-1:1;rr(c,x+s*1-2+sw*2.5,y-15,4,9,2);fs(c,L.jacke,1.1)}
  // Kopf
  const hy=y-23.5;
  if(L.zoepfe){kreis(c,x-8,hy+2,3.4);fs(c,L.haar,1.1);kreis(c,x+8,hy+2,3.4);fs(c,L.haar,1.1)}
  kreis(c,x,hy,8);fs(c,L.haar,1.4);
  if(dir!=="u"){const fx=dir==="l"?-1.6:dir==="r"?1.6:0;ell(c,x+fx,hy+2,dir==="d"?6.4:5.4,5.4);c.fillStyle=L.haut;c.fill();
    c.fillStyle=FARBE.tinte;
    if(dir==="d"){ell(c,x-2.8,hy+1.6,1.2,1.6);c.fill();ell(c,x+2.8,hy+1.6,1.2,1.6);c.fill();c.fillStyle="rgba(255,120,120,.35)";ell(c,x-4.6,hy+4.3,1.6,1);c.fill();ell(c,x+4.6,hy+4.3,1.6,1);c.fill()}
    else{ell(c,x+fx*2.2,hy+1.6,1.2,1.6);c.fill()}
    if(L.bart&&dir==="d"){c.fillStyle=L.haar;rr(c,x-3.2,hy+4.4,6.4,1.8,1);c.fill()}
  }
  if(L.dutt&&dir==="d"){kreis(c,x,hy-8,3.8);fs(c,L.haar,1.2)}
  if(L.brille&&dir!=="u"){c.fillStyle="#19b48f";rr(c,x-7,hy-4.2,14,2.2,1);c.fill();if(dir==="d"){kreis(c,x-3,hy-3.1,2.3);fs(c,"#8fe0d0",1);kreis(c,x+3,hy-3.1,2.3);fs(c,"#8fe0d0",1)}}
  if(L.kappe){c.beginPath();c.arc(x,hy-1.5,8.3,Math.PI,0);c.closePath();fs(c,L.kappe,1.3);
    const bx=dir==="l"?-7:dir==="r"?7:0;if(dir!=="u"){ell(c,x+bx,hy-1.2,dir==="d"?8:6,dir==="d"?2:2.2);fs(c,"#e0a500",1.1)}}
}
/* Roboter in der Welt */
function botMalen(c,x,y,t,teile,blick){
  const h=Math.sin(t*3)*1.6,yy=y-9+h;
  c.fillStyle="rgba(20,30,40,.18)";ell(c,x,y-1,7-h*.3,2.4);c.fill();
  c.fillStyle="rgba(123,224,194,.45)";ell(c,x,yy+6.5,3.5,1.6+Math.sin(t*12)*.4);c.fill();
  if(teile.sensor){c.strokeStyle=UM;c.lineWidth=1.3;c.beginPath();c.moveTo(x,yy-14);c.lineTo(x,yy-19);c.stroke();kreis(c,x,yy-20,2.3);fs(c,"#f2643b",1.1)}
  rr(c,x-6,yy-2,12,8,3.5);fs(c,"#f6f5fb",1.3);
  rr(c,x-9,yy-15,18,13.5,5);fs(c,"#f6f5fb",1.4);
  rr(c,x-6.7,yy-12.6,13.4,8.6,3);c.fillStyle="#1b1e33";c.fill();
  const bx=blick==="l"?-1.5:blick==="r"?1.5:0;
  if(blick!=="u"){c.fillStyle="#7be0c2";ell(c,x-2.8+bx,yy-8.4,1.6,2);c.fill();ell(c,x+2.8+bx,yy-8.4,1.6,2);c.fill()}
  c.fillStyle="#7a5af5";rr(c,x-2,yy+.5,4,3,1);c.fill();
}
function drohneMalen(c,x,y,t,gut){
  const j=gut?0:(Math.sin(t*37)>.85?1.5:0),h=Math.sin(t*2.4)*2.2,yy=y-20+h;
  c.fillStyle="rgba(20,30,40,.2)";ell(c,x,y-2,10,3);c.fill();
  c.strokeStyle=UM;c.lineWidth=2.2;c.beginPath();c.moveTo(x-11+j,yy-6);c.lineTo(x+11+j,yy+6);c.moveTo(x+11+j,yy-6);c.lineTo(x-11+j,yy+6);c.stroke();
  [[-12,-7],[12,-7],[-12,7],[12,7]].forEach(([dx,dy])=>{c.fillStyle="rgba(255,255,255,.7)";ell(c,x+dx+j,yy+dy,7*Math.abs(Math.cos(t*30+dx)),1.8);c.fill()});
  rr(c,x-8+j,yy-6,16,12,5);fs(c,gut?"#19b48f":"#ff5a4f",1.4);
  c.fillStyle="#1b1e33";rr(c,x-5+j,yy-3,10,6,2.5);c.fill();
  c.fillStyle=gut?"#7be0c2":"#ffd23f";kreis(c,x-2+j,yy,1.3);c.fill();kreis(c,x+2+j,yy,1.3);c.fill();
}

/* Baum-Bilder (3 Sorten), einmal vorgezeichnet */
const BAUM_BILD=[0,1,2].map(v=>{const cv=document.createElement("canvas");cv.width=48*R;cv.height=64*R;const c=cv.getContext("2d");c.scale(R,R);
  const gr=[["#2f8f5b","#3fae6c","#62c77f"],["#2a7f62","#36a07a","#59c095"],["#3b8f3f","#55ad4f","#7cc96a"]][v];
  c.fillStyle="rgba(20,40,30,.22)";ell(c,24,58,15,4.5);c.fill();
  rr(c,20.5,40,7,18,3);fs(c,"#8a5a3b",1.3);
  if(v===1){c.beginPath();c.moveTo(24,4);c.lineTo(42,46);c.lineTo(6,46);c.closePath();fs(c,gr[0],1.5);c.beginPath();c.moveTo(24,10);c.lineTo(36,34);c.lineTo(12,34);c.closePath();c.fillStyle=gr[1];c.fill();c.fillStyle=gr[2];ell(c,20,24,3,5);c.fill()}
  else{kreis(c,24,28,17);fs(c,gr[0],1.5);kreis(c,15,32,10);fs(c,gr[0],0);kreis(c,33,32,10);fs(c,gr[0],0);
    c.fillStyle=gr[1];kreis(c,22,24,12);c.fill();c.fillStyle=gr[2];kreis(c,18,19,5.5);c.fill();
    if(v===2){c.fillStyle="#ff5a4f";[[30,22],[16,33],[28,35],[33,28]].forEach(([a,b])=>{kreis(c,a,b,1.9);c.fill()})}}
  return cv});

/* ---------- Hintergrund einer Karte vorzeichnen ---------- */
const ist=(m,x,y,arten)=>x>=0&&y>=0&&x<m.w&&y<m.h&&arten.includes(m.t[y][x]);
function boden(m){
  const cv=document.createElement("canvas");cv.width=m.w*TS*R;cv.height=m.h*TS*R;const c=cv.getContext("2d");c.scale(R,R);
  for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const t=m.t[y][x],X=x*TS,Y=y*TS,z=hash(x,y);
    if(t===G||t===BL||t===HG||t===P||t===WA||t===BR){
      c.fillStyle=(x+y)%2?"#8fd17a":"#89cc74";c.fillRect(X,Y,TS,TS);
      if(z<.35){c.strokeStyle="#6fb85e";c.lineWidth=1.4;c.beginPath();const a=X+6+z*40%20,b=Y+10+z*77%14;c.moveTo(a,b+4);c.lineTo(a+2,b);c.moveTo(a+4,b+4);c.lineTo(a+5,b+1);c.stroke()}}
    if(t===BL){const fb=["#fff","#ffd23f","#ff9fb8","#c3a6ff"][Math.floor(z*4)];
      [[8,10],[21,8],[14,22],[25,24]].forEach(([a,b],i)=>{if(hash(x,y,i+11)<.6){c.fillStyle="#5aa64e";c.fillRect(X+a-.6,Y+b,1.2,4);c.fillStyle=fb;kreis(c,X+a,Y+b,2.6);c.fill();c.fillStyle="#ffb02e";kreis(c,X+a,Y+b,1);c.fill()}})}
    if(t===FL||(t===TE||t===MA)&&m.id==="werk"){c.fillStyle=(x+y)%2?"#e8e6f2":"#dedbec";c.fillRect(X,Y,TS,TS)}
    else if(t===HO||t===TE||t===MA){c.fillStyle=(y%2)?"#d9a46c":"#d29c63";c.fillRect(X,Y,TS,TS);c.strokeStyle="rgba(120,70,30,.35)";c.lineWidth=1;c.beginPath();c.moveTo(X,Y+TS-.5);c.lineTo(X+TS,Y+TS-.5);c.moveTo(X+((y*13)%TS),Y);c.lineTo(X+((y*13)%TS),Y+TS);c.stroke()}
  }
  // Wege und Wasser mit runden Ecken
  const runde=(arten,farbe,rand,glanz)=>{for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){if(!arten.includes(m.t[y][x]))continue;
    const n=!ist(m,x,y-1,arten),s=!ist(m,x,y+1,arten),w=!ist(m,x-1,y,arten),o=!ist(m,x+1,y,arten),r=11;
    rr(c,x*TS,y*TS,TS,TS,[n&&w?r:0,n&&o?r:0,s&&o?r:0,s&&w?r:0]);c.fillStyle=farbe;c.fill();
    if(rand){c.strokeStyle=rand;c.lineWidth=2.5;c.beginPath();const X=x*TS,Y=y*TS;
      if(n){c.moveTo(X+(w?r:0),Y+1);c.lineTo(X+TS-(o?r:0),Y+1)}if(s){c.moveTo(X+(w?r:0),Y+TS-1);c.lineTo(X+TS-(o?r:0),Y+TS-1)}
      if(w){c.moveTo(X+1,Y+(n?r:0));c.lineTo(X+1,Y+TS-(s?r:0))}if(o){c.moveTo(X+TS-1,Y+(n?r:0));c.lineTo(X+TS-1,Y+TS-(s?r:0))}c.stroke()}
    if(glanz&&hash(x,y,5)<.3){c.fillStyle=glanz;ell(c,x*TS+10+hash(x,y,6)*12,y*TS+12,5,1.6);c.fill()}}};
  runde([P],"#f1dcae","#e3c58c",null);
  for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(m.t[y][x]===P&&hash(x,y,9)<.25){c.fillStyle="#dcc08a";kreis(c,x*TS+8+hash(x,y,1)*16,y*TS+8+hash(x,y,2)*16,1.6);c.fill()}
  runde([WA,BR],"#4fb3e8","#2f8fca","rgba(255,255,255,.45)");
  // hohes Gras
  for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(m.t[y][x]===HG){const X=x*TS,Y=y*TS;c.fillStyle="#5fae55";rr(c,X+1,Y+1,TS-2,TS-2,8);c.fill();
    for(let i=0;i<5;i++){const a=X+4+i*6,b=Y+TS-3;c.fillStyle=i%2?"#4c9a45":"#6cbf5e";c.beginPath();c.moveTo(a-3,b);c.quadraticCurveTo(a,b-22,a+1+hash(x,y,i)*3,b-26);c.quadraticCurveTo(a+2,b-12,a+3,b);c.fill()}}
  // Brücke
  for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(m.t[y][x]===BR){const X=x*TS,Y=y*TS;c.fillStyle="#c48a55";c.fillRect(X,Y,TS,TS);c.strokeStyle="rgba(90,50,20,.5)";c.lineWidth=1.4;
    for(let i=1;i<4;i++){c.beginPath();c.moveTo(X+i*8,Y);c.lineTo(X+i*8,Y+TS);c.stroke()}
    if(!ist(m,x,y-1,[BR])){c.fillStyle="#8a5a3b";c.fillRect(X,Y-2,TS,5)}if(!ist(m,x,y+1,[BR])){c.fillStyle="#8a5a3b";c.fillRect(X,Y+TS-3,TS,5)}}
  // Wände innen
  for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(m.t[y][x]===WD){const X=x*TS,Y=y*TS,innen=y<=1&&x>0&&x<m.w-1;
    if(innen){c.fillStyle=m.id==="werk"?"#cfc7ef":"#f3dfc4";c.fillRect(X,Y,TS,TS);if(y===1){c.fillStyle=m.id==="werk"?"#a99be0":"#d9b98f";c.fillRect(X,Y+TS-6,TS,6)}
      if(y===0){c.fillStyle="rgba(255,255,255,.25)";c.fillRect(X,Y+6,TS,2)}}
    else{c.fillStyle="#4a3b5c";c.fillRect(X,Y,TS,TS);c.fillStyle="#5d4b72";c.fillRect(X+2,Y+2,TS-4,TS-4)}}
  // Teppich, Matte
  const tep=[];for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(m.t[y][x]===TE)tep.push([x,y]);
  if(tep.length){const xs=tep.map(a=>a[0]),ys=tep.map(a=>a[1]),x0=Math.min(...xs),y0=Math.min(...ys),x1=Math.max(...xs)+1,y1=Math.max(...ys)+1;
    rr(c,x0*TS+3,y0*TS+3,(x1-x0)*TS-6,(y1-y0)*TS-6,10);fs(c,m.id==="werk"?"#7a5af5":"#2f6fd6",1.5);rr(c,x0*TS+9,y0*TS+9,(x1-x0)*TS-18,(y1-y0)*TS-18,6);c.strokeStyle="rgba(255,255,255,.55)";c.lineWidth=2;c.setLineDash([5,4]);c.stroke();c.setLineDash([])}
  for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(m.t[y][x]===MA){rr(c,x*TS+3,y*TS+6,TS-6,TS-10,4);fs(c,"#f2643b",1.3)}
  // feste Dinge, die sich nie bewegen
  m.obj.forEach(o=>{if(STATISCH[o.art])STATISCH[o.art](c,o,m)});
  return cv}
const STATISCH={
  busch(c,o){const X=o.x*TS,Y=o.y*TS;c.fillStyle="rgba(20,40,30,.2)";ell(c,X+16,Y+28,14,4);c.fill();kreis(c,X+16,Y+16,14);fs(c,"#3a9a5e",1.5);c.fillStyle="#52b46f";kreis(c,X+12,Y+12,8);c.fill();c.fillStyle="#7ccf8e";kreis(c,X+10,Y+9,3);c.fill()},
  stein(c,o){const X=o.x*TS,Y=o.y*TS;c.fillStyle="rgba(20,30,40,.2)";ell(c,X+16,Y+27,12,4);c.fill();c.beginPath();c.moveTo(X+5,Y+26);c.quadraticCurveTo(X+3,Y+10,X+15,Y+8);c.quadraticCurveTo(X+29,Y+8,X+28,Y+26);c.closePath();fs(c,"#b8b6c8",1.5);c.fillStyle="#d8d6e4";ell(c,X+13,Y+14,5,3);c.fill()},
  zaun(c,o){const Y=o.y*TS;for(let i=0;i<o.w;i++){const X=(o.x+i)*TS;rr(c,X,Y+12,TS,4,2);fs(c,"#e8d2ad",1.1);rr(c,X,Y+20,TS,4,2);fs(c,"#e8d2ad",1.1);rr(c,X+12,Y+6,8,22,3);fs(c,"#f4e2c4",1.2)}},
  haus(c,o){const X=o.x*TS,Y=o.y*TS,w=o.w*TS,h=o.h*TS,dh=Math.round(h*.52);
    c.fillStyle="rgba(20,30,40,.22)";rr(c,X+4,Y+h-6,w,10,5);c.fill();
    rr(c,X+3,Y+dh-6,w-6,h-dh+4,4);fs(c,"#fbf3e4",1.6);
    c.fillStyle="#efe1c8";c.fillRect(X+4,Y+h-8,w-8,6);
    // Dach
    c.beginPath();c.moveTo(X-4,Y+dh);c.lineTo(X+10,Y+6);c.lineTo(X+w-10,Y+6);c.lineTo(X+w+4,Y+dh);c.closePath();fs(c,o.dach,1.8);
    c.strokeStyle="rgba(0,0,0,.14)";c.lineWidth=2;for(let i=1;i<4;i++){const yy=Y+6+i*(dh-6)/4;c.beginPath();c.moveTo(X+10-i*3.5,yy);c.lineTo(X+w-10+i*3.5,yy);c.stroke()}
    c.fillStyle="rgba(255,255,255,.22)";c.beginPath();c.moveTo(X+12,Y+9);c.lineTo(X+w-12,Y+9);c.lineTo(X+w-14,Y+13);c.lineTo(X+14,Y+13);c.fill();
    // Fenster
    const tx=(o.tuer-o.x)*TS;
    for(let i=0;i<o.w;i++){if(i===o.tuer-o.x||i===0&&o.w>5||i===o.w-1&&o.w>5)continue;if(Math.abs(i-(o.tuer-o.x))===1&&o.w<=5&&i!==0&&i!==o.w-1)continue;
      const fx=X+i*TS+7,fy=Y+dh+10;rr(c,fx,fy,18,16,3);fs(c,"#9fd6ff",1.4);c.strokeStyle=UM;c.lineWidth=1.2;c.beginPath();c.moveTo(fx+9,fy);c.lineTo(fx+9,fy+16);c.moveTo(fx,fy+8);c.lineTo(fx+18,fy+8);c.stroke();c.fillStyle="rgba(255,255,255,.6)";c.fillRect(fx+2,fy+2,5,4)}
    // Tür
    rr(c,X+tx+6,Y+h-30,20,28,[9,9,0,0]);fs(c,"#8a5a3b",1.5);c.fillStyle="#ffd23f";kreis(c,X+tx+21,Y+h-15,1.8);c.fill();
    if(o.name){c.font="700 9px Fredoka, sans-serif";const tw=c.measureText(o.name).width+12;rr(c,X+w/2-tw/2,Y+dh-2,tw,13,4);fs(c,"#fff",1.2);c.fillStyle=FARBE.tinte;c.textAlign="center";c.textBaseline="middle";c.fillText(o.name,X+w/2,Y+dh+4.8)}
    if(o.art==="haus"&&o.dach==="#7a5af5"){c.fillStyle="#9a98b0";rr(c,X+w-30,Y-4,10,18,2);c.fill()}},
  brunnen(c,o){const X=o.x*TS,Y=o.y*TS;c.fillStyle="rgba(20,30,40,.2)";ell(c,X+16,Y+28,14,4);c.fill();ell(c,X+16,Y+22,13,7);fs(c,"#b8b6c8",1.5);ell(c,X+16,Y+20,9,4);fs(c,"#4fb3e8",1.1);
    c.strokeStyle=UM;c.lineWidth=1.4;c.fillStyle="#8a5a3b";rr(c,X+4,Y-6,3,24,1);c.fill();c.stroke();rr(c,X+25,Y-6,3,24,1);c.fill();c.stroke();c.beginPath();c.moveTo(X,Y-4);c.lineTo(X+16,Y-14);c.lineTo(X+32,Y-4);c.closePath();fs(c,"#f2643b",1.4)},
  schild(c,o){const X=o.x*TS,Y=o.y*TS;c.fillStyle="rgba(20,30,40,.2)";ell(c,X+16,Y+28,8,3);c.fill();rr(c,X+14,Y+12,4,16,1);fs(c,"#8a5a3b",1.2);rr(c,X+4,Y+2,24,15,3);fs(c,"#e8c08a",1.4);c.strokeStyle="rgba(90,50,20,.5)";c.lineWidth=1.2;c.beginPath();c.moveTo(X+9,Y+7);c.lineTo(X+23,Y+7);c.moveTo(X+9,Y+11);c.lineTo(X+19,Y+11);c.stroke()},
  stand(c,o){const X=o.x*TS,Y=o.y*TS;c.fillStyle="rgba(20,30,40,.2)";rr(c,X+2,Y+24,60,8,4);c.fill();rr(c,X+3,Y+12,58,16,3);fs(c,"#c48a55",1.4);
    for(let i=0;i<5;i++){rr(c,X+8+i*10,Y+6,7,10,2);fs(c,i%2?"#19b48f":"#fff",1.1)}
    rr(c,X+3,Y-14,3,28,1);fs(c,"#8a5a3b",1);rr(c,X+58,Y-14,3,28,1);fs(c,"#8a5a3b",1);
    for(let i=0;i<6;i++){c.beginPath();c.moveTo(X+i*11,Y-18);c.lineTo(X+i*11+11,Y-18);c.lineTo(X+i*11+11,Y-8);c.quadraticCurveTo(X+i*11+5.5,Y-4,X+i*11,Y-8);c.closePath();fs(c,i%2?"#fff":"#2f6fd6",1.1)}},
  beet(c,o){const X=o.x*TS,Y=o.y*TS;rr(c,X+2,Y+6,o.w*TS-4,22,6);fs(c,"#9a6a45",1.4);for(let i=0;i<o.w*3;i++){const a=X+8+i*10,b=Y+14+(i%2)*6;c.fillStyle="#3f9b4f";ell(c,a,b+2,3,2);c.fill();c.fillStyle=["#ff9fb8","#ffd23f","#fff"][i%3];kreis(c,a,b-1,2.6);c.fill()}},
  bett(c,o){const X=o.x*TS,Y=o.y*TS;rr(c,X+2,Y+2,28,60,5);fs(c,"#8a5a3b",1.5);rr(c,X+5,Y+6,22,12,4);fs(c,"#fff",1.2);rr(c,X+4,Y+20,24,40,4);fs(c,"#f2643b",1.3);c.strokeStyle="rgba(255,255,255,.5)";c.lineWidth=2;c.beginPath();c.moveTo(X+6,Y+30);c.lineTo(X+26,Y+30);c.stroke()},
  tisch(c,o){const X=o.x*TS,Y=o.y*TS;c.fillStyle="rgba(20,30,40,.2)";rr(c,X+4,Y+24,56,8,4);c.fill();rr(c,X+2,Y+2,60,24,5);fs(c,"#c48a55",1.5);c.fillStyle="#a8703e";c.fillRect(X+6,Y+24,4,6);c.fillRect(X+54,Y+24,4,6)},
  regal(c,o){const X=o.x*TS,Y=o.y*TS-14;rr(c,X+2,Y,o.w*TS-4,40,3);fs(c,"#8a5a3b",1.5);for(let r=0;r<2;r++){c.fillStyle="#6b4a33";c.fillRect(X+5,Y+18+r*-12+12,o.w*TS-10,2);for(let i=0;i<o.w*5;i++){const h=8+hash(i,r,o.x)*4;c.fillStyle=["#f2643b","#2f6fd6","#19b48f","#ffd23f","#7a5af5"][(i+r)%5];c.fillRect(X+6+i*5.5,Y+(r?17:29)-h+1,4.5,h)}}},
  pflanze(c,o){const X=o.x*TS,Y=o.y*TS;rr(c,X+9,Y+16,14,12,3);fs(c,"#f2643b",1.3);c.fillStyle="#3fae6c";for(let i=0;i<5;i++){c.beginPath();c.ellipse(X+16+(i-2)*3.5,Y+10-Math.abs(i-2)*-1.5,3,8,(i-2)*.4,0,Math.PI*2);c.fill()}},
  fenster(c,o){const X=o.x*TS,Y=4;rr(c,X+4,Y+6,24,24,4);fs(c,"#9fd6ff",1.5);c.strokeStyle=UM;c.lineWidth=1.3;c.beginPath();c.moveTo(X+16,Y+6);c.lineTo(X+16,Y+30);c.moveTo(X+4,Y+18);c.lineTo(X+28,Y+18);c.stroke();c.fillStyle="rgba(255,255,255,.6)";c.fillRect(X+7,Y+9,5,5)},
  plakat(c,o){const X=o.x*TS-6,Y=6;rr(c,X,Y,74,46,4);fs(c,"#1b3a6b",1.5);c.strokeStyle="#9fd6ff";c.lineWidth=1.3;rr(c,X+26,Y+8,22,16,5);c.stroke();rr(c,X+30,Y+26,14,12,4);c.stroke();c.beginPath();c.moveTo(X+37,Y+8);c.lineTo(X+37,Y+3);c.stroke();
    c.font="700 6px Fredoka, sans-serif";c.fillStyle="#9fd6ff";c.fillText("BAUPLAN",X+5,Y+42)},
  kiste(c,o){const X=o.x*TS,Y=o.y*TS;rr(c,X+3,Y+5,26,24,3);fs(c,"#c48a55",1.4);c.strokeStyle="rgba(90,50,20,.6)";c.lineWidth=1.4;c.beginPath();c.moveTo(X+3,Y+5);c.lineTo(X+29,Y+29);c.moveTo(X+29,Y+5);c.lineTo(X+3,Y+29);c.stroke()}
};

/* ---------- Welt-Zustand ---------- */
const cv=$("#welt"),ctx=cv.getContext("2d");
let VW=0,VH=0,DPR=1,SC=1,camX=0,camY=0;
let karte=KARTEN[S.karte]||KARTEN.haus,hinter=null;
const BODEN={};
const ich={x:S.x,y:S.y,px:S.x,py:S.y,dir:S.dir,lauf:null,ph:0};
const bot={x:S.x,y:S.y,px:S.x,py:S.y,dir:"d",lauf:null,spur:[]};
let pfad=[],beschaeftigt=false,iris=null,zeit=0,blase=null,tippWeg=0,schritte=0;
const tasten=new Set();let padDir=null;

function groesse(){DPR=Math.min(window.devicePixelRatio||1,2);VW=innerWidth;VH=innerHeight;cv.width=Math.round(VW*DPR);cv.height=Math.round(VH*DPR);
  const kachel=Math.max(40,Math.min(70,Math.round(Math.min(VH/12.2,VW/17))));SC=kachel/TS}
addEventListener("resize",()=>{groesse();kameraSofort()});

/* ---------- Begehbarkeit ---------- */
function objAn(m,x,y){for(const o of m.obj)if(!o.weg&&x>=o.x&&x<o.x+o.w&&y>=o.y&&y<o.y+o.h)return o;return null}
function begehbar(m,x,y){if(x<0||y<0||x>=m.w||y>=m.h)return false;if(WAS_FEST(m.t[y][x]))return false;
  const o=objAn(m,x,y);if(o&&o.fest&&!(o.art==="tor"&&S.f.tor))return false;
  if(m.obj.some(o=>o.art==="haus"&&x>=o.x&&x<o.x+o.w&&y>=o.y&&y<o.y+o.h&&!(x===o.tuer&&y===o.y+o.h-1)))return false;
  return true}
function warpAn(m,x,y){return m.warps.find(w=>w.x===x&&w.y===y)}

/* ---------- Kamera ---------- */
function kameraZiel(){const sw=VW/SC,sh=VH/SC,mw=karte.w*TS,mh=karte.h*TS;
  let x=(ich.px+.5)*TS-sw/2,y=(ich.py+.5)*TS-sh/2;
  x=mw<=sw?(mw-sw)/2:Math.max(0,Math.min(mw-sw,x));y=mh<=sh?(mh-sh)/2:Math.max(-60/SC,Math.min(mh-sh+40/SC,y));return[x,y]}
function kameraSofort(){[camX,camY]=kameraZiel()}

/* ---------- Bewegung ---------- */
const DIRS={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};
const SCHRITT=.2;
function versuche(dir){
  ich.dir=dir;const[dx,dy]=DIRS[dir],nx=ich.x+dx,ny=ich.y+dy;
  if(!begehbar(karte,nx,ny))return false;
  const w=warpAn(karte,nx,ny);
  if(w&&w.wiese&&!S.f.tor)return false;
  if(w&&w.wiese&&GEBIETE<2){pfad=[];sprich("Hinter dem Tor liegt noch dichter Nebel. Schaff noch eine Station, dann fliegen wir los!");return false}
  bot.spur.unshift([ich.x,ich.y]);if(bot.spur.length>4)bot.spur.length=4;
  ich.lauf={fx:ich.x,fy:ich.y,tx:nx,ty:ny,t:0};ich.x=nx;ich.y=ny;schritte++;
  return true}
function nachSchritt(){
  S.x=ich.x;S.y=ich.y;S.dir=ich.dir;
  const w=warpAn(karte,ich.x,ich.y);
  if(w){pfad=[];wechsel(w.ziel,w.zx,w.zy,w.dir);return}
  if(Date.now()-speicherT>3000){speicherT=Date.now();sichern()}
  if(schritte===6)tippAus();
  kommentarePruefen();
  if(karte.id==="wiese"&&!S.f.drohne&&ich.x>=17&&(ich.y===10||ich.y===11)){pfad=[];zielAktion=null;const d=karte.obj.find(o=>o.art==="drohne");ich.dir="r";aktion(d)}
}
function botFolgen(dt){
  if(!S.f.gebaut)return;
  if(bot.lauf){bot.lauf.t+=dt/SCHRITT;if(bot.lauf.t>=1){bot.px=bot.x;bot.py=bot.y;bot.lauf=null}else{const k=bot.lauf.t;bot.px=bot.lauf.fx+(bot.x-bot.lauf.fx)*k;bot.py=bot.lauf.fy+(bot.y-bot.lauf.fy)*k}}
  if(!bot.lauf&&bot.spur.length){const z=bot.spur[0];if(z[0]===ich.x&&z[1]===ich.y)return;if(z&&(z[0]!==bot.x||z[1]!==bot.y)&&Math.abs(z[0]-bot.x)+Math.abs(z[1]-bot.y)<=1){
    bot.dir=z[0]>bot.x?"r":z[0]<bot.x?"l":z[1]>bot.y?"d":"u";bot.lauf={fx:bot.x,fy:bot.y,t:0};bot.x=z[0];bot.y=z[1]}
    else if(z&&Math.abs(z[0]-bot.x)+Math.abs(z[1]-bot.y)>1){bot.x=z[0];bot.y=z[1];bot.px=bot.x;bot.py=bot.y}}
}
function botHinter(){const[dx,dy]=DIRS[ich.dir];let bx=ich.x-dx,by=ich.y-dy;if(!begehbar(karte,bx,by)){bx=ich.x;by=ich.y}
  bot.x=bx;bot.y=by;bot.px=bx;bot.py=by;bot.lauf=null;bot.spur=[];bot.dir=ich.dir}

function bewegen(dt){
  if(ich.lauf){ich.lauf.t+=dt/SCHRITT;ich.ph=(ich.ph+dt/SCHRITT/2)%1||.001;
    if(ich.lauf.t>=1){ich.px=ich.x;ich.py=ich.y;ich.lauf=null;nachSchritt()}
    else{const k=ich.lauf.t;ich.px=ich.lauf.fx+(ich.x-ich.lauf.fx)*k;ich.py=ich.lauf.fy+(ich.y-ich.lauf.fy)*k}}
  if(!ich.lauf&&!beschaeftigt&&!iris&&!ueberOffen()){
    const d=padDir||(tasten.has("ArrowUp")||tasten.has("w")?"u":tasten.has("ArrowDown")||tasten.has("s")?"d":tasten.has("ArrowLeft")||tasten.has("a")?"l":tasten.has("ArrowRight")||tasten.has("d")?"r":null);
    if(d){pfad=[];if(!versuche(d))ich.ph=0}
    else if(pfad.length){const n=pfad.shift(),dir=n[0]>ich.x?"r":n[0]<ich.x?"l":n[1]>ich.y?"d":"u";
      if(!versuche(dir)){pfad=[]}
    }
    else{ich.ph=0;if(zielAktion&&!ich.lauf){const o=zielAktion;zielAktion=null;schaueZu(o);aktion(o)}}
  }
  botFolgen(dt);
}
let zielAktion=null;
function schaueZu(o){const cx=o.x+(o.w-1)/2,cy=o.y+(o.h-1)/2,dx=cx-ich.x,dy=cy-ich.y;ich.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"r":"l"):(dy>0?"d":"u")}

/* Weg suchen (Breitensuche) */
function wegZu(zx,zy,neben){
  const m=karte,start=ich.x+","+ich.y,vor=new Map([[start,null]]),q=[[ich.x,ich.y]];let ende=null;
  const ziel=(x,y)=>neben?neben.some(([a,b])=>a===x&&b===y):(x===zx&&y===zy);
  if(ziel(ich.x,ich.y))return[];
  while(q.length){const[x,y]=q.shift();for(const[dx,dy]of Object.values(DIRS)){const nx=x+dx,ny=y+dy,k=nx+","+ny;if(vor.has(k))continue;
    if(!begehbar(m,nx,ny))continue;const w=warpAn(m,nx,ny);if(w&&!ziel(nx,ny))continue;
    vor.set(k,[x,y]);if(ziel(nx,ny)){ende=[nx,ny];q.length=0;break}q.push([nx,ny])}}
  if(!ende)return null;const weg=[];let p=ende;while(p&&!(p[0]===ich.x&&p[1]===ich.y)){weg.unshift(p);p=vor.get(p[0]+","+p[1])}return weg}

/* ---------- Kommentare des Roboters ---------- */
const KOMMENTAR={
  laterne:"Die Laterne hat einen Lichtsensor. Wird es dunkel, schaltet sie sich selbst an.",
  windrad:"Das Windrad macht aus Wind Strom. Ganz ohne Kabel aus dem Kraftwerk.",
  werkstatt:"Hier wurde ich gebaut. Fühlt sich an wie Zuhause.",
  haus:"Dein Haus! Wenn hier WLAN ist, fliegen gerade unsichtbar Daten durch die Luft.",
  teich:"Wasser und Elektronik sind keine Freunde. Ich bleibe lieber am Ufer.",
  fluss:"Unter vielen Flüssen und Meeren liegen Kabel. Durch die reisen deine Nachrichten um die Welt.",
  juna:"Juna hat mir gerade zugewunken. Meine Kamera hat es erkannt."
};
function kommentarePruefen(){
  if(!S.f.gebaut||blase&&zeit-blase.ab<4)return;
  const nah=(x,y,r)=>Math.hypot(x-ich.x,y-ich.y)<=r;
  for(const o of karte.obj)if(o.kom&&!S.kom[o.kom]&&nah(o.x+(o.w-1)/2,o.y+o.h-1,2.6)){S.kom[o.kom]=1;sprich(KOMMENTAR[o.kom]);return}
  for(const k of karte.kommentare||[])if(!S.kom[k.id]&&nah(k.x,k.y,k.r)){S.kom[k.id]=1;sprich(KOMMENTAR[k.id]);return}
}
function sprich(t){if(!S.f.gebaut){return}blase={t,ab:zeit}}

/* ---------- Zeichnen ---------- */
function zeichnen(){
  const s=SC*DPR;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=karte.draussen?"#2f6b4a":"#2b2440";ctx.fillRect(0,0,cv.width,cv.height);
  ctx.setTransform(s,0,0,s,-camX*s,-camY*s);
  const bild=BODEN[karte.id]||(BODEN[karte.id]=boden(karte));
  const sx=Math.max(0,camX),sy=Math.max(0,camY),sw=Math.min(karte.w*TS,camX+VW/SC)-sx,sh=Math.min(karte.h*TS,camY+VH/SC)-sy;
  if(sw>0&&sh>0)ctx.drawImage(bild,sx*R,sy*R,sw*R,sh*R,sx,sy,sw,sh);
  // Wasser glitzert
  if(karte.draussen){const x0=Math.floor(sx/TS),y0=Math.floor(sy/TS),x1=Math.ceil((sx+sw)/TS),y1=Math.ceil((sy+sh)/TS);
    for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)if(karte.t[y]&&karte.t[y][x]===WA){const p=(zeit*.6+hash(x,y,4))%1;if(p<.5){ctx.globalAlpha=Math.sin(p*2*Math.PI)*.6;ctx.strokeStyle="#fff";ctx.lineWidth=1.6;ctx.beginPath();const a=x*TS+6+hash(x,y,8)*14,b=y*TS+8+hash(x,y,9)*14;ctx.moveTo(a,b);ctx.quadraticCurveTo(a+4,b-3,a+8,b);ctx.stroke();ctx.globalAlpha=1}}}
  // Dinge nach Höhe sortiert
  const liste=[];
  for(const o of karte.obj){if(o.weg||STATISCH[o.art]||o.unsichtbar)continue;if(o.x>camX/TS+VW/SC/TS+2||o.x+o.w<camX/TS-2||o.y>camY/TS+VH/SC/TS+3||o.y+o.h<camY/TS-2)continue;liste.push({y:o.y+o.h-1+(o.art==="nebel"?50:0),o})}
  liste.push({y:ich.py+.01,ich:1});
  if(S.f.gebaut)liste.push({y:bot.py,bot:1});
  liste.sort((a,b)=>a.y-b.y);
  for(const e of liste){
    if(e.ich){person(ctx,(ich.px+.5)*TS,(ich.py+1)*TS-2,ich.dir,ich.lauf?ich.ph||.001:0,LOOK.ich);grasDrueber(ich.px,ich.py);continue}
    if(e.bot){botMalen(ctx,(bot.px+.5)*TS,(bot.py+1)*TS-2,zeit,S.teile,bot.dir);continue}
    DYN[e.o.art]&&DYN[e.o.art](ctx,e.o)}
  // Ziel-Markierung (ruhig, kein Dauer-Pulsieren)
  const z=missionsZiel();if(z&&z.m===karte.id&&Math.hypot(z.x-ich.px,z.y-ich.py)>1.6){const X=(z.x+.5)*TS,Y=z.y*TS-(z.hoch||22);ctx.save();ctx.translate(X,Y+Math.sin(zeit*2)*1.2);ctx.rotate(Math.PI/4);rr(ctx,-5,-5,10,10,2);fs(ctx,"#ffd23f",1.6);ctx.restore()}
  // Sprechblase des Roboters
  if(blase&&S.f.gebaut){const a=zeit-blase.ab,d=Math.max(5,blase.t.length/14);if(a>d+.6)blase=null;else blaseMalen(blase.t,(bot.px+.5)*TS,(bot.py+1)*TS-36,Math.min(1,a*4,(d+.6-a)*2))}
  // Übergang (Iris)
  if(iris){ctx.setTransform(DPR,0,0,DPR,0,0);const r=iris.r;ctx.fillStyle=FARBE.code;ctx.beginPath();ctx.rect(0,0,VW,VH);ctx.arc(iris.x,iris.y,Math.max(0,r),0,Math.PI*2,true);ctx.fill()}
}
function grasDrueber(px,py){const x=Math.round(px),y=Math.round(py);if(!karte.t[y]||karte.t[y][x]!==HG)return;const X=px*TS,Y=(py+1)*TS-2;
  for(let i=0;i<6;i++){const a=X+3+i*5.2,w=Math.sin(zeit*6+i)*(ich.lauf?1.6:.4);ctx.fillStyle=i%2?"#4c9a45":"#6cbf5e";ctx.beginPath();ctx.moveTo(a-3,Y);ctx.quadraticCurveTo(a+w,Y-12,a+1+w,Y-15);ctx.quadraticCurveTo(a+2,Y-8,a+3,Y);ctx.fill()}}
function blaseMalen(t,x,y,a){ctx.save();ctx.globalAlpha=Math.max(0,a);ctx.font="600 8.5px Hyperlegible, sans-serif";
  const woerter=t.split(" "),zeilen=[];let z="";for(const w of woerter){if(ctx.measureText(z+" "+w).width>150&&z){zeilen.push(z);z=w}else z=z?z+" "+w:w}zeilen.push(z);
  const bw=Math.max(...zeilen.map(l=>ctx.measureText(l).width))+16,bh=zeilen.length*11.5+10;let bx=x-bw/2;bx=Math.max(camX+6,Math.min(camX+VW/SC-bw-6,bx));const by=y-bh-6+(1-Math.min(1,a))*6;
  rr(ctx,bx,by,bw,bh,7);ctx.fillStyle="#fff";ctx.fill();ctx.lineWidth=1.3;ctx.strokeStyle="#19b48f";ctx.stroke();
  ctx.beginPath();ctx.moveTo(x-5,by+bh-.5);ctx.lineTo(x,by+bh+6);ctx.lineTo(x+5,by+bh-.5);ctx.fillStyle="#fff";ctx.fill();
  ctx.fillStyle=FARBE.tinte;ctx.textBaseline="top";zeilen.forEach((l,i)=>ctx.fillText(l,bx+8,by+6+i*11.5));ctx.restore()}

const DYN={
  baum(c,o){c.drawImage(BAUM_BILD[o.v],o.x*TS-8,o.y*TS-32,48,64)},
  npc(c,o){const L=LOOK[o.wer];const atem=Math.sin(zeit*2+o.x)*.4;person(c,(o.x+.5)*TS,(o.y+1)*TS-2+atem*.0,o.dir,0,L);
    if(o.wer==="juna"&&S.f.gebaut&&o.dir==="d"&&Math.sin(zeit*1.3)>.6){c.save();c.translate((o.x+.5)*TS+9,(o.y+1)*TS-22);c.rotate(Math.sin(zeit*9)*.4);rr(c,-2,-8,4,8,2);fs(c,L.jacke,1.1);c.restore()}},
  laterne(c,o){const X=(o.x+.5)*TS,Y=(o.y+1)*TS-3;c.fillStyle="rgba(20,30,40,.2)";ell(c,X,Y,6,2);c.fill();rr(c,X-1.8,Y-30,3.6,30,1.5);fs(c,"#4a4f7a",1.1);rr(c,X-5,Y-38,10,10,3);fs(c,"#fff1c4",1.3);
    const g=c.createRadialGradient(X,Y-33,1,X,Y-33,18);g.addColorStop(0,"rgba(255,226,120,.45)");g.addColorStop(1,"rgba(255,226,120,0)");c.fillStyle=g;kreis(c,X,Y-33,18);c.fill()},
  windrad(c,o){const X=(o.x+.5)*TS,Y=(o.y+1)*TS-3;c.fillStyle="rgba(20,30,40,.2)";ell(c,X,Y,10,3);c.fill();
    c.beginPath();c.moveTo(X-6,Y);c.lineTo(X-2.5,Y-60);c.lineTo(X+2.5,Y-60);c.lineTo(X+6,Y);c.closePath();fs(c,"#f6f5fb",1.4);
    const w=windW;c.save();c.translate(X,Y-60);c.rotate(w);for(let i=0;i<3;i++){c.rotate(Math.PI*2/3);c.beginPath();c.moveTo(-2,0);c.quadraticCurveTo(-6,-16,0,-30);c.quadraticCurveTo(6,-16,2,0);c.closePath();fs(c,i?"#fff":"#f2643b",1.3)}c.restore();
    kreis(c,X,Y-60,3.4);fs(c,"#9a98b0",1.2)},
  tor(c,o){const X=o.x*TS,Y=o.y*TS,h=o.h*TS,auf=Math.min(1,S.f.tor?(torAuf==null?1:Math.min(1,(zeit-torAuf)/1.2)):0);
    c.fillStyle="rgba(20,30,40,.2)";rr(c,X-4,Y+h-6,TS+8,10,4);c.fill();
    c.save();c.beginPath();c.rect(X-2,Y-8,TS+4,h+8);c.clip();
    for(let i=0;i<4;i++){rr(c,X+3+i*7,Y-4-auf*(h-4),3.4,h,1.5);fs(c,"#9a98b0",1.1)}c.restore();
    rr(c,X-5,Y-20,8,h+20,2);fs(c,"#b8b6c8",1.4);rr(c,X+TS-3,Y-20,8,h+20,2);fs(c,"#b8b6c8",1.4);
    rr(c,X-7,Y-28,TS+14,12,3);fs(c,"#4a4f7a",1.4);
    for(let i=0;i<4;i++){const an=S.f.tor||(torLampen>>(3-i))&1;kreis(c,X-1+i*8.6+2,Y-22,3);fs(c,an?"#ffd23f":"#2a2e4d",1)}},
  truhe(c,o){const X=o.x*TS,Y=o.y*TS,auf=S.f.truhe;c.fillStyle="rgba(20,30,40,.2)";ell(c,X+16,Y+28,13,3.5);c.fill();
    rr(c,X+4,Y+12,24,15,3);fs(c,"#c48a55",1.4);
    if(auf){rr(c,X+4,Y+4,24,8,3);fs(c,"#a8703e",1.3);c.fillStyle="#1b1e33";c.fillRect(X+6,Y+12,20,3)}else{rr(c,X+3,Y+6,26,9,[5,5,2,2]);fs(c,"#d29c63",1.4)}
    c.fillStyle="#ffd23f";rr(c,X+13,Y+11,6,7,1.5);c.fill();c.strokeStyle=UM;c.lineWidth=1;c.stroke()},
  funkeln(c,o){if(S.teile.sensor)return;const p=(zeit%2.8)/2.8;if(p>.3)return;const a=Math.sin(p/.3*Math.PI),X=(o.x+.5)*TS,Y=(o.y+.5)*TS-4;
    c.save();c.globalAlpha=a;c.translate(X,Y);c.rotate(p*3);c.fillStyle="#fff";for(let i=0;i<4;i++){c.rotate(Math.PI/2);c.beginPath();c.moveTo(0,0);c.lineTo(1.8,-1.8);c.lineTo(0,-9*a);c.lineTo(-1.8,-1.8);c.fill()}c.restore()},
  werkbank(c,o){const X=o.x*TS,Y=o.y*TS;c.fillStyle="rgba(20,30,40,.2)";rr(c,X+4,Y+56,88,8,4);c.fill();rr(c,X+2,Y+14,92,34,5);fs(c,"#8a7ad0",1.6);rr(c,X+2,Y+14,92,9,4);fs(c,"#a99be0",1.2);
    c.fillStyle="#5a4aa8";c.fillRect(X+8,Y+46,5,14);c.fillRect(X+83,Y+46,5,14);
    // Werkzeug
    rr(c,X+10,Y+26,16,4,2);fs(c,"#9a98b0",1);rr(c,X+68,Y+24,18,14,3);fs(c,"#1b1e33",1.1);c.fillStyle="#7be0c2";c.fillRect(X+71,Y+27,12,2);c.fillRect(X+71,Y+31,8,2);
    if(!S.f.gebaut){botMalen(c,X+47,Y+30,0,{},"d")}},
  drohne(c,o){if(S.f.drohne){drohneMalen(c,(17.6+.5)*TS,(8+1)*TS,zeit,true);return}drohneMalen(c,(o.x+.5)*TS,(o.y+1.6)*TS,zeit,false)},
  nebel(c,o){const X=o.x*TS,Y=o.y*TS;for(let i=0;i<26;i++){const yy=Y+((i*37)%(o.h*TS)),xx=X+((i*53)%(o.w*TS))+Math.sin(zeit*.4+i)*10;const g=c.createRadialGradient(xx,yy,2,xx,yy,40);g.addColorStop(0,"rgba(240,244,255,.85)");g.addColorStop(1,"rgba(240,244,255,0)");c.fillStyle=g;kreis(c,xx,yy,40);c.fill()}
    c.fillStyle="rgba(240,244,255,.55)";c.fillRect(X+TS,Y-40,o.w*TS+200,o.h*TS+80)}
};
let laden=false,torAuf=null,torLampen=0,windW=0;

/* ---------- Kopfleiste und Mission ---------- */
TEILE.prozessor.satz="Der Prozessor denkt.";TEILE.speicher.satz="Der Speicher merkt sich Dinge.";TEILE.akku.satz="Der Akku gibt Energie.";TEILE.sensor.satz="Der Sensor spürt die Umwelt.";TEILE.kamera.satz="Die Kamera sieht.";
const TEILFARBE={prozessor:"#7a5af5",speicher:"#2f6fd6",akku:"#19b48f",sensor:"#f2643b",kamera:"#ffd23f"};
const botName=()=>S.name||"dein Roboter";
function mission(){
  const f=S.f,t=S.teile,fehlt=REIHE.filter(k=>t[k]!==true);
  if(!f.brief)return["Lies den Brief auf dem Tisch.",[{m:"haus",x:5.5,y:3}]];
  if(!f.lumi)return["Geh zu Lumis Werkstatt mit dem lila Dach.",[{m:"dorf",x:20,y:7,hoch:-2},{m:"werk",x:5,y:3,hoch:12},{m:"haus",x:5,y:8,hoch:-4}]];
  if(fehlt.length){const z=[];
    if(t.akku===undefined)z.push({m:"dorf",x:33,y:11,hoch:12});if(t.akku==="leer")z.push({m:"dorf",x:36,y:20,hoch:72});
    if(!t.kamera)z.push({m:"dorf",x:16,y:18,hoch:12});if(!t.speicher)z.push({m:"dorf",x:15,y:22,hoch:4});
    if(t.akku==="leer")return["Lade den leeren Akku am Windrad auf.",z];
    return[`Finde noch ${fehlt.length===1?"ein Bauteil":fehlt.length+" Bauteile"}: ${fehlt.map(k=>TEILE[k].name).join(", ")}.`,z]}
  if(!f.gebaut)return["Bring alle Teile zur Werkbank in Lumis Werkstatt.",[{m:"dorf",x:20,y:7,hoch:-2},{m:"werk",x:10,y:2,hoch:4}]];
  if(!f.tor)return[`Öffne mit ${botName()} das Bit-Tor im Osten.`,[{m:"dorf",x:41,y:14,hoch:36}]];
  if(GEBIETE<2)return["Das Tor ist offen. Das neue Gebiet öffnet nach deiner nächsten Station.",[]];
  if(!f.drohne)return["Erkunde die Drohnen-Wiese hinter dem Tor.",[{m:"wiese",x:19,y:10,hoch:20}]];
  return["Geschafft! Hinter dem Nebel geht es nach deiner nächsten Station weiter.",[]];
}
function missionsZiel(){const z=mission()[1].filter(a=>a.m===karte.id);return z[0]||null}
let alteMission="";
function hud(){
  const[m]=mission(),el=$("#mission");$("#missionT").textContent=m;
  if(m!==alteMission){el.classList.remove("neu");void el.offsetWidth;el.classList.add("neu");alteMission=m}
  $("#ort").textContent=karte.name;
  $("#teile").innerHTML=REIHE.map(k=>`<span class="h-teil ${S.teile[k]===true?"da":S.teile[k]==="leer"?"leer":""}" data-t="${k}" title="${TEILE[k].name}">${teilSvg(k,S.teile[k]==="leer")}<small>${TEILE[k].name}</small></span>`).join("");
}
function zeichnenMehr(){} // Platzhalter für spätere Gebiete
/* mehrere Ziele auf einer Karte: alle markieren */
const _zAlt=zeichnen;

/* ---------- Dialoge ---------- */
const NAMEN={lumi:"Lumi",ohm:"Herr Ohm",juna:"Juna",ich:"Du",brief:"Brief",schild:"Schild",drohne:"Glitch-Drohne"};
function bildVon(wer){
  if(wer==="bot")return botSvg(S.teile,true);
  if(wer==="drohne")return drohneSvg(!!S.f.drohne);
  if(wer==="brief")return`<svg viewBox="0 0 100 100"><rect x="18" y="24" width="64" height="52" rx="6" fill="#fff" stroke="#1f2340" stroke-width="3"/><path d="M18 30l32 24 32-24" fill="none" stroke="#1f2340" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="56" r="7" fill="#7a5af5"/></svg>`;
  if(wer==="schild")return`<svg viewBox="0 0 100 100"><rect x="46" y="50" width="8" height="38" rx="2" fill="#8a5a3b" stroke="#1f2340" stroke-width="3"/><rect x="16" y="20" width="68" height="40" rx="7" fill="#e8c08a" stroke="#1f2340" stroke-width="3"/><path d="M28 34h44M28 46h30" stroke="#8a5a3b" stroke-width="4" stroke-linecap="round"/></svg>`;
  const c=document.createElement("canvas");c.width=200;c.height=200;const x=c.getContext("2d");x.scale(6.2,6.2);person(x,16.1,40,"d",0,LOOK[wer]||LOOK.ich);return c}
let dlgWeiter=null,dlgFertig=null;
function dlgZeigen(wer,html){
  const d=$("#dlg");d.hidden=false;d.classList.remove("raus");
  const b=$("#dlgBild");b.innerHTML="";const bild=bildVon(wer);if(typeof bild==="string")b.innerHTML=bild;else b.append(bild);
  $("#dlgWer").textContent=wer==="bot"?botName():NAMEN[wer]||"";$("#dlgWahl").innerHTML="";$("#dlgWeiter").classList.remove("an");
  const p=$("#dlgT");
  return new Promise(res=>{
    if(/</.test(html)){p.innerHTML=html;p.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:300,easing:"ease-out"});dlgFertig=null;res();return}
    let i=0;p.textContent="";const t=setInterval(()=>{i+=2;p.textContent=html.slice(0,i);if(i>=html.length){clearInterval(t);dlgFertig=null;res()}},24);
    dlgFertig=()=>{clearInterval(t);p.textContent=html;dlgFertig=null;res()}})}
function dlgZu(){const d=$("#dlg");if(d.hidden)return;d.classList.add("raus");setTimeout(()=>{if(d.classList.contains("raus"))d.hidden=true},220)}
async function sag(wer,text,offen){
  await dlgZeigen(wer,text.replace(/\{n\}/g,botName()));
  $("#dlgWeiter").classList.add("an");
  await new Promise(res=>{dlgWeiter=res});dlgWeiter=null;
  if(!offen)dlgZu()}
async function wahl(wer,text,opt,richtig,hilfe){
  await dlgZeigen(wer,text);
  return new Promise(res=>{const w=$("#dlgWahl");w.innerHTML=opt.map((o,i)=>`<button data-i="${i}">${o}</button>`).join("");
    w.querySelectorAll("button").forEach(b=>b.onclick=e=>{e.stopPropagation();const i=+b.dataset.i;
      if(richtig!=null&&i!==richtig){b.classList.add("falsch");if(hilfe)$("#dlgT").textContent=hilfe;return}
      w.innerHTML="";dlgZu();res(i)})})}
function weiterDlg(){if(dlgFertig){dlgFertig();return true}if(dlgWeiter){dlgWeiter();return true}return false}
$("#dlg").addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;e.preventDefault();weiterDlg()});

/* ---------- Überlagerungen ---------- */
const ueberOffen=()=>!$("#ueber").hidden;
function ueber(html){const u=$("#ueber");u.innerHTML=html;u.hidden=false;u.classList.remove("raus");return u}
function ueberZu(){return new Promise(res=>{const u=$("#ueber");u.classList.add("raus");setTimeout(()=>{u.hidden=true;u.innerHTML="";u.classList.remove("raus");res()},250)})}
const warte=ms=>new Promise(r=>setTimeout(r,ms));
function wortKarte(id){const T=TEILE[id];
  ueber(`<div class="panel wk"><div class="wk-bild">${teilSvg(id)}</div><div class="wk-text"><small>Neues Bauteil · Wort-Karte</small><h2>${T.name}</h2><p>${T.text}</p><div class="wk-boah"><b>Boah</b><span>${T.boah}</span></div><button class="knopf" id="wkOk">Verstanden</button></div></div>`);
  return new Promise(res=>{$("#wkOk").onclick=async()=>{await ueberZu();res()}})}
function weltZuBild(wx,wy){return[(wx*TS-camX)*SC,(wy*TS-camY)*SC]}
async function bekommt(id,o,leer){
  const[sx,sy]=weltZuBild(o.x+o.w/2,o.y+.2),f=document.createElement("div");f.className="flieg";f.innerHTML=teilSvg(id,leer);f.style.left=sx+"px";f.style.top=sy+"px";$("#flug").append(f);
  await f.animate([{transform:"translateY(0) scale(.3)",opacity:0},{transform:"translateY(-50px) scale(1.25)",opacity:1,offset:.6},{transform:"translateY(-44px) scale(1)",opacity:1}],{duration:700,easing:"cubic-bezier(.2,1.3,.5,1)",fill:"forwards"}).finished;
  await warte(250);
  const ziel=$(`.h-teil[data-t="${id}"]`).getBoundingClientRect();
  await f.animate([{transform:"translateY(-44px) scale(1)"},{transform:`translate(${ziel.left+ziel.width/2-sx}px,${ziel.top+ziel.height/2-sy}px) scale(.55)`}],{duration:650,easing:"cubic-bezier(.5,0,.3,1)",fill:"forwards"}).finished;
  f.remove();S.teile[id]=leer?"leer":true;sichern();hud();const sl=$(`.h-teil[data-t="${id}"]`);sl.classList.add("plopp");
  if(!leer){await warte(350);await wortKarte(id)}}
function banner(titel,unter){const b=document.createElement("div");b.className="ort-banner";b.innerHTML=`<small>${unter}</small>${titel}`;document.body.append(b);setTimeout(()=>b.remove(),2700)}

/* ---------- Übergang zwischen Karten ---------- */
function irisLauf(von,bis,ms){return new Promise(res=>{const[x,y]=weltZuBild(ich.px+.5,ich.py+.3);const max=Math.hypot(VW,VH);iris={x,y,r:von*max};const t0=performance.now();
  const f=t=>{const k=Math.min(1,(t-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;iris.r=(von+(bis-von)*e)*max;if(k<1)requestAnimationFrame(f);else{if(bis>=1)iris=null;res()}};requestAnimationFrame(f)})}
async function wechsel(ziel,x,y,dir){
  beschaeftigt=true;await irisLauf(1,0,380);
  const vorher=karte;karte=KARTEN[ziel];S.karte=ziel;ich.x=x;ich.y=y;ich.px=x;ich.py=y;ich.dir=dir;ich.lauf=null;botHinter();kameraSofort();sichern();hud();
  await warte(120);await irisLauf(0,1,480);beschaeftigt=false;
  if(karte.draussen&&vorher.id!==karte.id&&(!vorher.draussen||true)&&ziel!==S.letzterBanner){S.letzterBanner=ziel;banner(karte.name,ziel==="dorf"?"Dorf":"Neues Gebiet")}
  if(ziel==="wiese"&&!S.f.wieseGesehen){S.f.wieseGesehen=1;await warte(900);sprich("Wow, die Drohnen-Wiese! Da vorne an der Brücke summt etwas.")}
}

/* ---------- Was passiert, wenn man etwas benutzt ---------- */
const H={
  async brief(){await sag("brief","Hallo! Ich habe gehört, du bist richtig gut in Informatik. Komm in meine Werkstatt mit dem lila Dach. Ich brauche deine Hilfe! Deine Lumi");S.f.brief=1;hud()},
  async lumi(o){o.dir=gegen(ich.dir);
    if(!S.f.lumi){
      await sag("lumi","Da bist du ja! Ich bin Lumi, die Tüftlerin von Bitdorf.");
      await sag("lumi","Wir bauen heute zusammen deinen eigenen Roboter. Den Bauplan habe ich schon.");
      await sag("lumi","Das wichtigste Teil bekommst du von mir: den <mark>Prozessor</mark>.");
      await bekommt("prozessor",o);
      await sag("lumi","Vier Teile fehlen noch: Speicher, Akku, Sensor und Kamera. Sie sind alle hier im Dorf.");
      await sag("lumi","Frag Herrn Ohm an seinem Stand und Juna am Blumenbeet. Und am Teich steht eine alte Truhe.");
      S.f.lumi=1;hud();return}
    if(!S.f.gebaut){const fehlt=REIHE.filter(k=>S.teile[k]!==true);
      if(!fehlt.length)return sag("lumi","Du hast alles! Bring die Teile zur Werkbank hier neben mir.");
      if(fehlt.includes("sensor"))return sag("lumi","Ein Tipp: Im hohen Gras unten rechts glitzert manchmal etwas.");
      return sag("lumi",`Dir fehlen noch: ${fehlt.map(k=>TEILE[k].name).join(", ")}. Du schaffst das!`)}
    if(!S.f.tor)return sag("lumi","Das Bit-Tor steht im Osten, am Ende des großen Weges. {n} hilft dir dabei.");
    return sag("lumi","{n} und du, ihr seid ein starkes Team. Ich bin richtig stolz.")},
  async werkbank(o){
    if(S.f.gebaut)return sag("bot","Hier bin ich entstanden. Danke, dass du mich gebaut hast!");
    if(!S.f.lumi)return sag("lumi","Hallo! Bevor du an meine Werkbank gehst, komm erst einmal zu mir.");
    const fehlt=REIHE.filter(k=>S.teile[k]!==true);
    if(fehlt.length)return sag("lumi",`Für den Roboter fehlen noch: ${fehlt.map(k=>TEILE[k].name).join(", ")}.`);
    await sag("lumi","Du hast alle Teile! Dann los: Baue deinen Roboter zusammen.");
    await bauen();
    S.f.gebaut=1;botAufWerkbank();sichern();hud();
    await warte(700);
    await sag("lumi","Er lebt! Herzlichen Glückwunsch zu {n}!");
    await sag("lumi","Im Osten des Dorfes steht das alte Bit-Tor. Dahinter beginnt die Drohnen-Wiese.");
    await sag("bot","Ich komme mit! Ich erkläre dir unterwegs, was ich mit meinen Sensoren entdecke.")},
  async ohm(o){o.dir=gegen(ich.dir);
    if(S.teile.akku===undefined){
      if(!S.f.lumi)return sag("ohm","Guten Tag! Ich bin Herr Ohm. Bei mir gibt es alles, was Strom braucht.");
      await sag("ohm","Ein Akku für einen Roboter? Hier, nimm den.");
      await bekommt("akku",o,true);
      await sag("ohm","Oh. Der ist ja leer. Ein leerer Akku ist wie ein leerer Magen: Nichts geht mehr.");
      await sag("ohm","Lade ihn am Windrad auf. Es steht unten rechts, hinter meinem Laden.");hud();return}
    if(S.teile.akku==="leer")return sag("ohm","Das Windrad steht unten rechts. Stell dich davor und benutze es.");
    return sag("ohm","Voll geladen? Sehr gut. Ohne Energie läuft gar nichts!")},
  async stand(){return H.ohm(karte.obj.find(o=>o.wer==="ohm"))},
  async laden(){return sag("schild","Ohms Laden. Heute verkauft Herr Ohm draußen an seinem Stand.")},
  async dorfschild(){return sag("schild","Willkommen in Bitdorf! Hier tüftelt jeder ein bisschen.")},
  async nebelschild(){return sag("schild","Achtung, dichter Nebel! Er lichtet sich, wenn du deine nächste Station geschafft hast.")},
  async brunnen(){if(S.f.gebaut)return sag("bot","Mein Abstands-Sensor sagt: Das Wasser ist sechs Meter tief. Das weiß ich, ohne hineinzuschauen.");
    return sag("schild","Ein alter Brunnen. Ganz unten glitzert Wasser.")},
  async merkschild(){S.f.code=1;await sag("schild",`Truhen-Code: <span class="sh">${FORM.dreieck}</span><span class="sh">${FORM.kreis}</span><span class="sh">${FORM.quadrat}</span> Merk ihn dir gut!`)},
  async juna(o){o.dir=gegen(ich.dir);
    if(S.teile.kamera)return sag("juna",S.f.gebaut?"Wow, {n} sieht richtig cool aus! Kann er auch Blumen gießen?":"Viel Glück beim Bauen! Ich bin gespannt.");
    if(!S.f.lumi)return sag("juna","Hi! Ich bin Juna. Ich pflanze gerade neue Blumen.");
    await sag("juna","Hi! Du baust einen Roboter? Ich habe noch eine alte Kamera.");
    await sag("juna","Du bekommst sie, wenn du meine Frage richtig beantwortest.");
    await wahl("juna","Ein Foto auf dem Handy besteht aus ganz vielen winzigen Farb-Kästchen. Wie heißen die?",["Bits","Pixel","Kacheln"],1,"Fast! Denk an Bilder aus kleinen Kästchen. Versuch es noch einmal.");
    await sag("juna","Genau, Pixel! Eine Kamera macht aus Licht lauter solche Pixel. Hier, für deinen Roboter.");
    await bekommt("kamera",o)},
  async truhe(o){
    if(S.f.truhe)return sag("schild","Die Truhe ist leer.");
    if(!S.f.code)await sag("schild","Eine Truhe mit einem Zeichen-Schloss. Den Code findest du bestimmt irgendwo im Dorf.");
    const ok=await schloss();if(!ok)return;
    S.f.truhe=1;await warte(300);await bekommt("speicher",o)},
  async sensor(o){if(S.teile.sensor)return;await bekommt("sensor",o)},
  async windrad(o){
    if(S.teile.akku==="leer"){
      ueber(`<div class="panel laden"><h2>Akku wird geladen</h2><div class="akku-gross"><i id="ladung"></i></div><p id="ladeT">Das Windrad dreht sich schneller ...</p></div>`);
      laden=true;await warte(250);$("#ladung").style.width="100%";await warte(2700);$("#ladeT").textContent="Voll geladen!";laden=false;await warte(800);await ueberZu();
      S.teile.akku=true;sichern();hud();$(`.h-teil[data-t="akku"]`).classList.add("plopp");await warte(300);await wortKarte("akku");return}
    if(S.f.gebaut)return sag("bot","Das Windrad macht aus Wind Strom. Damit hast du meinen Akku geladen.");
    return sag("schild","Ein Windrad. Es macht aus Wind elektrische Energie.")},
  async tor(o){
    if(S.f.tor)return S.f.gebaut?sag("bot",GEBIETE<2?"Das Tor ist offen. Nach deiner nächsten Station fliegen wir durch.":"Das Tor ist offen. Auf zur Drohnen-Wiese!"):null;
    if(!S.f.gebaut)return sag("schild","Ein altes Tor mit vier Lampen. Darauf steht: Nur wer mit Bits zählen kann, kommt hindurch.");
    if(!S.f.torErklaert){await sag("bot","Ein Bit-Tor! Jede Lampe ist ein Bit: an heißt 1, aus heißt 0.");
      await sag("bot","Jede Lampe zählt anders viel: 8, 4, 2 und 1. Zusammen müssen sie genau die Zahl am Tor ergeben.");S.f.torErklaert=1}
    const ok=await bitRaetsel([6,13]);if(!ok)return;
    S.f.tor=1;torAuf=zeit;sichern();hud();await warte(1400);
    await sag("bot",GEBIETE<2?"Offen! Aber dahinter ist noch Nebel. Nach deiner nächsten Station fliegen wir weiter.":"Offen! Dahinter liegt die Drohnen-Wiese. Los geht's!")},
  async drohne(o){
    if(S.f.drohne)return sag("drohne","Bsss! Schön, dich zu sehen. Hinter dem Nebel wohnen noch mehr Drohnen.");
    await sag("drohne","Bsss! Zzzt! Diese Brücke gehört mir! Kzzzt!");
    await sag("bot","Das ist eine Glitch-Drohne. Ihr Programm ist durcheinander. Wir reparieren sie mit den richtigen Bauteilen!");
    await kampf();
    S.f.drohne=1;drohneWeg();sichern();hud();await warte(400);
    await sag("drohne","Bsss ... Danke! Mein Kopf ist wieder klar. Ich heiße Summ.");
    await sag("drohne","Hinter dem Nebel wohnen noch mehr Drohnen. Komm wieder, wenn du deine nächste Station geschafft hast!")}
};
const gegen=d=>({u:"d",d:"u",l:"r",r:"l"})[d];
function drohneWeg(){const d=KARTEN.wiese.obj.find(o=>o.art==="drohne");if(d&&S.f.drohne){d.x=17;d.y=8;d.h=1}}
function botAufWerkbank(){ich.dir="r";botHinter();bot.x=ich.x;bot.y=ich.y-1;if(!begehbar(karte,bot.x,bot.y)){bot.x=ich.x-1;bot.y=ich.y}bot.px=bot.x;bot.py=bot.y}
async function aktion(o){
  if(beschaeftigt||!o||!H[o.akt])return;beschaeftigt=true;pfad=[];
  try{await H[o.akt](o)}catch(e){console.error(e)}
  beschaeftigt=false;sichern();hud()}
function vorMir(){const[dx,dy]=DIRS[ich.dir],a=objAn(karte,ich.x+dx,ich.y+dy);if(a&&a.akt&&!(a.art==="funkeln"&&S.teile.sensor))return a;const b=objAn(karte,ich.x,ich.y);if(b&&b.akt&&!(b.art==="funkeln"&&S.teile.sensor))return b;return null}
function benutze(){if(beschaeftigt||ich.lauf||ueberOffen())return;const o=vorMir();if(o)aktion(o)}

/* ---------- Schloss der Truhe ---------- */
function schloss(){
  const st=[3,3,3];
  ueber(`<div class="panel rt" id="rt"><h2>Zeichen-Schloss</h2><p>Stell die drei Zeichen richtig ein.</p><div class="rt-reihe">${st.map((_,i)=>`<div class="rad"><button class="pf" data-i="${i}" data-r="-1" aria-label="hoch"><svg viewBox="0 0 20 20"><path d="M4 13l6-6 6 6"/></svg></button><div class="feld" id="f${i}">${FORM[FORMEN[st[i]]]}</div><button class="pf" data-i="${i}" data-r="1" aria-label="runter"><svg viewBox="0 0 20 20"><path d="M4 7l6 6 6-6"/></svg></button></div>`).join("")}</div>
    <p id="rtT" style="min-height:1.4em;margin:0 0 14px"></p><div style="display:flex;gap:10px;justify-content:center"><button class="knopf leise" id="rtZu">Später</button><button class="knopf" id="rtOk">Öffnen</button></div></div>`);
  return new Promise(res=>{
    document.querySelectorAll("#rt .pf").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;st[i]=(st[i]+ +b.dataset.r+4)%4;$("#f"+i).innerHTML=FORM[FORMEN[st[i]]];$("#rt").classList.remove("falsch")});
    $("#rtZu").onclick=async()=>{await ueberZu();res(false)};
    $("#rtOk").onclick=async()=>{const rt=$("#rt");
      if(st.every((v,i)=>FORMEN[v]===CODE[i])){rt.classList.add("ok");$("#rtT").textContent="Klick! Die Truhe ist offen.";await warte(900);await ueberZu();res(true)}
      else{rt.classList.remove("falsch");void rt.offsetWidth;rt.classList.add("falsch");$("#rtT").textContent=S.f.code?"Das ist nicht der Code. Erinnerst du dich an das Schild?":"Falscher Code. Vielleicht steht er auf einem Schild am Brunnen."}}})}

/* ---------- Bit-Tor ---------- */
function bitRaetsel(ziele){
  let runde=0,an=0;
  ueber(`<div class="panel rt" id="rt"><h2>Das Bit-Tor</h2><div class="bit-ziel">Das Tor öffnet bei der Zahl <b id="bz">${ziele[0]}</b></div>
    <div class="bits">${[8,4,2,1].map((v,i)=>`<button class="bit" data-b="${3-i}"><span class="lampe"></span><span class="wert">${v}</span><span class="bin">0</span></button>`).join("")}</div>
    <div class="bit-summe">Deine Zahl: <span id="bs">0</span></div><div id="bm"></div><div style="display:flex;gap:10px;justify-content:center" id="bk"><button class="knopf leise" id="rtZu">Später</button></div></div>`);
  return new Promise(res=>{
    const zeig=()=>{let sum=0;document.querySelectorAll(".bit").forEach(b=>{const k=+b.dataset.b,on=(an>>k)&1;b.classList.toggle("an",!!on);b.querySelector(".bin").textContent=on;if(on)sum+=1<<k});$("#bs").textContent=sum;torLampen=an;return sum};
    const klick=async b=>{if($("#rt").dataset.fertig)return;an^=1<<+b.dataset.b;const s=zeig();
      if(s===ziele[runde]){$("#rt").dataset.fertig=1;$("#bs").classList.add("ok");await warte(700);
        if(runde<ziele.length-1){$("#bm").innerHTML=`<div class="rt-merk">Richtig! ${ziele[runde]} ist binär ${an.toString(2).padStart(4,"0")}. Das Tor hat noch ein zweites Schloss.</div>`;await warte(1900);
          runde++;an=0;delete $("#rt").dataset.fertig;$("#bs").classList.remove("ok");$("#bz").outerHTML=`<b id="bz">${ziele[runde]}</b>`;$("#bm").innerHTML="";zeig()}
        else{$("#bm").innerHTML=`<div class="rt-merk"><b>Boah:</b> Mit nur 4 Lampen kannst du jede Zahl von 0 bis 15 zeigen. Mit 8 Lampen schon bis 255. So speichert jeder Computer Zahlen.</div>`;
          $("#bk").innerHTML=`<button class="knopf" id="rtOk">Tor öffnen</button>`;$("#rtOk").onclick=async()=>{await ueberZu();torLampen=0;res(true)}}}};
    document.querySelectorAll(".bit").forEach(b=>b.onclick=()=>klick(b));
    $("#rtZu").onclick=async()=>{await ueberZu();torLampen=0;res(false)}})}

/* ---------- Werkbank: Roboter zusammenbauen ---------- */
const SLOTS=[{id:"sensor",x:50,y:9},{id:"kamera",x:50,y:37},{id:"prozessor",x:50,y:66},{id:"akku",x:15,y:66},{id:"speicher",x:85,y:66}];
function bauen(){
  const drin={};let gewaehlt=null;
  const chips=REIHE.map((k,i)=>`<button class="chip" data-t="${k}" style="animation-delay:${i*.06}s">${teilSvg(k)}<span>${TEILE[k].name}</span></button>`).join("");
  ueber(`<div class="panel bau"><div class="bau-links"><div class="bau-robo" id="robo">${botSvg({},false)}${SLOTS.map(s=>`<div class="slot" data-t="${s.id}" style="left:${s.x}%;top:${s.y}%"><small>${TEILE[s.id].wo}</small></div>`).join("")}</div><div class="boot" id="boot"></div></div>
    <div class="bau-rechts" id="br"><h2>Bau deinen Bot</h2><p>Zieh jedes Bauteil an die richtige Stelle. Das Schild sagt, was dort passiert.</p><div class="bau-ablage">${chips}</div>
    <div class="bau-hinweis" id="bhin">Du kannst ein Teil auch antippen und dann die Stelle antippen.</div></div></div>`);
  const robo=$("#robo"),hin=$("#bhin");
  const malen=()=>{robo.querySelector("svg").outerHTML=botSvg(drin,false)};
  return new Promise(res=>{
    const setzen=(k,slot)=>{
      if(slot.dataset.t!==k){slot.classList.remove("nein");void slot.offsetWidth;slot.classList.add("nein");hin.className="bau-hinweis nein";hin.textContent=`Das passt hier nicht. ${TEILE[k].satz} Wo braucht der Roboter das?`;return false}
      drin[k]=true;slot.classList.add("voll");slot.innerHTML=teilSvg(k)+`<small>${TEILE[k].wo}</small>`;malen();
      document.querySelector(`.chip[data-t="${k}"]`).classList.add("weg");hin.className="bau-hinweis ok";hin.textContent=`Richtig! ${TEILE[k].satz}`;
      if(Object.keys(drin).length===5)setTimeout(fertig,700);return true};
    document.querySelectorAll(".chip").forEach(ch=>{
      ch.addEventListener("pointerdown",e=>{e.preventDefault();const k=ch.dataset.t,r=ch.getBoundingClientRect();let zieh=null,x0=e.clientX,y0=e.clientY;
        const bew=ev=>{if(!zieh&&Math.hypot(ev.clientX-x0,ev.clientY-y0)>6){zieh=document.createElement("div");zieh.className="zieh";zieh.innerHTML=teilSvg(k);document.body.append(zieh);ch.style.opacity=.35}
          if(zieh){zieh.style.left=ev.clientX+"px";zieh.style.top=ev.clientY+"px";document.querySelectorAll(".slot").forEach(s=>s.classList.remove("ziel"));const u=document.elementFromPoint(ev.clientX,ev.clientY)?.closest(".slot:not(.voll)");if(u)u.classList.add("ziel")}};
        const los=ev=>{removeEventListener("pointermove",bew);removeEventListener("pointerup",los);removeEventListener("pointercancel",los);document.querySelectorAll(".slot").forEach(s=>s.classList.remove("ziel"));
          if(!zieh){document.querySelectorAll(".chip").forEach(c=>c.classList.remove("gewaehlt"));ch.classList.add("gewaehlt");gewaehlt=k;hin.className="bau-hinweis";hin.textContent=`${TEILE[k].name} gewählt. Tippe jetzt auf die passende Stelle am Roboter.`;return}
          const u=document.elementFromPoint(ev.clientX,ev.clientY)?.closest(".slot:not(.voll)");
          if(u&&setzen(k,u)){zieh.remove();return}
          ch.style.opacity="";zieh.classList.add("zurueck");zieh.style.left=r.left+r.width/2+"px";zieh.style.top=r.top+r.height/2+"px";zieh.style.opacity=0;setTimeout(()=>zieh.remove(),320)};
        addEventListener("pointermove",bew);addEventListener("pointerup",los);addEventListener("pointercancel",los)})});
    document.querySelectorAll(".slot").forEach(s=>s.addEventListener("click",()=>{if(!gewaehlt||s.classList.contains("voll"))return;const k=gewaehlt;if(setzen(k,s))gewaehlt=null;else document.querySelector(`.chip[data-t="${k}"]`).classList.add("gewaehlt")}));
    async function fertig(){
      document.querySelectorAll(".slot").forEach((s,i)=>s.animate([{opacity:1},{opacity:0,transform:"scale(.6)"}],{duration:400,delay:i*60,fill:"forwards"}));
      $("#br").innerHTML=`<h2>Alles eingebaut!</h2><p>Jetzt fehlt nur noch Strom. Schalte deinen Roboter ein.</p><div style="margin-top:8px"><button class="knopf" id="an">Einschalten</button></div><div class="bau-hinweis" style="margin-top:auto">Ein Roboter ist ein Computer mit Sinnen: Er spürt, denkt und bewegt sich.</div>`;
      $("#an").onclick=async()=>{$("#an").disabled=true;const boot=$("#boot");
        const zeilen=[["Akku","Energie da"],["Prozessor","denkt"],["Speicher","bereit"],["Sensor","spürt"],["Kamera","sieht"]];
        boot.innerHTML=zeilen.map(z=>`<div>${z[0]} <i>${z[1]}</i></div>`).join("");
        for(const d of boot.children){await warte(380);d.classList.add("an")}
        await warte(400);robo.querySelector("svg").outerHTML=botSvg(drin,true);robo.classList.add("wach");boot.animate([{opacity:1},{opacity:0}],{duration:500,delay:500,fill:"forwards"});
        await warte(900);namen()}}
    function namen(){
      $("#br").innerHTML=`<h2>Hallo, Welt!</h2><p>Dein Roboter ist wach. Wie soll er heißen?</p><div class="name-feld"><input id="nm" maxlength="12" placeholder="Pixel" autocomplete="off"></div>
        <div class="name-vor">${["Pixel","Byte","Funke","Nova","Bolzen"].map(n=>`<button>${n}</button>`).join("")}</div><div style="margin-top:16px"><button class="knopf" id="nmOk">Fertig</button></div>`;
      document.querySelectorAll(".name-vor button").forEach(b=>b.onclick=()=>{$("#nm").value=b.textContent});
      const ok=()=>{const n=($("#nm").value||"").replace(/[^A-Za-zÄÖÜäöüß0-9 -]/g,"").trim().slice(0,12)||"Pixel";S.name=n;S.teile={...S.teile};eva()};
      $("#nmOk").onclick=ok;$("#nm").onkeydown=e=>{e.stopPropagation();if(e.key==="Enter")ok()}}
    function eva(){
      const pf=`<span><svg viewBox="0 0 20 20">${PFEIL_R.slice(PFEIL_R.indexOf("<path"),PFEIL_R.indexOf("</svg>"))}</svg></span>`;
      $("#br").innerHTML=`<h2>So denkt ${esc(S.name)}</h2><p>Jeder Computer arbeitet in drei Schritten. Auch dein Handy.</p>
        <div class="eva"><div><b>Eingabe</b>Sensor, Kamera</div>${pf}<div><b>Verarbeitung</b>Prozessor, Speicher</div>${pf}<div><b>Ausgabe</b>bewegen, sprechen</div></div>
        <div class="wk-boah"><b>Merksatz</b><span>Eingabe, Verarbeitung, Ausgabe: So arbeitet jeder Computer, vom Handy bis zum Roboter.</span></div>
        <div style="margin-top:auto"><button class="knopf" id="los">Los, ${esc(S.name)}!</button></div>`;
      $("#los").onclick=async()=>{await ueberZu();res()}}
  })}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);

/* ---------- Kampf: Glitch-Drohne reparieren ---------- */
const LAGEN=[
  {teil:"sensor",t:"Die Drohne versteckt sich im dunklen Schatten. Man sieht sie nicht mehr.",ok:"{n} spürt ihre Wärme mit dem Sensor. Treffer!",tipp:"Sehen geht nicht. Womit kann {n} die Drohne trotzdem spüren?"},
  {teil:"kamera",t:"Die Drohne zeigt drei Farben auf einmal. Nur eine davon ist echt.",ok:"Die Kamera erkennt die echte Farbe. Treffer!",tipp:"Hier muss {n} ganz genau hinsehen."},
  {teil:"speicher",t:"Die Drohne blinkt ein langes Muster. {n} soll es genau nachmachen.",ok:"{n} hat sich das Muster im Speicher gemerkt. Treffer!",tipp:"Was hilft {n}, sich etwas zu merken?"},
  {teil:"prozessor",t:"Die Drohne fliegt wild im Zickzack. Wo ist sie gleich?",ok:"Der Prozessor berechnet die Flugbahn blitzschnell. Treffer!",tipp:"Hier muss {n} ganz schnell rechnen."},
  {teil:"akku",t:"Der Kampf dauert lange. {n} wird langsam müde.",ok:"Neue Energie aus dem Akku. {n} ist wieder fit. Treffer!",tipp:"Was gibt {n} neue Energie?"}];
function kampf(){
  const n=esc(botName()),lagen=LAGEN.slice().sort(()=>Math.random()-.5).slice(0,3);let runde=0;
  ueber(`<div class="panel kampf"><div class="k-buehne">
    <div class="k-leiste l"><span>${n}</span><span class="k-pips gut"><i></i><i></i><i></i></span></div>
    <div class="k-leiste"><span>Glitch-Drohne · Störung</span><span class="k-pips" id="hp"><i></i><i></i><i></i></span></div>
    <div class="k-bot" id="kbot"><div>${botSvg(S.teile,true)}</div></div><div class="k-strahl" id="strahl"></div>
    <div class="k-dro glitch" id="kdro"><div>${drohneSvg(false)}</div></div></div>
    <div class="k-unten"><div class="k-lage" id="lage"></div><div class="k-wahl" id="kw">${REIHE.map(k=>`<button data-t="${k}">${teilSvg(k)}${TEILE[k].name}</button>`).join("")}</div></div></div>`);
  const lage=$("#lage"),kw=$("#kw"),fill=t=>t.replace(/\{n\}/g,n);
  const zeige=()=>{const L=lagen[runde];lage.innerHTML=`<b>Runde ${runde+1} von 3</b>${fill(L.t)} Welches Bauteil hilft?`;lage.animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:350,easing:"ease-out"});
    kw.classList.remove("zu");kw.querySelectorAll("button").forEach(b=>b.className="")};
  return new Promise(res=>{
    setTimeout(zeige,700);
    kw.querySelectorAll("button").forEach(b=>b.onclick=async()=>{const L=lagen[runde];if(!L||kw.classList.contains("zu"))return;
      if(b.dataset.t!==L.teil){b.classList.remove("falsch");void b.offsetWidth;b.classList.add("falsch");const kb=$("#kbot");kb.classList.remove("wackel");void kb.offsetWidth;kb.classList.add("wackel");
        lage.innerHTML=`<b>Runde ${runde+1} von 3</b>Hm, das hilft hier nicht. ${fill(L.tipp)}`;return}
      b.classList.add("richtig");kw.classList.add("zu");
      const st=$("#strahl"),kb=$("#kbot"),kd=$("#kdro");st.style.background=`linear-gradient(90deg,${TEILFARBE[L.teil]},#fff)`;
      kb.classList.add("angriff");st.classList.remove("los");void st.offsetWidth;st.classList.add("los");await warte(380);
      kd.classList.remove("treffer");void kd.offsetWidth;kd.classList.add("treffer");$("#hp").children[runde].classList.add("weg");
      lage.innerHTML=`<b>Runde ${runde+1} von 3</b>${fill(L.ok)}`;await warte(300);kb.classList.remove("angriff");await warte(1500);
      runde++;if(runde<3)return zeige();
      kd.classList.remove("glitch");kd.firstElementChild.innerHTML=drohneSvg(true);kd.firstElementChild.animate([{filter:"brightness(3)"},{filter:"none"}],{duration:700});
      const sg=document.createElement("div");sg.className="k-sieg";sg.textContent="Drohne repariert!";kd.parentElement.append(sg);
      await warte(1500);lage.innerHTML=`<b>Merksatz</b>Jedes Bauteil hat seine Aufgabe. Ein kluger Roboter nimmt das richtige zur richtigen Zeit.`;
      kw.classList.remove("zu");kw.style.gridTemplateColumns="1fr";kw.innerHTML=`<button class="knopf" id="kOk" style="flex-direction:row;justify-content:center;font-size:1.1rem">Weiter</button>`;
      $("#kOk").onclick=async()=>{await ueberZu();res()}})})}

/* ---------- Eingabe ---------- */
const TOUCH=matchMedia("(pointer:coarse)").matches||"ontouchstart" in window;
addEventListener("keydown",e=>{
  if(e.target.tagName==="INPUT")return;
  const k=e.key.length===1?e.key.toLowerCase():e.key;
  if(k===" "||k==="Enter"||k==="e"){e.preventDefault();if(!$("#dlg").hidden&&weiterDlg())return;if(!ueberOffen())benutze();return}
  if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","a","s","d"].includes(k)){e.preventDefault();tasten.add(k)}});
addEventListener("keyup",e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;tasten.delete(k)});
addEventListener("blur",()=>tasten.clear());
cv.addEventListener("pointerdown",e=>{
  if(!$("#dlg").hidden){weiterDlg();return}
  if(beschaeftigt||ueberOffen()||iris)return;
  const tx=Math.floor((e.clientX/SC+camX)/TS),ty=Math.floor((e.clientY/SC+camY)/TS);
  let o=objAn(karte,tx,ty);if(!o||!o.akt){const u=objAn(karte,tx,ty+1);if(u&&u.akt&&u.art==="npc")o=u}
  if(o&&o.akt&&!(o.art==="funkeln"&&S.teile.sensor)){
    const nb=[];for(let y=o.y-1;y<=o.y+o.h;y++)for(let x=o.x-1;x<=o.x+o.w;x++){const rand=(x===o.x-1||x===o.x+o.w)!==(y===o.y-1||y===o.y+o.h);if((rand||!o.fest&&x>=o.x&&x<o.x+o.w&&y>=o.y&&y<o.y+o.h)&&begehbar(karte,x,y)&&!warpAn(karte,x,y))nb.push([x,y])}
    if(nb.some(([x,y])=>x===ich.x&&y===ich.y)){schaueZu(o);aktion(o);return}
    const w=wegZu(0,0,nb);if(w){pfad=w;zielAktion=o}return}
  if(begehbar(karte,tx,ty)){const w=wegZu(tx,ty);if(w){pfad=w;zielAktion=null;tippAus()}}});
document.querySelectorAll("#pad button").forEach(b=>{
  const an=e=>{e.preventDefault();padDir=b.dataset.d;b.classList.add("an");if(!$("#dlg").hidden)weiterDlg()};
  const aus=e=>{if(padDir===b.dataset.d)padDir=null;b.classList.remove("an")};
  b.addEventListener("pointerdown",an);b.addEventListener("pointerup",aus);b.addEventListener("pointercancel",aus);b.addEventListener("pointerleave",aus)});
$("#aKnopf").addEventListener("pointerdown",e=>{e.preventDefault();if(!$("#dlg").hidden&&weiterDlg())return;benutze()});
function aKnopf(){if(!TOUCH)return;const k=$("#aKnopf"),o=!beschaeftigt&&!ich.lauf?vorMir():null;
  const t=!$("#dlg").hidden?"Weiter":o?(o.art==="npc"||o.art==="drohne"||o.art==="stand"?"Reden":o.art==="truhe"||o.art==="tor"?"Öffnen":o.art==="funkeln"?"Nehmen":o.akt==="werkbank"?"Bauen":"Ansehen"):"Los";
  if(k.textContent!==t)k.textContent=t;k.classList.toggle("aus",t==="Los")}
function tippAus(){const t=$("#tipp");if(!t.hidden&&!t.classList.contains("weg")){t.classList.add("weg");setTimeout(()=>t.hidden=true,600)}}

/* ---------- Hauptschleife ---------- */
let letzt=performance.now();
function schleife(t){
  const dt=Math.min(.05,(t-letzt)/1000);letzt=t;zeit+=dt;windW+=dt*(laden?9:1.4);
  bewegen(dt);
  const[zx,zy]=kameraZiel(),k=1-Math.exp(-dt*9);camX+=(zx-camX)*k;camY+=(zy-camY)*k;
  zeichnen();aKnopf();
  requestAnimationFrame(schleife)}

/* ---------- Start ---------- */
function titel(){
  const t=document.createElement("div");t.className="titel";
  const sterne=Array.from({length:40},(_,i)=>`<i class="stern" style="left:${hash(i,1)*100}%;top:${hash(i,2)*55}%;animation-delay:${hash(i,3)*3}s"></i>`).join("");
  const teile=REIHE.map((k,i)=>`<span class="t-teil" style="left:${[10,82,16,74,46][i]}%;top:${[18,22,62,64,10][i]}%;animation-delay:${i*-1.7}s">${teilSvg(k)}</span>`).join("");
  if(!ZUGANG){t.innerHTML=sterne+`<div class="zu-box"><svg class="zu-schloss" viewBox="0 0 70 70"><rect x="14" y="30" width="42" height="32" rx="8" fill="#ffd23f" stroke="#1f2340" stroke-width="3"/><path d="M23 30v-8a12 12 0 0 1 24 0v8" fill="none" stroke="#1f2340" stroke-width="5"/><circle cx="35" cy="45" r="4" fill="#1f2340"/></svg>
    <h2>Meister-Zone</h2><p>„Bau deinen Bot“ öffnet sich, wenn du deine Station von heute geschafft hast. Öffne es dann über deine Übersicht.</p><a class="knopf" href="../" style="text-decoration:none;display:inline-block">Zur Übersicht</a></div>`;
    document.body.append(t);return}
  const weiter=S.f.brief;
  t.innerHTML=sterne+teile+`<div class="t-box"><div class="t-bot">${botSvg({sensor:1,kamera:1,prozessor:1,speicher:1,akku:true},true)}</div><small>Meister-Zone</small><h1>Bau deinen Bot</h1><p>${weiter?(S.name?`${esc(S.name)} wartet schon auf dich.`:"Dein Abenteuer geht weiter."):"Ein Abenteuer in Bitdorf. Sammle Bauteile und baue deinen eigenen Roboter."}</p>
    <div class="t-knoepfe">${VORSCHAU&&weiter?`<button class="knopf leise" id="neu">Neu anfangen</button>`:""}<button class="knopf" id="start">${weiter?"Weiterspielen":"Los geht's"}</button></div>${VORSCHAU?`<p style="margin-top:14px;font-size:.9rem;opacity:.75">Vorschau der Lehrkraft: alle Gebiete offen, eigener Spielstand.</p>`:""}</div>`;
  document.body.append(t);
  if($("#neu"))$("#neu").onclick=()=>{localStorage.removeItem(SKEY);location.reload()};
  $("#start").onclick=async()=>{t.classList.add("raus");setTimeout(()=>t.remove(),700);await los(!weiter)}}
async function los(neu){
  $("#hud").hidden=false;hud();if(TOUCH){$("#pad").hidden=false;$("#aKnopf").hidden=false}
  if(neu){await warte(600);await sag("ich","Hm? Auf dem Tisch liegt ein Brief. Für mich?");
    const t=$("#tipp");t.innerHTML=TOUCH?"Tippe auf den Boden zum Laufen und auf Dinge, um sie zu benutzen.":"Laufen: <kbd>Pfeiltasten</kbd> oder klicken · Benutzen: <kbd>Leertaste</kbd>";t.hidden=false}
  else if(karte.draussen)banner(karte.name,"Willkommen zurück")}
(async()=>{
  groesse();drohneWeg();
  if(!KARTEN[S.karte]||!begehbar(KARTEN[S.karte],S.x,S.y)){S.karte="haus";S.x=2;S.y=4}
  karte=KARTEN[S.karte];ich.x=ich.px=S.x;ich.y=ich.py=S.y;botHinter();kameraSofort();
  try{await Promise.race([Promise.all(["700 9px Fredoka","600 9px Hyperlegible","400 20px 'Lilita One'"].map(f=>document.fonts.load(f))),warte(1500)])}catch(e){}
  titel();requestAnimationFrame(schleife);
  window.__bot={get busy(){return beschaeftigt||ueberOffen()},S,H,KARTEN,karte:()=>karte,wechsel,sichern,hud,ich,bot}})();
