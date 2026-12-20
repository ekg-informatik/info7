/* ===== KI-Führerschein (Block B, ab 27.01.2027): gemeinsame Daten und neue Spiele =====
   ZEITGEIST: die „Zeitgeist-Datei“ (Talib 19.12.2026). Welche KI ist gerade vorne, was kostet sie, was ist bei Jugendlichen Trend.
   Stationen lesen ihre Beispiele von hier. Eine geplante Aufgabe prüft die Angaben alle 2 Wochen und schlägt Änderungen vor.
   Regeln: echte Werkzeug-Namen, keine fremden Logos (alles selbst gezeichnet), nichts ab 18, kein Glücksspiel, nichts religiös Heikles.
   Quellen Dez. 2026: Preis- und Gratis-Angaben laut Anbieter-Seiten und Vergleichsseiten (techjournal.org, costbench.com, theairankings.com). */
const ZEITGEIST={
  stand:"Dezember 2026",
  bereiche:[
    {id:"text",art:"Text",name:"Text-Insel",kurz:"Texte",farbe:"#2f6fd6",kann:"schreibt, erklärt, übersetzt und fasst zusammen",tools:["ChatGPT","Claude","Gemini"],kosten:"gratis mit Grenze, Abo etwa 20 € im Monat"},
    {id:"bild",art:"Bilder",name:"Bilder-Insel",kurz:"Bilder",farbe:"#f2643b",kann:"malt Bilder aus deiner Beschreibung",tools:["ChatGPT","Gemini (Nano Banana)","Adobe Firefly"],kosten:"ein paar Bilder gratis, dann Grenze"},
    {id:"video",art:"Video",name:"Video-Insel",kurz:"Videos",farbe:"#7a5af5",kann:"macht kurze Filme aus Text oder einem Bild",tools:["Veo (Google)","Kling","Runway","Higgsfield"],kosten:"fast immer Credits, ein kurzer Clip kostet schnell 10 bis 100"},
    {id:"musik",art:"Musik",name:"Musik-Insel",kurz:"Musik",farbe:"#e0457b",kann:"macht ganze Lieder mit Gesang",tools:["Suno","Udio"],kosten:"Suno: 50 Credits am Tag gratis, ein Lied kostet 10"},
    {id:"code",art:"Code",name:"Code-Insel",kurz:"Code",farbe:"#19b48f",kann:"schreibt Programme und findet Fehler im Code",tools:["Claude","ChatGPT","GitHub Copilot"],kosten:"gratis mit Grenze, für Profis Abo"},
    {id:"suche",art:"Such",name:"Such-Insel",kurz:"Suchen",farbe:"#e8a21a",kann:"sucht im Internet und zeigt dir die Quellen",tools:["Perplexity","Google KI-Modus"],kosten:"meist gratis"}],
  /* Trends für Beispiele in Aufträgen (nur jugendfrei) */
  trends:["Dubai-Schokolade","Roblox","Minecraft","Labubu","Fortnite-Skins","Brawl Stars"]};
const KI_B=id=>ZEITGEIST.bereiche.find(b=>b.id===id);
/* Eigene Insel-Symbole (keine Emojis, keine fremden Logos) */
const KI_ICO={
  text:`<svg viewBox="0 0 32 32"><rect x="5" y="6" width="22" height="16" rx="5" fill="#fff" stroke="#1f2340" stroke-width="2"/><path d="M11 22l-2 5 6-5" fill="#fff" stroke="#1f2340" stroke-width="2" stroke-linejoin="round"/><path d="M10 12h12M10 16h8" stroke="#2f6fd6" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  bild:`<svg viewBox="0 0 32 32"><rect x="4" y="7" width="24" height="18" rx="3" fill="#d8ecff" stroke="#1f2340" stroke-width="2"/><circle cx="11" cy="13" r="2.6" fill="#ffd23f" stroke="#1f2340" stroke-width="1.5"/><path d="M5 24l7-7 4 4 4-5 7 8z" fill="#19b48f" stroke="#1f2340" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  video:`<svg viewBox="0 0 32 32"><rect x="3" y="8" width="19" height="16" rx="3" fill="#e4deff" stroke="#1f2340" stroke-width="2"/><path d="M22 14l7-4v12l-7-4z" fill="#7a5af5" stroke="#1f2340" stroke-width="2" stroke-linejoin="round"/><path d="M10 12.5v7l6-3.5z" fill="#7a5af5"/></svg>`,
  musik:`<svg viewBox="0 0 32 32"><path d="M12 23V8l14-3v15" fill="none" stroke="#1f2340" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="9" cy="23" rx="4" ry="3.2" fill="#e0457b" stroke="#1f2340" stroke-width="2"/><ellipse cx="23" cy="20" rx="4" ry="3.2" fill="#e0457b" stroke="#1f2340" stroke-width="2"/></svg>`,
  code:`<svg viewBox="0 0 32 32"><rect x="3" y="6" width="26" height="20" rx="4" fill="#1f2340"/><path d="M11 12l-4 4 4 4M21 12l4 4-4 4" fill="none" stroke="#19b48f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M17.5 11l-3 10" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  suche:`<svg viewBox="0 0 32 32"><circle cx="14" cy="14" r="8" fill="#fff1c4" stroke="#1f2340" stroke-width="2.4"/><path d="M20 20l7 7" stroke="#1f2340" stroke-width="3.2" stroke-linecap="round"/><path d="M10.5 13a4 4 0 0 1 4-4" fill="none" stroke="#e8a21a" stroke-width="2" stroke-linecap="round"/></svg>`,
  boot:`<svg viewBox="0 0 48 40"><path d="M24 4v24" stroke="#1f2340" stroke-width="2.2"/><path d="M25 6l13 18H25z" fill="#fff" stroke="#1f2340" stroke-width="2" stroke-linejoin="round"/><path d="M23 9L13 24h10z" fill="#ffd23f" stroke="#1f2340" stroke-width="2" stroke-linejoin="round"/><path d="M6 28h36l-5 8H11z" fill="#f2643b" stroke="#1f2340" stroke-width="2" stroke-linejoin="round"/></svg>`,
  flasche:`<svg viewBox="0 0 40 24"><path d="M6 8h20a6 6 0 0 1 0 8H6a4 4 0 0 1 0-8z" fill="#bfeee5" stroke="#1f2340" stroke-width="1.8"/><rect x="31" y="9.5" width="6" height="5" rx="1.5" fill="#c98e5a" stroke="#1f2340" stroke-width="1.6"/><path d="M9 11.5h12M9 14h8" stroke="#f2643b" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  muenze:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#ffd23f" stroke="#1f2340" stroke-width="2"/><circle cx="12" cy="12" r="5.2" fill="none" stroke="#e8a21a" stroke-width="1.8"/></svg>`};
const KI_INSEL_POS={text:[17,28],bild:[50,22],video:[83,28],musik:[17,70],code:[50,74],suche:[83,70]};
const kiInselHTML=(b,extra="")=>{const [x,y]=KI_INSEL_POS[b.id];return`<button class="kil-insel${extra}" data-i="${b.id}" style="--x:${x}%;--y:${y}%;--if:${b.farbe}">
  <svg class="kil-land" viewBox="0 0 120 70" aria-hidden="true"><path d="M8 44c0-14 16-22 30-24 8-12 34-14 46-4 14-2 30 8 28 22 4 10-8 22-28 22H30C14 60 6 54 8 44z" fill="#f4d98b" stroke="#1f2340" stroke-width="2.4"/><path d="M18 42c4-10 18-16 30-16 8-8 26-9 36-2 10 0 20 6 20 14-2 8-10 14-26 14H36c-12 0-20-4-18-10z" fill="var(--if)" opacity=".85"/></svg>
  <span class="kil-ico">${KI_ICO[b.id]}</span><b>${esc(b.kurz)}</b></button>`};

/* ===== 1. KI-Landkarte: Inseln entdecken oder Flaschenpost-Missionen zur richtigen Insel segeln =====
   modus "entdecken": jede Insel einmal antippen, Karte zeigt was sie kann, Werkzeuge, Kosten.
   modus "missionen": missionen:[["Auftrag","inselId"] | ["Auftrag",["insel1","insel2"]]] – bei zwei Inseln in der richtigen Reihenfolge. */
function kiLandkarte({titel,punkte=10,merke,auftrag,modus="missionen",missionen:M_=[],art="KI-Landkarte"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.kl||(ctx.daten.kl={});const B=ZEITGEIST.bereiche,tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));
  const M=modus==="missionen"?weniger(M_,.7,4):[];
  if(modus==="entdecken")d.besucht=d.besucht||[];else{d.i=d.i||0;d.f=d.f||0;d.teil=d.teil||0}
  const fertig=()=>modus==="entdecken"?d.besucht.length>=B.length:d.i>=M.length;
  let warte=false;
  const ziele=m=>Array.isArray(m[1])?m[1]:[m[1]];
  const zeichne=()=>{
    const m=modus==="missionen"&&!fertig()?M[d.i]:null;
    const kopf=modus==="entdecken"
      ?`<div class="kil-post entdeck"><span class="kil-fl">${KI_ICO.boot}</span><div><small>Entdecker-Fahrt</small><b>Tipp jede Insel an. Was kann die KI dort?</b></div><span class="kil-zahl"><b>${d.besucht.length}</b> / ${B.length}</span></div>`
      :m?`<div class="kil-post" id="kilp"><span class="kil-fl">${KI_ICO.flasche}</span><div><small>Flaschenpost ${d.i+1} von ${M.length}${ziele(m).length>1?` · Teil ${d.teil+1} von ${ziele(m).length}`:""}</small><b>${m[0]}</b></div></div>`
      :`<div class="kil-post"><span class="kil-fl">${KI_ICO.flasche}</span><div><small>Alle Flaschen zugestellt</small><b>Du kennst dich auf der KI-Landkarte aus!</b></div></div>`;
    el.innerHTML=laptop(`<div class="kb-feld kil"><div class="kil-meer"><i class="kil-welle w1"></i><i class="kil-welle w2"></i>
      ${B.map(b=>kiInselHTML(b,modus==="entdecken"&&d.besucht.includes(b.id)?" besucht":"")).join("")}
      <span class="kil-boot" id="kilb">${KI_ICO.boot}</span><div class="kil-info" id="kili"></div></div>${kopf}</div>`,{leiste:"KI-Landkarte",fort:modus==="entdecken"?[d.besucht.length,B.length]:[Math.min(d.i,M.length),M.length]});
    const fx=lpFx(el),boot=el.querySelector("#kilb"),info=el.querySelector("#kili");
    const segel=(ins,zurueck)=>{const r=ins.getBoundingClientRect(),m0=el.querySelector(".kil-meer").getBoundingClientRect();
      boot.style.left=(r.left-m0.left+r.width/2)+"px";boot.style.top=(r.top-m0.top+r.height*.62)+"px";boot.classList.toggle("links",r.left-m0.left<m0.width/2);
      if(zurueck)tims.push(setTimeout(()=>{boot.style.left="";boot.style.top=""},900))};
    const zeigeInfo=b=>{info.innerHTML=`<span class="kil-i-ico" style="--if:${b.farbe}">${KI_ICO[b.id]}</span><div><b>${esc(b.name)}</b><p>Die KI hier ${esc(b.kann)}.</p>
      <p class="kil-tools">${b.tools.map(t=>`<span>${esc(t)}</span>`).join("")}</p><p class="kil-kosten">${KI_ICO.muenze}${esc(b.kosten)}</p></div>`;info.className="kil-info an";info.style.setProperty("--if",b.farbe)};
    if(fertig()){if(modus==="missionen")tfFertig(el,"Alle Missionen erfüllt!");return}
    el.querySelectorAll(".kil-insel").forEach(ins=>ins.onclick=()=>{if(warte)return;const b=KI_B(ins.dataset.i);
      if(modus==="entdecken"){segel(ins);zeigeInfo(b);if(!d.besucht.includes(b.id)){d.besucht.push(b.id);ctx.speichern();ins.classList.add("besucht");fx.popAn(ins,lpZuf(["Entdeckt!","Land in Sicht!","Neue Insel!"]),"#0f7a5f");
          el.querySelector(".kil-zahl b").textContent=d.besucht.length;
          if(fertig()){warte=true;tims.push(setTimeout(()=>{lpSchrei(el,"ALLE INSELN ENTDECKT!","Für jede Aufgabe gibt es die passende KI","#19b48f",true);ctx.geschafft(punkte);warte=false},1400))}}
        return}
      const z=ziele(mAkt());if(b.id===z[d.teil]){warte=true;segel(ins);ins.classList.add("treffer");zeigeInfo(b);fx.popAn(ins,lpZuf(["Zugestellt!","Richtige Insel!","Volltreffer!"]),"#0f7a5f");lpFunken(el,fx.rel(ins).x,fx.rel(ins).y,10,b.farbe);
        tims.push(setTimeout(()=>{if(d.teil+1<z.length){d.teil++;ctx.speichern();warte=false;zeichne();agentSag("Gut! Und jetzt der zweite Teil der Mission.","gut");return}
          d.i++;d.teil=0;ctx.speichern();warte=false;zeichne();if(fertig()){lpSchrei(el,"ALLE FLASCHEN ZUGESTELLT!","","#19b48f");ctx.geschafft(tfStrafe(punkte,d.f))}},1700))}
      else{d.f++;ctx.speichern();ctx.fehler();segel(ins,true);ins.classList.remove("nein");void ins.offsetWidth;ins.classList.add("nein");
        fx.popAn(ins,"Falsche Insel!","#c23b2e");agentSag(`Auf der ${b.name} wohnen KIs, die ${b.kann}. Passt das zum Auftrag?`,"oops")}});
    };
  const mAkt=()=>M[d.i];
  zeichne();
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(fertig()){ctx.geschafft(modus==="entdecken"?punkte:tfStrafe(punkte,d.f));return true}
    meldung(el,false,modus==="entdecken"?"Entdecke zuerst alle Inseln.":"Bring zuerst alle Flaschen zur richtigen Insel.");return false};
  ctx.loesung=()=>{if(modus==="entdecken")d.besucht=B.map(b=>b.id);else{d.i=M.length;d.teil=0}ctx.speichern();zeichne();if(!ctx.geloest)ctx.geschafft(punkte)};
}}}

/* ===== 2. KI-Studio mit Credits: Werkzeug wählen, Prompt aus Bausteinen bauen, senden kostet Credits =====
   auftrag (Bühne): mission:{text,bereich,budget,kosten:{bereichId:Credits pro Versuch},bausteine:[[Text,gut?],…],noetig:Anzahl guter Bausteine,ergebnis:(gute)=>HTML}
   Falsches Werkzeug: kostet trotzdem (Text-KI 1 Credit) und die KI sagt, was sie nicht kann. Zu teuer: Senden geht nicht. */
const KI_BOT=`<svg viewBox="0 0 40 40"><rect x="7" y="11" width="26" height="21" rx="8" fill="#eef2fb" stroke="#1f2340" stroke-width="2"/><circle cx="15.5" cy="21" r="3" fill="#2f6fd6"/><circle cx="24.5" cy="21" r="3" fill="#2f6fd6"/><path d="M16 27.5c2.5 1.6 5.5 1.6 8 0" fill="none" stroke="#1f2340" stroke-width="1.8" stroke-linecap="round"/><path d="M20 11V6" stroke="#1f2340" stroke-width="2"/><circle cx="20" cy="5" r="2.4" fill="#f2643b" stroke="#1f2340" stroke-width="1.5"/></svg>`;
function kiStudio({titel,punkte=15,merke,auftrag,mission:Mi,art="KI-Studio"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.ks||(ctx.daten.ks={});if(d.credits==null){d.credits=Mi.budget;d.verlauf=[];d.wahl=null;d.chips=[];d.fertig=false;d.f=0}
  const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));let tippt=false;
  if(!d.mix){d.mix=lpMisch(Mi.bausteine.map((_,k)=>k));ctx.speichern()}
  const kostet=id=>Mi.kosten[id]??(id==="text"||id==="suche"?1:id==="video"?30:id==="musik"?10:4);
  const gute=()=>d.chips.filter(k=>Mi.bausteine[k][1]).length,schlecht=()=>d.chips.filter(k=>!Mi.bausteine[k][1]).length;
  const zeichne=()=>{
    const w=d.wahl?KI_B(d.wahl):null,preis=w?kostet(w.id):0;
    el.innerHTML=laptop(`<div class="kb-feld kist"><div class="kist-kopf"><div class="kist-mission"><small>Dein Auftrag</small><b>${Mi.text}</b></div>
        <div class="kist-konto" id="ksk" title="Deine Credits">${KI_ICO.muenze}<b>${d.credits}</b><small>Credits</small></div></div>
      <div class="kist-reihe"><p class="kist-schritt"><i>1</i>Welche KI?</p><div class="kist-tools">${ZEITGEIST.bereiche.map(b=>`<button class="kist-tool${d.wahl===b.id?" an":""}" data-b="${b.id}" style="--if:${b.farbe}"><span>${KI_ICO[b.id]}</span><b>${esc(b.kurz)}</b><small>${kostet(b.id)} ${kostet(b.id)===1?"Credit":"Credits"}</small></button>`).join("")}</div></div>
      <div class="kist-haupt"><div class="kist-links"><p class="kist-schritt"><i>2</i>Dein Prompt: Tipp die Bausteine an</p><div class="kist-chips">${d.mix.map(k=>`<button class="kist-chip${d.chips.includes(k)?" an":""}" data-k="${k}">${esc(Mi.bausteine[k][0])}</button>`).join("")}</div></div>
      <div class="kist-chat" id="ksc">${d.verlauf.length?"":`<div class="kist-leer">${KI_BOT}<p>Wähl links eine KI und bau deinen Prompt.<br>Jedes Senden kostet Credits.</p></div>`}${d.verlauf.map(v=>v.html).join("")}</div></div>
      <div class="kist-unten"><div class="kist-prompt" id="ksp">${d.chips.length?d.chips.map(k=>esc(Mi.bausteine[k][0])).join(" "):"<em>Tipp Bausteine an, sie landen hier.</em>"}</div>
        <button class="btn kist-senden" id="kss" ${!w||!d.chips.length||d.fertig?"disabled":""}>Senden${w?` · ${preis} ${preis===1?"Credit":"Credits"}`:""}</button></div></div>`,{leiste:w?`KI-Studio · ${w.kurz}`:"KI-Studio"});
    const C=el.querySelector("#ksc");C.scrollTop=C.scrollHeight;
    if(d.fertig)return;
    el.querySelectorAll(".kist-tool").forEach(b=>b.onclick=()=>{if(tippt)return;d.wahl=b.dataset.b;ctx.speichern();zeichne()});
    el.querySelectorAll(".kist-chip").forEach(b=>b.onclick=()=>{if(tippt)return;const k=+b.dataset.k;d.chips=d.chips.includes(k)?d.chips.filter(x=>x!==k):[...d.chips,k];ctx.speichern();zeichne()});
    const s=el.querySelector("#kss");if(s)s.onclick=senden;};
  const blase=(wer,html)=>`<div class="kist-msg ${wer}">${wer==="ki"?`<span class="kist-av">${KI_BOT}</span>`:""}<div class="kist-bl">${html}</div></div>`;
  function senden(){if(tippt||d.fertig)return;const w=KI_B(d.wahl),preis=kostet(w.id),fx=lpFx(el);
    if(preis>d.credits){const k=el.querySelector("#ksk");k.classList.remove("leer");void k.offsetWidth;k.classList.add("leer");fx.popAn(k,"Zu teuer!","#c23b2e");
      agentSag(`Das kostet ${preis} Credits, du hast nur noch ${d.credits}. Gibt es eine günstigere KI, die das kann?`,"oops");ctx.fehler();d.f++;ctx.speichern();return}
    d.credits-=preis;const prompt=d.chips.map(k=>esc(Mi.bausteine[k][0])).join(" ");
    d.verlauf.push({html:blase("du",prompt)});tippt=true;ctx.speichern();zeichne();
    const k=el.querySelector("#ksk");k.classList.add("zahlt");fx.popAn(k,`−${preis}`,"#c23b2e",0,30);
    const C=el.querySelector("#ksc");C.insertAdjacentHTML("beforeend",`<div class="kist-msg ki tippt" id="kst"><span class="kist-av">${KI_BOT}</span><div class="kist-bl"><i></i><i></i><i></i><small>${esc(w.art)}-KI arbeitet …</small></div></div>`);C.scrollTop=C.scrollHeight;
    tims.push(setTimeout(()=>{tippt=false;let antwort,ok=false;
      if(w.id!==Mi.bereich){const ziel=KI_B(Mi.bereich);antwort=`Ich bin eine ${esc(w.art)}-KI. Ich ${esc(w.kann)}. Für diesen Auftrag brauchst du die <b>${esc(ziel.name)}</b>.`;d.f++;ctx.fehler()}
      else if(gute()<Mi.noetig||schlecht()){antwort=`${Mi.ergebnis(Math.min(gute(),Mi.noetig-1))}<p class="kist-krit">${schlecht()?"Ein Baustein sagt nichts Genaues, ich musste raten.":"Mir fehlen Infos. Was genau soll drauf, für wen, in welchem Stil?"}</p>`;d.f++;ctx.fehler()}
      else{antwort=`${Mi.ergebnis(Mi.noetig)}<p class="kist-gut">Fertig! So wolltest du es?</p>`;ok=true}
      d.verlauf.push({html:blase("ki",antwort)});if(ok)d.fertig=true;ctx.speichern();zeichne();
      if(ok){el.querySelector(".kist")?.insertAdjacentHTML("beforeend",`<div class="kist-reveal"><small>Dein Ergebnis</small>${Mi.ergebnis(Mi.noetig)}<p>Übrig: <b>${d.credits}</b> von ${Mi.budget} Credits</p></div>`);lpSchrei(el,"AUFTRAG ERFÜLLT!",`Übrig: ${d.credits} von ${Mi.budget} Credits`,"#19b48f",true);tims.push(setTimeout(()=>{if(!ctx.geloest)ctx.geschafft(tfStrafe(punkte,d.f*3))},3200))}
      else if(d.credits<kostet(Mi.bereich)){agentSag("Deine Credits sind fast alle. Herr Gündoğdu kann dir neue geben: Tipp auf „Lösung zeigen“ im Hilfe-Kasten.","oops")}},1500))}
  zeichne();
  ctx.pruefer=()=>{if(d.fertig){if(!ctx.geloest)ctx.geschafft(tfStrafe(punkte,d.f*3));return true}meldung(el,false,"Erfüll zuerst den Auftrag im KI-Studio.");return false};
  ctx.loesung=()=>{if(d.fertig)return;d.wahl=Mi.bereich;d.chips=Mi.bausteine.map((b,k)=>b[1]?k:-1).filter(k=>k>=0);d.credits=Math.max(d.credits,kostet(Mi.bereich));ctx.speichern();zeichne();senden()};
}}}

/* ===== 3. Gratis-Grenze: In der Gratis-Version kommen 3 Bilder, dann ist Schluss. Was tust du? ===== */
function gratisGrenze({titel,punkte=10,merke,auftrag,art="Gratis?"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.gg||(ctx.daten.gg={});d.n=d.n||0;d.f=d.f||0;const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));let arbeitet=false;
  const MOTIVE=[["Drache auf einem Skateboard","#7a5af5"],["Katze als Astronautin","#2f6fd6"],["Pizza-Planet im All","#f2643b"],["Roboter beim Basketball","#19b48f"]];
  const bild=(k)=>{const [t,f]=MOTIVE[k%4];return`<figure class="kgg-bild" style="--gf:${f};--v:${k*90}ms"><svg viewBox="0 0 80 60" aria-hidden="true"><rect width="80" height="60" rx="6" fill="${f}" opacity=".18"/><circle cx="${20+k*12}" cy="22" r="10" fill="${f}" opacity=".7"/><path d="M0 60l22-20 14 12 16-18 28 26z" fill="${f}" opacity=".55"/></svg><figcaption>${t}</figcaption></figure>`};
  const ANTW=[["Bis morgen warten oder eine andere KI nehmen, die noch gratis geht.",true,"Genau. Gratis heißt: mit Grenze. Du entscheidest, ob es dir Geld wert ist."],
    ["Heimlich mit Mamas Kreditkarte auf Pro upgraden.",false,"Nie ohne zu fragen! Ein Abo kostet jeden Monat wieder, bis man kündigt."],
    ["Zehn neue Konten mit Fantasie-Namen anlegen.",false,"Das verbieten die Regeln der Anbieter. Das Konto kann gesperrt werden."]];
  const zeichne=()=>{const voll=d.n>=3;
    el.innerHTML=laptop(`<div class="kb-feld kgg${d.sperre?" mit-frage":""}"><div class="kgg-app"><div class="kgg-kopf"><span class="kgg-logo">${KI_ICO.bild}</span><b>Bild-KI</b><span class="kgg-plan">Gratis</span><span class="kgg-rest" id="ggr">${Math.max(0,3-d.n)} von 3 Bildern heute übrig</span></div>
      <div class="kgg-galerie">${Array.from({length:Math.min(d.n,3)},(_,k)=>bild(k)).join("")}${d.n<3?`<div class="kgg-platz"></div>`.repeat(3-d.n):""}</div>
      <div class="kgg-eingabe"><span>${esc(MOTIVE[Math.min(d.n,3)][0])}</span><button class="btn" id="ggm" ${d.wahl!=null?"disabled":""}>Bild erstellen</button></div>
      ${voll&&d.sperre?`<div class="kgg-sperre" id="ggs"><div class="kgg-s-karte"><span class="kgg-schloss">${I7_ICONS.schloss||""}</span><b>Tageslimit erreicht</b><p>Neue Gratis-Bilder in <span id="ggu">23:59:59</span></p>
        <div class="kgg-pro"><b>Pro</b><span>unbegrenzt* · 19,99 € im Monat</span><button class="btn" id="ggp" disabled>Jetzt upgraden</button><small>* „unbegrenzt“ heißt bei vielen Anbietern: mit fairer Grenze</small></div></div></div>`:""}</div>
      ${d.sperre?`<div class="kgg-frage"><b>Was machst du jetzt?</b>${ANTW.map((a,k)=>`<button class="kgg-a${d.wahl===k?" richtig":""}" data-k="${k}" ${d.wahl!=null?"disabled":""}>${a[0]}</button>`).join("")}<p class="kgg-erkl" id="gge">${d.wahl!=null?ANTW[d.wahl][2]:""}</p></div>`:""}</div>`,{leiste:"Bild-KI · Gratis"});
    const fx=lpFx(el);
    if(d.sperre){const u=el.querySelector("#ggu");if(u){let s=86399;const t=setInterval(()=>{if(!u.isConnected)return clearInterval(t);s--;u.textContent=[s/3600|0,(s/60|0)%60,s%60].map(x=>String(x).padStart(2,"0")).join(":")},1000);ctx.beimVerlassen(()=>clearInterval(t))}}
    el.querySelector("#ggm").onclick=()=>{if(arbeitet||d.wahl!=null)return;
      if(d.n>=3){d.sperre=1;ctx.speichern();zeichne();lpSchrei(el,"STOPP!","Die Gratis-Bilder für heute sind weg","#f2643b",true);return}
      arbeitet=true;const b=el.querySelector("#ggm");b.textContent="KI malt …";b.disabled=true;
      tims.push(setTimeout(()=>{arbeitet=false;d.n++;ctx.speichern();zeichne();fx.popAn(el.querySelector("#ggr"),d.n<3?`Noch ${3-d.n}`:"Das war das letzte!",d.n<3?"#0f7a5f":"#c23b2e",0,24)},1100))};
    el.querySelectorAll(".kgg-a").forEach(b=>b.onclick=()=>{const k=+b.dataset.k;
      if(ANTW[k][1]){d.wahl=k;ctx.speichern();zeichne();lpSchrei(el,"SCHLAU!","","#19b48f",true);ctx.geschafft(tfStrafe(punkte,d.f*4))}
      else{d.f++;ctx.speichern();ctx.fehler();b.disabled=true;b.classList.add("falsch");el.querySelector("#gge").textContent=ANTW[k][2]}})};
  zeichne();
  ctx.pruefer=()=>{if(d.wahl!=null){if(!ctx.geloest)ctx.geschafft(tfStrafe(punkte,d.f*4));return true}meldung(el,false,d.sperre?"Entscheide: Was machst du jetzt?":"Erstell Bilder, bis etwas passiert.");return false};
  ctx.loesung=()=>{d.n=3;d.sperre=1;d.wahl=0;ctx.speichern();zeichne();if(!ctx.geloest)ctx.geschafft(punkte)};
}}}

/* Ergebnis-Bilder fürs KI-Studio: je mehr gute Prompt-Bausteine, desto genauer (0 = Einheitsbrei) */
function kiPlakat(g){const T=["Plakat","Schulkiosk","Schulkiosk: Brezel 1 €"];const t=T[Math.min(g,2)];
  return`<div class="ki-plakat g${g}"><b>${t}</b>${g>=2?`<div class="kip-dinge"><span class="kip-brezel"><svg viewBox="0 0 64 52"><path d="M32 44C18 44 6 36 6 22 6 11 14 6 21 6c9 0 13 9 11 18-2 8-10 12-10 12M32 44c14 0 26-8 26-22C58 11 50 6 43 6c-9 0-13 9-11 18 2 8 10 12 10 12M22 36c4 4 16 4 20 0" fill="none" stroke="#a85a22" stroke-width="7" stroke-linecap="round"/><g fill="#fff"><circle cx="14" cy="18" r="1.4"/><circle cx="48" cy="16" r="1.4"/><circle cx="30" cy="40" r="1.4"/><circle cx="40" cy="28" r="1.4"/></g></svg></span><span class="kip-apfel"></span></div>`:g>=1?`<div class="kip-dinge"><span class="kip-blob"></span></div>`:`<div class="kip-dinge"><span class="kip-blob grau"></span></div>`}${g>=3?`<small>Große Pause · Erdgeschoss</small>`:""}</div>`}
function kiLied(g){const z=[["La la la, ein Lied, la la"],["Happy Birthday, liebe Oma,","heut ist dein Tag!"],["Siebzig Kerzen, Oma Gül,","du bist die Beste, das ist klar!","Wir tanzen in der Küche,","und der Kuchen schmeckt wie immer wunderbar."]][Math.min(g,2)];
  return`<div class="ki-lied g${g}"><span class="kli-wellen"><i></i><i></i><i></i><i></i><i></i></span><b>${g>=2?"Siebzig Kerzen (Pop, fröhlich)":g>=1?"Geburtstagslied":"Lied"}</b>${z.map(x=>`<p>${esc(x)}</p>`).join("")}</div>`}
