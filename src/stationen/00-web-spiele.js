/* ---------- Web-Spiele für Informatik 7 (seit 04.12.2026) ----------
   Gleicher Laptop und gleiche Effekte wie die Agenten-Spiele aus Info 5 (00-spiele*.js), Inhalt: HTML und Webseiten.
   webSurfer  – echte kleine Website im Laptop-Browser: Links anklicken, Ziel erreichen, kaputten Link finden
   codeKlick  – eine Code-Zeile, Fragen dazu: auf das richtige Stück klicken
   codePuzzle – Code-Stücke in die richtige Reihenfolge klicken, dann zeigt der Browser das Ergebnis */

const wsEsc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
/* Code-Stück farbig wie im Editor */
function wsFarbe(t){const e=wsEsc(t);
  if(/^&lt;\/?[a-z0-9!]/i.test(e))return e.replace(/^(&lt;\/?)([a-z0-9!]+)/i,'<span class="c-k">$1</span><span class="c-t">$2</span>').replace(/(&gt;)$/,'<span class="c-k">$1</span>');
  if(/^[a-z-]+=/.test(t))return e.replace(/^([a-z-]+)(=)(.*)$/,'<span class="c-a">$1</span><span class="c-k">$2</span><span class="c-s">$3</span>');
  if(/^&gt;$/.test(e))return `<span class="c-k">${e}</span>`;
  if(/^&quot;.*&quot;$/.test(e))return `<span class="c-s">${e}</span>`;
  return `<span class="c-x">${e}</span>`}

/* ===== 1. Website-Rallye: links die Mission (Bild + Ziel + Fußspuren), rechts ein großer Browser.
   Missionen: {ziel:"datei.html", max} oder {kaputt:true}. Zeigt man auf einen Link, sagt eine Sprechblase, wohin er führt. ===== */
function webSurfer({titel,punkte=10,merke,auftrag,seiten,start="index.html",missionen:M_,art="Surfen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const M=M_,d=ctx.daten.lp||(ctx.daten.lp={});d.m=d.m||0;d.f=d.f||0;let aus=false,akt=start,klicks=0,verlauf=[start],warte=false,intro=-1;
  const fertig=()=>d.m>=M.length;
  const mission=(ok=false)=>{const pkt=`<div class="ws2-pkt">${M.map((_,k)=>`<i class="${k<d.m||(ok&&k===d.m)?"da":k===d.m?"jetzt":""}"></i>`).join("")}</div>`;
    if(fertig())return`<div class="ws2-mis ok"><div class="ws2-kopf">${i7Ico("flagge","mini")}<span>Mission</span>${pkt}</div><div class="ws2-ziel">${i7Ico("haken","riesig")}<b>Alle Missionen geschafft!</b></div></div>`;
    const m=M[d.m],z=seiten[m.ziel]||{};
    const bild=ok?i7Ico("haken","riesig"):m.kaputt?`<span class="ws2-kap">${i7Ico("kaputt","riesig")}</span>`:i7Medaille(i7Ico("ziel"),z.farbe,"ws2-med");
    return`<div class="ws2-mis${m.kaputt?" kaputt":""}${ok?" ok":""}"><div class="ws2-kopf">${i7Ico(m.kaputt?"werkzeug":"ziel","mini")}<span>Mission ${d.m+1}</span>${pkt}</div>
      <div class="ws2-ziel">${bild}<small>${ok?"":m.kaputt?"Dein Auftrag":"Finde die Seite"}</small><b>${ok?"Geschafft!":m.kaputt?"Den kaputten Link":esc(z.titel)}</b>${!ok&&!m.kaputt?`<code>${wsEsc(m.ziel)}</code>`:""}</div>
      ${m.max&&!ok?`<div class="ws2-klicks"><small>Noch ${Math.max(0,m.max-klicks)} von ${m.max} Klicks</small><div class="ws-spuren">${Array.from({length:m.max},(_,k)=>`<i class="ws2-kp${k<klicks?" weg":""}"></i>`).join("")}</div></div>`:""}
      ${m.kaputt&&!ok?`<em>Ein Link führt zu einer Seite, die es nicht gibt.</em>`:""}</div>`};
  /* Spur: welche Seiten man schon besucht hat (wie ein Brotkrumen-Pfad) */
  const spur=()=>{const m=M[d.m]||{},L=verlauf.length,zeig=verlauf.slice(-4),falsch=!fertig()&&akt!==start&&!m.kaputt&&seiten[akt]&&akt!==m.ziel;
    return`<div class="ws2-spur${falsch?" falsch":""}"><small>Deine Spur</small>${L>4?`<span class="ws2-k">…</span><i class="ws2-pf">›</i>`:""}${zeig.map((n,k)=>{const h=seiten[n],letzt=k===zeig.length-1;
      return`${k?`<i class="ws2-pf">›</i>`:""}<span class="ws2-k${letzt?" hier":""}${h?"":" tot"}">${letzt?i7Ico("pin","mini"):""}${h?esc(h.titel):"404"}</span>`}).join("")}
      ${falsch?`<em>Nicht das Ziel – klick weiter oder ← zurück</em>`:""}</div>`};
  const seite=n=>{const s=seiten[n];
    if(!s)return`<div class="ws-404"><span class="ws2-robo">${I7_ICONS.robo404}</span><b>404</b><p>Seite nicht gefunden</p><small>Die Datei <code>${wsEsc(n)}</code> gibt es nicht.</small></div>`;
    return`<div class="ws-seite" style="--f:${s.farbe||"#7a5af5"}">${s.menue?`<nav class="ws-menue">${s.menue.map(([t,z])=>`<a data-z="${wsEsc(z)}"${z===n?' class="akt"':""}>${esc(t)}</a>`).join("")}</nav>`:""}
      <div class="ws2-hero">${i7Medaille(`<b class="ws2-bst">${esc((s.titel||"?")[0])}</b>`,s.farbe||"#7a5af5","ws2-hm")}<div><h3>${esc(s.titel)}</h3><p>${s.text||""}</p></div></div>
      ${s.links?.length?`<div class="ws2-tueren">${s.links.map(([t,z])=>`<a data-z="${wsEsc(z)}" class="ws2-tuer">${i7Ico("tuer")}<span>${esc(t)}</span><i>›</i></a>`).join("")}</div>`:""}
      ${s.artikel?.length?`<div class="ws2-artikel">${s.artikel.map(([e,t,x])=>`<div class="ws2-art"><span>${e}</span><b>${esc(t)}</b><p>${esc(x)}</p></div>`).join("")}</div>`:""}</div>`};
  const zeichne=()=>{
    el.innerHTML=laptop(`<div class="kb-feld ws"><div id="wsm">${mission()}</div>
      <div class="ws-browser"><div class="ws-leiste"><button class="ws-zur" id="wszur" aria-label="Zurück" ${verlauf.length>1?"":"disabled"}>←</button><div class="ws-adr">${i7Ico("schloss","mini")} <b id="wsadr">${wsEsc(akt)}</b></div></div>
        <div id="wssp">${spur()}</div><div class="ws-inhalt" id="wsin">${seite(akt)}</div><div class="ws-tipp" id="wstipp"></div></div></div>`,{leiste:"Browser",fort:[d.m,M.length]});
    if(fertig()){tfFertig(el,"Alle Missionen geschafft! 🏁");return}
    binde();if(intro!==d.m){intro=d.m;wsIntro(el,d.m===0?2600:1900)}};
  const binde=()=>{const tp=el.querySelector("#wstipp"),br=el.querySelector(".ws-browser");
    el.querySelectorAll(".ws-inhalt a").forEach(a=>{
      a.onmouseenter=()=>{const r=a.getBoundingClientRect(),b=br.getBoundingClientRect();tp.innerHTML=`${i7Ico("tuer","mini")} führt zu <b>${wsEsc(a.dataset.z)}</b>`;tp.style.left=Math.min(r.left-b.left,b.width-230)+"px";tp.style.top=Math.min(r.bottom-b.top+6,b.height-46)+"px";tp.classList.add("an")};
      a.onmouseleave=()=>tp.classList.remove("an");
      a.onclick=()=>{if(warte)return;tp.classList.remove("an");akt=a.dataset.z;verlauf.push(akt);klicks++;neu()}});
    el.querySelector("#wszur").onclick=()=>{if(verlauf.length<2||warte)return;verlauf.pop();akt=verlauf[verlauf.length-1];klicks++;neu()}};
  const neu=()=>{const i=el.querySelector("#wsin");i.innerHTML=seite(akt);i.classList.remove("rein");void i.offsetWidth;i.classList.add("rein");
    el.querySelector("#wsadr").textContent=akt;el.querySelector("#wszur").disabled=verlauf.length<2;
    /* Nur die Klick-Spuren der Mission ändern, nicht die ganze Karte neu zeichnen (sonst springt die schwebende Medaille, Talib 05.12.) */
    {const m=M[d.m]||{},k=el.querySelector(".ws2-klicks");if(k&&m.max){k.querySelector("small").textContent=`Noch ${Math.max(0,m.max-klicks)} von ${m.max} Klicks`;k.querySelectorAll(".ws-spuren i").forEach((x,j)=>x.classList.toggle("weg",j<klicks))}}el.querySelector("#wssp").innerHTML=spur();binde();pruef();
    /* falsche Seite: Missions-Karte wackelt kurz, damit der Blick dorthin geht */
    {const m=M[d.m]||{},mk=el.querySelector(".ws2-mis");if(mk&&!warte&&!m.kaputt&&akt!==start&&seiten[akt]&&akt!==m.ziel){mk.classList.remove("ms-wackel");void mk.offsetWidth;mk.classList.add("ms-wackel")}}};
  const pruef=()=>{const m=M[d.m];
    if(m.kaputt?!seiten[akt]:akt===m.ziel){warte=true;if(m.max&&klicks>m.max){d.f++}
      el.querySelector("#wsm").innerHTML=mission(true);el.querySelector(".ws-browser").classList.add("treffer");lpSchrei(el,m.kaputt?"KAPUTTEN LINK GEFUNDEN!":"GEFUNDEN!",m.kaputt?"So sieht ein Fehler 404 aus.":"","#19b48f",true);
      d.m++;ctx.speichern();setTimeout(()=>{if(aus)return;warte=false;akt=start;verlauf=[start];klicks=0;zeichne();if(fertig())ctx.geschafft(tfStrafe(punkte,d.f*2))},1900);return}
    if(!seiten[akt])agentSag("Hoppla, 404! Diese Seite gibt es nicht. Geh mit ← zurück.","oops");
    else if(m.max&&klicks===m.max+1)agentSag("Das geht mit weniger Klicks. Zeig mit der Maus auf einen Link – dann siehst du, wohin er führt.","oops")};
  ctx.beimVerlassen(()=>{aus=true});
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f*2));return true}meldung(el,false,"Schaff zuerst alle Missionen im Browser.");return false};
  ctx.loesung=()=>{d.m=M.length;ctx.speichern();zeichne()};
}}}

/* Missions-Einblendung (Talib 09.12.2026: Kinder haben die Missions-Karte links nicht wahrgenommen).
   Die Mission erscheint erst groß mitten im Bildschirm, fliegt dann in ihre Karte links, die Karte blitzt auf und leuchtet danach weiter.
   Antippen überspringt. Bei „weniger Bewegung“: nur kurz groß zeigen, ohne Flug. */
function wsIntro(el,ms=2400){const feld=el.querySelector(".kb-feld.ws"),ziel=el.querySelector(".ws2-mis");if(!feld||!ziel)return;
  el.querySelector(".ws2-intro")?.remove();
  const ov=document.createElement("div");ov.className="ws2-intro";ov.innerHTML=`<div class="ws2-ik">${ziel.outerHTML}<span class="ws2-los">Antippen und los</span></div>`;
  const karte=ov.querySelector(".ws2-mis");karte.removeAttribute("id");feld.append(ov);
  const ruhig=matchMedia("(prefers-reduced-motion: reduce)").matches;let weg=false,t=0;
  const fertig=()=>{ov.remove();ziel.classList.remove("ms-blitz");void ziel.offsetWidth;ziel.classList.add("ms-blitz","ms-wach")};
  const flieg=()=>{if(weg||!ov.isConnected)return;weg=true;clearTimeout(t);
    if(ruhig||!karte.animate)return fertig();
    const a=karte.getBoundingClientRect(),b=ziel.getBoundingClientRect();
    ov.classList.add("geht");
    const an=karte.animate([{transform:"none",opacity:1},{transform:`translate(${b.left-a.left}px,${b.top-a.top}px) scale(${b.width/a.width},${b.height/a.height})`,opacity:.85}],{duration:650,easing:"cubic-bezier(.55,0,.3,1)",fill:"forwards"});
    an.onfinish=fertig};
  ov.addEventListener("pointerdown",e=>{e.preventDefault();flieg()});
  t=setTimeout(flieg,ms)}

/* ===== 2. Code-Röntgen: links der Code, rechts was der Browser daraus macht. Eine Frage → aufs richtige Code-Stück klicken.
   runden:[{teile:[[text,schlüssel]], vorschau:"HTML mit data-k=…", fragen:[[frage, schlüssel, etikett, tipp?]]}] ===== */
function codeKlick({titel,punkte=10,merke,auftrag,runden:R_,art="Code lesen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const R=R_,d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;d.q=d.q||0;d.f=d.f||0;let warte=false;
  const fertig=()=>d.r>=R.length;
  const zeichne=()=>{
    if(fertig()){el.innerHTML=laptop(`<div class="kb-feld ck2"></div>`,{leiste:"Code-Röntgen",fort:[R.length,R.length]});tfFertig(el,"Code durchschaut! 🔍");return}
    const r=R[d.r],q=r.fragen[d.q],gezeigt=r.fragen.slice(0,d.q);
    el.innerHTML=laptop(`<div class="kb-feld ck2"><div class="ck2-frage" id="ckf"><span class="ck2-nr">Frage ${d.q+1} von ${r.fragen.length}</span><b>${q[0]}</b></div>
      <div class="ck2-paar"><div class="ck2-code"><div class="ck2-titel">📝 Das schreibst du</div>
        <div class="ck-zeile">${r.teile.map(([t,k])=>{const g=gezeigt.find(x=>x[1]===k);return`<button class="ck-t${g?" ok":""}" data-k="${k}">${wsFarbe(t)}${g?`<em>${g[2]||""}</em>`:""}</button>`}).join("")}</div></div>
        <div class="ck2-pfeil">➜</div>
        <div class="ck2-browser"><div class="ck2-titel">👀 Das sieht man</div><div class="ck2-seite">${r.vorschau||""}</div></div></div></div>`,{leiste:"Code-Röntgen",fort:[d.r,R.length]});
    gezeigt.forEach(x=>el.querySelectorAll(`.ck2-seite [data-k="${x[1]}"]`).forEach(e=>e.classList.add("an")));
    const fx=lpFx(el);
    el.querySelectorAll(".ck-t").forEach(b=>b.onclick=()=>{if(warte||b.classList.contains("ok"))return;
      if(b.dataset.k===q[1]){warte=true;el.querySelectorAll(`.ck-t[data-k="${q[1]}"]`).forEach(x=>{x.classList.add("ok");x.insertAdjacentHTML("beforeend",`<em>${q[2]||""}</em>`)});
        el.querySelectorAll(`.ck2-seite [data-k="${q[1]}"]`).forEach(e=>e.classList.add("an","neu"));
        fx.jubel(b,lpZuf(["Genau!","Richtig!","Stark!"]));const m=fx.rel(b);lpFunken(el,m.x,m.y,8);d.q++;
        if(d.q>=r.fragen.length){d.q=0;d.r++;ctx.speichern();setTimeout(()=>{warte=false;if(d.r>=R.length){lpSchrei(el,"DURCHSCHAUT!","","#19b48f");zeichne();ctx.geschafft(tfStrafe(punkte,d.f))}else{lpSchrei(el,"NÄCHSTER CODE!","","#7a5af5",true);zeichne()}},1500)}
        else{ctx.speichern();setTimeout(()=>{warte=false;zeichne()},1100)}}
      else{d.f++;ctx.speichern();ctx.fehler();fx.nein(b,"Nicht das!");agentSag(q[3]||"Lies die Frage noch einmal genau.","oops")}})};
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Beantworte zuerst alle Fragen zum Code.");return false};
  ctx.loesung=()=>{d.r=R.length;ctx.speichern();zeichne()};
}}}

/* ===== 3. Code-Baukasten: nummerierte Plätze wie Waggons. Stücke der Reihe nach anklicken (Fallen sind dabei).
   runden:[{ziel:[[ico,was,wert]], teile:[...], extra:[...], warum, vorschau:"HTML"}] ===== */
function codePuzzle({titel,punkte=10,merke,auftrag,runden:R_,art="Code bauen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const R=R_,d=ctx.daten.lp||(ctx.daten.lp={});d.r=d.r||0;d.f=d.f||0;let gelegt=[],warte=false,mix=null;
  const fertig=()=>d.r>=R.length;
  const zeichne=()=>{
    if(fertig()){el.innerHTML=laptop(`<div class="kb-feld cp2"></div>`,{leiste:"Code-Baukasten",fort:[R.length,R.length]});tfFertig(el,"Alles gebaut! 🧩");return}
    const r=R[d.r];if(!mix)mix=lpMisch([...r.teile.map((t,i)=>({t,i})),...(r.extra||[]).map(t=>({t,i:-1}))]);
    el.innerHTML=laptop(`<div class="kb-feld cp2"><div class="cp2-ziel"><span class="cp2-was">Bau:</span>${r.ziel.map(([i,w,v])=>`<span class="cp2-chip"><i>${i}</i><small>${w}</small><b>${v}</b></span>`).join("")}</div>
      <div class="cp2-gleis" id="cpz">${r.teile.map((_,k)=>k<gelegt.length?`<button class="cp2-slot voll" data-g="${k}">${wsFarbe(mix[gelegt[k]].t)}</button>`:`<span class="cp2-slot${k===gelegt.length?" jetzt":""}">${k+1}</span>`).join("")}</div>
      <div class="cp-vorrat">${mix.map((m,k)=>`<button class="cp-t${gelegt.includes(k)?" weg":""}" data-m="${k}">${wsFarbe(m.t)}</button>`).join("")}</div>
      <div class="cp2-ergebnis" id="cpe"></div></div>`,{leiste:"Code-Baukasten",fort:[d.r,R.length]});
    const fx=lpFx(el);
    el.querySelectorAll(".cp-vorrat .cp-t").forEach(b=>b.onclick=()=>{if(warte||b.classList.contains("weg"))return;const k=+b.dataset.m,soll=gelegt.length;
      if(mix[k].i>=0&&r.teile[mix[k].i]===r.teile[soll]){gelegt.push(k);
        if(gelegt.length===r.teile.length){warte=true;zeichne();el.querySelector("#cpz").classList.add("fertig");const e=el.querySelector("#cpe");
          e.innerHTML=`<div class="cp2-fenster"><div class="cp2-fk"><i></i><i></i><i></i><span>👀 So sieht es im Browser aus</span></div><div class="cp2-fi">${r.vorschau||""}</div></div>`;e.classList.add("an");
          lpSchrei(el,"PASST!","","#19b48f",true);d.r++;ctx.speichern();
          setTimeout(()=>{gelegt=[];mix=null;warte=false;zeichne();if(fertig()){lpSchrei(el,"BAUMEISTER!","","#19b48f");ctx.geschafft(tfStrafe(punkte,d.f))}},2600)}
        else{zeichne();el.querySelectorAll(".cp2-slot.voll")[gelegt.length-1]?.classList.add("plopp")}}
      else{d.f++;ctx.speichern();ctx.fehler();fx.nein(b,mix[k].i<0?"Falle!":"Noch nicht dran!");agentSag(mix[k].i<0?(r.warum||"Das gehört nicht in diesen Code."):`Platz ${soll+1} ist dran. Was kommt da hin?`,"oops")}});
    el.querySelectorAll(".cp2-slot.voll").forEach(b=>b.onclick=()=>{if(warte)return;gelegt=gelegt.slice(0,+b.dataset.g);zeichne()})};
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Bau zuerst alle Code-Zeilen.");return false};
  ctx.loesung=()=>{d.r=R.length;ctx.speichern();zeichne()};
}}}

/* ===== 4. Web-Wisch: Karte mit Code oder Dateiname → links / rechts. karten:[[anzeige(HTML), rechts?, grund]] ===== */
const wwText=h=>String(h).replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&amp;/g,"&");
const webWisch=({titel,punkte=10,merke,auftrag,karten,links=["💥","kaputt"],rechts=["✅","klappt"],klein="Code",art="Prüfen",oben="",zeigeMs=0})=>wischSpiel({titel,punkte,merke,auftrag,art,karten,leiste:"Code-Check",zeigeMs,fertigText:"Alles geprüft! 🔍",kls:"ww-karte",stapelCls:"ww-stapel",
  links,rechts,html:k=>`${k[3]?`<div class="ww-oben bild"><span class="ww-bild">${k[3]}</span><em>Das zeigt das Bild</em></div>`:oben?`<div class="ww-oben">${typeof oben==="function"?oben(k):oben}</div>`:""}<div class="ww-box"><small>${i7Ico("datei","mini")} ${klein}</small><code class="ww-code">${lbFarbe(wwText(k[0])).replace(/\n$/,"")}</code></div>`,istRechts:k=>k[1],grund:k=>k[2],
  nachWahl:(el,k,ok,w)=>{const st=el.querySelector(".dc-stapel");if(!st)return;st.querySelector(".ww-erkl")?.remove();const e=document.createElement("div");
    e.className="ww-erkl "+(ok?"gut":"bad");e.innerHTML=ok?`<b>${k[1]?(rechts[0]+" "+rechts[1]):(links[0]+" "+links[1])}</b><span>${k[2]||""}</span>`:`<b>🤔 Nicht ganz</b><span>Schau noch mal genau auf den Code.</span>`;
    st.append(e);requestAnimationFrame(()=>e.classList.add("an"));setTimeout(()=>{e.classList.remove("an");setTimeout(()=>e.remove(),300)},ok?2300:1600)},
  okText:w=>w?lpZuf(["Klappt! ✅","Richtig!"]):lpZuf(["Erwischt! 💥","Kaputt erkannt!"]),fehlText:k=>k[2]?k[2].replace(/<[^>]+>/g,""):"Schau noch mal genau hin."});

/* Code-Check-Bilder: Handy-Breite und Ordner – zeigen nach der Wahl, WARUM es passt oder nicht */
/* Code-Check „Passt aufs Handy?“: echtes Smartphone (Rahmen, Dynamic Island, Statusleiste, Mini-Browser).
   Vor der Wahl nur ein „?“-Platzhalter; nach der richtigen Wahl wächst das Element auf seine echte Breite – und ragt sichtbar heraus. */
function wwHandy(code){const t=wwText(code),m=t.match(/width\s*[=:]\s*"?(\d+)/i),w=m?+m[1]:null,mx=/max-width\s*:\s*100%/i.test(t),txt=/<p/i.test(t),img=/<img|img\s*\{/i.test(t);
  const src=(t.match(/src="([^"]+)"/)||[])[1]||"ball.png",bild=typeof LB_ASSETS!=="undefined"&&LB_ASSETS[src]?LB_ASSETS[src]:null;
  const breite=mx?88:w?w/400*88:88,zu=!mx&&!txt&&w>400,cut=zu?(88/breite*100):100,raus=zu?w-400:0;
  const inhalt=txt?`<span class="wwh2-text"><i></i><i></i><i></i><i></i><i></i></span>`
    :`<span class="wwh2-obj${zu?" zu":""}${img?" img":""}" style="--w:${breite}%;--cut:${cut}%">${img&&bild?`<img src="${bild}" alt="">`:`<em>div</em>`}<b>${mx?"max-width: 100%":w+" px"}</b><span class="wwh2-raus"></span></span>`;
  return`<div class="wwh2"><div class="wwh2-mass"><span>400 px</span></div><div class="wwh2-handy"><div class="wwh2-schirm">
      <div class="wwh2-status"><b>9:41</b><span class="wwh2-insel"></span><i class="wwh2-akku"></i></div>
      <div class="wwh2-url">meine-seite.de</div><div class="wwh2-seite"><span class="wwh2-h"></span>${inhalt}<span class="wwh2-fz"></span><span class="wwh2-fz k"></span></div>
      <div class="wwh2-home"></div></div><span class="wwh2-frage">?</span></div>
    <div class="wwh2-urteil ${zu?"zu":"ok"}">${zu?`↔ ragt ${raus} px heraus`:txt?"Text bricht um ✓":"passt ✓"}</div></div>`}
function wwOrdner(dateien,code){const z=(wwText(code).match(/href="([^"]*)"/)||[])[1]||"",da=dateien.includes(z);
  return`<div class="wwo"><div class="wwo-kopf">${i7Ico("ordner")}<b>meine-seite</b></div><div class="wwo-such">Link sucht: <code>${wsEsc(z)}</code></div><div class="wwo-dateien">${dateien.map(n=>`<span class="wwo-d${n===z?" treffer":""}">${i7Ico("datei")}<i>${n}</i></span>`).join("")}${da?"":`<span class="wwo-d fehlt">${i7Ico("kaputt")}<i>${wsEsc(z)}</i></span>`}</div></div>`}

/* ===== 5. Code-Invasion: UFOs tragen Code-Stücke. Abtippen = Laser. Übt die Sonderzeichen < > / = " ===== */
/* Tasten-Tipp: nur die nächste schwierige Taste, als kleine Tasten-Bilder (PC). Auf dem iPad gibt es stattdessen eine Code-Tastatur. */
const CI_TOUCH=(()=>{try{return matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1}catch(e){return false}})();
const CI_TASTEN={"<":[["&lt;"],"links neben Y"],">":[["⇧","&lt;"]],"/":[["⇧","7"]],"=":[["⇧","0"]],'"':[["⇧","2"]],"#":[["#"],"neben Ä"],"_":[["⇧","-"]],":":[["⇧","."]],"!":[["⇧","1"]],"?":[["⇧","ß"]],"%":[["⇧","5"]],";":[["⇧",","]]," ":[["Leertaste"]]};
const ciTaste=c=>{let t=CI_TASTEN[c];if(!t&&c&&c!==c.toLowerCase()&&/\p{L}/u.test(c))t=[["⇧",c.toLowerCase()]];if(!t)return"";
  return`<span class="ci-tt-was">${c===" "?"␣":wsEsc(c)}</span><span class="ci-tt-gleich">=</span>${t[0].map(k=>`<kbd${k.length>2?' class="breit"':""}>${k}</kbd>`).join('<i>+</i>')}${t[1]?`<small>${t[1]}</small>`:""}`};
function codeInvasion({titel,punkte=15,merke,auftrag,wellen:W_,boss,art="Tippen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const L=leicht(),W=[...W_.map(w=>({...w,n:L?Math.ceil(w.n*.6):w.n})),...(boss?[{s:"MUTTERSCHIFF!",sub:"Tipp die ganze Zeile!",boss}]:[])];
  const d=ctx.daten.lp||(ctx.daten.lp={});d.f=d.f||0;let w=-1,treffer=0,us=[],raf=0,letzt=performance.now(),live=false,aus=false,lock=null;const tims=[];
  el.innerHTML=laptop(`<div class="kb-feld ti ci${CI_TOUCH?" touch":""}"><div class="ti-feld" id="tif">${Array.from({length:40},(_,i)=>`<i class="ti-stern" style="left:${(i*53)%100}%;top:${(i*37)%92}%;--v:${(i%7)*.3}s"></i>`).join("")}<div class="ti-kanone" id="tik">🚀</div></div><div class="ar-zahl" id="tiz">🛸 bereit</div><div class="ci-tt" id="citt"></div>${CI_TOUCH?'<div class="ci-pad" id="cipad"></div>':""}</div>`,{leiste:"Code-Invasion"});
  const F=el.querySelector("#tif"),fx=lpFx(el),z=el.querySelector("#tiz"),FARB=["#ff9fb8","#8fe0a8","#ffbf7a","#c3a6ff","#8fb8ff"];
  if(d.fertig){tfFertig(el,"Code-Invasion abgewehrt! 🌍");ctx.pruefer=()=>{ctx.geschafft(punkte);return true};return}
  const wort=(t,i)=>[...t].map((c,k)=>`<span class="${k<i?"ok":k===i?"jetzt":""}">${c===" "?"&nbsp;":wsEsc(c)}</span>`).join("");
  const neu=()=>{const W0=W[w],frei=W0.woerter.filter(t=>!us.some(u=>u.t[0]===t[0])),t=lpZuf(frei.length?frei:W0.woerter),b=document.createElement("div");b.className="ti-ufo ci-ufo";
    b.innerHTML=UFO(lpZuf(FARB))+`<b class="ci-wort">${wort(t,0)}</b>`;const u={el:b,t,i:0,x:20+Math.random()*(F.clientWidth-200),y:-80};F.append(b);us.push(u)};
  const laser=u=>{const k=el.querySelector("#tik"),a=fx.rel(k),b=fx.rel(u.el),s=document.createElement("i");s.className="ti-laser";
    const len=Math.hypot(b.x-a.x,b.y-a.y),ang=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;s.style.cssText=`left:${a.x}px;top:${a.y}px;width:${len}px;transform:rotate(${ang}deg)`;fx.schirm.append(s);setTimeout(()=>s.remove(),180);
    k.style.transform=`rotate(${ang+45}deg)`};
  const weiter=()=>{live=false;lock=null;buf="";us.forEach(u=>u.el.remove());us=[];
    if(w===W.length-1){lpSchrei(el,"INVASION GESTOPPT!","Du tippst Code wie ein Profi!","#19b48f");d.fertig=true;ctx.speichern();tims.push(setTimeout(()=>{tfFertig(el,"Code-Invasion abgewehrt! 🌍");ctx.geschafft(tfStrafe(punkte,d.f))},1500));return}
    if(w>=0)lpSchrei(el,"WELLE GESCHAFFT!","","#19b48f",true);tims.push(setTimeout(welle,w>=0?1100:0))};
  const welle=()=>{if(aus)return;w++;treffer=0;const W0=W[w];lpSchrei(el,W0.s,W0.sub);
    tims.push(setTimeout(()=>{live=true;pad();if(W0.boss){const b=document.createElement("div");b.className="ti-ufo ci-ufo boss ci-boss";b.innerHTML=UFO("#7a5af5")+`<b class="ci-wort">${wort(W0.boss,0)}</b>`;
      const u={el:b,t:W0.boss,i:0,x:Math.max(10,F.clientWidth/2-200),y:24,boss:true};F.append(b);us.push(u);lock=u;z.innerHTML=`🛸 <b>0</b> / ${W0.boss.length} Zeichen`}else z.innerHTML=`🛸 <b>0</b> / ${W0.n}`},1500))};
  const schleife=t=>{if(aus)return;const dt=Math.min(.05,(t-letzt)/1000);letzt=t;
    if(live&&!W[w].boss&&us.length<2&&treffer+us.length<W[w].n)neu();
    const H=F.clientHeight-(CI_TOUCH?(el.querySelector("#cipad")?.offsetHeight||0)+10:0);for(const u of us.slice()){if(!u.boss){u.y+=(L?12:17+w*5)*dt;if(u.y>H-70){u.el.classList.add("weg");us=us.filter(x=>x!==u);if(lock===u)lock=null;if(!us.some(x=>buf&&x.t.startsWith(buf)))buf="";setTimeout(()=>u.el.remove(),300);agentSag("Eins ist durch! Weiter so!","oops")}}
      u.el.style.transform=`translate(${u.x}px,${u.y}px)`}
    tippHilfe();raf=requestAnimationFrame(schleife)};
  let ttAlt=null,fehlerZ="";const tt=el.querySelector("#citt");
  const tippHilfe=()=>{const u=lock||us.filter(x=>!x.boss||true).sort((a,b)=>b.y-a.y)[0];const c=live&&u?u.t[u.i]:null;const k=(c||"")+"|"+fehlerZ;if(k===ttAlt)return;ttAlt=k;
    const h=c&&!CI_TOUCH?ciTaste(c):"";tt.innerHTML=h;tt.classList.toggle("an",!!h);tt.classList.toggle("fehler",!!fehlerZ&&!!h)};
  /* iPad: Code-Tastatur mit allen Zeichen der aktuellen Welle */
  const pad=()=>{const p=el.querySelector("#cipad");if(!p||w<0)return;const W0=W[w],z=[...new Set([...(W0.boss?[W0.boss]:W0.woerter)].join(""))];
    const sorte=c=>/[a-zäöüß]/i.test(c)?0:/[0-9]/.test(c)?1:2;z.sort((a,b)=>sorte(a)-sorte(b)||a.localeCompare(b));
    p.innerHTML=z.map(c=>`<button class="ci-key${sorte(c)===2?" sonder":""}" data-c="${wsEsc(c)}">${c===" "?"␣":wsEsc(c)}</button>`).join("");
    p.querySelectorAll(".ci-key").forEach(b=>b.onpointerdown=e=>{e.preventDefault();b.classList.remove("druck");void b.offsetWidth;b.classList.add("druck");tipp({key:b.dataset.c,preventDefault(){}})})};
  /* Tippen: Alle UFOs, deren Anfang zum Getippten passt, bleiben Kandidaten (viele Wörter beginnen mit „<“).
     Fehler nur, wenn KEIN UFO mehr passt – so wird nie das falsche UFO „festgehalten“ (Talib 04.12.). */
  let buf="";
  const tipp=e=>{if(!live||aus)return;if(e.key.length!==1||(e.ctrlKey||e.metaKey)&&!e.altKey)return;if(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;e.preventDefault();const k=e.key,W0=W[w];
    us=us.filter(x=>x.el.isConnected&&!x.el.classList.contains("weg"));
    const neuBuf=buf+k,kand=us.filter(x=>x.t.startsWith(neuBuf)).sort((a,b)=>b.y-a.y);
    if(!kand.length){d.f++;ctx.speichern();fx.blitz();fehlerZ=k;setTimeout(()=>{fehlerZ="";},900);
      const alt=us.filter(x=>buf&&x.t.startsWith(buf)).sort((a,b)=>b.y-a.y)[0];const soll=alt?alt.t[buf.length]:null;
      agentSag(soll?`Gesucht: ${soll===" "?"Leertaste":soll}`:`Kein UFO fängt mit ${k} an.`,"oops");return}
    buf=neuBuf;
    us.forEach(x=>{const an=kand.includes(x);x.i=an?buf.length:0;x.el.classList.toggle("lock",an&&x===kand[0]);x.el.querySelector(".ci-wort").innerHTML=wort(x.t,x.i)});
    const u=kand[0];lock=u;laser(u);
    if(W0.boss)z.innerHTML=`🛸 <b>${u.i}</b> / ${u.t.length} Zeichen`;
    const fertig=kand.find(x=>x.i>=x.t.length);
    if(fertig){const u=fertig;const m=fx.rel(u.el);lock=null;buf="";us=us.filter(x=>x!==u);us.forEach(x=>{x.i=0;x.el.classList.remove("lock");x.el.querySelector(".ci-wort").innerHTML=wort(x.t,0)});
      u.el.classList.add("platzt");setTimeout(()=>u.el.remove(),300);lpFunken(el,m.x,m.y,u.boss?24:10,u.boss?"#ff5a4f":"#ffd23f");
      fx.pop(m.x,m.y-40,lpZuf(["Treffer!","ZAP!","Weg!","BÄM!"]),"#0f7a5f");
      if(W0.boss){weiter();return}treffer++;z.innerHTML=`🛸 <b>${treffer}</b> / ${W0.n}`;if(treffer>=W0.n)weiter()}};
  document.addEventListener("keydown",tipp);
  ctx.beimVerlassen(()=>{aus=true;cancelAnimationFrame(raf);tims.forEach(clearTimeout);document.removeEventListener("keydown",tipp)});
  lpLos(el,()=>{raf=requestAnimationFrame(schleife);weiter()},()=>aus);
  ctx.pruefer=()=>{if(d.fertig){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Wehr zuerst alle Wellen ab.");return false};
  ctx.loesung=()=>{d.fertig=true;ctx.speichern()};
}}}

/* ===== Beispiel-Zeile: nach einer richtigen Antwort erscheint kurz echter Code (Talib 04.12.) ===== */
function lpBeispiel(el,code,anker){const s=el.querySelector("#oss");if(!s||!code)return;
  /* 07.12.2026 (Talib: „das Beispiel verdeckt immer das Spiel“): der Code erscheint jetzt in der Taskleiste unten im Laptop-Bildschirm,
     wie eine Systemmeldung. Er verdeckt nichts vom Spielfeld und bleibt 5 s oder bis zur nächsten richtigen Antwort stehen. */
  document.querySelectorAll(".lp-bsp,.os-bsp").forEach(x=>x.remove());
  const L=s.querySelector(".os-leiste");if(!L)return;
  const b=document.createElement("span");b.className="os-bsp";b.setAttribute("role","status");
  b.innerHTML=`<small>So sieht das im Code aus</small><code>${lbFarbe(String(code).replace(/\s*\n\s*/g," ").trim())}</code>`;
  L.append(b);L.classList.add("mit-bsp");
  const c=b.querySelector("code");let f=1.02;while(c.scrollWidth>c.clientWidth+1&&f>.7){f-=.04;c.style.fontSize=f+"rem"}
  requestAnimationFrame(()=>b.classList.add("an"));clearTimeout(lpBeispiel.t);
  lpBeispiel.t=setTimeout(()=>{b.classList.remove("an");setTimeout(()=>{b.remove();if(!L.querySelector(".os-bsp"))L.classList.remove("mit-bsp")},450)},5200)}

/* ===== 6. Vorlese-Check (05.12.): echtes Bild links, rechts ein Bildschirmleser. Das Kind wählt den alt-Text,
   der Leser „liest“ ihn vor (als Text in der Sprechblase). Richtig: das Bild wird dunkel – so erlebt es ein blinder Mensch,
   und trotzdem weiß man, was zu sehen ist. runden:[{bild:"ball.png", gut:"…", schlecht:[["text","warum schlecht"],…]}] ===== */
function vorleseCheck({titel,punkte=10,merke,auftrag,runden:R_,art="Barrierefrei"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const R=weniger(R_,.7,3),d=ctx.daten.lp||(ctx.daten.lp={});d.i=d.i||0;let warte=false,tipp=0;
  const fertig=()=>d.i>=R.length;
  ctx.beimVerlassen(()=>clearInterval(tipp));
  const zeichne=()=>{if(fertig()){el.innerHTML=laptop(`<div class="kb-feld vl"></div>`,{leiste:"Vorlese-Check",fort:[R.length,R.length]});tfFertig(el,"Alle Bilder gut beschrieben! 🔊");return}
    const r=R[d.i],opt=r.mix||(r.mix=lpMisch([[r.gut,null],...r.schlecht]));
    el.innerHTML=laptop(`<div class="kb-feld vl"><div class="vl-bild"><div class="vl-rahmen"><img src="${LB_ASSETS[r.bild]||""}" alt=""><div class="vl-dunkel"><span>🙈</span><b>So „sieht“ es ein blinder Mensch</b></div></div>
        <small>Bild ${d.i+1} von ${R.length} · <code>${wsEsc(r.bild)}</code></small></div>
      <div class="vl-leser"><div class="vl-kopf"><span class="vl-lsp"><i></i><i></i><i></i></span><b>Bildschirmleser</b></div>
        <div class="vl-blase" id="vlb"><em>Welchen alt-Text soll ich vorlesen?</em></div>
        <div class="vl-opt">${opt.map(([t],k)=>`<button class="vl-o" data-k="${k}"><code>alt="<b>${wsEsc(t)}</b>"</code></button>`).join("")}</div></div></div>`,{leiste:"Vorlese-Check",fort:[d.i,R.length]});
    const B=el.querySelector("#vlb"),fx=lpFx(el);
    const tippe=(text,fertigFn)=>{clearInterval(tipp);let n=0;B.innerHTML=`<span class="vl-sagt">💬 </span><span class="vl-txt"></span>`;const T=B.querySelector(".vl-txt");el.querySelector(".vl-lsp").classList.add("an");
      tipp=setInterval(()=>{n++;T.textContent=text.slice(0,n);if(n>=text.length){clearInterval(tipp);el.querySelector(".vl-lsp")?.classList.remove("an");fertigFn&&fertigFn()}},28)};
    el.querySelectorAll(".vl-o").forEach(b=>b.onclick=()=>{if(warte||b.disabled)return;warte=true;const [t,warum]=opt[+b.dataset.k],gesagt=t.trim()?`Bild: ${t}`:"(Stille – der Leser sagt gar nichts)";
      el.querySelectorAll(".vl-o").forEach(x=>x.classList.remove("liest"));b.classList.add("liest");
      tippe(`„${gesagt}“`,()=>{b.classList.remove("liest");
        if(warum==null){b.classList.add("gut");el.querySelector(".vl-bild").classList.add("blind");B.insertAdjacentHTML("beforeend",`<p class="vl-urteil gut">✓ Jetzt weiß man, was auf dem Bild ist – auch ohne es zu sehen.</p>`);
          const m=fx.rel(b);lpFunken(el,m.x,m.y,10);fx.popAn(b,lpZuf(["Genau!","Gut beschrieben!","Stark!"]),"#0f7a5f",0,-30);d.i++;ctx.speichern();
          setTimeout(()=>{warte=false;zeichne();if(fertig()){lpSchrei(el,"ALLES VORGELESEN!","","#19b48f");ctx.geschafft(punkte)}},2600)}
        else{ctx.fehler();b.classList.add("schlecht");b.disabled=true;B.insertAdjacentHTML("beforeend",`<p class="vl-urteil">✗ ${warum}</p>`);fx.wackel(b);warte=false}})})};
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(punkte);return true}meldung(el,false,"Wähl zuerst für jedes Bild einen alt-Text.");return false};
  ctx.loesung=()=>{d.i=R.length;ctx.speichern();zeichne()};
}}}
