/* ===== KI-Führerschein, Teil 3 (gebaut 20.12.2026): Spiele für Station 27–30 =====
   kpm- Prompt-Mischpult · kgs- KI-Gespräch · khj- Halluzinations-Jagd · klu- Bild-Lupe · kan- Stimmen-Anruf. Keine Emojis, alles gezeichnet. */

/* ---------- 1. Prompt-Mischpult: Bausteine an/aus, die Antwort der KI ändert sich sofort ----------
   mission:{text, ziel:[[id,"So soll es sein"]], bausteine:[{t,art,macht:"id"|null,schlecht:"Grund"}], antwort:(an:Set)=>HTML}
   Senden geht immer; erfüllt = alle Ziele an, kein schlechter Baustein. */
function promptMischpult({titel,punkte=15,merke,auftrag,mission:Mi,art="Prompt-Mischpult"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.pm||(ctx.daten.pm={});d.an=d.an||[];d.f=d.f||0;const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));let tippt=false;
  if(!d.mix){d.mix=lpMisch(Mi.bausteine.map((_,k)=>k));ctx.speichern()}
  const effekte=()=>new Set(d.an.map(k=>Mi.bausteine[k].macht).filter(Boolean));
  const schlecht=()=>d.an.filter(k=>Mi.bausteine[k].schlecht);
  const erfuellt=()=>Mi.ziel.every(([z])=>effekte().has(z))&&!schlecht().length;
  const zeichne=(neu=false)=>{const e=effekte();
    el.innerHTML=laptop(`<div class="kb-feld kpm"><div class="kpm-links"><div class="kpm-mission"><small>Dein Auftrag</small><b>${Mi.text}</b></div>
        <p class="kpm-k">Tipp Bausteine an oder wieder aus:</p>
        <div class="kpm-chips">${d.mix.map(k=>{const b=Mi.bausteine[k];return`<button class="kpm-chip${d.an.includes(k)?" an":""}" data-k="${k}" ${d.fertig||tippt?"disabled":""}>${b.t}${d.an.includes(k)&&b.art?`<small>${b.art}</small>`:""}</button>`}).join("")}</div></div>
      <div class="kpm-rechts"><div class="kpm-ziel"><small>So soll die Antwort sein</small>${Mi.ziel.map(([z,t])=>`<span class="kpm-z${e.has(z)?" ok":""}"><i>${e.has(z)?I7_ICONS.haken:""}</i>${t}</span>`).join("")}</div><div class="kpm-prompt"><small>Dein Prompt</small><p>${d.an.length?d.an.map(k=>Mi.bausteine[k].t).join(" "):"<em>noch leer</em>"}</p></div>
        <div class="kpm-vorschau${neu?" neu":""}"><span class="kpm-av">${KI_BOT}</span><div class="kpm-antw"><small>Vorschau: So würde die KI antworten</small>${d.an.length?Mi.antwort(e,schlecht().map(k=>Mi.bausteine[k])):"<p class='kpm-leer'>…</p>"}</div></div>
        <button class="btn kpm-senden" id="kpms" ${!d.an.length||d.fertig||tippt?"disabled":""}>${d.fertig?"Gesendet":"Senden"}</button></div></div>`,{leiste:"Prompt-Mischpult"});
    if(d.fertig)return;
    el.querySelectorAll(".kpm-chip").forEach(b=>b.onclick=()=>{const k=+b.dataset.k;d.an=d.an.includes(k)?d.an.filter(x=>x!==k):[...d.an,k];ctx.speichern();zeichne(true)});
    el.querySelector("#kpms").onclick=()=>{if(tippt)return;const fx=lpFx(el);
      if(erfuellt()){d.fertig=true;ctx.speichern();zeichne();lpSchrei(el,"PERFEKTER PROMPT!","Die KI hat genau verstanden, was du willst","#19b48f",true);tims.push(setTimeout(()=>{if(!ctx.geloest)ctx.geschafft(tfStrafe(punkte,d.f*3))},2600));return}
      d.f++;ctx.speichern();ctx.fehler();const s=schlecht(),fehlt=Mi.ziel.find(([z])=>!effekte().has(z));
      fx.popAn(el.querySelector("#kpms"),"Noch nicht ganz","#c23b2e");
      agentSag(s.length?`Ein Baustein stört: „${Mi.bausteine[s[0]].t}“ ${Mi.bausteine[s[0]].schlecht}`:`Es fehlt noch etwas: ${fehlt[1]}. Welcher Baustein sorgt dafür?`,"oops")}};
  zeichne();
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(d.fertig){ctx.geschafft(tfStrafe(punkte,d.f*3));return true}meldung(el,false,"Bau den Prompt so, dass alle Ziele erfüllt sind, und tipp auf „Senden“.");return false};
  ctx.loesung=()=>{d.an=Mi.bausteine.map((b,k)=>b.macht&&!b.schlecht&&(Mi.ziel.some(([z])=>z===b.macht)||b.pflicht)?k:-1).filter(k=>k>=0);d.fertig=true;ctx.speichern();zeichne();if(!ctx.geloest)ctx.geschafft(punkte)};
}}}

/* ---------- 2. KI-Gespräch: Runde für Runde die beste nächste Nachricht wählen ----------
   start:{du,ki} · runden:[{frage:"Was schreibst du jetzt?",optionen:[[Text,gut,KI-Antwort bei Wahl oder Erklärung]],ki:"Antwort bei guter Wahl"}] */
function kiGespraech({titel,punkte=15,merke,auftrag,start,runden,leiste="Chat mit der KI",art="Chat"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.gs||(ctx.daten.gs={});d.r=d.r||0;d.f=d.f||0;d.verlauf=d.verlauf||[["du",start.du],["ki",start.ki]];const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));let tippt=false;
  const fertig=()=>d.r>=runden.length;
  const blase=([w,h])=>`<div class="kist-msg ${w}">${w==="ki"?`<span class="kist-av">${KI_BOT}</span>`:""}<div class="kist-bl">${h}</div></div>`;
  const zeichne=()=>{const r=runden[d.r];if(r&&(!d.mix||d.mix.r!==d.r)){d.mix={r:d.r,o:lpMisch(r.optionen.map((_,k)=>k))};ctx.speichern()}
    el.innerHTML=laptop(`<div class="kb-feld kgs"><div class="kgs-chat" id="kgsc">${d.verlauf.map(blase).join("")}</div>
      <div class="kgs-unten">${fertig()?`<b class="kgs-fertig">Das Gespräch hat sich gelohnt!</b>`:`<p class="kgs-frage">${r.frage||"Was schreibst du der KI jetzt?"}</p><div class="kgs-opt">${d.mix.o.map(k=>`<button class="kgs-o" data-k="${k}" ${tippt?"disabled":""}>${r.optionen[k][0]}</button>`).join("")}</div>`}</div></div>`,
      {leiste,fort:[Math.min(d.r,runden.length),runden.length]});
    const C=el.querySelector("#kgsc");C.scrollTop=C.scrollHeight;
    if(fertig())return;
    el.querySelectorAll(".kgs-o").forEach(b=>b.onclick=()=>{if(tippt)return;const o=r.optionen[+b.dataset.k];tippt=true;
      d.verlauf.push(["du",o[0]]);ctx.speichern();zeichne();const C=el.querySelector("#kgsc");
      C.insertAdjacentHTML("beforeend",`<div class="kist-msg ki tippt"><span class="kist-av">${KI_BOT}</span><div class="kist-bl"><i></i><i></i><i></i><small>KI schreibt …</small></div></div>`);C.scrollTop=C.scrollHeight;
      tims.push(setTimeout(()=>{tippt=false;if(o[1]){d.verlauf.push(["ki",r.ki]);d.r++;ctx.speichern();zeichne();
          if(fertig()){lpSchrei(el,"STARKES GESPRÄCH!","So holst du das Beste aus der KI","#19b48f",true);ctx.geschafft(tfStrafe(punkte,d.f*3))}}
        else{d.verlauf.push(["ki",o[2]]);d.f++;ctx.speichern();ctx.fehler();zeichne();agentSag(o[3]||"Das hat nicht geholfen. Probier eine andere Nachricht.","oops")}},1300))});
  };
  zeichne();
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f*3));return true}meldung(el,false,"Führ das Gespräch zu Ende.");return false};
  ctx.loesung=()=>{while(d.r<runden.length){const r=runden[d.r];d.verlauf.push(["du",r.optionen.find(o=>o[1])[0]],["ki",r.ki]);d.r++}ctx.speichern();zeichne();if(!ctx.geloest)ctx.geschafft(punkte)};
}}}

/* ---------- 3. Halluzinations-Jagd: Satz antippen, nachprüfen, „stimmt“ oder „erfunden“ ----------
   frage:"Was das Kind gefragt hat" · saetze:[[Satz,stimmt,Quelle-Titel,Quelle-Text]] */
function halluJagd({titel,punkte=15,merke,auftrag,frage,saetze,art="Faktencheck"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.hj||(ctx.daten.hj={});d.ok=d.ok||{};d.f=d.f||0;let offen=null;const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));
  const fertig=()=>saetze.every((_,k)=>d.ok[k]!=null);
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld khj"><div class="khj-links"><div class="kist-msg du"><div class="kist-bl">${frage}</div></div>
        <div class="kist-msg ki"><span class="kist-av">${KI_BOT}</span><div class="kist-bl khj-antw">${saetze.map((s,k)=>`<button class="khj-s${d.ok[k]===true?" stimmt":d.ok[k]===false?" falsch":""}${offen===k?" offen":""}" data-k="${k}">${s[0]}</button>`).join(" ")}</div></div></div>
      <div class="khj-rechts" id="khjr">${offen==null?`<div class="khj-tipp"><b>Faktencheck</b><p>Tipp einen Satz der KI an. Dann prüfst du ihn mit einer Suche nach.</p><p class="khj-stand"><b>${Object.keys(d.ok).length}</b> von ${saetze.length} Sätzen geprüft</p></div>`
        :`<div class="khj-suche"><div class="khj-feld">${KI_ICO.suche}<span>${esc(saetze[offen][2])}</span></div><div class="khj-treffer"><small>Quelle: ${saetze[offen][4]||"Lexikon"}</small><p>${saetze[offen][3]}</p></div>
          <p class="khj-fr">Hat die KI recht?</p><div class="khj-knoepfe"><button class="kbm-knopf ja" data-w="1">Stimmt</button><button class="kbm-knopf nein" data-w="0">Erfunden</button></div></div>`}</div></div>`,{leiste:"Faktencheck",fort:[Object.keys(d.ok).length,saetze.length]});
    if(fertig())return;
    el.querySelectorAll(".khj-s").forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(d.ok[k]!=null)return;offen=k;zeichne()});
    el.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{const w=b.dataset.w==="1",s=saetze[offen],fx=lpFx(el);
      if(w===s[1]){d.ok[offen]=w;ctx.speichern();const k=offen;offen=null;zeichne();fx.popAn(el.querySelector(`.khj-s[data-k="${k}"]`),w?"Geprüft: stimmt":"Erwischt: erfunden!",w?"#0f7a5f":"#c23b2e");
        if(fertig())tims.push(setTimeout(()=>{lpSchrei(el,"ALLES GEPRÜFT!",`${saetze.filter(s=>!s[1]).length} erfundene Sätze entlarvt`,"#19b48f",true);ctx.geschafft(tfStrafe(punkte,d.f*3))},900))}
      else{d.f++;ctx.speichern();ctx.fehler();b.classList.remove("nein-w");void b.offsetWidth;b.classList.add("nein-w");agentSag("Lies den Suchtreffer noch einmal genau und vergleich ihn mit dem Satz der KI.","oops")}});
  };
  zeichne();
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f*3));return true}meldung(el,false,"Prüf zuerst jeden Satz der KI nach.");return false};
  ctx.loesung=()=>{saetze.forEach((s,k)=>d.ok[k]=s[1]);ctx.speichern();zeichne();if(!ctx.geloest)ctx.geschafft(punkte)};
}}}

/* ---------- 4. Bild-Lupe: In einem KI-Bild die verräterischen Fehler finden ----------
   bild: SVG (viewBox 0 0 400 250) · fehler:[[x,y,Radius,"Was ist falsch"]] in Bild-Koordinaten */
function bildLupe({titel,punkte=15,merke,auftrag,bild,fehler,unter="KI-Bild",art="Bild-Lupe"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lu||(ctx.daten.lu={});d.ok=d.ok||[];d.f=d.f||0;const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));
  const fertig=()=>d.ok.length>=fehler.length;
  el.innerHTML=laptop(`<div class="kb-feld klu"><div class="klu-bild" id="klub">${bild}${fehler.map((f,k)=>`<span class="klu-kreis${d.ok.includes(k)?" an":""}" data-k="${k}" style="left:${f[0]/4}%;top:${f[1]/2.5}%;--r:${f[2]/4}%"></span>`).join("")}<span class="klu-lupe" id="klul"></span><small class="klu-unter">${unter}</small></div>
    <div class="klu-seite"><div class="ksa-zahl"><small>Fehler gefunden</small><b id="kluz">${d.ok.length}</b><span>von ${fehler.length}</span></div>
      <ol class="klu-liste" id="klue">${d.ok.map(k=>`<li>${fehler[k][3]}</li>`).join("")}</ol></div></div>`,{leiste:"Bild-Lupe",fort:[d.ok.length,fehler.length]});
  const B=el.querySelector("#klub"),L=el.querySelector("#klul"),fx=lpFx(el);
  B.onclick=e=>{if(fertig())return;const r=B.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*400,y=(e.clientY-r.top)/r.height*250;
    L.style.left=(x/4)+"%";L.style.top=(y/2.5)+"%";L.classList.remove("an");void L.offsetWidth;L.classList.add("an");
    const k=fehler.findIndex((f,i)=>!d.ok.includes(i)&&Math.hypot(f[0]-x,f[1]-y)<=f[2]+8);
    if(k<0){if(fehler.some((f,i)=>d.ok.includes(i)&&Math.hypot(f[0]-x,f[1]-y)<=f[2]+8))return;d.f++;ctx.speichern();if(d.f%3===0)ctx.fehler();fx.popAn(L,"Sieht normal aus","#6b6f88");return}
    d.ok.push(k);ctx.speichern();el.querySelector(`.klu-kreis[data-k="${k}"]`).classList.add("an");el.querySelector("#kluz").textContent=d.ok.length;
    el.querySelector("#klue").insertAdjacentHTML("beforeend",`<li class="neu">${fehler[k][3]}</li>`);fx.popAn(L,"KI-Fehler!","#c23b2e");
    const dt=el.querySelector(".lp-dots");if(dt)dt.outerHTML=lpDots(d.ok.length,fehler.length);
    if(fertig())tims.push(setTimeout(()=>{lpSchrei(el,"ENTLARVT!","Dieses Bild hat eine KI gemacht","#19b48f",true);ctx.geschafft(tfStrafe(punkte,Math.floor(d.f/3)))},1200))};
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(fertig()){ctx.geschafft(tfStrafe(punkte,Math.floor(d.f/3)));return true}meldung(el,false,`Finde alle ${fehler.length} KI-Fehler im Bild.`);return false};
  ctx.loesung=()=>{d.ok=fehler.map((_,k)=>k);ctx.speichern();el.querySelectorAll(".klu-kreis").forEach(k=>k.classList.add("an"));el.querySelector("#klue").innerHTML=fehler.map(f=>`<li>${f[3]}</li>`).join("");el.querySelector("#kluz").textContent=fehler.length;if(!ctx.geloest)ctx.geschafft(punkte)};
}}}

/* ---------- 5. Stimmen-Anruf: Ein Anruf mit nachgemachter Stimme. Was tust du? ----------
   wer:"Mama" · schritte:[{sagt:"…",optionen:[[Text,gut,Erklärung]]}] · ende:"Auflösung" */
function anrufFalle({titel,punkte=15,merke,auftrag,wer="Mama",schritte,ende,art="Anruf"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.an||(ctx.daten.an={});d.s=d.s??-1;d.f=d.f||0;const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));let warte=false;
  const fertig=()=>d.s>=schritte.length;
  const PERSON=`<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="29" fill="#ffd9b8"/><circle cx="30" cy="24" r="11" fill="#fff1e6" stroke="#1f2340" stroke-width="2"/><path d="M19 22c0-10 22-10 22 0-4-4-18-4-22 0z" fill="#7a4b20"/><path d="M12 54c3-11 10-16 18-16s15 5 18 16" fill="#e0457b" stroke="#1f2340" stroke-width="2"/></svg>`;
  const zeichne=()=>{const s=schritte[d.s];if(s&&(!d.mix||d.mix.s!==d.s)){d.mix={s:d.s,o:lpMisch(s.optionen.map((_,k)=>k))};ctx.speichern()}
    const handy=d.s<0?`<div class="kan-ruf"><span class="kan-bild klingelt">${PERSON}</span><b>${esc(wer)}</b><small>ruft an … (unbekannte Nummer)</small><div class="kan-tasten"><button class="kan-t nein" disabled>Ablehnen</button><button class="kan-t ja" id="kana">Annehmen</button></div></div>`
      :fertig()?`<div class="kan-ruf aus"><span class="kan-bild">${PERSON}</span><b>Anruf beendet</b><small>Das war nicht ${esc(wer)}.</small></div>`
      :`<div class="kan-ruf laeuft"><span class="kan-bild">${PERSON}</span><b>${esc(wer)}?</b><small class="kan-zeit">00:${String(12+d.s*9).padStart(2,"0")}</small><div class="kan-welle"><i></i><i></i><i></i><i></i><i></i></div></div>`;
    el.innerHTML=laptop(`<div class="kb-feld kan"><div class="kan-handy">${handy}</div><div class="kan-seite">${d.s<0?`<div class="kan-info"><b>Das Handy klingelt.</b><p>Auf dem Bildschirm steht „${esc(wer)}“, aber die Nummer ist fremd.</p></div>`
      :fertig()?`<div class="kan-info ende">${ende}</div>`
      :`<div class="kan-sagt"><small>Die Stimme klingt genau wie ${esc(wer)}:</small><p>„${s.sagt}“</p></div><p class="kan-fr">Was machst du?</p><div class="kan-opt">${d.mix.o.map(k=>`<button class="kgg-a" data-k="${k}">${s.optionen[k][0]}</button>`).join("")}</div><p class="kan-erkl" id="kane"></p>`}</div></div>`,{leiste:"Telefon",fort:[Math.max(0,Math.min(d.s,schritte.length)),schritte.length]});
    el.querySelector("#kana")?.addEventListener("click",()=>{d.s=0;ctx.speichern();zeichne()});
    el.querySelectorAll(".kan-opt .kgg-a").forEach(b=>b.onclick=()=>{if(warte)return;const o=s.optionen[+b.dataset.k];
      if(o[1]){warte=true;b.classList.add("richtig");el.querySelector("#kane").textContent=o[2]||"";tims.push(setTimeout(()=>{warte=false;d.s++;ctx.speichern();zeichne();
          if(fertig()){lpSchrei(el,"NICHT REINGEFALLEN!","Codewort und Rückruf schützen dich","#19b48f",true);tims.push(setTimeout(()=>{if(!ctx.geloest)ctx.geschafft(tfStrafe(punkte,d.f*4))},4500))}},1800))}
      else{d.f++;ctx.speichern();ctx.fehler();b.disabled=true;b.classList.add("falsch");el.querySelector("#kane").textContent=o[2]||""}})};
  zeichne();
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f*4));return true}meldung(el,false,d.s<0?"Nimm den Anruf an.":"Entscheide, was du tust.");return false};
  ctx.loesung=()=>{d.s=schritte.length;ctx.speichern();zeichne();if(!ctx.geloest)ctx.geschafft(punkte)};
}}}
