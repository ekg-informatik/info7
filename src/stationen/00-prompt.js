/* ===== Prompt-Duell (Talib 04.12.2026): in jeder Stunde. Welcher Prompt ist besser? Danach sieht man beide Ergebnisse nebeneinander.
   runden:[{a,b,besser:"a"|"b",ea,eb,warum:[[ico,text],...]}]  ea/eb = Ergebnis-Seiten als pmSeite({...})
   Letzte Stufe optional: verbessern:{start, bausteine:[[text,ico,merkmal,gut]], ergebnis:n=>html} ===== */
const PM_MERKMALE={ziel:["🎯","klares Ziel"],thema:["📌","genaues Thema"],aufbau:["🧱","Aufbau"],farbe:["🎨","Farben und Stil"],wer:["👥","für wen"],detail:["🔍","Details"]};
function pmSeite({farbe="#7a5af5",emoji="",titel="",text="",liste=[],link="",schlicht=false,bild=""}){
  if(schlicht)return`<div class="pm-seite schlicht"><b>${titel||"Seite"}</b><p>${text||"Text"}</p></div>`;
  return`<div class="pm-seite" style="--f:${farbe}"><div class="pm-kopf">${emoji?`<span>${emoji}</span>`:""}<b>${titel}</b></div>${bild?`<div class="pm-bild">${bild}</div>`:""}<p>${text}</p>
    ${liste.length?`<ul>${liste.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}${link?`<a>${link}</a>`:""}</div>`}
function promptDuell({titel="Guter Prompt?",punkte=10,merke,auftrag,runden,verbessern,art="Prompt"}){return{titel,punkte,merke,art,
  auftrag:auftrag||"Zwei Leute fragen eine KI. Wer bekommt das bessere Ergebnis? Tipp auf den besseren Prompt.",zeige(el,ctx){
  const d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;d.f=d.f||0;d.wahl=d.wahl||[];let warte=false;
  const N=runden.length+(verbessern?1:0),fertig=()=>d.r>=N;
  const blase=(w,t)=>`<button class="pm-prompt" data-w="${w}"><span class="pm-wer">${w==="a"?"🧑 Prompt A":"👩 Prompt B"}</span><span class="pm-text">„${t}“</span></button>`;
  const zeichne=()=>{
    if(fertig()){el.innerHTML=laptop(`<div class="kb-feld pm"></div>`,{leiste:"Prompt-Duell",fort:[N,N]});tfFertig(el,"Prompt-Profi! 🤖");return}
    if(d.r>=runden.length)return zeichneVerb();
    const r=runden[d.r];
    el.innerHTML=laptop(`<div class="kb-feld pm"><div class="pm-runde">Duell ${d.r+1} von ${N}</div><div class="pm-zwei">${blase("a",r.a)}${blase("b",r.b)}</div><div class="pm-erg" id="pmerg"></div></div>`,{leiste:"Prompt-Duell",fort:[d.r,N]});
    const fx=lpFx(el);
    el.querySelectorAll(".pm-prompt").forEach(b=>b.onclick=()=>{if(warte)return;const ok=b.dataset.w===r.besser;
      if(!ok){d.f++;ctx.speichern();fx.nein(b,"Schau genauer!");agentSag("Welcher Prompt sagt der KI genauer, was sie tun soll?","oops");return}
      warte=true;b.classList.add("sieger");fx.jubel(b,"Besser!");
      el.querySelector("#pmerg").innerHTML=`<div class="pm-vergleich"><div class="pm-sp${r.besser==="a"?" gut":""}"><small>Ergebnis A</small>${r.ea}</div><div class="pm-sp${r.besser==="b"?" gut":""}"><small>Ergebnis B</small>${r.eb}</div></div>
        <div class="pm-warum"><b>Darum ist er besser:</b>${r.warum.map(([i,t])=>`<span class="pm-chip">${i} ${t}</span>`).join("")}<button class="btn pm-weiter" id="pmw">Weiter ➜</button></div>`;
      el.querySelector(".pm-zwei").classList.add("klein");el.querySelector(".pm").classList.add("zeigt");
      el.querySelector("#pmw").onclick=()=>{d.r++;ctx.speichern();warte=false;zeichne();if(fertig())ctx.geschafft(tfStrafe(punkte,d.f*2))}})};
  const zeichneVerb=()=>{const V=verbessern;d.wahl=d.wahl.filter(i=>V.bausteine[i]);
    const gute=d.wahl.filter(i=>V.bausteine[i][3]).length,stufe=Math.min(3,gute),schlecht=d.wahl.some(i=>!V.bausteine[i][3]);
    const text=V.start+d.wahl.map(i=>" "+V.bausteine[i][0]).join("");
    el.innerHTML=laptop(`<div class="kb-feld pm verb"><div class="pm-runde">Jetzt du: Tipp Bausteine an und mach den Prompt besser!</div><div class="pm-2sp"><div class="pm-links">
      <div class="pm-mein"><div class="pm-prompt mein"><span class="pm-wer">✍️ Dein Prompt</span><span class="pm-text">„${text}“</span></div>
        <div class="pm-sterne">${[0,1,2].map(k=>`<i class="${k<stufe?"an":""}">★</i>`).join("")}</div></div>
      <div class="pm-bausteine">${V.bausteine.map(([t,i],k)=>`<button class="pm-bs${d.wahl.includes(k)?" drin":""}" data-k="${k}">${i} ${t}</button>`).join("")}</div>
</div>
      <div class="pm-rechts"><div class="pm-ergebnis stufe${stufe}"><small>So antwortet die KI</small>${V.ergebnis(stufe,schlecht)}</div><button class="btn pm-weiter" id="pmfertig" ${stufe>=3&&!schlecht?"":"disabled"}>${stufe>=3&&!schlecht?"Fertig ✓":"Noch "+(3-Math.min(3,stufe))+" guter Baustein"+(3-stufe>1?"e":"")+(schlecht?" · schlechte raus":"")}</button></div></div></div>`,{leiste:"Prompt-Duell",fort:[d.r,N]});
    const fx=lpFx(el);
    el.querySelectorAll(".pm-bs").forEach(b=>b.onclick=()=>{const k=+b.dataset.k,i=d.wahl.indexOf(k);if(i>=0)d.wahl.splice(i,1);else{d.wahl.push(k);if(!V.bausteine[k][3]){d.f++;agentSag(V.bausteine[k][4]||"Das hilft der KI nicht. Nimm es wieder raus.","oops")}else agentSag("Besser! Schau, wie das Ergebnis wächst.","gut")}ctx.speichern();zeichneVerb()});
    el.querySelector("#pmfertig").onclick=()=>{lpSchrei(el,"3 STERNE!","Genauer Prompt = tolles Ergebnis","#19b48f");d.r++;ctx.speichern();setTimeout(()=>{zeichne();ctx.geschafft(tfStrafe(punkte,d.f*2))},1200)}};
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f*2));return true}meldung(el,false,"Spiel zuerst alle Duelle.");return false};
  ctx.loesung=()=>{d.r=N;ctx.speichern();zeichne()};
}}}
