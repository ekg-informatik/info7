/* ===== Prompt-Werkstatt (WP7 Stunde 21, neu 06.12.2026) =====
   Simulierte KI (Talib 04.12.: erst simuliert, echte KI nur mit Okay der Schule). Das Kind baut Prompts aus Bausteinen,
   die KI baut daraus eine Planetenseite. Was im Prompt fehlt, muss die KI raten – das sieht man sofort.
   Sechs Prompt-Bausteine in festen Farben: Ziel, Thema, Aufbau, Aussehen, Zielgruppe, Details.
   Kein freier Text erscheint je auf einer Seite: Auch beim Selbst-Tippen (Profi) liest die KI nur Stichwörter heraus
   und baut die Seite aus vorbereiteten Teilen. Keine Emojis: eigene Symbole (I7_ICONS). */
I7_ICONS.planet=`<svg viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="10.5" ry="3.6" fill="none" stroke="#e0a500" stroke-width="2" transform="rotate(-18 12 12)"/><circle cx="12" cy="12" r="6.4" fill="#2f6fd6" ${I7_K}/><path d="M5.2 13.4a10.5 3.6 -18 0 0 13.9-4.4" fill="none" stroke="#e0a500" stroke-width="2" stroke-linecap="round"/></svg>`;
I7_ICONS.bloecke=`<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="5" rx="1.5" fill="#19b48f" ${I7_K}/><rect x="3" y="10" width="11" height="5" rx="1.5" fill="#8fe0a8" ${I7_K}/><rect x="16" y="10" width="5" height="5" rx="1.5" fill="#19b48f" ${I7_K}/><rect x="3" y="17" width="18" height="4" rx="1.5" fill="#8fe0a8" ${I7_K}/></svg>`;
I7_ICONS.pinsel=`<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2.1-1 1.6-2.2-.5-1.3.4-2.4 1.8-2.4H18a3 3 0 0 0 3-3C21 7 17 3 12 3z" fill="#fff" ${I7_K}/><circle cx="7.4" cy="11" r="1.7" fill="#f2643b"/><circle cx="9.8" cy="6.9" r="1.7" fill="#ffd23f"/><circle cx="14.4" cy="6.7" r="1.7" fill="#19b48f"/><circle cx="17.2" cy="10.6" r="1.7" fill="#2f6fd6"/></svg>`;
I7_ICONS.leute=`<svg viewBox="0 0 24 24"><circle cx="8.5" cy="8" r="3.1" fill="#ffd23f" ${I7_K}/><path d="M2.8 20.5a5.7 5.7 0 0 1 11.4 0z" fill="#ffd23f" ${I7_K}/><circle cx="16.4" cy="9.2" r="2.6" fill="#ffbf7a" ${I7_K}/><path d="M12.6 20.5a4.8 4.8 0 0 1 9.4 0z" fill="#ffbf7a" ${I7_K}/></svg>`;
I7_ICONS.stern=`<svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 5.9 6.4.9-4.6 4.5 1.1 6.4L12 17.3l-5.8 3 1.1-6.4-4.6-4.5 6.4-.9z" fill="#ffd23f" ${I7_K}/></svg>`;
I7_ICONS.nein=`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="#ff5a4f" ${I7_K}/><path d="M8.6 8.6l6.8 6.8M15.4 8.6l-6.8 6.8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`;
I7_ICONS.senden=`<svg viewBox="0 0 24 24"><path d="M3 11.5L21 3l-6.5 18-3.2-7.3z" fill="#fff" ${I7_K}/><path d="M11.3 13.7L21 3" ${I7_K} fill="none"/></svg>`;
I7_ICONS.schild=`<svg viewBox="0 0 24 24"><path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z" fill="#2f6fd6" ${I7_K}/><path d="M8.3 12.2l2.6 2.6 4.8-5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const PW_M={ziel:["Ziel","ziel"],thema:["Thema","planet"],aufbau:["Aufbau","bloecke"],farbe:["Aussehen","pinsel"],wer:["Zielgruppe","leute"],detail:["Details","lupe"]};
const PW_REIHE=["ziel","thema","aufbau","farbe","wer","detail"];
const pwUeber=id=>"über "+wkP(id).h1.replace(/^Der /,"den ").replace(/^Die /,"die ");
const pwDem=id=>wkP(id).h1.replace(/^Der /,"dem ").replace(/^Die /,"der ");
/* Alle Bausteine. themen = Planeten, die als Thema angeboten werden. Schlechte Bausteine stehen mitten in ihrer Reihe. */
function pwBausteine(themen){return[
  ["z_seite","ziel","Erstelle eine Infoseite","ziel",s=>s.art="seite"],
  ["z_gedicht","ziel","Schreib ein Gedicht","ziel",s=>s.art="gedicht"],
  ["x_krass","ziel","mach was Krasses","ziel",null,"„Was Krasses“ – die KI weiß nicht, was sie bauen soll.",1],
  ...themen.map(id=>["t_"+id,"thema",pwUeber(id),"thema",s=>s.planet=id]),
  ["t_alle","thema","über Planeten","thema",s=>s.planet="?","„Über Planeten“ ist zu ungenau. Die KI muss raten, welcher gemeint ist.",1],
  ["a_bild","aufbau","mit einem Bild","",s=>s.img=1],
  ["a_abs","aufbau","mit zwei Absätzen","",s=>s.p=2],
  ["a_liste","aufbau","mit Steckbrief-Liste","",s=>s.ul=1],
  ["a_link","aufbau","mit Link zu den Rekorden","",s=>s.a=1],
  ["f_dunkel","farbe","dunkler Hintergrund","bg",s=>{s.bg="midnightblue";s.fg="white"}],
  ["f_hell","farbe","heller Hintergrund","bg",s=>{s.bg="lightyellow";s.fg="navy"}],
  ["x_bunt","farbe","schön bunt","",s=>s.bunt=1,"„Schön bunt“ – die KI nimmt irgendwelche Farben. Nenn genaue Farben!",1],
  ["f_gold","farbe","Überschrift gold","h1",s=>s.h1="gold"],
  ["f_rot","farbe","Überschrift dunkelrot","h1",s=>s.h1="darkred"],
  ["f_font","farbe","Schrift Verdana","",s=>s.font="Verdana"],
  ["w_k5","wer","für Klasse 5","wer",s=>s.wer="k5"],
  ["w_profi","wer","für Forscher","wer",s=>s.wer="profi"],
  ["x_alle","wer","für alle irgendwie","wer",null,"„Für alle irgendwie“ hilft nicht. Für wen genau?",1],
  ["d_fakt","detail","mit Fun Fact","",s=>s.fakt=1],
  ["d_unter","detail","mit Bildunterschrift","",s=>s.unter=1],
  ["x_schnell","detail","bitte schnell!!!","",null,"Druck und Ausrufezeichen machen das Ergebnis nicht besser.",1],
].map(([id,m,t,g,fx,warum,schlecht])=>({id,m,t,g,fx,warum,schlecht:!!schlecht}))}
const PW_START=()=>({art:null,planet:null,img:0,p:1,ul:0,a:0,bg:"white",fg:"black",h1:"black",font:"Times New Roman",wer:"",fakt:0,unter:0,bunt:0});
function pwSpec(ids,alle){const s=PW_START();ids.forEach(i=>alle.find(b=>b.id===i)?.fx?.(s));return s}
/* Vergleich Ziel ↔ KI-Ergebnis, je Prompt-Baustein */
const PW_VGL={ziel:s=>s.art,thema:s=>s.planet,aufbau:s=>[s.img,s.p,s.ul,s.a].join(),farbe:s=>[s.bg,s.fg,s.h1,s.font,s.bunt].join(),wer:s=>s.wer,detail:s=>[s.fakt,s.unter].join()};
const pwVergleich=(ist,soll)=>PW_REIHE.map(k=>[k,String(PW_VGL[k](ist))===String(PW_VGL[k](soll))]);
/* Text je Zielgruppe: Klasse 5 = die einfachen Sätze, Forscher = Fachchinesisch, ohne Angabe = lang und nichtssagend */
function pwTexte(s,id){const P=wkP(id),S=P.saetze.map(([a,b])=>a+" "+b);
  if(s.wer==="k5")return[S[0],S[1]];
  if(s.wer==="profi")return[`Albedo, Exzentrizität und Inklination bestimmen die Bahnparameter im heliozentrischen System.`,`Die mittlere Oberflächentemperatur liegt bei ${P.steck[5][2]}, abhängig von der Dichte der Atmosphäre.`];
  return[`${P.h1} ist ein Himmelskörper. Viele Menschen haben sich schon mit ${pwDem(id)} beschäftigt.`,`Es gibt sehr viel darüber zu sagen und man könnte noch lange weiterschreiben.`]}
/* Die KI rät, wenn kein genauer Planet im Prompt steht */
const pwRat=(soll,n=0)=>{const l=WK_IDS.filter(x=>x!==soll);return l[(n*3+4)%l.length]};
function pwSeite(s,rat){
  if(!s.art)return`<div class="pw-antwort"><span class="pm2-botav">${PM_BOT}</span><p>Was soll ich denn machen? Eine Seite, ein Bild, ein Gedicht? Ich schreibe einfach mal etwas:<br><i>„Planeten sind rund.“</i></p></div>`;
  const id=s.planet&&s.planet!=="?"?s.planet:rat,P=wkP(id);
  if(s.art==="gedicht")return`<div class="pw-antwort gedicht"><span class="pm2-botav">${PM_BOT}</span><p><b>Ein Gedicht ${esc(pwUeber(id))}</b><br>${esc(P.name)}, so fern,<br>ich hab dich gern.<br>Du drehst dich sacht<br>bei Tag und Nacht.</p></div>`;
  let {bg,fg,h1,font}=s;if(s.bunt){bg="#ff3fd0";fg="#fff200";h1="#00ff6a"}
  const ff=font==="Times New Roman"?'"Times New Roman",Times,serif':font+",sans-serif",T=pwTexte(s,id);
  return`<div class="wk-web pw-web" style="background:${bg};color:${fg};font-family:${ff}">${s.planet&&s.planet!=="?"?"":`<span class="pw-geraten">geraten</span>`}
    <h1 style="color:${h1}">${esc(P.h1)}</h1>
    ${s.img?`<div class="pw-bild">${planetSVG(id)}${s.unter?`<small>Bild: ${esc(P.h1)}</small>`:""}</div>`:""}
    ${T.slice(0,s.p).map(t=>`<p>${esc(t)}</p>`).join("")}
    ${s.ul?`<ul>${WK_SEITEN["index.html"].liste(P).map(([,l,w])=>`<li>${esc(l)}: ${esc(w)}</li>`).join("")}</ul>`:""}
    ${s.fakt?`<div class="pw-fakt"><b>Fun Fact</b> ${esc(P.saetze[2][1])}</div>`:""}
    ${s.a?`<p><a>Zu den Rekorden →</a></p>`:""}</div>`}
const pwBrowser=(inhalt,adr,cls="")=>`<div class="wk-browser pw-browser ${cls}"><div class="wk-bl"><i></i><i></i><i></i><span class="wk-adr">${adr}</span></div><div class="wk-rahmen pw-r">${inhalt}</div></div>`;
const pwEinpassen=el=>requestAnimationFrame(()=>el.querySelectorAll(".pw-r").forEach(r=>{if(r.firstElementChild?.classList.contains("wk-web"))wkEinpassen(r)}));
/* Prompt als Text mit farbigen Markierungen */
const pwText=(ids,alle,klick)=>ids.map(i=>{const b=alle.find(x=>x.id===i);if(!b)return"";return`<${klick?"button":"span"} class="pw-m m-${b.schlecht?"schlecht":b.m}" data-id="${b.id}">${esc(b.t)}</${klick?"button":"span"}>`}).join(" ");
const pwIco=k=>i7Ico(PW_M[k][1],"pw-i");
const pwVglHTML=(v)=>`<div class="pw-vgl">${v.map(([k,ok])=>`<span class="pw-v ${ok?"ok":"nein"}" title="${PW_M[k][0]}">${i7Ico(ok?"haken":"nein","pw-i")}${PW_M[k][0]}</span>`).join("")}</div>`;
const pwMission=(m,mein)=>m.map(i=>i==="t_mein"?"t_"+mein:i);
const pwThemen=(soll,n)=>{const l=WK_IDS.filter(x=>x!==soll),a=l[(n*2+1)%l.length];return WK_IDS.filter(x=>x===soll||x===a)};
const pwSollPlanet=ids=>(ids.find(i=>/^t_/.test(i)&&i!=="t_alle")||"t_mars").slice(2);
const PW_SAUBER=ids=>alle=>!ids.some(i=>alle.find(b=>b.id===i)?.schlecht);

/* Baustein-Auswahl: tippen = rein/raus, gleiche Gruppe ersetzt sich */
function pwWaehle(wahl,b,alle){const i=wahl.indexOf(b.id);if(i>=0){wahl.splice(i,1);return false}
  if(b.g){const alt=wahl.findIndex(x=>{const y=alle.find(z=>z.id===x);return y&&y.g===b.g});if(alt>=0)wahl.splice(alt,1)}
  wahl.push(b.id);return true}
const pwPool=(alle,wahl)=>`<div class="pw-pool">${PW_REIHE.map(k=>`<div class="pw-reihe m-${k}"><span class="pw-rk" title="${PW_M[k][0]}">${pwIco(k)}<small>${PW_M[k][0]}</small></span><span class="pw-chips">${alle.filter(b=>b.m===k).map(b=>`<button class="pw-bs${wahl.includes(b.id)?" an":""}" data-id="${b.id}">${esc(b.t)}</button>`).join("")}</span></div>`).join("")}</div>`;

/* ===== 1. Prompt-Bauer: Zielbild nachbauen. missionen:[[Baustein-IDs der Lösung]] („t_mein“ = Planet des Kindes) ===== */
function promptBauer({titel,punkte=15,merke,auftrag,missionen,art="Prompt"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten;d.r=d.r||0;d.f=d.f||0;d.wahl=d.wahl||[];let warte=false,ist=null;const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));
  const mein=wkMein(),N=missionen.length,fertig=()=>d.r>=N;
  const lage=()=>{const ziel=pwMission(missionen[Math.min(d.r,N-1)],mein),soll=pwSollPlanet(ziel),alle=pwBausteine(pwThemen(soll,d.r));return{ziel,soll,alle,spec:pwSpec(ziel,alle)}};
  const zeichne=()=>{
    if(fertig()){el.innerHTML=laptop(`<div class="kb-feld wk pw"></div>`,{leiste:"Prompt-Werkstatt",fort:[N,N]});tfFertig(el,"Alle Aufträge erledigt!");return}
    const {alle,spec,soll}=lage(),rat=pwRat(soll,d.r),v=ist?pwVergleich(ist,spec):null,sauber=PW_SAUBER(d.wahl)(alle),geschafftR=v&&v.every(x=>x[1])&&sauber;
    el.innerHTML=laptop(`<div class="kb-feld wk pw">${WK_STERNE}
      <div class="pw-links"><div class="pw-prompt"><div class="pw-pk"><b>${i7Ico("senden","pw-i")} Dein Prompt</b><small>${N>1?`Auftrag ${d.r+1} von ${N}`:"Tipp Bausteine an"}</small></div>
          <div class="pw-text">${d.wahl.length?pwText(d.wahl,alle,true):`<span class="pw-leer">Tipp unten Bausteine an. Nochmal tippen = wieder raus.</span>`}</div></div>
        ${pwPool(alle,d.wahl)}</div>
      <div class="pw-spalte"><div class="pw-schild">${i7Ico("ziel","pw-i")} So soll es aussehen</div>${pwBrowser(pwSeite(spec,rat),"ziel","pw-zb")}</div>
      <div class="pw-spalte"><div class="pw-schild ki"><span class="pw-botmini">${PM_BOT}</span> KI-Ergebnis<button class="btn pw-senden" id="pws"${d.wahl.length?"":" disabled"}>Senden ${i7Ico("senden","pw-i")}</button></div>
        ${pwBrowser(ist?pwSeite(ist,rat):`<div class="pw-wartet"><span class="pm2-botav gross">${PM_BOT}</span><p>Bau deinen Prompt und schick ihn ab.</p></div>`,"ki-ergebnis","pw-kb")}
        ${v?pwVglHTML(v):""}${geschafftR?`<button class="btn pw-weiter" id="pww">${d.r+1<N?"Nächster Auftrag":"Fertig"}</button>`:""}</div></div>`,{leiste:"Prompt-Werkstatt",fort:[d.r,N]});
    pwEinpassen(el);binde(alle,spec,rat)};
  const binde=(alle,spec,rat)=>{const fx=lpFx(el);
    el.querySelectorAll(".pw-bs,.pw-m").forEach(x=>x.onclick=()=>{if(warte)return;const b=alle.find(y=>y.id===x.dataset.id);const rein=pwWaehle(d.wahl,b,alle);
      if(rein&&b.schlecht)agentSag(b.warum,"oops");ist=null;ctx.speichern();zeichne()});
    el.querySelector("#pws").onclick=()=>{if(warte||!d.wahl.length)return;warte=true;
      el.querySelector(".pw-browser.pw-kb .pw-r").innerHTML=`<div class="pm2-bot"><span class="pm2-botav">${PM_BOT}</span><span class="pm2-denkt"><i></i><i></i><i></i><small>KI denkt nach …</small></span></div>`;
      tims.push(setTimeout(()=>{warte=false;if(!el.isConnected)return;ist=pwSpec(d.wahl,alle);const v=pwVergleich(ist,spec),sauber=PW_SAUBER(d.wahl)(alle);
        zeichne();const k=el.querySelector(".pw-browser.pw-kb");
        if(v.every(x=>x[1])&&sauber){lpSchrei(el,"VOLLTREFFER!","Genauer Prompt = genau das Ergebnis","#19b48f");fx.jubel(k,"Wow!")}
        else{d.f++;ctx.speichern();const falsch=v.filter(x=>!x[1]).map(x=>PW_M[x[0]][0]);
          agentSag(falsch.length?`Vergleich mal genau: Bei ${falsch.join(", ")} passt es noch nicht.`:"Fast! Nimm die grauen Bausteine raus – die helfen der KI nicht.","oops")}},1100))};
    const w=el.querySelector("#pww");if(w)w.onclick=()=>{d.r++;d.wahl=[];ist=null;ctx.speichern();zeichne();if(fertig())ctx.geschafft(tfStrafe(punkte,d.f))}};
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Bau zuerst für jeden Auftrag den passenden Prompt.");return false};
  ctx.loesung=()=>{d.r=N;d.wahl=[];ctx.speichern();zeichne()};
}}}

/* ===== 2. Prompt-Detektiv: Was fehlt im Prompt? runden:[{ziel:[IDs], weg:"farbe"}] – der Prompt ist das Ziel ohne den Baustein „weg“ ===== */
function promptDetektiv({titel,punkte=10,merke,auftrag,runden:R,art="Prompt"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten;d.r=d.r||0;d.f=d.f||0;let warte=false;const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));
  const mein=wkMein(),N=R.length,fertig=()=>d.r>=N;
  const zeichne=()=>{
    if(fertig()){el.innerHTML=laptop(`<div class="kb-feld wk pw"></div>`,{leiste:"Prompt-Detektiv",fort:[N,N]});tfFertig(el,"Fall gelöst!");return}
    const r=R[d.r],ziel=pwMission(r.ziel,mein),soll=pwSollPlanet(ziel),alle=pwBausteine(pwThemen(soll,d.r)),prompt=ziel.filter(i=>alle.find(b=>b.id===i)?.m!==r.weg),rat=pwRat(soll,d.r+2);
    el.innerHTML=laptop(`<div class="kb-feld wk pw pw-det">${WK_STERNE}
      <div class="pw-links"><div class="pw-prompt"><div class="pw-pk"><b>${i7Ico("lupe","pw-i")} Dieser Prompt wurde geschickt</b><small>Fall ${d.r+1} von ${N}</small></div><div class="pw-text">${pwText(prompt,alle,false)}</div></div>
        <div class="pw-frage"><b>Welcher Baustein fehlt im Prompt?</b><div class="pw-wahl">${PW_REIHE.map(k=>`<button class="pw-mw m-${k}" data-k="${k}">${pwIco(k)}${PW_M[k][0]}</button>`).join("")}</div></div></div>
      <div class="pw-spalte"><div class="pw-schild">${i7Ico("ziel","pw-i")} Gewünscht war</div>${pwBrowser(pwSeite(pwSpec(ziel,alle),rat),"ziel","pw-zb")}</div>
      <div class="pw-spalte"><div class="pw-schild ki"><span class="pw-botmini">${PM_BOT}</span> Das kam heraus</div>${pwBrowser(pwSeite(pwSpec(prompt,alle),rat),"ki-ergebnis","pw-kb")}</div></div>`,{leiste:"Prompt-Detektiv",fort:[d.r,N]});
    pwEinpassen(el);const fx=lpFx(el);
    el.querySelectorAll(".pw-mw").forEach(b=>b.onclick=()=>{if(warte||b.disabled)return;
      if(b.dataset.k===r.weg){warte=true;b.classList.add("gut");fx.jubel(b,"Erwischt!");agentSag((r.warum||`Genau: Ohne ${PW_M[r.weg][0]} muss die KI raten.`).replace(/<[^>]+>/g,""),"gut");
        tims.push(setTimeout(()=>{warte=false;d.r++;ctx.speichern();zeichne();if(fertig())ctx.geschafft(tfStrafe(punkte,d.f*2))},1500))}
      else{d.f++;ctx.speichern();ctx.fehler();b.disabled=true;b.classList.add("falsch");fx.nein(b,"Steht doch drin!");agentSag("Vergleich die beiden Seiten: Was ist anders?","oops")}})};
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f*2));return true}meldung(el,false,"Löse zuerst alle Fälle.");return false};
  ctx.loesung=()=>{d.r=N;ctx.speichern();zeichne()};
}}}

/* ===== 3. Prompt-Ranking: drei Prompts vom besten zum schlechtesten antippen. runden:[[IDs],[IDs],[IDs]] (Reihenfolge egal, Güte wird gezählt) ===== */
const pwGuete=(ids,alle)=>{const g=new Set(),s=ids.filter(i=>alle.find(b=>b.id===i)?.schlecht).length;ids.forEach(i=>{const b=alle.find(x=>x.id===i);if(b&&!b.schlecht)g.add(b.m)});return g.size*2-s};
function promptRanking({titel,punkte=10,merke,auftrag,runden:R,art="Prompt"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten;d.r=d.r||0;d.f=d.f||0;let gew=[],geloest=false;const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));
  const mein=wkMein(),N=R.length,fertig=()=>d.r>=N;
  const zeichne=()=>{
    if(fertig()){el.innerHTML=laptop(`<div class="kb-feld wk pw"></div>`,{leiste:"Prompt-Ranking",fort:[N,N]});tfFertig(el,"Ranking-Profi!");return}
    const ps=R[d.r].map(p=>pwMission(p,mein)),soll=pwSollPlanet(ps[0]),alle=pwBausteine(WK_IDS),rat=pwRat(soll,d.r+1);
    if(!d.mix||d.mix.r!==d.r){d.mix={r:d.r,o:lpMisch([0,1,2])};ctx.speichern()}
    const g=ps.map(p=>pwGuete(p,alle));
    el.innerHTML=laptop(`<div class="kb-feld wk pw pw-rang">${WK_STERNE}<div class="pw-rkopf"><b>Tipp die Prompts an: erst den <u>besten</u>, dann den zweitbesten, dann den schlechtesten.</b><small>Runde ${d.r+1} von ${N}</small></div>
      <div class="pw-karten">${d.mix.o.map(k=>{const p=gew.indexOf(k);return`<button class="pw-karte${p>=0?" platz":""}" data-k="${k}">${p>=0?`<span class="pw-platz p${p}">${p+1}.</span>`:""}
        <div class="pw-text">${pwText(ps[k],alle,false)}</div>${geloest?`<div class="pw-sterne">${[0,1,2,3,4,5].map(x=>`<i class="${x<Math.max(0,g[k]/2)?"an":""}">${I7_ICONS.stern}</i>`).join("")}</div>${pwBrowser(pwSeite(pwSpec(ps[k],alle),rat),"ki-ergebnis")}`:`<div class="pw-fragez"><span class="pm2-botav">${PM_BOT}</span></div>`}</button>`}).join("")}</div>
      ${geloest?`<button class="btn pw-weiter" id="pww">${d.r+1<N?"Nächste Runde":"Fertig"}</button>`:""}</div>`,{leiste:"Prompt-Ranking",fort:[d.r,N]});
    pwEinpassen(el);const fx=lpFx(el);
    el.querySelectorAll(".pw-karte").forEach(b=>b.onclick=()=>{if(geloest)return;const k=+b.dataset.k;if(gew.includes(k))return;gew.push(k);zeichne();
      if(gew.length===3){const ok=gew.every((x,i)=>i===0||g[gew[i-1]]>=g[x]);
        if(ok){geloest=true;zeichne();lpSchrei(el,"RICHTIG!","Mehr Bausteine = besseres Ergebnis","#19b48f",true)}
        else{d.f++;ctx.speichern();ctx.fehler();fx.blitz();agentSag("Nicht ganz. Zähl die farbigen Bausteine: Je mehr gute, desto besser. Graue zählen minus!","oops");tims.push(setTimeout(()=>{gew=[];zeichne()},900))}}});
    const w=el.querySelector("#pww");if(w)w.onclick=()=>{d.r++;gew=[];geloest=false;ctx.speichern();zeichne();if(fertig())ctx.geschafft(tfStrafe(punkte,d.f*2))}};
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f*2));return true}meldung(el,false,"Bring zuerst alle Prompts in die richtige Reihenfolge.");return false};
  ctx.loesung=()=>{d.r=N;ctx.speichern();zeichne()};
}}}

/* ===== 4. Faktencheck: Die KI schreibt einen Steckbrief – mit Fehlern. Kind tippt die falschen Zeilen an.
   runden:["mein"|Planet-ID], schwer: falsche Werte nur leicht verdreht (687 → 678) und ohne Steckbrief daneben (nur zum Aufklappen) ===== */
const pwVerdreh=(w,id,k)=>{const z=w.match(/\d[\d.]*\d|\d/);if(z){const s=z[0].replace(/\./g,"");let n=s;
    if(s.length>=2){const a=s.split("");const i=a.length-2;[a[i],a[i+1]]=[a[i+1],a[i]];n=a.join("");if(n===s||n[0]==="0")n=String(+s+1)}else n=String(+s+1);
    const f=n.length>3?n.replace(/\B(?=(\d{3})+(?!\d))/g,"."):n;return w.replace(z[0],f)}
  const anders=WK_IDS.filter(x=>x!==id).map(x=>wkP(x).steck[k]?.[2]).find(x=>x&&x!==w);return anders||w};
function kiCheck({titel,punkte=10,merke,auftrag,runden:R,schwer=false,art="Prüfen"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten;d.r=d.r||0;d.f=d.f||0;let markiert=[],warte=false,akte=!schwer;const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));
  const N=R.length,fertig=()=>d.r>=N;
  const zeichne=()=>{
    if(fertig()){el.innerHTML=laptop(`<div class="kb-feld wk pw"></div>`,{leiste:"Faktencheck",fort:[N,N]});tfFertig(el,"Alle KI-Fehler gefunden!");return}
    const id=R[d.r]==="mein"?wkMein():R[d.r],P=wkP(id);
    if(!d.fehl||d.fehl.r!==d.r){const n=schwer?3:2;d.fehl={r:d.r,k:lpMisch([0,1,2,3,4,5]).slice(0,n)};ctx.speichern()}
    const zeilen=P.steck.map(([,l,w],k)=>[l,d.fehl.k.includes(k)?(schwer?pwVerdreh(w,id,k):(WK_IDS.filter(x=>x!==id).map(x=>wkP(x).steck[k][2]).find(x=>x!==w)||w)):w]);
    el.innerHTML=laptop(`<div class="kb-feld wk pw pw-check">${WK_STERNE}
      <div class="pw-akte${akte?"":" zu"}">${akte?`<div class="wk-mini" style="--pf:${P.farbe}">${planetSVG(id,56)}<b>${esc(P.h1)}</b><small>Steckbrief der Agentur (stimmt sicher)</small><ul>${P.steck.map(([,l,w])=>`<li>${esc(l)}<em>${esc(w)}</em></li>`).join("")}</ul></div>`:`<button class="btn ghost pw-auf" id="pwa">${i7Ico("ordner","pw-i")} Steckbrief aufklappen<small>kostet einen Punkt</small></button>`}</div>
      <div class="pw-kichat"><div class="pw-schild ki"><span class="pw-botmini">${PM_BOT}</span> Die KI antwortet<small>Runde ${d.r+1} von ${N}</small></div>
        <div class="pw-frage-k">Gib mir einen Steckbrief ${esc(pwUeber(id))}.</div>
        <div class="pw-kiantw"><span class="pm2-botav">${PM_BOT}</span><div><p>Gern! Hier ist der Steckbrief ${esc(pwUeber(id).replace(/^über /,"für "))}:</p>
          <div class="pw-zeilen">${zeilen.map(([l,w],k)=>`<button class="pw-zeile${markiert.includes(k)?" mark":""}" data-k="${k}"><span>${esc(l)}</span><b>${esc(w)}</b><i>${I7_ICONS.nein}</i></button>`).join("")}</div></div></div>
        <div class="pw-cfuss"><span>Tipp die <b>falschen</b> Zeilen an. Es sind ${d.fehl.k.length}.</span><button class="btn" id="pwp">Prüfen</button></div></div></div>`,{leiste:"Faktencheck",fort:[d.r,N]});
    const fx=lpFx(el);
    el.querySelectorAll(".pw-zeile").forEach(b=>b.onclick=()=>{if(warte)return;const k=+b.dataset.k,i=markiert.indexOf(k);if(i>=0)markiert.splice(i,1);else markiert.push(k);b.classList.toggle("mark")});
    const a=el.querySelector("#pwa");if(a)a.onclick=()=>{akte=true;d.f+=2;ctx.speichern();zeichne()};
    el.querySelector("#pwp").onclick=()=>{if(warte)return;const soll=d.fehl.k,ok=markiert.length===soll.length&&soll.every(k=>markiert.includes(k));
      el.querySelectorAll(".pw-zeile").forEach(b=>{const k=+b.dataset.k;b.classList.toggle("richtig",soll.includes(k)&&markiert.includes(k));b.classList.toggle("unnoetig",markiert.includes(k)&&!soll.includes(k))});
      if(ok){warte=true;lpSchrei(el,"ERWISCHT!","Die KI hat sich geirrt – du nicht","#19b48f",true);agentSag("Stark! KI klingt immer sicher – auch wenn sie falsch liegt. Darum: immer nachprüfen.","gut");
        tims.push(setTimeout(()=>{warte=false;markiert=[];d.r++;ctx.speichern();zeichne();if(fertig())ctx.geschafft(tfStrafe(punkte,d.f*2))},1800))}
      else{d.f++;ctx.speichern();ctx.fehler();fx.blitz();const zuviel=markiert.filter(k=>!soll.includes(k)).length,fehlt=soll.filter(k=>!markiert.includes(k)).length;
        agentSag(zuviel?"Eine Zeile, die du markiert hast, stimmt doch. Vergleich mit dem Steckbrief!":`Da ${fehlt>1?`fehlen noch ${fehlt} falsche Zeilen`:"fehlt noch eine falsche Zeile"}.`,"oops")}}};
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f*2));return true}meldung(el,false,"Find zuerst alle KI-Fehler.");return false};
  ctx.loesung=()=>{d.r=N;ctx.speichern();zeichne()};
}}}

/* ===== 5. Nachbessern: Das Ergebnis hat ein Problem – welche Rückfrage an die KI hilft?
   runden:[{start:[IDs], problem, antworten:[[Text, fx(spec) oder null]], richtig:k}] ===== */
function nachbessern({titel,punkte=10,merke,auftrag,runden:R,art="Prompt"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten;d.r=d.r||0;d.f=d.f||0;let warte=false,neu=null,gewaehlt=-1;const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));
  const mein=wkMein(),N=R.length,fertig=()=>d.r>=N;
  const zeichne=()=>{
    if(fertig()){el.innerHTML=laptop(`<div class="kb-feld wk pw"></div>`,{leiste:"Nachbessern",fort:[N,N]});tfFertig(el,"Alles nachgebessert!");return}
    const r=R[d.r],start=pwMission(r.start,mein),soll=pwSollPlanet(start),alle=pwBausteine(WK_IDS),rat=pwRat(soll,d.r),s0=pwSpec(start,alle);
    const txt=t=>t.replace(/\{mein\}/g,pwUeber(mein).replace(/^über /,"")).replace(/\{rat\}/g,wkP(rat).h1.replace(/^Der /,"den ").replace(/^Die /,"die "));
    el.innerHTML=laptop(`<div class="kb-feld wk pw pw-nach">${WK_STERNE}
      <div class="pw-spalte"><div class="pw-schild ki"><span class="pw-botmini">${PM_BOT}</span> ${neu?"Neue Antwort der KI":"Antwort der KI"}<small>Runde ${d.r+1} von ${N}</small></div>
        ${pwBrowser(pwSeite(neu||s0,rat),"ki-ergebnis","pw-kb")}<div class="pw-problem${neu&&gewaehlt===r.richtig?" geloest":""}">${i7Ico(neu&&gewaehlt===r.richtig?"haken":"kaputt","pw-i")}<b>${neu&&gewaehlt===r.richtig?"Problem gelöst!":"Problem: "+esc(txt(r.problem))}</b></div></div>
      <div class="pw-links pw-rueck"><b class="pw-rt">Was schreibst du der KI zurück?</b>${r.antworten.map(([t],k)=>`<button class="pw-bubble${gewaehlt===k?(k===r.richtig?" gut":" falsch"):""}" data-k="${k}">${esc(txt(t))}</button>`).join("")}
        ${neu&&gewaehlt===r.richtig?`<button class="btn pw-weiter" id="pww">${d.r+1<N?"Nächste Runde":"Fertig"}</button>`:""}</div></div>`,{leiste:"Nachbessern",fort:[d.r,N]});
    pwEinpassen(el);const fx=lpFx(el);
    el.querySelectorAll(".pw-bubble").forEach(b=>b.onclick=()=>{if(warte||(neu&&gewaehlt===r.richtig))return;const k=+b.dataset.k;gewaehlt=k;warte=true;
      const s=JSON.parse(JSON.stringify(s0));r.antworten[k][1]?.(s,mein);
      el.querySelector(".pw-browser.pw-kb .pw-r").innerHTML=`<div class="pm2-bot"><span class="pm2-botav">${PM_BOT}</span><span class="pm2-denkt"><i></i><i></i><i></i><small>KI denkt nach …</small></span></div>`;
      tims.push(setTimeout(()=>{warte=false;if(!el.isConnected)return;neu=s;zeichne();
        if(k===r.richtig){lpSchrei(el,"PASST!","Genau gesagt, was anders sein soll","#19b48f",true)}
        else{d.f++;ctx.speichern();ctx.fehler();agentSag(r.antworten[k][2]||"Die KI weiß damit nicht, was sie ändern soll. Sag es genau!","oops")}},900))});
    const w=el.querySelector("#pww");if(w)w.onclick=()=>{d.r++;neu=null;gewaehlt=-1;ctx.speichern();zeichne();if(fertig())ctx.geschafft(tfStrafe(punkte,d.f*2))}};
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f*2));return true}meldung(el,false,"Bessere zuerst alle Ergebnisse nach.");return false};
  ctx.loesung=()=>{d.r=N;ctx.speichern();zeichne()};
}}}

/* ===== 6. Profi: Prompt selbst tippen. Die KI liest nur Stichwörter – der getippte Text erscheint nie auf der Seite. ===== */
function pwLies(t){const s=PW_START(),x=" "+t.toLowerCase().replace(/[.,;:!?„“"()]/g," ")+" ",gef={};
  if(/gedicht/.test(x)){s.art="gedicht";gef.ziel=1}
  else if(/(infoseite|webseite|website|homepage|internetseite|seite)/.test(x)&&/(erstell|bau|mach|programmier|schreib|gestalt|entwickel|infoseite)/.test(x)){s.art="seite";gef.ziel=1}
  for(const id of WK_IDS){const n=wkP(id).name.toLowerCase();if(new RegExp("\\b"+n+"\\b").test(x)){s.planet=id;gef.thema=1;break}}
  if(!s.planet&&/planet/.test(x)){s.planet="?"}
  if(/\b(bild|foto|abbildung)/.test(x)){s.img=1;gef.aufbau=1}
  if(/(zwei|2)\s+abs[äa]tz/.test(x)){s.p=2;gef.aufbau=1}
  if(/(liste|steckbrief)/.test(x)){s.ul=1;gef.aufbau=1}
  if(/(link|verlink|rekord)/.test(x)){s.a=1;gef.aufbau=1}
  const hg=x.match(/(\S+)\s+hintergrund|hintergrund\s+(?:in\s+|ist\s+|soll\s+)?(\S+)/);const hw=hg?(hg[1]||"")+" "+(hg[2]||""):"";
  if(/dunk|schwarz|nacht/.test(hw)||(!hg&&/dunkl|dunkel/.test(x)&&!/hell/.test(x))){s.bg="midnightblue";s.fg="white";gef.farbe=1}
  else if(/hell|weiß|weiss|gelb/.test(hw)||(!hg&&/hell/.test(x)&&!/dunk/.test(x))){s.bg="lightyellow";s.fg="navy";gef.farbe=1}
  if(/gold/.test(x)){s.h1="gold";gef.farbe=1}else if(/(dunkel)?rot/.test(x)&&/[üu]berschrift/.test(x)){s.h1="darkred";gef.farbe=1}
  if(/verdana|moderne schrift/.test(x)){s.font="Verdana";gef.farbe=1}
  if(/bunt/.test(x))s.bunt=1;
  if(/(klasse\s*5|5\.\s*klasse|f[üu]nft|kinder|einfach)/.test(x)){s.wer="k5";gef.wer=1}else if(/(forscher|profis?\b|experte|wissenschaft)/.test(x)){s.wer="profi";gef.wer=1}
  if(/(fun ?fact|besonder|kasten)/.test(x)){s.fakt=1;gef.detail=1}
  if(/unterschrift/.test(x)){s.unter=1;gef.detail=1}
  return{s,gef}}
function promptTippen({titel,punkte=15,merke,auftrag,missionen,art="Prompt"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten;d.r=d.r||0;d.f=d.f||0;d.t=d.t||"";let warte=false,ist=null;const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));
  const mein=wkMein(),N=missionen.length,fertig=()=>d.r>=N;
  const zeichne=()=>{
    if(fertig()){el.innerHTML=laptop(`<div class="kb-feld wk pw"></div>`,{leiste:"Prompt-Profi",fort:[N,N]});tfFertig(el,"Du kannst prompten!");return}
    const ziel=pwMission(missionen[d.r],mein),soll=pwSollPlanet(ziel),alle=pwBausteine(WK_IDS),spec=pwSpec(ziel,alle),rat=pwRat(soll,d.r+3),v=ist?pwVergleich(ist,spec):null,ok=v&&v.every(x=>x[1]);
    el.innerHTML=laptop(`<div class="kb-feld wk pw pw-tipp">${WK_STERNE}
      <div class="pw-links"><div class="pw-prompt"><div class="pw-pk"><b>${i7Ico("senden","pw-i")} Schreib deinen Prompt selbst</b><small>Auftrag ${d.r+1} von ${N}</small></div>
        <textarea id="pwt" maxlength="400" spellcheck="false" autocomplete="off" placeholder="Erstelle eine Infoseite über …">${esc(d.t)}</textarea></div>
        <div class="pw-verst"><small>Die KI hat verstanden:</small><div id="pwv"></div></div></div>
      <div class="pw-spalte"><div class="pw-schild">${i7Ico("ziel","pw-i")} So soll es aussehen</div>${pwBrowser(pwSeite(spec,rat),"ziel","pw-zb")}</div>
      <div class="pw-spalte"><div class="pw-schild ki"><span class="pw-botmini">${PM_BOT}</span> KI-Ergebnis<button class="btn pw-senden" id="pws">Senden ${i7Ico("senden","pw-i")}</button></div>
        ${pwBrowser(ist?pwSeite(ist,rat):`<div class="pw-wartet"><span class="pm2-botav gross">${PM_BOT}</span><p>Tipp links deinen Prompt.</p></div>`,"ki-ergebnis","pw-kb")}
        ${v?pwVglHTML(v):""}${ok?`<button class="btn pw-weiter" id="pww">${d.r+1<N?"Nächster Auftrag":"Fertig"}</button>`:""}</div></div>`,{leiste:"Prompt-Profi",fort:[d.r,N]});
    pwEinpassen(el);
    const t=el.querySelector("#pwt"),verst=()=>{const {gef}=pwLies(t.value);el.querySelector("#pwv").innerHTML=PW_REIHE.map(k=>`<span class="pw-v ${gef[k]?"ok m-"+k:"leer"}">${pwIco(k)}${PW_M[k][0]}</span>`).join("")};
    verst();t.oninput=()=>{d.t=t.value;ctx.speichern();verst()};
    el.querySelector("#pws").onclick=()=>{if(warte)return;if(t.value.trim().length<10){agentSag("Schreib zuerst einen ganzen Prompt.","oops");return}warte=true;
      el.querySelector(".pw-browser.pw-kb .pw-r").innerHTML=`<div class="pm2-bot"><span class="pm2-botav">${PM_BOT}</span><span class="pm2-denkt"><i></i><i></i><i></i><small>KI denkt nach …</small></span></div>`;
      tims.push(setTimeout(()=>{warte=false;if(!el.isConnected)return;ist=pwLies(d.t).s;const v=pwVergleich(ist,spec);zeichne();
        if(v.every(x=>x[1]))lpSchrei(el,"VOLLTREFFER!","Selbst geschrieben – wie ein Profi","#19b48f");
        else{d.f++;ctx.speichern();agentSag(`Vergleich: Bei ${v.filter(x=>!x[1]).map(x=>PW_M[x[0]][0]).join(", ")} passt es noch nicht.`,"oops")}},1100))};
    const w=el.querySelector("#pww");if(w)w.onclick=()=>{d.r++;d.t="";ist=null;ctx.speichern();zeichne();if(fertig())ctx.geschafft(tfStrafe(punkte,d.f))}};
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f));return true}meldung(el,false,"Schaff zuerst alle Aufträge.");return false};
  ctx.loesung=()=>{d.r=N;ctx.speichern();zeichne()};
}}}

/* ---------- Labore in Stunde 21: auf der eigenen Website aus Stunde 20 weiterbauen ---------- */
const pwCss=h=>[...lbDoc(h||"").querySelectorAll("style")].map(x=>x.textContent).join("\n");
/* irgendeine Regel für sel enthält eig (auch mehrere Regeln für denselben Selektor) */
const pwHat=(css,sel,eig)=>[...css.matchAll(/([^{}]+)\{([^}]*)\}/g)].some(m=>m[1].split(",").some(s=>s.trim().toLowerCase()===sel)&&new RegExp("(^|[;\\s])"+eig+"\\s*:","i").test(m[2]));
const pwNotSeite=()=>{const id=wkMein(),des=wkDes();return{"index.html":wkCode([{t:"h1"},{t:"img"},{t:"p",i:0},{t:"p",i:1},{t:"ul"},{t:"a"}],"index.html",id,des),"rekorde.html":wkCode([{t:"h1"},{t:"ul"},{t:"a"}],"rekorde.html",id,des)}};
/* CSS-Regel einfügen: in den vorhandenen style-Bereich, sonst neuen anlegen; ohne head notfalls ganz oben */
function pwRegelRein(F,datei,regel){let h=F[datei]||"";
  if(/<\/style>/i.test(h))h=h.replace(/<\/style>/i,"  "+regel+"\n    </style>");
  else if(/<\/head>/i.test(h))h=h.replace(/<\/head>/i,"  <style>\n      "+regel+"\n    </style>\n  </head>");
  else h="<style>\n  "+regel+"\n</style>\n"+h;F[datei]=h}
function pwBodyRein(F,datei,html){let h=F[datei]||"";if(/<\/body>/i.test(h))h=h.replace(/<\/body>/i,"  "+html+"\n  </body>");else h+="\n"+html;F[datei]=h}
