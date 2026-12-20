/* ===== KI-Führerschein, Teil 2 (gebaut 20.12.2026): Spiele für Station 24 „Was ist eigentlich KI?“ und 25 „Wie lernt eine KI?“ =====
   Alle Bilder selbst gezeichnet (keine Emojis). Klassen-Präfixe: ksa- (Safari), kwo- (Wort-Orakel), kbm- (Baum), ktr- (Training), ksn- (Schnee-Falle), kiw- (Wisch), kmo (Monster). */

/* ---------- Gezeichnete Monster: m={k:Farbe,f:Flügel,h:Hörner,z:spitze Zähne,e:nur ein Auge,p:Punkte} ---------- */
const kiMonster=(m,cls="")=>{const S=`stroke="#1f2340" stroke-width="2.2"`;
  return`<svg class="kmo ${cls}" viewBox="0 0 64 64" aria-hidden="true">
  ${m.f?`<path d="M14 32C1 22 0 42 13 42z" fill="#fff" ${S} stroke-linejoin="round"/><path d="M50 32c13-10 14 10 1 10z" fill="#fff" ${S} stroke-linejoin="round"/>`:""}
  ${m.h?`<path d="M21 21l-4-13 10 9z" fill="#ffd23f" ${S} stroke-linejoin="round"/><path d="M43 21l4-13-10 9z" fill="#ffd23f" ${S} stroke-linejoin="round"/>`:""}
  <path d="M12 41c0-16 9-25 20-25s20 9 20 25c0 9-8 14-20 14s-20-5-20-14z" fill="${m.k}" ${S}/>
  ${m.p?`<circle cx="19" cy="44" r="2.6" fill="#fff" opacity=".75"/><circle cx="45" cy="42" r="3" fill="#fff" opacity=".75"/><circle cx="40" cy="50" r="2" fill="#fff" opacity=".75"/>`:""}
  <path d="M22 55l-2 5M42 55l2 5" stroke="#1f2340" stroke-width="2.6" stroke-linecap="round"/>
  ${m.e?`<circle cx="32" cy="32" r="7.5" fill="#fff" ${S}/><circle cx="33" cy="33" r="3.4" fill="#1f2340"/>`
    :`<circle cx="25" cy="32" r="5" fill="#fff" ${S}/><circle cx="39" cy="32" r="5" fill="#fff" ${S}/><circle cx="26" cy="33" r="2.3" fill="#1f2340"/><circle cx="40" cy="33" r="2.3" fill="#1f2340"/>`}
  ${m.z?`<path d="M23 43h18" stroke="#1f2340" stroke-width="2.2" stroke-linecap="round"/><path d="M25 43l2.5 5 2.5-5 2.5 5 2.5-5 2.5 5 2.5-5" fill="#fff" stroke="#1f2340" stroke-width="1.8" stroke-linejoin="round"/>`
    :`<path d="M26 43c4 3.5 8 3.5 12 0" fill="none" stroke="#1f2340" stroke-width="2.2" stroke-linecap="round"/>`}
  </svg>`};
const KI_MERKMAL={f:"Flügel",h:"Hörner",z:"spitze Zähne",e:"nur ein Auge",p:"Punkte"};

/* ---------- 1. KI-Safari: Auf dem Handy die Apps finden, in denen KI steckt ---------- */
const KSA_ICO={
  gesicht:`<svg viewBox="0 0 32 32"><path d="M5 11V7a2 2 0 0 1 2-2h4M21 5h4a2 2 0 0 1 2 2v4M27 21v4a2 2 0 0 1-2 2h-4M11 27H7a2 2 0 0 1-2-2v-4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="12.5" cy="13.5" r="1.6" fill="#fff"/><circle cx="19.5" cy="13.5" r="1.6" fill="#fff"/><path d="M12 20c2.4 2 5.6 2 8 0" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  rechner:`<svg viewBox="0 0 32 32"><rect x="7" y="4" width="18" height="24" rx="3" fill="#fff"/><rect x="10" y="7" width="12" height="5" rx="1" fill="#1f2340"/><g fill="#1f2340"><rect x="10" y="15" width="3" height="3" rx=".8"/><rect x="14.5" y="15" width="3" height="3" rx=".8"/><rect x="19" y="15" width="3" height="3" rx=".8"/><rect x="10" y="20" width="3" height="3" rx=".8"/><rect x="14.5" y="20" width="3" height="3" rx=".8"/></g><rect x="19" y="20" width="3" height="5" rx=".8" fill="#f2643b"/></svg>`,
  wecker:`<svg viewBox="0 0 32 32"><circle cx="16" cy="17" r="10" fill="#fff"/><path d="M16 11v6l4 3" fill="none" stroke="#1f2340" stroke-width="2.2" stroke-linecap="round"/><path d="M5 8l4-3M27 8l-4-3" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  video:`<svg viewBox="0 0 32 32"><rect x="4" y="7" width="24" height="18" rx="5" fill="#fff"/><path d="M13 11.5v9l8-4.5z" fill="#e0457b"/></svg>`,
  fotos:`<svg viewBox="0 0 32 32"><rect x="4" y="7" width="24" height="18" rx="3" fill="#fff"/><circle cx="11" cy="13" r="2.4" fill="#ffd23f"/><path d="M5 24l7-7 4 4 4-5 7 8z" fill="#19b48f"/></svg>`,
  lampe:`<svg viewBox="0 0 32 32"><path d="M11 4h10v6l-3 5v12h-4V15l-3-5z" fill="#fff"/><circle cx="16" cy="19" r="1.6" fill="#1f2340"/></svg>`,
  uebersetzer:`<svg viewBox="0 0 32 32"><rect x="3" y="5" width="16" height="13" rx="3" fill="#fff"/><path d="M7 14l3-6 3 6M8.2 12h3.6" fill="none" stroke="#1f2340" stroke-width="1.8" stroke-linecap="round"/><rect x="13" y="14" width="16" height="13" rx="3" fill="#ffd23f" stroke="#fff" stroke-width="1.5"/><path d="M17 18h8M21 18v1.5c0 3-2 5-4 5.5M19.5 21c1 2 3 3.5 5 4" fill="none" stroke="#1f2340" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  tastatur:`<svg viewBox="0 0 32 32"><rect x="3" y="9" width="26" height="15" rx="3" fill="#fff"/><g fill="#1f2340"><rect x="6" y="12" width="3" height="3" rx=".7"/><rect x="10.5" y="12" width="3" height="3" rx=".7"/><rect x="15" y="12" width="3" height="3" rx=".7"/><rect x="19.5" y="12" width="3" height="3" rx=".7"/><rect x="24" y="12" width="2.5" height="3" rx=".7"/><rect x="9" y="18" width="14" height="3" rx="1"/></g></svg>`,
  stoppuhr:`<svg viewBox="0 0 32 32"><circle cx="16" cy="18" r="10" fill="#fff"/><path d="M13 4h6M16 4v4M16 18l4-5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M16 18l4-5" stroke="#1f2340" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  mail:`<svg viewBox="0 0 32 32"><rect x="4" y="8" width="24" height="17" rx="3" fill="#fff"/><path d="M5 10l11 8 11-8" fill="none" stroke="#1f2340" stroke-width="2" stroke-linejoin="round"/></svg>`};
const KSA_APPS=[
  ["Entsperren","gesicht","#2f6fd6",true,"Das Handy hat aus vielen Fotos <b>gelernt</b>, wie dein Gesicht aussieht, auch mit Mütze."],
  ["Rechner","rechner","#6b6f88",false,"Der Rechner folgt festen Regeln: 2 + 2 ist immer 4. Dafür braucht es keine KI."],
  ["Wecker","wecker","#e8a21a",false,"Der Wecker klingelt um 7:00, weil du es eingestellt hast. Eine feste Regel, keine KI."],
  ["Videos","video","#e0457b",true,"Die App hat gelernt, was du lange anschaust, und <b>rät</b>, welches Video dich als Nächstes fesselt."],
  ["Fotos","fotos","#19b48f",true,"Tipp „Hund“ ein und die App findet alle Hundefotos. Sie hat gelernt, wie Hunde aussehen."],
  ["Lampe","lampe","#1f2340",false,"Knopf an, Licht an. Ein ganz normales Programm."],
  ["Übersetzer","uebersetzer","#7a5af5",true,"Die KI hat Millionen Texte in vielen Sprachen gelesen und daraus gelernt."],
  ["Tastatur","tastatur","#3aa7d8",true,"Die Wort-Vorschläge über der Tastatur raten, welches Wort du als Nächstes tippst."],
  ["Stoppuhr","stoppuhr","#f2643b",false,"Die Stoppuhr zählt einfach die Zeit. Keine KI nötig."],
  ["Mail","mail","#0f7a5f",true,"Der Spam-Filter hat an Millionen Mails gelernt, wie Werbung und Betrug aussehen."]];
function kiSafari({titel,punkte=10,merke,auftrag,art="KI-Safari"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.sa||(ctx.daten.sa={});d.ok=d.ok||[];d.f=d.f||0;const ziel=KSA_APPS.filter(a=>a[3]).length;const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));
  const fertig=()=>d.ok.length>=ziel;
  el.innerHTML=laptop(`<div class="kb-feld ksa"><div class="ksa-handy"><div class="ksa-kerbe"></div><div class="ksa-uhr">07:42</div>
      <div class="ksa-apps">${KSA_APPS.map((a,k)=>`<button class="ksa-app${d.ok.includes(k)?" ki":""}" data-k="${k}"><span class="ksa-ico" style="--af:${a[2]}">${KSA_ICO[a[1]]}<i class="ksa-marke">KI</i></span><b>${a[0]}</b></button>`).join("")}</div></div>
    <div class="ksa-seite"><div class="ksa-zahl"><small>KI gefunden</small><b id="ksaz">${d.ok.length}</b><span>von ${ziel}</span></div><div class="ksa-erkl" id="ksae"><p>Tipp die Apps an, in denen KI steckt. Nicht jede App ist KI!</p></div></div></div>`,{leiste:"KI-Safari · Handy",fort:[d.ok.length,ziel]});
  const fx=lpFx(el),erkl=el.querySelector("#ksae");
  const sag=(a,ja)=>{erkl.innerHTML=`<p class="ksa-tt ${ja?"ja":"nein"}"><span style="--af:${a[2]}">${KSA_ICO[a[1]]}</span><b>${a[0]}: ${ja?"Hier steckt KI":"Keine KI"}</b></p><p>${a[4]}</p>`;erkl.classList.remove("neu");void erkl.offsetWidth;erkl.classList.add("neu")};
  el.querySelectorAll(".ksa-app").forEach(b=>b.onclick=()=>{if(fertig())return;const k=+b.dataset.k,a=KSA_APPS[k];
    if(a[3]){sag(a,true);if(d.ok.includes(k))return;d.ok.push(k);ctx.speichern();b.classList.add("ki");fx.popAn(b,lpZuf(["Erwischt!","KI entdeckt!","Gefunden!"]),"#0f7a5f");
      el.querySelector("#ksaz").textContent=d.ok.length;const dt=el.querySelector(".lp-dots");if(dt)dt.outerHTML=lpDots(d.ok.length,ziel);
      if(fertig())tims.push(setTimeout(()=>{lpSchrei(el,"ALLE KIs GEFUNDEN!","KI steckt schon längst in deinem Handy","#19b48f",true);ctx.geschafft(tfStrafe(punkte,d.f))},1600))}
    else{d.f++;ctx.speichern();ctx.fehler();sag(a,false);b.classList.remove("nein");void b.offsetWidth;b.classList.add("nein");fx.popAn(b,"Keine KI","#c23b2e")}});
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Finde zuerst alle Apps mit KI.");return false};
  ctx.loesung=()=>{d.ok=KSA_APPS.map((a,k)=>a[3]?k:-1).filter(k=>k>=0);ctx.speichern();if(!ctx.geloest)ctx.geschafft(punkte)};
}}}

/* ---------- 2. Wort-Orakel: Welches Wort rät die Text-KI als Nächstes? ----------
   runden:[{start:"Ich putze mir die",wahl:[["Zähne",81],["Schuhe",9],…],egal:false,boah:"Text nach dem Aufdecken"}]
   egal:true = es gibt kein Richtig (die KI weiß es nicht und rät trotzdem). */
function wortOrakel({titel,punkte=10,merke,auftrag,runden:R_,art="Wort-Orakel"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const runden=R_.length>4?weniger(R_,.8,4):R_;const d=ctx.daten.wo||(ctx.daten.wo={});d.r=d.r||0;d.f=d.f||0;let warte=false;const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));
  const fertig=()=>d.r>=runden.length;
  const zeichne=(auf=null)=>{const r=runden[Math.min(d.r,runden.length-1)];if(!d.mix||d.mix.r!==d.r){d.mix={r:d.r,o:lpMisch(r.wahl.map((_,k)=>k))};ctx.speichern()}
    const top=r.wahl.reduce((a,w,k)=>w[1]>r.wahl[a][1]?k:a,0);
    el.innerHTML=laptop(`<div class="kb-feld kwo"><div class="kwo-chat"><span class="kwo-av">${KI_BOT}</span><div class="kwo-satz"><small>Die Text-KI schreibt …</small><p>${esc(r.start)} <span class="kwo-wort${auf!=null?" da":""}" id="kwow">${auf!=null?esc(r.wahl[top][0]):""}</span><i class="kwo-cursor"></i></p></div></div>
      <p class="kwo-frage">${auf!=null?(r.egal?"Die KI weiß es nicht. Sie rät trotzdem.":"So sicher war sich die KI:"):"Welches Wort rät die KI als Nächstes? Tipp es an!"}</p>
      <div class="kwo-woerter">${d.mix.o.map(k=>{const w=r.wahl[k];return`<button class="kwo-w${auf===k?" gewaehlt":""}${auf!=null&&k===top?" top":""}" data-k="${k}" ${auf!=null?"disabled":""}><b>${esc(w[0])}</b><span class="kwo-balken"><i style="--p:${auf!=null?w[1]:0}%"></i></span><em>${auf!=null?w[1]+" %":""}</em></button>`}).join("")}</div>
      ${auf!=null&&r.boah?`<div class="kwo-boah">${r.boah}</div>`:""}</div>`,{leiste:"Text-KI · Wort für Wort",fort:[Math.min(d.r,runden.length),runden.length]});
    if(fertig()&&auf==null){tfFertig(el,"Du denkst schon wie eine Text-KI!");return}
    if(auf!=null)return;
    el.querySelectorAll(".kwo-w").forEach(b=>b.onclick=()=>{if(warte)return;warte=true;const k=+b.dataset.k,ok=r.egal||k===top;
      zeichne(k);const fx=lpFx(el),w=el.querySelector(`.kwo-w[data-k="${k}"]`);
      if(ok)fx.popAn(w,r.egal?"Geraten!":lpZuf(["Wie die KI!","Genau!","Treffer!"]),"#0f7a5f");else{d.f++;ctx.fehler();fx.popAn(w,"Die KI nimmt was anderes","#c23b2e")}
      d.r++;ctx.speichern();
      tims.push(setTimeout(()=>{warte=false;if(fertig()){zeichne();lpSchrei(el,"ORAKEL GEKNACKT!","Text-KIs raten Wort für Wort","#19b48f",true);ctx.geschafft(tfStrafe(punkte,d.f))}else zeichne()},r.boah?5200:2600))});
  };
  zeichne();
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Rate zuerst alle Wörter.");return false};
  ctx.loesung=()=>{d.r=runden.length;ctx.speichern();zeichne();if(!ctx.geloest)ctx.geschafft(punkte)};
}}}

/* ---------- 3. Entscheidungsbaum (laptop): Monster rutschen durch den Baum ins richtige Gehege ----------
   baum:{t:"Frage?",f:"merkmal",ja:{…},nein:{…}} · Blatt:{blatt:"Name",farbe}. Ja = links, Nein = rechts. */
const kbmPos=p=>{let x=50,w=50;for(const c of p){w/=2;x+=c==="j"?-w:w}return[x,22+p.length*31]};
const kbmAlle=b=>{const o=[];const geh=(k,p)=>{o.push({p,k});if(!k.blatt){geh(k.ja,p+"j");geh(k.nein,p+"n")}};geh(b,"");return o};
const kbmBaumHTML=(baum,{aktiv=null,drin={},dinge=[],slot=null,gut={}})=>{const K=kbmAlle(baum);
  const linien=K.filter(x=>x.p).map(x=>{const [x1,y1]=kbmPos(x.p.slice(0,-1)),[x2,y2]=kbmPos(x.p);return`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${aktiv!=null&&aktiv.startsWith(x.p)?"weg":""}"/>`}).join("");
  const schild=K.filter(x=>x.p).map(x=>{const [x1,y1]=kbmPos(x.p.slice(0,-1)),[x2,y2]=kbmPos(x.p);return`<span class="kbm-jn-s ${x.p.slice(-1)==="j"?"ja":"nein"}" style="left:${(x1+x2)/2}%;top:${(y1+y2)/2}%">${x.p.slice(-1)==="j"?"ja":"nein"}</span>`}).join("");
  return`<svg class="kbm-linien" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${linien}</svg>${schild}
    ${K.map(({p,k})=>{const [x,y]=kbmPos(p);
      if(k.blatt)return`<div class="kbm-k blatt${gut[p]===1?" gut":gut[p]>1?" voll":""}" data-p="${p}" style="left:${x}%;top:${y}%;--bf:${k.farbe||"#19b48f"}"><b>${k.blatt}</b><span class="kbm-drin">${(drin[p]||[]).map(i=>dinge[i].mini||kiMonster(dinge[i].m,"mini")).join("")}</span></div>`;
      return k.slot?`<button class="kbm-k frage slot${slot===k.slot?" an":""}${k.leer?" leer":""}" data-slot="${k.slot}" style="left:${x}%;top:${y}%">${k.t}</button>`
        :`<div class="kbm-k frage${aktiv===p?" jetzt":""}" data-p="${p}" style="left:${x}%;top:${y}%">${k.t}</div>`}).join("")}`};
const kbmHat=(m,f)=>!!m[f];
function entscheidBaum({titel,punkte=15,merke,auftrag,baum,dinge:D_,leiste="Zoo-Roboter · Entscheidungsbaum",fertigText="Alle Monster sind im richtigen Gehege!",art="Entscheidungsbaum"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const dinge=D_.length>5?weniger(D_,.75,5):D_;const d=ctx.daten.eb||(ctx.daten.eb={});d.i=d.i||0;d.p=d.p||"";d.f=d.f||0;d.drin=d.drin||{};
  const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));let warte=false;
  const knoten=p=>[...p].reduce((k,c)=>c==="j"?k.ja:k.nein,baum);const fertig=()=>d.i>=dinge.length;
  const zeichne=()=>{const ding=dinge[d.i],k=fertig()?null:knoten(d.p),[tx,ty]=kbmPos(d.p);
    el.innerHTML=laptop(`<div class="kb-feld kbm"><div class="kbm-flaeche">${kbmBaumHTML(baum,{aktiv:fertig()?null:d.p,drin:d.drin,dinge})}
      ${fertig()?"":`<span class="kbm-token${ding.bild?" bild":""}" id="kbt" style="left:${tx}%;top:${ty}%">${ding.mini||kiMonster(ding.m)}</span>`}</div>
      <div class="kbm-unten">${fertig()?`<b class="kbm-fertig">${fertigText}</b>`
        :`<span class="kbm-gross${ding.bild?" bild":""}">${ding.bild||kiMonster(ding.m)}</span><div class="kbm-frage"><small>${ding.bild?"Nachricht":"Monster"} ${d.i+1} von ${dinge.length}${ding.bild?"":": "+esc(ding.name)}</small><b>${k.t}</b></div><button class="kbm-knopf ja" data-a="j">Ja</button><button class="kbm-knopf nein" data-a="n">Nein</button>`}</div></div>`,
      {leiste,fort:[Math.min(d.i,dinge.length),dinge.length]});
    if(fertig()){tfFertig(el,fertigText);return}
    const fx=lpFx(el);
    el.querySelectorAll(".kbm-knopf").forEach(b=>b.onclick=()=>{if(warte)return;const a=b.dataset.a,ja=kbmHat(ding.m,k.f);
      if((a==="j")!==ja){d.f++;ctx.speichern();ctx.fehler();b.classList.remove("nein-w");void b.offsetWidth;b.classList.add("nein-w");
        agentSag(ding.warum?.[k.f]||`Schau genau hin: ${k.t} Vergleich mit dem großen Bild.`,"oops");return}
      warte=true;d.p+=a;const [x,y]=kbmPos(d.p),t=el.querySelector("#kbt");t.style.left=x+"%";t.style.top=y+"%";
      el.querySelectorAll(".kbm-k.jetzt").forEach(n=>n.classList.remove("jetzt"));
      const nk=knoten(d.p);
      tims.push(setTimeout(()=>{if(nk.blatt){(d.drin[d.p]=d.drin[d.p]||[]).push(d.i);fx.popAn(el.querySelector(`.kbm-k.blatt[data-p="${d.p}"]`),lpZuf(["Im Gehege!","Passt!","Richtig sortiert!"]),"#0f7a5f");
          d.i++;d.p="";ctx.speichern();tims.push(setTimeout(()=>{warte=false;zeichne();if(fertig()){lpSchrei(el,"ALLES SORTIERT!","Der Baum hat jedes Mal richtig entschieden","#19b48f",true);ctx.geschafft(tfStrafe(punkte,d.f))}},900))}
        else{ctx.speichern();warte=false;zeichne()}},650))});
  };
  zeichne();
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Bring zuerst alle Monster durch den Baum.");return false};
  ctx.loesung=()=>{d.drin={};dinge.forEach((x,i)=>{let p="",k=baum;while(!k.blatt){const j=kbmHat(x.m,k.f);p+=j?"j":"n";k=j?k.ja:k.nein}(d.drin[p]=d.drin[p]||[]).push(i)});d.i=dinge.length;d.p="";ctx.speichern();zeichne();if(!ctx.geloest)ctx.geschafft(punkte)};
}}}
/* Baum selbst bauen: drei Fragefelder (oben, ja-Seite, nein-Seite), am Ende soll jedes Gehege genau ein Monster haben. */
function baumWerkstatt({titel,punkte=20,merke,auftrag,fragen,dinge,art="Baum bauen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.bw||(ctx.daten.bw={});d.w=d.w??null;d.j=d.j??null;d.n=d.n??null;d.f=d.f||0;let wahl=d.w==null?"w":d.j==null?"j":d.n==null?"n":"w",laeuft=false;
  const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));
  const leer=s=>d[s]==null;const ft=s=>leer(s)?"Frage wählen":fragen[d[s]].t;
  const baum=()=>{const L=n=>({blatt:"Gehege "+n,farbe:["#2f6fd6","#19b48f","#e8a21a","#e0457b"][n-1]});
    return{t:ft("w"),slot:"w",leer:leer("w"),f:leer("w")?null:fragen[d.w].f,ja:{t:ft("j"),slot:"j",leer:leer("j"),f:leer("j")?null:fragen[d.j].f,ja:L(1),nein:L(2)},nein:{t:ft("n"),slot:"n",leer:leer("n"),f:leer("n")?null:fragen[d.n].f,ja:L(3),nein:L(4)}}};
  const weg=m=>{const b=baum();let p="",k=b;while(!k.blatt){const j=kbmHat(m,k.f);p+=j?"j":"n";k=j?k.ja:k.nein}return p};
  const verteilung=()=>{const v={};dinge.forEach((x,i)=>(v[weg(x.m)]=v[weg(x.m)]||[]).push(i));return v};
  const gutVon=v=>Object.fromEntries(["jj","jn","nj","nn"].map(p=>[p,(v[p]||[]).length]));
  const ok=()=>{if(leer("w")||leer("j")||leer("n"))return false;const g=gutVon(verteilung());return Object.values(g).every(n=>n===1)};
  const zeichne=(drin={},gut={})=>{
    el.innerHTML=laptop(`<div class="kb-feld kbm bauen"><div class="kbm-oben"><small>Jedes Monster soll in ein eigenes Gehege:</small>${dinge.map(x=>`<span class="kbm-gast" title="${esc(x.name)}">${kiMonster(x.m)}</span>`).join("")}</div>
      <div class="kbm-flaeche">${kbmBaumHTML(baum(),{drin,dinge,slot:laeuft?null:wahl,gut})}</div>
      <div class="kbm-unten bauen"><div class="kbm-karten">${fragen.map((f,i)=>`<button class="kbm-karte${[d.w,d.j,d.n].includes(i)?" benutzt":""}" data-fr="${i}" ${laeuft?"disabled":""}>${f.t}</button>`).join("")}</div>
        <button class="btn kbm-test" id="kbmt" ${laeuft||leer("w")||leer("j")||leer("n")?"disabled":""}>Testen</button></div></div>`,{leiste:"Baum-Werkstatt"});
    if(laeuft)return;
    el.querySelectorAll("[data-slot]").forEach(x=>x.onclick=()=>{wahl=x.dataset.slot;zeichne()});
    el.querySelectorAll("[data-fr]").forEach(x=>x.onclick=()=>{d[wahl]=+x.dataset.fr;wahl=leer("w")?"w":leer("j")?"j":leer("n")?"n":wahl==="w"?"j":wahl==="j"?"n":"w";ctx.speichern();zeichne()});
    el.querySelector("#kbmt").onclick=testen};
  function testen(){if(laeuft)return;laeuft=true;zeichne();const fl=el.querySelector(".kbm-flaeche"),fx=lpFx(el),v=verteilung();
    dinge.forEach((x,i)=>{const t=document.createElement("span");t.className="kbm-token klein";t.innerHTML=kiMonster(x.m);const [x0,y0]=kbmPos("");t.style.left=x0+"%";t.style.top=y0+"%";t.style.opacity="0";fl.append(t);
      const p=weg(x.m);for(let s=0;s<=p.length;s++)tims.push(setTimeout(()=>{const [a,b]=kbmPos(p.slice(0,s));t.style.opacity="1";t.style.left=(a+(s===p.length?(i%2?3:-3):0))+"%";t.style.top=b+"%"},250+i*300+s*550))});
    tims.push(setTimeout(()=>{laeuft=false;const drin={};Object.entries(v).forEach(([p,l])=>drin[p]=l);const g=gutVon(v);zeichne(drin,g);
      if(ok()){d.fertig=true;ctx.speichern();lpSchrei(el,"BAUM FUNKTIONIERT!","Jedes Monster hat sein eigenes Gehege","#19b48f",true);ctx.geschafft(tfStrafe(punkte,d.f*2))}
      else{d.f++;ctx.speichern();ctx.fehler();const voll=Object.entries(g).find(([,n])=>n>1);
        agentSag(voll?`Im ${baum()[voll[0][0]==="j"?"ja":"nein"][voll[0][1]==="j"?"ja":"nein"].blatt} sind ${voll[1]} Monster. Für deinen Baum sehen sie gleich aus. Welche Frage trennt sie?`:"Noch nicht ganz. Tausch eine Frage aus.","oops")}},250+dinge.length*300+3*550+400))}
  zeichne();
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(d.fertig){ctx.geschafft(tfStrafe(punkte,d.f*2));return true}meldung(el,false,leer("w")||leer("j")||leer("n")?"Setz zuerst in alle drei Felder eine Frage.":"Tipp auf „Testen“.");return false};
  ctx.loesung=()=>{for(let w=0;w<fragen.length;w++)for(let j=0;j<fragen.length;j++)for(let n=0;n<fragen.length;n++){d.w=w;d.j=j;d.n=n;if(ok()){d.fertig=true;ctx.speichern();zeichne(verteilung(),gutVon(verteilung()));if(!ctx.geloest)ctx.geschafft(punkte);return}}};
}}}

/* ---------- 4. KI trainieren: Trainings-Karten beschriften, die KI lernt daraus (nächster Nachbar) ----------
   klassen:[[id,Name,Farbe],…] · beispiele:[{m,ist,start}] (start = falsche Beschriftung am Anfang) · tests:[{m,ist}] */
function kiTraining({titel,punkte=15,merke,auftrag,klassen,beispiele,tests,regel="",art="KI trainieren"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.tr||(ctx.daten.tr={});if(!d.lab){d.lab=beispiele.map(b=>b.start||b.ist);ctx.speichern()}d.f=d.f||0;
  const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));let laeuft=false;
  const KEYS=Object.keys(KI_MERKMAL),abst=(a,b)=>KEYS.reduce((s,k)=>s+(!!a[k]!==!!b[k]?1:0),0);
  const rate=t=>{let bd=1e9;beispiele.forEach(b=>bd=Math.min(bd,abst(t.m,b.m)));const nah=beispiele.map((b,i)=>i).filter(i=>abst(t.m,beispiele[i].m)===bd);
    const z={};nah.forEach(i=>z[d.lab[i]]=(z[d.lab[i]]||0)+1);const lab=Object.keys(z).sort((a,b)=>z[b]-z[a])[0];return{lab,i:nah.find(i=>d.lab[i]===lab)}};
  const kl=id=>klassen.find(k=>k[0]===id);
  const zeichne=(test=false)=>{
    el.innerHTML=laptop(`<div class="kb-feld ktr"><div class="ktr-links"><p class="ktr-k"><b>Trainings-Karten</b><small>Tipp eine Karte an, um die Beschriftung zu ändern</small></p>
        <div class="ktr-bsp">${beispiele.map((b,i)=>{const k=kl(d.lab[i]);return`<button class="ktr-karte" data-b="${i}" style="--kf:${k[2]}" ${laeuft?"disabled":""}>${kiMonster(b.m)}<span class="ktr-lab">${k[1]}</span></button>`}).join("")}</div>
        ${regel?`<p class="ktr-regel">${regel}</p>`:""}</div>
      <div class="ktr-rechts"><p class="ktr-k"><b>Test: neue Monster</b><small>Die KI hat sie noch nie gesehen</small></p>
        <div class="ktr-tests">${tests.map((t,j)=>{const r=test?rate(t):null,ok=r&&r.lab===t.ist,k=r&&kl(r.lab);
          return`<div class="ktr-test${test?(ok?" ok":" no"):""}" style="--v:${j*380}ms${k?";--kf:"+k[2]:""}">${kiMonster(t.m)}<span class="ktr-sagt">${test?`KI sagt: <b>${k[1]}</b>`:"KI sagt: ?"}</span>${test?`<span class="ktr-weil">ähnlich wie ${kiMonster(beispiele[r.i].m,"mini")}</span><i class="ktr-mark">${ok?I7_ICONS.haken:`<svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15" stroke="#c23b2e" stroke-width="3" stroke-linecap="round"/></svg>`}</i>`:""}</div>`}).join("")}</div>
        <button class="btn ktr-los" id="ktrl" ${laeuft?"disabled":""}>KI trainieren und testen</button></div>
      ${laeuft?`<div class="ktr-lernt"><span>${KI_BOT}</span><b>KI lernt aus ${beispiele.length} Beispielen …</b><i class="ktr-bar"><i></i></i></div>`:""}</div>`,{leiste:"KI-Trainings-Labor"});
    if(laeuft)return;
    el.querySelectorAll("[data-b]").forEach(x=>x.onclick=()=>{const i=+x.dataset.b,k=klassen.findIndex(c=>c[0]===d.lab[i]);d.lab[i]=klassen[(k+1)%klassen.length][0];ctx.speichern();zeichne();
      const n=el.querySelector(`[data-b="${i}"]`);n.classList.add("dreht")});
    el.querySelector("#ktrl").onclick=()=>{laeuft=true;zeichne();tims.push(setTimeout(()=>{laeuft=false;zeichne(true);const falsch=tests.filter(t=>rate(t).lab!==t.ist).length;
      tims.push(setTimeout(()=>{if(!falsch){d.ok=true;ctx.speichern();lpSchrei(el,"KI GUT TRAINIERT!","Gute Beispiele, gute KI","#19b48f",true);ctx.geschafft(tfStrafe(punkte,d.f*3))}
        else{d.f++;ctx.speichern();ctx.fehler();agentSag(`Die KI irrt sich ${falsch}-mal. Sie hat nur von den Karten gelernt. Ist eine Karte falsch beschriftet?`,"oops")}},tests.length*380+500))},1500))}};
  zeichne();
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(d.ok){ctx.geschafft(tfStrafe(punkte,d.f*3));return true}meldung(el,false,"Trainier die KI, bis sie alle Test-Monster richtig erkennt.");return false};
  ctx.loesung=()=>{d.lab=beispiele.map(b=>b.ist);d.ok=true;ctx.speichern();zeichne(true);if(!ctx.geloest)ctx.geschafft(punkte)};
}}}

/* ---------- 5. Schnee-Falle: Die KI lernt „Wolf = Schnee“ (echtes Forschungs-Beispiel) und wird repariert ---------- */
const ksnFoto=(tier,grund,cls="")=>{const schnee=grund==="schnee",wolf=tier==="wolf";
  return`<svg class="ksn-foto ${cls}" viewBox="0 0 100 70" aria-hidden="true">
  <rect width="100" height="70" fill="${schnee?"#dbe9f6":"#bfe6ff"}"/>${schnee?"":`<circle cx="84" cy="14" r="7" fill="#ffd23f"/>`}
  <path d="M0 50c20-6 40-6 60-2s30 2 40-2v24H0z" fill="${schnee?"#fff":"#6cc36a"}"/>
  ${schnee?`<g fill="#fff"><circle cx="12" cy="12" r="1.6"/><circle cx="30" cy="22" r="1.3"/><circle cx="52" cy="9" r="1.5"/><circle cx="70" cy="25" r="1.2"/><circle cx="88" cy="12" r="1.6"/><circle cx="20" cy="34" r="1.2"/></g>`:`<path d="M8 56l2-6 2 6M80 58l2-6 2 6M44 60l2-5 2 5" stroke="#3f8f3d" stroke-width="1.6" fill="none"/>`}
  <g transform="translate(26 22)" stroke="#1f2340" stroke-width="1.8" stroke-linejoin="round">
    ${wolf?`<path d="M4 18c-8-4-10-12-6-16 2 6 6 8 10 9z" fill="#8a8f9c"/>`:`<path d="M5 17c-6-2-8-8-6-11 2 4 4 6 8 7z" fill="#b9773e"/>`}
    <path d="M6 14c6-4 24-4 30 0l2 12H6z" fill="${wolf?"#8a8f9c":"#b9773e"}"/>
    <path d="M9 26v8M15 26v8M29 26v8M35 26v8" stroke-width="3" stroke-linecap="round"/>
    <path d="M32 14c0-8 4-12 10-12s10 5 9 10c-1 3-4 4-8 4z" fill="${wolf?"#8a8f9c":"#b9773e"}"/>
    ${wolf?`<path d="M36 4l1-8 5 6z" fill="#8a8f9c"/><path d="M44 3l3-7 3 7z" fill="#8a8f9c"/><path d="M45 13l7-1" stroke-width="1.5"/>`:`<path d="M37 4c-4 2-5 8-3 11l4-3z" fill="#7a4b20"/><path d="M48 12c1 3 0 5-2 5" fill="#e0457b"/>`}
    <circle cx="44" cy="7" r="1.4" fill="#1f2340" stroke="none"/><circle cx="51" cy="10" r="1.6" fill="#1f2340" stroke="none"/></g></svg>`};
function schneeFalle({titel,punkte=15,merke,auftrag,art="KI-Falle"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.sn||(ctx.daten.sn={});d.s=d.s||0;d.f=d.f||0;d.neu=d.neu||[];const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));let warte=false;
  const ALBUM=[["wolf","schnee"],["hund","gras"],["wolf","schnee"],["hund","gras"],["wolf","schnee"],["hund","gras"]];
  const NEU=[["hund","schnee",true],["wolf","schnee",false],["wolf","gras",true],["hund","gras",false]];
  const ANTW=[["Sie hat auf den Schnee geachtet, nicht auf das Tier.",true],["Der Hund sieht wirklich aus wie ein Wolf.",false],["Die KI ist kaputt und muss neu gekauft werden.",false]];
  const album=()=>[...ALBUM,...d.neu.map(k=>NEU[k])];
  const zeichne=()=>{const s=d.s;
    const links=`<div class="ksn-album"><p class="ktr-k"><b>Trainings-Fotos</b><small>${album().length} Fotos</small></p><div class="ksn-fotos">${album().map(([t,g],i)=>`<figure class="${i>=ALBUM.length?"neu":""}">${ksnFoto(t,g)}<figcaption>${t==="wolf"?"Wolf":"Hund"}</figcaption></figure>`).join("")}</div></div>`;
    let rechts="";
    if(s===0)rechts=`<div class="ksn-mitte"><p>Die KI lernt aus diesen Fotos, Wölfe und Hunde zu unterscheiden.</p><button class="btn" id="ksnt">KI trainieren</button></div>`;
    else if(s===1)rechts=`<div class="ksn-mitte"><p>Fertig trainiert! Jetzt ein neues Foto:</p>${ksnFoto("hund","schnee","gross")}<button class="btn" id="ksnf">Was ist das, KI?</button></div>`;
    else if(s===2)rechts=`<div class="ksn-mitte"><div class="ksn-zeile">${ksnFoto("hund","schnee","gross")}<div class="ksn-sagt falsch"><span>${KI_BOT}</span><p>Das ist ein <b>Wolf</b>. Ich bin mir zu <b>94 %</b> sicher.</p></div></div>
      <div class="ksn-frage"><b>Warum irrt sich die KI?</b>${ANTW.map((a,k)=>`<button class="kgg-a" data-a="${k}">${a[0]}</button>`).join("")}</div></div>`;
    else if(s===3)rechts=`<div class="ksn-mitte"><p class="ksn-auf"><b>Repariere die KI!</b> Welche 2 Fotos zeigen ihr, dass es auf das Tier ankommt?</p><div class="ksn-neu">${NEU.map(([t,g],k)=>`<button class="ksn-nf${d.neu.includes(k)?" drin":""}" data-n="${k}" ${d.neu.includes(k)?"disabled":""}>${ksnFoto(t,g)}<small>${t==="wolf"?"Wolf":"Hund"} im ${g==="schnee"?"Schnee":"Gras"}</small></button>`).join("")}</div>
      <button class="btn" id="ksnr" ${d.neu.length<2?"disabled":""}>Neu trainieren und testen</button></div>`;
    else rechts=`<div class="ksn-mitte">${ksnFoto("hund","schnee","gross")}<div class="ksn-sagt gut"><span>${KI_BOT}</span><p>Das ist ein <b>Hund</b>. Ich bin mir zu <b>91 %</b> sicher.</p></div><p class="ksn-ende">Repariert! Mit besseren Beispielen lernt die KI das Richtige.</p></div>`;
    el.innerHTML=laptop(`<div class="kb-feld ksn">${links}<div class="ksn-rechts">${rechts}</div>${warte?`<div class="ktr-lernt"><span>${KI_BOT}</span><b>KI lernt …</b><i class="ktr-bar"><i></i></i></div>`:""}</div>`,{leiste:"Bilder-KI · Wolf oder Hund?"});
    if(warte)return;const fx=lpFx(el);
    const lerne=(dann)=>{warte=true;zeichne();tims.push(setTimeout(()=>{warte=false;dann();ctx.speichern();zeichne()},1500))};
    el.querySelector("#ksnt")?.addEventListener("click",()=>lerne(()=>d.s=1));
    el.querySelector("#ksnf")?.addEventListener("click",()=>{d.s=2;ctx.speichern();zeichne();lpSchrei(el,"WOLF?!","Die KI irrt sich, und ist sich trotzdem sicher","#f2643b",true)});
    el.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{const a=ANTW[+b.dataset.a];
      if(a[1]){d.s=3;ctx.speichern();zeichne();agentSag("Genau! Auf allen Wolf-Fotos lag Schnee. Die KI hat „Schnee = Wolf“ gelernt.","gut")}
      else{d.f++;ctx.speichern();ctx.fehler();b.disabled=true;b.classList.add("falsch");fx.popAn(b,"Schau auf den Hintergrund der Fotos!","#c23b2e")}});
    el.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{const k=+b.dataset.n;
      if(NEU[k][2]){d.neu.push(k);ctx.speichern();zeichne();fx.popAn(el.querySelector(`[data-n="${k}"]`),"Ins Album!","#0f7a5f")}
      else{d.f++;ctx.speichern();ctx.fehler();b.classList.remove("nein");void b.offsetWidth;b.classList.add("nein");agentSag(`${NEU[k][0]==="wolf"?"Wölfe im Schnee":"Hunde im Gras"} kennt die KI schon. Das bringt ihr nichts Neues bei.`,"oops")}});
    el.querySelector("#ksnr")?.addEventListener("click",()=>lerne(()=>{d.s=4;tims.push(setTimeout(()=>{lpSchrei(el,"KI REPARIERT!","Gute Beispiele, gute KI","#19b48f",true);ctx.geschafft(tfStrafe(punkte,d.f*3))},400))}));
  };
  zeichne();
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(d.s>=4){ctx.geschafft(tfStrafe(punkte,d.f*3));return true}meldung(el,false,"Trainier die KI, teste sie und repariere sie.");return false};
  ctx.loesung=()=>{d.s=4;d.neu=[0,2];ctx.speichern();zeichne();if(!ctx.geloest)ctx.geschafft(punkte)};
}}}

/* ---------- 6. Wisch-Karten ohne Code-Kasten (für KI-Fragen): karten:[[Text,istRechts,Erklärung]] ---------- */
const kiWisch=({titel,punkte=10,merke,auftrag,karten,links,rechts,leiste="Entscheiden",art="Wischen",oben=null})=>wischSpiel({titel,punkte,merke,auftrag,art,karten,leiste,zeigeMs:0,fertigText:"Alles entschieden!",kls:"kiw-karte",stapelCls:"ww-stapel kiw-stapel",
  links,rechts,html:k=>`${oben?`<span class="kiw-oben">${oben}</span>`:""}<b class="kiw-text">${k[0]}</b>`,istRechts:k=>k[1],grund:k=>k[2],
  nachWahl:(el,k,ok)=>{const st=el.querySelector(".dc-stapel");if(!st)return;st.querySelector(".ww-erkl")?.remove();const e=document.createElement("div");
    e.className="ww-erkl "+(ok?"gut":"bad");e.innerHTML=ok?`<b>${k[1]?rechts[1]:links[1]}</b><span>${k[2]||""}</span>`:`<b>Nicht ganz</b><span>Überleg noch mal.</span>`;
    st.append(e);requestAnimationFrame(()=>e.classList.add("an"));setTimeout(()=>{e.classList.remove("an");setTimeout(()=>e.remove(),300)},ok?2600:1600)},
  okText:()=>lpZuf(["Richtig!","Stimmt!","Genau!"]),fehlText:k=>k[2]?k[2].replace(/<[^>]+>/g,""):"Überleg noch mal."});
