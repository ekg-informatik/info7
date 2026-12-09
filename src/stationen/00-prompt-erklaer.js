/* ===== Erklär-Film „Was ist ein Prompt?“ (Talib 09.12.2026: Der Begriff Prompt wurde nie erklärt – „ordentlich, animiert“)
   Drei kurze Szenen im Laptop, wenig Text, viel Bild:
     1  Zusehen: Du tippst einen Prompt, er fliegt zur KI, die KI malt. Prompt = dein Auftrag an die KI.
     2  Selbst machen: Die KI kann keine Gedanken lesen. Wörter antippen, bis ihr Bild zu deinem Gedanken passt.
     3  Die vier Fragen eines guten Prompts (Was? Worüber? Für wen? Wie?) leuchten im Beispiel auf, dann ein Tipp-Check.
   Läuft automatisch vor dem ersten Prompt-Duell, das ein Kind spielt (peGesehen prüft alle Stationen), und lässt sich
   in jedem Duell über „Was ist ein Prompt?“ wieder ansehen. Gibt keine Punkte und kostet keine. Keine Emojis, alles gezeichnet. */
const peGesehen=()=>{try{return Object.values(meineStaende()||{}).some(p=>p&&Object.values(p.daten||{}).some(x=>x&&x.lp&&x.lp.pmi))}catch(e){return false}};
/* Bild der KI: Drache, wahlweise rot, auf einer Burg, in der Nacht – Übergänge per CSS */
function peBild(z={},cls=""){return`<svg class="pe-bild${z.rot?" rot":""}${z.burg?" burg":""}${z.nacht?" nacht":""} ${cls}" viewBox="0 0 200 130" role="img" aria-label="Bild der KI: ${z.rot?"roter":"grüner"} Drache${z.burg?" auf einer Burg":""}${z.nacht?" in der Nacht":""}">
  <rect class="pe-himmel" width="200" height="130" rx="12"/>
  <circle class="pe-sonne" cx="34" cy="26" r="11" fill="#ffd23f"/>
  <g class="pe-nachtg"><circle cx="160" cy="24" r="11" fill="#fff3c4"/><circle cx="165" cy="20" r="9.5" class="pe-mondloch"/>
    <circle cx="30" cy="20" r="1.6" fill="#fff"/><circle cx="58" cy="36" r="1.2" fill="#fff"/><circle cx="92" cy="16" r="1.5" fill="#fff"/><circle cx="128" cy="40" r="1.1" fill="#fff"/><circle cx="186" cy="52" r="1.3" fill="#fff"/><circle cx="14" cy="52" r="1.1" fill="#fff"/></g>
  <path class="pe-boden" d="M0 108 Q60 98 120 106 T200 104 V130 H0Z"/>
  <g class="pe-burg">
    <rect x="120" y="62" width="58" height="46" fill="#8d93ad"/><rect x="108" y="42" width="22" height="66" fill="#7a809c"/><rect x="168" y="42" width="22" height="66" fill="#7a809c"/>
    <path d="M108 42v-7h5v7m3-7h5v7m3-7h6v7M168 42v-7h5v7m3-7h5v7m3-7h6v7" fill="#7a809c"/>
    <path d="M141 108v-16a8 8 0 0 1 16 0v16z" fill="#3d3f5c"/><rect class="pe-fen" x="115" y="54" width="7" height="10" rx="3.5"/><rect class="pe-fen" x="175" y="54" width="7" height="10" rx="3.5"/>
  </g>
  <g class="pe-dr">
    <path class="ks" d="M16 42 Q2 40 5 28 Q7 20 2 16" stroke-width="6" stroke-linecap="round"/><path class="k2" d="M-3 12 L7 13 L2 21Z"/>
    <path class="k2" d="M26 32 L17 6 L29 15 L36 3 L42 18 L47 30Z"/>
    <ellipse class="k" cx="32" cy="41" rx="18" ry="13"/><ellipse cx="36" cy="45" rx="10" ry="7" fill="#ffe9a8"/>
    <rect class="k" x="21" y="47" width="8" height="11" rx="3.5"/><rect class="k" x="37" y="47" width="8" height="11" rx="3.5"/>
    <path class="ks" d="M42 36 Q50 27 53 19" stroke-width="10" stroke-linecap="round"/>
    <path d="M50 10 L47 1 L55 7Z M57 8 L59 0 L62 9Z" fill="#ffd23f"/>
    <ellipse class="k" cx="56" cy="16" rx="10" ry="8"/><ellipse class="k" cx="64" cy="19" rx="7" ry="5.5"/>
    <circle cx="57" cy="13" r="3.2" fill="#fff"/><circle cx="58" cy="13" r="1.7" fill="#1f2340"/><circle cx="68" cy="17" r="1" fill="#1f2340"/>
    <path d="M60 23 Q64 25 68 22" fill="none" stroke="#1f2340" stroke-width="1.3" stroke-linecap="round" opacity=".55"/>
  </g></svg>`}
const PE_BS=[["rot","farbe","rot"],["auf einer Burg","ort","burg"],["bitte bitte!!!","schlecht",null],["in der Nacht","detail","nacht"]];
const PE_AUF=["Schau zu: So gibst du einer KI einen Auftrag.","Die KI kann keine Gedanken lesen. Tipp Wörter an, bis ihr Bild zu deinem passt!","Ein guter Prompt sagt der KI vier Dinge. Schau zu, eins nach dem anderen."];
function promptErklaer(el,{fertig,beimVerlassen,wieder=false}={}){
  let s=0;const tims=[];if(beimVerlassen)beimVerlassen(()=>tims.forEach(clearTimeout));
  const t=(f,ms)=>tims.push(setTimeout(()=>{if(el.isConnected)f()},ms));
  const rahmen=innen=>{tims.splice(0).forEach(clearTimeout);
    el.innerHTML=laptop(`<div class="kb-feld pm2 pe pe-s${s}">${innen}</div>`,{leiste:"Was ist ein Prompt?",fort:[s,3]});lpSetze(el,typeof wortMarken==="function"?wortMarken(PE_AUF[s]):PE_AUF[s]);return lpFx(el)};
  const ende=()=>{if(fertig)fertig()};
  const fuss=(inhalt,knopf,mitNochmal)=>`<div class="pe-fuss" id="pefs"><div class="pe-def">${inhalt}</div>${mitNochmal?`<button class="btn ghost pe-nochmal" id="pen">Nochmal</button>`:""}${wieder&&s<2?`<button class="btn ghost pe-nochmal" id="pex">Schließen</button>`:""}<button class="btn pe-weiter" id="pew">${knopf}</button></div>`;
  const knoepfe=()=>{const w=el.querySelector("#pew"),n=el.querySelector("#pen"),x=el.querySelector("#pex");
    if(w)w.onclick=()=>{if(s<2){s++;szene()}else ende()};if(n)n.onclick=()=>szene();if(x)x.onclick=ende};
  const fussAn=()=>{const f=el.querySelector("#pefs");if(f)f.classList.add("an")};
  const KI_KOPF=`<div class="pm2-ckopf"><span class="pm2-av bot">${PM_BOT}</span><b>KI</b>`;

  /* 1 · Zusehen */
  const s1=()=>{rahmen(`<div class="pe-reihe">
      <div class="pe-karte"><div class="pm2-ckopf"><span class="pm2-av fig">${tierInfo(agentTier()).bild}</span><b>Du</b><small>schreibst</small></div>
        <div class="pe-inh"><span class="pe-tag gelb" id="pet1">Das ist der Prompt</span><div class="pm2-msg pe-msg"><span id="petx"></span><span class="pm2-cursor" id="pecur"></span></div></div></div>
      <div class="pe-weg" aria-hidden="true"><i class="pe-funke" id="pefu"></i></div>
      <div class="pe-karte">${KI_KOPF}<small>antwortet</small></div>
        <div class="pe-inh" id="peki"><span class="pe-tag minz" id="pet2">Das ist die Antwort</span><div class="pe-platz" id="pepl">wartet auf einen Auftrag …</div></div></div></div>
      ${fuss(`<b>Prompt</b> = dein Auftrag an die KI.<small>Das Wort kommt aus dem Englischen: <i>prompt</i> heißt Aufforderung.</small>`,"Weiter",true)}`);
    knoepfe();const txt="Mal mir einen Drachen.";let i=0;
    const tipp=()=>{const x=el.querySelector("#petx");if(!x)return;x.textContent=txt.slice(0,++i);if(i<txt.length)t(tipp,60);else t(los,350)};
    const los=()=>{el.querySelector("#pecur")?.remove();el.querySelector("#pet1").classList.add("an");
      t(()=>{el.querySelector("#pefu").classList.add("an");
        t(()=>{const pl=el.querySelector("#pepl");pl.outerHTML=`<span class="pm2-denkt pe-denkt" id="pepl"><i></i><i></i><i></i><small>KI denkt nach …</small></span>`;
          t(()=>{el.querySelector("#pepl").outerHTML=peBild({});el.querySelector("#pet2").classList.add("an");t(fussAn,700)},1300)},800)},600)};
    t(tipp,500)};

  /* 2 · Selbst machen */
  const s2=()=>{const z={},weg=new Set();let warte=false;
    const promptText=()=>`Mal mir einen ${z.rot?`<mark class="pm-m m-farbe">roten</mark> `:""}Drachen${z.burg?` <mark class="pm-m m-ort">auf einer Burg</mark>`:""}${z.nacht?` <mark class="pm-m m-detail">in der Nacht</mark>`:""}.`;
    const fx=rahmen(`<div class="pe-reihe s2">
      <div class="pe-links">
        <div class="pe-denk"><small>Du denkst an:</small>${peBild({rot:1,burg:1,nacht:1},"klein")}</div>
        <div class="pm2-msg mein pe-prompt" id="pepr">${promptText()}</div>
        <div class="pe-bs">${PE_BS.map(([w,m],k)=>`<button class="pm-bs m-${m}" data-k="${k}">${w}</button>`).join("")}</div>
      </div>
      <div class="pe-karte">${KI_KOPF}<small class="pe-treff">passt zu deinem Bild: <b id="petr">0 von 3</b></small></div>
        <div class="pe-inh" id="peki">${peBild(z)}</div></div></div>
      ${fuss(`Die KI weiß nur, was in deinem Prompt steht.<small>Was du nur denkst, kann sie nicht sehen.</small>`,"Weiter",false)}`);
    knoepfe();
    el.querySelectorAll(".pe-bs .pm-bs").forEach(b=>b.onclick=()=>{if(warte||b.disabled)return;const [w,m,key]=PE_BS[+b.dataset.k];
      if(!key){b.disabled=true;b.classList.add("weg");fx.nein(b,"Hilft nicht");agentSag("Nett gemeint. Aber die KI weiß dadurch nicht mehr über dein Bild.","oops");return}
      warte=true;b.disabled=true;b.classList.add("drin");z[key]=1;el.querySelector("#pepr").innerHTML=promptText();
      const ki=el.querySelector("#peki");ki.insertAdjacentHTML("beforeend",`<span class="pm2-denkt pe-denkt klein" id="pedk"><i></i><i></i><i></i></span>`);
      t(()=>{warte=false;el.querySelector("#pedk")?.remove();const svg=ki.querySelector(".pe-bild");svg.classList.add(key);
        const n=["rot","burg","nacht"].filter(k=>z[k]).length;el.querySelector("#petr").textContent=`${n} von 3`;
        if(n>=3){el.querySelectorAll(".pe-bs .pm-bs").forEach(x=>x.disabled=true);lpSchrei(el,"TREFFER!","Genau dein Bild","#19b48f");fx.jubel(ki.parentElement,"Passt!");
          agentSag("Genau! Je genauer dein Prompt, desto besser trifft die KI.","gut");t(fussAn,900)}
        else fx.jubel(svg,"Besser!")},750)})};

  /* 3 · Die vier Fragen */
  /* 09.12.2026 (Talib: noch nicht verständlich für 13-Jährige): einfachere Wörter, Teile langsam nacheinander mit Erklärsatz */
  const F=[["ziel","Was?","Was soll die KI machen?","Mach eine Website"],["thema","Worüber?","Welches Thema?","über Fußball"],
    ["wer","Für wen?","Wer schaut sie an?","für meine Klasse"],["farbe","Wie?","Welche Farben?","in Blau und Weiß"]];
  const ERKL=["sagt der KI, <b>was</b> sie machen soll.","sagt das <b>Thema</b>.","sagt, <b>für wen</b> die Seite ist.","sagt, <b>wie</b> sie aussehen soll."];
  const mk=k=>`<mark class="pm-m m-${F[k][0]}" data-k="${k}">${F[k][3]}</mark>`;
  const s3=()=>{const fx=rahmen(`<div class="pe-drei">
      <div class="pm2-msg mein pe-bsp" id="pebsp">${mk(0)} ${mk(1)} ${mk(2)}, ${mk(3)}.</div>
      <div class="pe-fragen">${F.map(([m,f,u],k)=>`<div class="pe-frage m-${m}" data-k="${k}"><b>${f}</b><small>${u}</small></div>`).join("")}</div>
      <div class="pe-check" id="peck" aria-live="polite">So wie du einem Freund sagst, was er malen soll.</div></div>
      ${fuss(`Je genauer der Prompt, desto besser das Ergebnis.<small>Prompt = dein Auftrag an die KI.</small>`,wieder?"Zurück zum Duell":"Los: Prompt-Duell",false)}`);
    knoepfe();
    F.forEach((_,k)=>t(()=>{el.querySelector(`.pe-frage[data-k="${k}"]`).classList.add("an");el.querySelector(`#pebsp .pm-m[data-k="${k}"]`).classList.add("an");
      const ck=el.querySelector("#peck");if(ck)ck.innerHTML=`<mark class="pm-m m-${F[k][0]} an">${F[k][3]}</mark> ${ERKL[k]}`},900+k*2200));
    t(()=>{const ck=el.querySelector("#peck"),b=el.querySelector("#pebsp");b.classList.add("frag");ck.innerHTML=`Kurzer Check: Tipp im Prompt auf den Teil, der sagt <b class="pe-fr">Für wen?</b>`;
      b.querySelectorAll(".pm-m").forEach(m=>m.onclick=()=>{if(!b.classList.contains("frag"))return;
        if(m.dataset.k!=="2"){fx.nein(m,"Nein");agentSag("Such den Teil, der sagt, wer die Seite anschaut.","oops");return}
        b.classList.remove("frag");m.classList.add("pe-ok");fx.jubel(m,"Genau!");ck.innerHTML=`Richtig: <b>für meine Klasse</b> sagt der KI, für wen die Seite ist.`;t(fussAn,500)})},900+4*2200+600)};
  const szene=()=>[s1,s2,s3][s]();
  szene()}
