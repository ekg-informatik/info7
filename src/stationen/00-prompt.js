/* ===== Prompt-Duell v2 (Talib 04.12.2026: „essenziell für den Verlauf des Lebens“ – mit Liebe gestaltet)
   Zwei Teams fragen dieselbe KI. Das Kind tippt auf den besseren Prompt. Dann denkt die KI sichtbar nach und
   beide Ergebnisse erscheinen als Antwort im Chat. Im guten Prompt leuchten die Bausteine farbig auf (Ziel, Thema, Aufbau …).
   Am Ende baut das Kind in der Prompt-Werkstatt selbst einen Prompt und schickt ihn ab.

   runden:[{a,b,besser:"a"|"b",ea,eb,warum:[[ico,text]],lehre}]
     In a/b können Stellen markiert werden: {thema:über unseren Basketball-Club} – Schlüssel aus PM_MERKMALE.
     ea/eb = Ergebnis-Seiten als pmSeite({...}). lehre = ein Satz zum Mitnehmen (optional).
   verbessern:{start, bausteine:[[text,ico,merkmal,gut,fehlText]], ergebnis:(stufe,schlecht)=>html} ===== */
const PM_MERKMALE={ziel:["🎯","Ziel"],thema:["📌","Thema"],aufbau:["🧱","Aufbau"],farbe:["🎨","Aussehen"],wer:["👥","Für wen"],detail:["🔍","Details"],ort:["📍","Wo genau"]};
const PE_WAS=`<button class="pe-was" type="button">Was ist ein Prompt?</button>`;
const PM_TEAMS=[["Drache","Team Drache"],["Ninja","Team Ninja"]];
/* 07.12.2026: keine Emojis mehr (Talib) – Team-Bilder gezeichnet, Bild-Platzhalter als kleine Zeichnung */
const pmTeamBild=n=>(typeof figurBild==="function"&&figurBild(n,30))||"";
const PM_BILD='<svg viewBox="0 0 64 40" aria-hidden="true"><circle cx="48" cy="11" r="6" fill="#ffd23f"/><path d="M0 40l18-20 12 12 8-8 26 16z" fill="#fff" opacity=".9"/><path d="M0 40l18-20 12 12" fill="none" stroke="#1f2340" stroke-width="2" stroke-linejoin="round" opacity=".25"/></svg>';
const PM_BOT=`<svg viewBox="0 0 48 48" aria-hidden="true"><line x1="24" y1="4" x2="24" y2="11" stroke="#5a3fd6" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="5" r="3.5" fill="#ffd23f"/><rect x="7" y="11" width="34" height="28" rx="11" fill="#7a5af5"/><rect x="12" y="17" width="24" height="15" rx="7" fill="#1b1e33"/><circle cx="19" cy="24.5" r="3" fill="#8fe0a8" class="pm-auge"/><circle cx="29" cy="24.5" r="3" fill="#8fe0a8" class="pm-auge"/><rect x="3" y="21" width="5" height="9" rx="2.5" fill="#5a3fd6"/><rect x="40" y="21" width="5" height="9" rx="2.5" fill="#5a3fd6"/></svg>`;
function pmSeite({farbe="#7a5af5",emoji="",titel="",text="",liste=[],link="",schlicht=false,bild="",menue=[]}){
  if(schlicht)return`<div class="pm-seite schlicht"><b>${titel||"Seite"}</b><p>${text||"Text"}</p><div class="pm-fuell leer" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></div>`;
  return`<div class="pm-seite" style="--f:${farbe}"><div class="pm-kopf"><span class="pm-logo"></span><b>${titel}</b></div>${menue.length?`<div class="pm-menue">${menue.map(x=>`<i>${x}</i>`).join("")}</div>`:""}${bild?`<div class="pm-bild">${PM_BILD}</div>`:""}<p>${text}</p>
    ${liste.length?`<ul>${liste.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}${link?`<a>${link} ➜</a>`:""}<div class="pm-fuell" aria-hidden="true"><span></span><span></span><span></span><span></span></div></div>`}
/* {merkmal:Text} → schlicht oder farbig markiert */
const pmText=(t,farbig)=>t.replace(/\{(\w+):([^}]*)\}/g,(_,k,x)=>farbig&&PM_MERKMALE[k]?`<mark class="pm-m m-${k}">${x}</mark>`:x);
const pmMerkmale=t=>[...new Set([...t.matchAll(/\{(\w+):/g)].map(m=>m[1]).filter(k=>PM_MERKMALE[k]))];
function promptDuell({titel="Guter Prompt?",punkte=10,merke,auftrag,runden,verbessern,art="Prompt"}){return{titel,punkte,merke,art,
  auftrag:auftrag||"Zwei Teams fragen dieselbe KI. Wer bekommt das bessere Ergebnis? Tipp auf den besseren Prompt.",zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;d.f=d.f||0;d.wahl=d.wahl||[];let warte=false;const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));
  const N=runden.length+(verbessern?1:0),fertig=()=>d.r>=N;
  const stufe=k=>{const s=runden.length<2?0:Math.round(2*k/(runden.length-1));return[["Leicht",1],["Mittel",2],["Knifflig",3]][s]};
  const zeichne=()=>{
    if(fertig()){el.innerHTML=laptop(`<div class="kb-feld pm2"></div>`,{leiste:"Prompt-Duell",fort:[N,N]});tfFertig(el,"Prompt-Profi!");return}
    /* 09.12.2026: vor dem allerersten Duell erst der Erklär-Film „Was ist ein Prompt?“ (00-prompt-erklaer.js) */
    if(!d.pmi&&!peGesehen())return promptErklaer(el,{beimVerlassen:ctx.beimVerlassen,fertig:()=>{d.pmi=1;ctx.speichern();zeichne()}});
    if(d.r>=runden.length)return zeichneVerb();
    const r=runden[d.r],[sn,sp]=stufe(d.r);
    const chat=(w,k)=>`<div class="pm2-chat" data-w="${w}" role="button" tabindex="0" aria-label="Prompt ${w.toUpperCase()} ist besser">
      <div class="pm2-ckopf"><span class="pm2-av fig">${pmTeamBild(PM_TEAMS[k][0])}</span><b>${PM_TEAMS[k][1]}</b><small>fragt die KI</small></div>
      <div class="pm2-verlauf"><div class="pm2-msg">${pmText(r[w],false)}</div><div class="pm2-antwort"><div class="pm2-platz" aria-hidden="true"><div class="pm2-pf"><span class="pm2-pf-leiste"><i></i><i></i><i></i></span><div class="pm2-pf-inhalt"><b></b><i></i><i></i><i class="kurz"></i></div></div><span class="pm2-pf-frage">Was baut die KI daraus?</span></div></div></div>
      <div class="pm2-wahl">Dieser Prompt ist besser</div></div>`;
    el.innerHTML=laptop(`<div class="kb-feld pm2"><div class="pm2-kopf"><span class="pm2-runde">Duell ${d.r+1} von ${N}</span><span class="pm2-stufe s${sp}">${"●".repeat(sp)}${"○".repeat(3-sp)} ${sn}</span></div>
      <div class="pm2-buehne">${chat("a",0)}<div class="pm2-vs">VS</div>${chat("b",1)}</div><div class="pm2-fazit" id="pmf"></div></div>`,{leiste:"Prompt-Duell"+PE_WAS,fort:[d.r,N]});
    const fx=lpFx(el);peWasAn();
    const wahl=c=>{if(warte)return;const w=c.dataset.w,ok=w===r.besser;
      if(!ok){d.f++;ctx.speichern();fx.nein(c,"Schau genauer!");agentSag("Welcher Prompt sagt der KI genauer, was sie tun soll?","oops");return}
      warte=true;const buehne=el.querySelector(".pm2-buehne");buehne.classList.add("zeigt");
      el.querySelectorAll(".pm2-chat").forEach(x=>{const gut=x.dataset.w===r.besser;x.classList.add(gut?"sieger":"verlierer");
        x.querySelector(".pm2-antwort").innerHTML=`<div class="pm2-bot"><span class="pm2-botav">${PM_BOT}</span><span class="pm2-denkt"><i></i><i></i><i></i><small>KI denkt nach …</small></span></div>`});
      agentSag("Mal sehen, was die KI daraus macht …","");
      tims.push(setTimeout(()=>{if(!el.isConnected)return;
        el.querySelectorAll(".pm2-chat").forEach(x=>{const gut=x.dataset.w===r.besser;
          x.querySelector(".pm2-antwort").innerHTML=`<div class="pm2-bot da"><span class="pm2-botav">${PM_BOT}</span><div class="pm2-erg">${gut?(r.besser==="a"?r.ea:r.eb):(r.besser==="a"?r.eb:r.ea)}</div></div>`;
          if(gut){x.querySelector(".pm2-msg").innerHTML=pmText(r[x.dataset.w],true);x.insertAdjacentHTML("beforeend",`<span class="pm2-band">Besserer Prompt</span>`)}});
        const gutT=r[r.besser],mm=pmMerkmale(gutT);
        const chips=mm.length?mm.map(k=>`<span class="pm2-chip m-${k}">${PM_MERKMALE[k][1]}</span>`).join(""):r.warum.map(([i,t])=>`<span class="pm2-chip">${t}</span>`).join("");
        el.querySelector("#pmf").innerHTML=`<div class="pm2-fz"><div class="pm2-fl"><b>Darum gewinnt er:</b><span class="pm2-chips">${chips}</span>${r.lehre?`<small><b>Merke:</b> ${r.lehre}</small>`:""}</div><button class="btn pm-weiter" id="pmw">Weiter ➜</button></div>`;
        const b=el.querySelector(".pm2-chat.sieger");fx.jubel(b,"Besser!");agentSag("Genau! Je genauer der Prompt, desto besser das Ergebnis.","gut");
        el.querySelector("#pmw").onclick=()=>{d.r++;ctx.speichern();warte=false;zeichne();if(fertig())ctx.geschafft(tfStrafe(punkte,d.f*2))}},1300))};
    el.querySelectorAll(".pm2-chat").forEach(c=>{c.onclick=()=>wahl(c);c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();wahl(c)}}})};

  /* Prompt-Werkstatt: Bausteine antippen, Prompt abschicken, Ergebnis wächst mit der Qualität */
  /* „Was ist ein Prompt?“ – Erklär-Film jederzeit wieder ansehen */
  const peWasAn=()=>{const b=el.querySelector(".pe-was");if(b)b.onclick=()=>promptErklaer(el,{wieder:true,beimVerlassen:ctx.beimVerlassen,fertig:()=>{d.pmi=1;ctx.speichern();zeichne()}})};
  let gesendet=null;
  const zeichneVerb=()=>{const V=verbessern;d.wahl=d.wahl.filter(i=>V.bausteine[i]);
    const gute=d.wahl.filter(i=>V.bausteine[i][3]).length,st=Math.min(3,gute),schlecht=d.wahl.some(i=>!V.bausteine[i][3]);
    const teil=i=>{const [t,ic,m,g]=V.bausteine[i];return`<button class="pm-m pm-raus m-${g&&PM_MERKMALE[m]?m:"schlecht"}" data-k="${i}" title="Wieder rausnehmen">${t}</button>`};
    const text=V.start+d.wahl.map(i=>" "+teil(i)).join("");
    const erg=gesendet?`<div class="pm2-bot da"><span class="pm2-botav">${PM_BOT}</span><div class="pm2-erg stufe${gesendet.st}">${V.ergebnis(gesendet.st,gesendet.schlecht)}</div></div>`
      :`<div class="pm2-leer"><span class="pm2-botav gross">${PM_BOT}</span><p>Bau deinen Prompt links und schick ihn ab.</p></div>`;
    const sterne=gesendet?gesendet.st:0,ok=gesendet&&gesendet.st>=3&&!gesendet.schlecht;
    el.innerHTML=laptop(`<div class="kb-feld pm2 verb"><div class="pm2-kopf"><span class="pm2-runde">Prompt-Werkstatt</span><span class="pm2-stufe s3">Jetzt du: Mach den Prompt so gut, dass die KI 3 Sterne holt!</span></div>
      <div class="pm2-werk"><div class="pm2-chat ich"><div class="pm2-ckopf"><span class="pm2-av stift">${typeof W_IC!=="undefined"?W_IC.stift:""}</span><b>Dein Prompt</b><small>${gute} gute Bausteine</small></div>
        <div class="pm2-verlauf"><div class="pm2-msg mein">${text}<span class="pm2-cursor"></span></div></div>
        <div class="pm-bausteine"><small class="pm2-hinw">Tipp Bausteine an – sie wandern in deinen Prompt:</small>${V.bausteine.map(([t,i,m],k)=>d.wahl.includes(k)?"":`<button class="pm-bs m-${PM_MERKMALE[m]?m:"schlecht"}" data-k="${k}">${t}</button>`).join("")||`<small class="pm2-alle">Alle Bausteine sind drin. Tipp einen im Prompt an, um ihn rauszunehmen.</small>`}</div>
        <button class="btn pm2-senden" id="pmsend">Senden ➤</button></div>
      <div class="pm2-chat ki"><div class="pm2-ckopf"><span class="pm2-av bot">${PM_BOT}</span><b>KI</b><small class="pm-sterne">${[0,1,2].map(k=>`<i class="${k<sterne?"an":""}">★</i>`).join("")}</small></div>
        <div class="pm2-verlauf" id="pmki">${erg}</div>
        ${ok?`<button class="btn pm-weiter" id="pmfertig">Fertig ✓</button>`:gesendet?`<p class="pm2-tipp">${gesendet.schlecht?"Nimm die grauen Bausteine wieder raus – sie helfen der KI nicht.":`Noch ${3-gesendet.st} guter Baustein${3-gesendet.st>1?"e":""} fehlt. Was soll die KI noch wissen?`}</p>`:""}</div></div></div>`,{leiste:"Prompt-Duell"+PE_WAS,fort:[d.r,N]});
    const fx=lpFx(el);peWasAn();
    el.querySelectorAll(".pm-bs,.pm-raus").forEach(b=>b.onclick=()=>{const k=+b.dataset.k,i=d.wahl.indexOf(k);if(i>=0)d.wahl.splice(i,1);else{d.wahl.push(k);if(!V.bausteine[k][3]){d.f++;agentSag(V.bausteine[k][4]||"Das hilft der KI nicht. Nimm es wieder raus.","oops")}}ctx.speichern();zeichneVerb()});
    el.querySelector("#pmsend").onclick=()=>{if(warte)return;warte=true;
      el.querySelector("#pmki").innerHTML=`<div class="pm2-bot"><span class="pm2-botav">${PM_BOT}</span><span class="pm2-denkt"><i></i><i></i><i></i><small>KI denkt nach …</small></span></div>`;
      tims.push(setTimeout(()=>{warte=false;if(!el.isConnected)return;gesendet={st,schlecht};zeichneVerb();
        const k=el.querySelector(".pm2-chat.ki");if(st>=3&&!schlecht){lpSchrei(el,"3 STERNE!","Genauer Prompt = tolles Ergebnis","#19b48f");fx.jubel(k,"Wow!")}
        else if(st>0)agentSag("Schon besser! Aber da geht noch mehr.","gut");else agentSag("Die KI weiß noch zu wenig. Gib ihr mehr Infos!","oops")},1100))};
    const fb=el.querySelector("#pmfertig");if(fb)fb.onclick=()=>{d.r++;ctx.speichern();zeichne();ctx.geschafft(tfStrafe(punkte,d.f*2))}};
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f*2));return true}meldung(el,false,"Spiel zuerst alle Duelle.");return false};
  ctx.loesung=()=>{d.r=N;ctx.speichern();zeichne()};
}}}
