/* ---------- Zufallskämpfe (seit 05.12.2026) ----------
   Nach einem geschafften Teil kann überraschend ein kurzer Kampf aufpoppen: Duell (Tag-Sprint oder Klingen-Wirbel)
   oder alle gemeinsam gegen einen Boss. Zählt nicht für die Note. Kein Text zwischen Kindern, nur Figuren und Zahlen.
   Online: Die Datenbank (kampf_puls) entscheidet, wer gegen wen kämpft; während des Kampfs schicken sich die Geräte
   nur Spielstände über Supabase Realtime (Kanal „if7k-<id>“). Vorschau/Lehrer: Gegner ist der COM.
   Ablauf: kampfStart → Ansage (… FORDERT DICH HERAUS!) → 3-2-1-LOS → Spiel → Sieg/Niederlage → zurück zur Aufgabe.
   Die Aufgabe darunter bleibt unangetastet (kein Neuzeichnen), „Weiter“ zählt während des Kampfs nicht herunter. */
const KAMPF={an:false,takt:"normal",bereitBis:0,aktiv:null,letzte:null,fehlerBis:0,vsTeile:0,vsLetzt:0};
const KAMPF_ARTEN={
  sprint:{titel:"TAG-SPRINT",ic:"⌨️",regel:"Tippe schneller als dein Gegner!",farbe:"#7a5af5",dauer:50},
  klinge:{titel:"KLINGEN-WIRBEL",ic:"⚔️",regel:"Wisch durch die Kristalle. Keine Viren!",farbe:"#19b48f",dauer:40},
  kreatur:{titel:"KREATUREN-DUELL",ic:"🐉",regel:"Wähl deinen Angriff. Feuer schlägt Pflanze!",farbe:"#ff7a5a",dauer:80},
  quiz:{titel:"QUIZ-PARTY",ic:"❓",regel:"Gleiche Frage, wer ist schneller richtig?",farbe:"#2f9bff",dauer:60},
  raetsel:{titel:"RÄTSEL-RENNEN",ic:"🧩",regel:"Was kommt als Nächstes? Wer zuerst 6 schafft!",farbe:"#7a5af5",dauer:60},
  boss:{titel:"BOSS-ALARM",ic:"👾",regel:"Tippt alle auf die leuchtenden Kerne!",farbe:"#f2643b",dauer:45},
};
const kampfAktiv=()=>!!KAMPF.aktiv;
const kampfZufall=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const kampfRuhig=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
function kampfFigur(tier){try{if(typeof figurBild==="function"){const b=figurBild(tier);if(b)return b}}catch(e){}
  return`<span class="kf-emo">${tierInfo(tier).emoji}</span>`}
const kampfName=t=>tierInfo(t).name.toUpperCase();

/* ---- Lokale Einstellungen (Vorschau) und COM-Stärke ---- */
const kampfRegelLokal=()=>lsGet("if7-kampfregel")||{an:true,takt:"normal",arten:{sprint:true,klinge:true,boss:true}};
const comStufe=()=>Math.max(0,Math.min(6,lsGet("if7-com")??1));
const comStufeSetzen=sieg=>lsSet("if7-com",Math.max(0,Math.min(6,comStufe()+(sieg?1:-1))));

/* ---- Auslöser: ein Teil ist geschafft ---- */
function kampfTeilGeschafft(){
  if(KAMPF.aktiv)return;
  if(VS){   // Lehrer-Vorschau „Durchspielen“: ab und zu ein Kampf gegen den COM, damit man ihn testen kann
    const r=kampfRegelLokal();if(!r.an)return;
    KAMPF.vsTeile++;const n=KAMPF.vsTeile-KAMPF.vsLetzt,p={selten:.15,normal:.3,viel:.5}[r.takt]||.3;
    if(n>=2&&(Math.random()<p||n>=({selten:7,normal:4,viel:2}[r.takt]||4))){KAMPF.vsLetzt=KAMPF.vsTeile;setTimeout(()=>kampfCom(),1900)}
    return}
  if(!sitzung||!db.online)return;
  KAMPF.bereitBis=Date.now()+170000;kampfPuls();
}

/* ---- Puls zur Datenbank: alle 5 Sekunden, solange ein Kind angemeldet ist ---- */
function kampfStandDaten(){const s=meineStaende(),P=PFAD();
  return{stand:P.reduce((a,x)=>a+Object.keys(s[x.id]?.punkte||{}).length,0),stoff:P.filter(x=>s[x.id]?.fertig).map(x=>x.id)}}
function kampfZeitOk(){if(!sitzung)return false;const b=berlin();
  const s=STUNDENPLAN.find(x=>x.klasse===sitzung.klasse&&x.tag===b.tag&&b.min>=hm(x.von)-PUFFER&&b.min<hm(x.von)+x.min);
  if(!s)return true;const v=b.min-hm(s.von);return v>=10&&v<s.min-5}
let kampfPulsLaeuft=false;
async function kampfPuls(){
  if(!sitzung||!db.online||!sb||kampfPulsLaeuft||Date.now()<KAMPF.fehlerBis)return;
  kampfPulsLaeuft=true;
  try{const d=kampfStandDaten();
    const arg={p_token:sitzung.token,p_bereit:!KAMPF.aktiv&&Date.now()<KAMPF.bereitBis&&kampfZeitOk()&&!document.hidden,p_stand:d.stand,p_stoff:d.stoff,p_hinten:false};
    /* Das Gerät sagt, welche Spiele es kennt; ältere Datenbank (ohne p_arten) → alte Form */
    let {data,error}=KAMPF.alteDb?{error:1}:await sb.rpc("kampf_puls",{...arg,p_arten:Object.keys(KAMPF_ARTEN)});
    if(error){if(!KAMPF.alteDb){KAMPF.alteDb=true}({data,error}=await sb.rpc("kampf_puls",arg))}
    if(error)throw error;
    KAMPF.an=!!data?.an;KAMPF.takt=data?.takt||"normal";
    if(data?.stopp&&KAMPF.aktiv&&KAMPF.aktiv.online)KAMPF.aktiv.abbruch("Die Lehrkraft hat die Kämpfe gestoppt.");
    const k=data?.kampf;
    if(k&&k.id&&!KAMPF.aktiv&&k.id!==KAMPF.letzte&&k.ich!=null){KAMPF.letzte=k.id;KAMPF.bereitBis=0;kampfStart({...k,online:true})}
  }catch(e){KAMPF.fehlerBis=Date.now()+5*60000}   // Datenbank-Teil fehlt noch o. Ä.: 5 Minuten Ruhe
  finally{kampfPulsLaeuft=false}
}
setInterval(()=>{if(sitzung&&!VS&&!document.hidden)kampfPuls()},5000);

/* ---- Kampf gegen den COM (Vorschau, Lehrer-Test) ---- */
function kampfCom(art,ich){
  const r=kampfRegelLokal(),erlaubt=Object.keys(KAMPF_ARTEN).filter(a=>r.arten?.[a]!==false);
  art=art||erlaubt[Math.floor(Math.random()*erlaubt.length)]||"sprint";
  ich=ich||agentTier();
  const andere=TIERE.map(t=>t[1]).filter(t=>t!==ich).sort(()=>Math.random()-.5);
  const wer=[{tier:ich,slot:0,bonus:0}];
  if(art==="boss")for(let k=0;k<3;k++)wer.push({tier:andere[k],slot:k+1,com:true});
  else wer.push({tier:andere[0],slot:1,com:true,bonus:0});
  kampfStart({id:"com-"+Date.now(),art,seed:Math.floor(Math.random()*2e9),ich:0,wer,in:9000,stoff:[],online:false});
}

/* ---- Der Kampf ---- */
function kampfStart(info){
  if(KAMPF.aktiv)return;
  const A=KAMPF_ARTEN[info.art];if(!A)return;
  const ich=info.wer.find(w=>w.slot===info.ich);if(!ich)return;
  const gegner=info.wer.filter(w=>w.slot!==info.ich);
  const team=info.art==="boss";
  const el=document.createElement("div");el.className="kf";el.setAttribute("role","dialog");el.setAttribute("aria-label",A.titel);
  document.body.append(el);document.body.classList.add("kf-offen");
  ["keydown","keyup","keypress"].forEach(t=>el.addEventListener(t,e=>e.stopPropagation()));   // Tasten nicht an die Aufgabe darunter
  const aktivVorher=document.activeElement;try{aktivVorher?.blur()}catch(e){}
  /* Werte aller Teilnehmer (Punkte bzw. Schaden), Zeitpunkt der letzten Meldung, COM-Ersatz für weggefallene */
  const W={},zuletzt={},com={},weg={};info.wer.forEach(w=>{W[w.slot]=0;zuletzt[w.slot]=0;if(w.com)com[w.slot]=true});
  const K={info,A,el,ich,gegner,team,W,beendet:false,online:!!info.online,timer:[],
    abbruch(t){if(K.beendet)return;K.beendet=true;K.aufraeumen();toast(t);schliessen()}};
  KAMPF.aktiv=K;
  let kanal=null,sendeTimer=null,letzterSend=-1;
  K.aufraeumen=()=>{K.timer.forEach(clearTimeout);clearInterval(sendeTimer);K.spielStopp?.();if(kanal){try{sb.removeChannel(kanal)}catch(e){}kanal=null}};
  const senden=(extra={})=>{if(!kanal)return;try{kanal.send({type:"broadcast",event:"z",payload:{s:info.ich,v:Math.round(W[info.ich]),...extra}})}catch(e){}};
  if(K.online&&sb){
    kanal=sb.channel("if7k-"+info.id,{config:{broadcast:{self:false}}});
    kanal.on("broadcast",{event:"z"},({payload:p})=>{if(!p||typeof p.s!=="number"||p.s===info.ich||!(p.s in W))return;
      if(p.n){weg[p.s]=true;if(!team&&!K.laeuft)K.abbruch(kampfName(gegner[0].tier)+" hat gerade keine Zeit. Weiter geht's!");return}   // „Nicht jetzt“: kein COM, Duell fällt aus
      if(p.r!=null){K.empfang?.(p);zuletzt[p.s]=Date.now();return}   // Runden-Spiele: Zug eines Mitspielers
      if(!com[p.s]&&!K.spiel?.eigeneWerte){W[p.s]=Math.max(W[p.s],Math.min(+p.v||0,99999));zuletzt[p.s]=Date.now()}
      if(p.f)K.gegnerFertig?.(p.s)});
    kanal.subscribe();
    sendeTimer=setInterval(()=>{const v=Math.round(W[info.ich]);if(v!==letzterSend){letzterSend=v;senden()}},250);
  }
  /* COM-Werte: Spiele melden ihren COM über K.comTick(slot,dt) */
  /* COM nur in der Vorschau / beim Test der Lehrkraft. Online spielen nur Kinder: Fällt eines aus, bleibt sein Stand einfach stehen. */
  const vonCom=s=>!K.online&&com[s];
  K.istCom=vonCom;

  /* 1. Ansage – vier Szenen nacheinander, nie übereinander:
     ① Herausforderung (Gegner/Boss groß, Titel Wort für Wort)  ② VS  ③ Spielkarte  ④ 3-2-1-LOS allein auf der Bühne */
  const bossNr=Math.floor(kampfZufall(info.seed)()*BOSSE.length);
  const worte=t=>t.split(" ").map((w,k)=>`<span class="kf-wort" style="--w:${.55+k*.2}s">${w}</span>`).join(" ");
  const bonusChip=w=>w.bonus?`<span class="kf-chip gut">+${w.bonus} Sek. Vorsprung</span>`:w.hinten&&team?`<span class="kf-chip gut">Treffer ×2</span>`:"";
  const funken=n=>Array.from({length:n},(_,k)=>`<i style="--x:${(Math.sin(k*2.39)*50).toFixed(1)}vw;--y:${(Math.cos(k*1.7)*40).toFixed(1)}vh;--d:${(k%7)*.09}s;--s:${.5+(k%4)*.25}"></i>`).join("");
  el.innerHTML=`<div class="kf-blitz"></div><div class="kf-strahlen"></div><div class="kf-spot"></div>
   <div class="kf-ansage ${team?"team":"duell"}" style="--kf-farbe:${A.farbe}">
    <div class="kf-sz kf-sz1">
      <div class="kf-band">⚡ ZUFALLSKAMPF ⚡</div>
      ${team?`<canvas class="kf-bossbild"></canvas><div class="kf-titel"><span class="kf-wer kf-wort" style="--w:.35s">${BOSSE[bossNr].name}</span> ${worte("GREIFT AN!")}</div>`
        :`<div class="kf-held"><div class="kf-welle"></div><div class="kf-welle w2"></div><div class="kf-port riesig lebt">${kampfFigur(gegner[0].tier)}</div></div>
          <div class="kf-titel"><span class="kf-wer kf-wort" style="--w:.35s">${esc(kampfName(gegner[0].tier))}${gegner[0].com&&!K.online?` <small>COM</small>`:""}</span> ${worte("FORDERT DICH HERAUS!")}</div>`}
      <div class="kf-funken">${funken(18)}</div>
    </div>
    <div class="kf-sz kf-sz2" hidden>
      ${team?`<div class="kf-crew">EURE CREW</div><div class="kf-teamreihe">${[ich,...gegner].slice(0,8).map((w,k)=>`<div class="kf-tm${w.slot===info.ich?" ich":""}" style="--d:${.1+k*.08}s"><div class="kf-port lebt" style="--lv:${k*.37}s">${kampfFigur(w.tier)}</div><b>${w.slot===info.ich?"DU":esc(tierInfo(w.tier).name)}</b>${w.slot===info.ich?bonusChip(w):""}</div>`).join("")}${info.wer.length>8?`<div class="kf-tm mehr" style="--d:.8s"><div class="kf-port">+${info.wer.length-8}</div><b>&nbsp;</b></div>`:""}</div>
         <div class="kf-vs">VS</div><canvas class="kf-bossbild klein"></canvas>`
       :`<div class="kf-split l"></div><div class="kf-split r"></div><div class="kf-riss"></div>
         <div class="kf-seite links"><div class="kf-port gross lebt">${kampfFigur(ich.tier)}</div><div class="kf-name">DU</div>${bonusChip(ich)}</div>
         <div class="kf-vs">VS</div>
         <div class="kf-seite rechts"><div class="kf-port gross lebt" style="--lv:.6s">${kampfFigur(gegner[0].tier)}</div><div class="kf-name">${esc(tierInfo(gegner[0].tier).name)}</div>${bonusChip(gegner[0])}</div>`}
    </div>
    <div class="kf-sz kf-sz3" hidden>
      <div class="kf-karte"><div class="kf-ic">${A.ic}</div><div><b>${A.titel}</b><span>${A.regel}</span></div><div class="kf-demo kf-demo-${info.art}"></div></div>
      <div class="kf-mini"><div class="kf-port lebt">${kampfFigur(ich.tier)}</div><span>bereit?</span>${team?"":`<div class="kf-port lebt" style="--lv:.5s">${kampfFigur(gegner[0].tier)}</div>`}</div>
    </div>
    <div class="kf-sz kf-sz4" hidden>
      <div class="kf-zahlkopf">${A.ic} ${A.titel}</div>
      <div class="kf-zahlbuehne"><div class="kf-zring"></div><div class="kf-zahl" aria-live="polite"></div></div>
    </div>
    ${K.online&&!lsGet("if7-nein-"+heuteTag())?`<button class="kf-nein" type="button">Nicht jetzt</button>`:""}
   </div>
   <div class="kf-spiel" hidden></div><div class="kf-ende" hidden></div>`;
  const ans=el.querySelector(".kf-ansage");
  if(team){const t0=performance.now(),d=Math.min(2,devicePixelRatio||1);
    el.querySelectorAll(".kf-bossbild").forEach(c=>{const gg=c.getContext("2d");
      const malen=()=>{if(!c.isConnected||K.laeuft)return;if(c.offsetParent){const w=c.clientWidth,h=c.clientHeight;if(c.width!==w*d){c.width=w*d;c.height=h*d}
        gg.setTransform(d,0,0,d,0,0);gg.clearRect(0,0,w,h);const z=performance.now()-t0;bossMalen(gg,BOSSE[bossNr],w/2,h*.5+Math.sin(z/500)*6,Math.min(w,h)*.4,z,z%1400<180?.25:0,true)}
        requestAnimationFrame(malen)};requestAnimationFrame(malen)})}
  /* Online starten alle zur selben Zeit (info.in = ms bis zum Start); wer später dazukommt, sieht weniger Szenen */
  const vorlauf=K.online?Math.max(3300,Math.min(14000,info.in??9000)):Math.max(6500,info.in||9000);
  const vorZahl=vorlauf-3000;
  /* Szenenwechsel: alte Szene zoomt weg, kurzer Blitz, dann erst die neue */
  const szene=n=>{if(K.beendet)return;const alt=ans.querySelector(".kf-sz:not([hidden])"),neu=ans.querySelector(".kf-sz"+n);
    if(alt===neu)return;alt?.classList.add("raus");ans.dataset.s=n;
    K.timer.push(setTimeout(()=>{if(alt){alt.hidden=true;alt.classList.remove("raus")}neu.hidden=false;
      if(n<4){const b=el.querySelector(".kf-blitz");b.classList.remove("an");void b.offsetWidth;b.classList.add("an")}
      if(n===2){el.classList.remove("bebt");void el.offsetWidth;el.classList.add("bebt")}},230))};
  ans.dataset.s=1;el.classList.add("bebt");
  if(vorZahl>=3000){K.timer.push(setTimeout(()=>szene(2),vorZahl*.34));K.timer.push(setTimeout(()=>szene(3),vorZahl*.68))}
  else if(vorZahl>=1400)K.timer.push(setTimeout(()=>szene(3),vorZahl*.45));
  K.timer.push(setTimeout(()=>{szene(4);nein?.remove()},vorZahl-230));
  const nein=el.querySelector(".kf-nein");
  if(nein)nein.onclick=async()=>{lsSet("if7-nein-"+heuteTag(),1);senden({n:1});
    try{await sb.rpc("kampf_ende",{p_token:sitzung.token,p_kampf:info.id,p_nein:true,p_sieg:false,p_wert:0})}catch(e){}
    K.beendet=true;K.aufraeumen();schliessen()};
  /* Countdown: 3-2-1 allein auf der Bühne, jede Zahl mit Druckwelle, dann LOS */
  const zahl=el.querySelector(".kf-zahl"),zring=el.querySelector(".kf-zring");
  const ZF={3:"#ff5a4f",2:"#ffb020",1:"#ffd23f"};
  const zeigeZahl=(t,cls="")=>{zahl.textContent=t;zahl.className="kf-zahl "+cls;ans.style.setProperty("--zf",ZF[t]||"#7ee2b8");
    void zahl.offsetWidth;zahl.classList.add("pop");zring.classList.remove("pop");void zring.offsetWidth;zring.classList.add("pop");
    el.classList.remove("bebt");void el.offsetWidth;el.classList.add("bebt")};
  [3,2,1].forEach(n=>K.timer.push(setTimeout(()=>{if(!K.beendet)zeigeZahl(n)},vorlauf-n*1000)));
  el.addEventListener("scroll",()=>{el.scrollTop=0;el.scrollLeft=0});   // Fokus im Tipp-Feld darf nichts verschieben
  K.timer.push(setTimeout(()=>{if(K.beendet)return;zeigeZahl("LOS!","los");
    K.timer.push(setTimeout(()=>spielStart(),550))},vorlauf));

  /* 2. Spiel */
  function spielStart(){if(K.beendet)return;
    el.querySelector(".kf-ansage").classList.add("weg");
    const sp=el.querySelector(".kf-spiel");sp.hidden=false;sp.addEventListener("scroll",()=>{sp.scrollTop=0},{passive:true});
    K.startZeit=Date.now();K.laeuft=true;
    const dauer=A.dauer*1000;
    sp.innerHTML=`<div class="kf-hud">${team
      ?`<div class="kf-bosshp"><i></i><span></span></div>`
      :`<div class="kf-spieler ich"><div class="kf-port lebt">${kampfFigur(ich.tier)}</div><div class="kf-wert">0</div></div>
        <div class="kf-uhr"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle class="r" cx="22" cy="22" r="19"/></svg><b></b></div>
        <div class="kf-spieler geg"><div class="kf-wert">0</div><div class="kf-port lebt" style="--lv:.8s">${kampfFigur(gegner[0].tier)}</div></div>`}
      ${team?`<div class="kf-uhr"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle class="r" cx="22" cy="22" r="19"/></svg><b></b></div>`:""}</div>
      <div class="kf-feld"></div>`;
    const feld=sp.querySelector(".kf-feld"),uhrB=sp.querySelector(".kf-uhr b"),uhrR=sp.querySelector(".kf-uhr .r");
    const api={feld,seed:info.seed,info,K,dauer,sende:x=>senden(x),
      ich:info.ich,wert:v=>{W[info.ich]=v},W,istCom:vonCom,
      fertig:()=>{senden({f:1});ende()}};
    const spiel=KAMPF_SPIELE[info.art](api);K.spiel=spiel;
    K.spielStopp=spiel.stopp;if(spiel.empfang)K.empfang=spiel.empfang;
    K.gegnerFertig=s=>{if(!team)spiel.gegnerFertig?.(s)};
    K.gegnerWeg=s=>{};
    /* Takt: Uhr, HUD, COM */
    let letzt=performance.now(),raf=0;
    const hudIch=sp.querySelector(".kf-spieler.ich .kf-wert"),hudGeg=sp.querySelector(".kf-spieler.geg .kf-wert");
    /* Figuren im HUD leben: Jubel-Hüpfer bei Punkten, Wackeln bei Schaden, „+12“ fliegt hoch */
    let hudAlt=null,hudZeit=0;
    const hudReagiere=(sel,d)=>{if(!d)return;const box=sp.querySelector(sel),port=box?.querySelector(".kf-port");if(!port)return;
      port.classList.remove("jubel","autsch");void port.offsetWidth;port.classList.add(d>0?"jubel":"autsch");clearTimeout(port._t);port._t=setTimeout(()=>port.classList.remove("jubel","autsch"),600);
      if(Math.abs(d)>=2||info.art!=="sprint"){const t=document.createElement("div");t.className="kf-plus"+(d<0?" minus":"");t.textContent=(d>0?"+":"−")+Math.abs(d);
        t.style.left=(port.offsetLeft+port.offsetWidth/2)+"px";t.style.top=(port.offsetTop+port.offsetHeight+2)+"px";box.append(t);setTimeout(()=>t.remove(),1000)}};
    const tick=now=>{if(K.beendet||!K.laeuft)return;const dt=Math.min(.1,(now-letzt)/1000);letzt=now;
      const rest=Math.max(0,dauer-(Date.now()-K.startZeit));
      uhrB.textContent=Math.ceil(rest/1000);uhrR.style.strokeDashoffset=String(119.4*(1-rest/dauer));
      sp.querySelector(".kf-uhr").classList.toggle("knapp",rest<10000);
      info.wer.forEach(w=>{if(w.slot!==info.ich&&vonCom(w.slot))W[w.slot]=spiel.com(w,dt,W[w.slot])});
      if(hudIch){const a=Math.round(W[info.ich]),b=Math.round(W[gegner[0].slot]);hudIch.textContent=a;hudGeg.textContent=b;if(!hudAlt)hudAlt=[a,b];
        if(now-hudZeit>(info.art==="sprint"||info.art==="klinge"?650:140)){hudZeit=now;hudReagiere(".kf-spieler.ich",a-hudAlt[0]);hudReagiere(".kf-spieler.geg",b-hudAlt[1]);hudAlt=[a,b]}}
      spiel.tick?.(dt,rest);
      if(rest<=0||spiel.vorbei?.())return ende();
      raf=requestAnimationFrame(tick)};
    raf=requestAnimationFrame(tick);
    const altStopp=K.spielStopp;K.spielStopp=()=>{cancelAnimationFrame(raf);altStopp?.()};
  }

  /* 3. Ende: Sieg oder Niederlage */
  function ende(){if(K.beendet)return;K.beendet=true;K.laeuft=false;
    senden({f:1});setTimeout(()=>K.aufraeumen(),600);
    let sieg,knapp=false,remis=false;
    if(team)sieg=!!K.spiel?.vorbei?.();
    else{const a=W[info.ich],b=W[gegner[0].slot];sieg=a>b;remis=a===b;knapp=Math.abs(a-b)<=Math.max(3,Math.max(a,b)*.12)}
    if(!K.online)comStufeSetzen(sieg);
    if(sieg)lsSet("if7-siege",(lsGet("if7-siege")||0)+1);
    if(K.online&&sitzung)sb.rpc("kampf_ende",{p_token:sitzung.token,p_kampf:info.id,p_nein:false,p_sieg:!!sieg,p_wert:Math.round(W[info.ich])}).then(()=>{},()=>{});
    const e=el.querySelector(".kf-ende");e.hidden=false;
    const sp=el.querySelector(".kf-spiel");sp.classList.add("aus");
    const titel=team?(sieg?"BOSS BESIEGT!":"BOSS ENTKOMMEN!"):remis?"UNENTSCHIEDEN!":sieg?"SIEG!":knapp?"KNAPP VERLOREN!":"VERLOREN!";
    const sieger=team?null:remis?null:sieg?ich:gegner[0];
    e.innerHTML=`<div class="kf-erg ${sieg?"sieg":remis?"remis":"nieder"}">
      <div class="kf-erg-titel">${titel}</div>
      ${team?`<div class="kf-teamreihe end">${info.wer.map(w=>`<div class="kf-tm${w.slot===info.ich?" ich":""}"><div class="kf-port">${kampfFigur(w.tier)}</div><b>${Math.round(W[w.slot])}</b></div>`).join("")}</div>
        <div class="kf-erg-zeile">${sieg?"Ihr habt zusammen gewonnen!":"Fast! Beim nächsten Mal schafft ihr ihn."}</div>`
      :`<div class="kf-podest">
        <div class="kf-pp ${sieger===ich?"erster":remis?"":"zweiter"}"><div class="kf-krone">${sieger===ich?"👑":""}</div><div class="kf-port gross">${kampfFigur(ich.tier)}</div><b>DU</b><span class="kf-pz">${Math.round(W[info.ich])}</span></div>
        <div class="kf-pp ${sieger===gegner[0]?"erster":remis?"":"zweiter"}"><div class="kf-krone">${sieger===gegner[0]?"👑":""}</div><div class="kf-port gross">${kampfFigur(gegner[0].tier)}</div><b>${esc(tierInfo(gegner[0].tier).name)}</b><span class="kf-pz">${Math.round(W[gegner[0].slot])}</span></div>
       </div>
       <div class="kf-erg-zeile">${sieg?`🏆 ${lsGet("if7-siege")||1}. Sieg!`:remis?"Gleich stark!":knapp?"So knapp! Revanche kommt bestimmt.":"Nächstes Mal holst du ihn!"}</div>`}
      <button class="kf-weiter" type="button">Weiter lernen</button>
      <div class="kf-hinweis">Zählt nicht für die Note.</div></div>`;
    if(sieg&&typeof agentKonfetti==="function")setTimeout(()=>agentKonfetti(160),250);
    const w=e.querySelector(".kf-weiter");w.onclick=()=>schliessen();
    let n=9;const zaehl=setInterval(()=>{n--;if(!w.isConnected)return clearInterval(zaehl);w.textContent=`Weiter lernen (${n})`;if(n<=0){clearInterval(zaehl);schliessen()}},1000);
  }
  function schliessen(){K.aufraeumen();el.classList.add("zu");document.body.classList.remove("kf-offen");
    setTimeout(()=>{el.remove();if(KAMPF.aktiv===K)KAMPF.aktiv=null},380)}
  return K;
}

/* ============ Die Minispiele ============
   Jedes Spiel: f(api) → {stopp, com(w,dt,wert), tick?, vorbei?}. Beim Boss heißt vorbei() = besiegt. */
const KAMPF_SPIELE={};

/* --- 1) TAG-SPRINT: beide tippen dieselben Zeilen, zwei Figuren rasen über die Rennbahn --- */
const SPRINT_ZEILEN={
  basis:["<h1>Mars</h1>","<p>Hallo Welt</p>","<b>stark</b>","<li>Saturn</li>","<ul>","<body>","<title>Mond</title>","<h2>Sterne</h2>","<i>leise</i>","<br>","<p>Die Erde ist rund.</p>","<h1>Weltall</h1>","<li>Jupiter</li>","<head>","</html>"],
  seiten:['<a href="mars.html">Mars</a>','<a href="index.html">Start</a>','<a href="mond.html">Zum Mond</a>'],
  handy:['<img src="erde.png">','<img src="mond.jpg" alt="Mond">','alt="Rakete"'],
};
KAMPF_SPIELE.sprint=api=>{
  const r=kampfZufall(api.seed),pool=[...SPRINT_ZEILEN.basis,...(api.info.stoff||[]).flatMap(s=>SPRINT_ZEILEN[s]||[])];
  const zeilen=[];while(zeilen.join("").length<150){const z=pool[Math.floor(r()*pool.length)];if(zeilen[zeilen.length-1]!==z)zeilen.push(z)}
  const text=zeilen,ziel=text.join("").length;
  const meins=api.info.wer.find(w=>w.slot===api.ich),geg=api.info.wer.find(w=>w.slot!==api.ich);
  const vorsprung=w=>Math.round((w.bonus||0)*2.6);
  let z=0,pos=0,wert=vorsprung(meins),fehler=0,serie=0;
  api.wert(wert);api.W[geg.slot]=vorsprung(geg);
  api.feld.classList.add("sp");
  api.feld.innerHTML=`<div class="sp-bahn">
      <div class="sp-spur ich"><div class="sp-figur"><div class="kf-port">${kampfFigur(meins.tier)}</div></div></div>
      <div class="sp-spur geg"><div class="sp-figur"><div class="kf-port">${kampfFigur(geg.tier)}</div></div></div>
      <div class="sp-ziel"></div></div>
    <div class="sp-karte"><div class="sp-nr"></div><div class="sp-code" aria-live="off"></div><div class="sp-naechste"></div>
      <div class="sp-hilfe">Einfach lostippen. <span class="sp-taste">&lt;</span> = <span class="sp-taste">Shift</span>+<span class="sp-taste">&lt;</span>&nbsp;&nbsp;<span class="sp-taste">&gt;</span> = <span class="sp-taste">Shift</span>+<span class="sp-taste">&gt;</span>&nbsp;&nbsp;<span class="sp-taste">/</span> = <span class="sp-taste">Shift</span>+<span class="sp-taste">7</span></div></div>
    <input class="sp-in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" inputmode="text" aria-label="Hier tippen">`;
  const code=api.feld.querySelector(".sp-code"),nr=api.feld.querySelector(".sp-nr"),nae=api.feld.querySelector(".sp-naechste"),inp=api.feld.querySelector(".sp-in");
  const figIch=api.feld.querySelector(".sp-spur.ich .sp-figur"),figGeg=api.feld.querySelector(".sp-spur.geg .sp-figur");
  const malen=()=>{const t=text[z]||"";
    code.innerHTML=[...t].map((c,k)=>`<span class="${k<pos?"ok":k===pos?"jetzt":""}${c===" "?" leer":""}">${c===" "?"":esc(c)}</span>`).join("");
    nr.textContent=`Zeile ${Math.min(z+1,text.length)} von ${text.length}`;nae.innerHTML=text[z+1]?`danach: <code>${esc(text[z+1])}</code>`:"letzte Zeile!"};
  malen();
  const fokus=()=>{try{inp.focus({preventScroll:true})}catch(e){}};fokus();
  api.feld.addEventListener("pointerdown",()=>setTimeout(fokus,0));
  const zeichen=c=>{if(z>=text.length)return;const soll=text[z][pos];
    if(c===soll){pos++;wert++;serie++;api.wert(wert);
      if(pos>=text[z].length){z++;pos=0;code.classList.remove("zeile");void code.offsetWidth;code.classList.add("zeile");if(z>=text.length){malen();return api.fertig()}}
      malen()}
    else{fehler++;serie=0;code.classList.remove("wack");void code.offsetWidth;code.classList.add("wack")}};
  inp.addEventListener("input",()=>{const v=inp.value;inp.value="";for(const c of v)zeichen(c)});
  inp.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key==="Tab")e.preventDefault()});
  inp.addEventListener("blur",()=>{if(!api.K.beendet)setTimeout(fokus,30)});
  /* COM: Tempo nach Stufe, mit kleinen Zögerern und Endspurt */
  const st=comStufe(),cps=1.5+st*.42;let pauseBis=0;
  return{
    stopp(){inp.blur()},
    com(w,dt,v){const t=Date.now();if(t<pauseBis)return v;if(Math.random()<dt*.6)pauseBis=t+300+Math.random()*700;
      const rest=api.dauer-(t-api.K.startZeit);return Math.min(ziel,v+cps*dt*(rest<8000?1.25:1)*(.75+Math.random()*.5))},
    tick(){const a=Math.min(1,api.W[api.ich]/ziel),b=Math.min(1,api.W[geg.slot]/ziel);
      figIch.style.transform=`translateX(calc(${a} * (var(--bahn) - 100%)))`;figGeg.style.transform=`translateX(calc(${b} * (var(--bahn) - 100%)))`},
    vorbei:()=>api.W[geg.slot]>=ziel||api.W[api.ich]>=ziel,
  }};

/* --- 2) KLINGEN-WIRBEL: Kristalle fliegen hoch, wer mehr zerschneidet, gewinnt. Viren (rot) kosten Punkte. --- */
KAMPF_SPIELE.klinge=api=>{
  api.feld.classList.add("kl");const cv=document.createElement("canvas");cv.className="kl-cv";api.feld.append(cv);
  api.feld.insertAdjacentHTML("beforeend",`<div class="kl-tipp">${matchMedia("(pointer:coarse)").matches?"Wisch mit dem Finger":"Fahr schnell mit der Maus"} durch die Kristalle!</div>`);
  const g=cv.getContext("2d");let W=0,H=0,dpr=1;
  const groesse=()=>{const b=cv.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0)};
  groesse();addEventListener("resize",groesse);
  const r=kampfZufall(api.seed),FARBEN=["#7a5af5","#2f9bff","#19b48f","#ffd23f","#ff7ac8","#ff9a2e"];
  /* Wurfplan aus dem gemeinsamen Zufall: beide sehen dieselben Kristalle zur selben Zeit */
  const plan=[];let t=600;
  while(t<api.dauer){const welle=2+Math.floor(r()*(t>api.dauer*.6?3:2));
    for(let k=0;k<welle;k++){const art=r()<.13?"virus":r()<.06?"gold":"kristall";
      plan.push({t:t+k*140,x:.12+r()*.76,vx:(r()-.5)*.34,vy:-(.98+r()*.2),dreh:(r()-.5)*5,f:FARBEN[Math.floor(r()*FARBEN.length)],art,form:Math.floor(r()*3)})}
    t+=700+r()*500}
  let flug=[],stuecke=[],funken=[],texte=[],spur=[],wert=0,naechster=0,wack=0;
  const pkt=a=>a==="gold"?5:a==="virus"?-5:1;
  /* Klinge: Maus schnell bewegt oder gedrückt; Finger nur beim Wischen */
  let unten=false,lx=null,ly=null,lt=0;
  const zug=(x,y)=>{const now=performance.now();if(lx!==null){const d=Math.hypot(x-lx,y-ly),v=d/Math.max(1,now-lt);
      if(unten||v>.45){spur.push({x,y,l:1});schneide(lx,ly,x,y)}}
    lx=x;ly=y;lt=now};
  const pos=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
  cv.addEventListener("pointerdown",e=>{unten=true;const [x,y]=pos(e);lx=x;ly=y;lt=performance.now();try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener("pointermove",e=>{const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];for(const q of evs){const [x,y]=pos(q);zug(x,y)}});
  const hoch=()=>{unten=false;if(matchMedia("(pointer:coarse)").matches){lx=null}};
  cv.addEventListener("pointerup",hoch);cv.addEventListener("pointercancel",hoch);
  let combo=0,comboT=0;
  function schneide(x1,y1,x2,y2){for(const o of flug){if(o.weg)continue;const R=o.r;
      const dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1,u=Math.max(0,Math.min(1,((o.x-x1)*dx+(o.y-y1)*dy)/l2)),px=x1+u*dx-o.x,py=y1+u*dy-o.y;
      if(px*px+py*py<R*R){o.weg=true;const winkel=Math.atan2(dy,dx),p=pkt(o.art);wert=Math.max(0,wert+p);api.wert(wert);
        if(o.art==="virus"){wack=.35;for(let k=0;k<14;k++)funken.push({x:o.x,y:o.y,vx:(Math.random()-.5)*520,vy:(Math.random()-.5)*520,l:.6,f:"#ff5a4f"});texte.push({x:o.x,y:o.y,t:"−5",f:"#ff5a4f",l:1});combo=0;continue}
        [-1,1].forEach(s=>stuecke.push({x:o.x,y:o.y,vx:o.vx+Math.cos(winkel+s*Math.PI/2)*140,vy:o.vy+Math.sin(winkel+s*Math.PI/2)*140,a:o.a,va:o.va+s*4,f:o.f,r:R,s,w:winkel,art:o.art,form:o.form,l:1}));
        for(let k=0;k<(kampfRuhig()?0:8);k++)funken.push({x:o.x,y:o.y,vx:(Math.random()-.5)*420,vy:(Math.random()-.5)*420,l:.5,f:o.f});
        const n=performance.now();combo=n-comboT<260?combo+1:1;comboT=n;
        texte.push({x:o.x,y:o.y-10,t:o.art==="gold"?"+5":combo>=3?`COMBO ×${combo}!`:"+1",f:o.art==="gold"?"#ffd23f":combo>=3?"#fff":"#fff",l:1,gross:combo>=3||o.art==="gold"})}}}
  const zeichneKristall=(o,halb)=>{const R=o.r;g.save();g.translate(o.x,o.y);g.rotate(o.a);
    if(halb){g.rotate(o.w-o.a);g.beginPath();g.rect(-R*1.4,o.s<0?-R*1.4:0,R*2.8,R*1.4);g.clip();g.rotate(o.a-o.w)}
    if(o.art==="virus"){g.fillStyle="#ff5a4f";g.strokeStyle="#1f2340";g.lineWidth=4;g.beginPath();
      for(let k=0;k<16;k++){const a=k/16*Math.PI*2,rr=k%2?R*.72:R;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fill();g.stroke();
      g.fillStyle="#fff";g.beginPath();g.arc(-R*.25,-R*.1,R*.18,0,7);g.arc(R*.25,-R*.1,R*.18,0,7);g.fill();g.fillStyle="#1f2340";g.beginPath();g.arc(-R*.22,-R*.06,R*.08,0,7);g.arc(R*.28,-R*.06,R*.08,0,7);g.fill();
      g.strokeStyle="#1f2340";g.lineWidth=3;g.beginPath();g.moveTo(-R*.4,-R*.38);g.lineTo(-R*.1,-R*.25);g.moveTo(R*.4,-R*.38);g.lineTo(R*.1,-R*.25);g.stroke()}
    else{const f=o.art==="gold"?"#ffd23f":o.f;g.fillStyle=f;g.strokeStyle="#1f2340";g.lineWidth=4;g.beginPath();
      const ecken=o.art==="gold"?10:[6,4,8][o.form];
      for(let k=0;k<ecken;k++){const a=k/ecken*Math.PI*2-Math.PI/2,rr=o.art==="gold"?(k%2?R*.5:R):R;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}
      g.closePath();g.fill();g.stroke();
      g.fillStyle="rgba(255,255,255,.55)";g.beginPath();g.ellipse(-R*.28,-R*.3,R*.22,R*.12,-.6,0,7);g.fill();
      if(o.art!=="gold"){g.fillStyle="rgba(31,35,64,.85)";g.font=`700 ${Math.round(R*.62)}px "Hyperlegible Mono",monospace`;g.textAlign="center";g.textBaseline="middle";g.fillText("</>",0,R*.08)}}
    g.restore()};
  let zeit=0;
  return{
    stopp(){removeEventListener("resize",groesse)},
    tick(dt){zeit+=dt*1000;const R=Math.max(26,Math.min(46,W*.04));
      while(naechster<plan.length&&plan[naechster].t<=zeit){const p=plan[naechster++];
        flug.push({x:p.x*W,y:H+R,vx:p.vx*W*.5,vy:p.vy*Math.sqrt(H*2*980)*1.0,a:0,va:p.dreh,f:p.f,art:p.art,form:p.form,r:p.art==="gold"?R*.9:R})}
      const grav=980;
      for(const o of flug){o.vy+=grav*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=o.va*dt}
      flug=flug.filter(o=>!o.weg&&o.y<H+R*2);
      for(const s of stuecke){s.vy+=grav*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.a+=s.va*dt;s.l-=dt*.9}
      stuecke=stuecke.filter(s=>s.l>0&&s.y<H+80);
      for(const f of funken){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.92;f.vy*=.92;f.l-=dt}
      funken=funken.filter(f=>f.l>0);
      for(const q of texte){q.y-=50*dt;q.l-=dt*1.1}texte=texte.filter(q=>q.l>0);
      for(const s of spur)s.l-=dt*5;spur=spur.filter(s=>s.l>0).slice(-14);
      wack=Math.max(0,wack-dt);
      g.save();g.clearRect(0,0,W,H);if(wack>0&&!kampfRuhig())g.translate((Math.random()-.5)*14*wack/.35,(Math.random()-.5)*14*wack/.35);
      for(const s of stuecke){g.globalAlpha=Math.max(0,s.l);zeichneKristall(s,true)}g.globalAlpha=1;
      for(const o of flug)zeichneKristall(o,false);
      for(const f of funken){g.globalAlpha=Math.max(0,f.l*2);g.fillStyle=f.f;g.fillRect(f.x-3,f.y-3,6,6)}g.globalAlpha=1;
      if(spur.length>1){g.lineCap="round";g.lineJoin="round";
        for(let k=1;k<spur.length;k++){const a=spur[k-1],b=spur[k];g.strokeStyle=`rgba(255,255,255,${b.l})`;g.lineWidth=2+10*b.l*(k/spur.length);g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}
        g.strokeStyle="rgba(122,240,255,.5)";g.lineWidth=3;g.beginPath();spur.forEach((p,k)=>k?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.stroke()}
      for(const q of texte){g.globalAlpha=Math.min(1,q.l*2);g.font=`${q.gross?34:26}px "Lilita One",sans-serif`;g.textAlign="center";g.lineWidth=6;g.strokeStyle="#1f2340";g.strokeText(q.t,q.x,q.y);g.fillStyle=q.f;g.fillText(q.t,q.x,q.y)}
      g.globalAlpha=1;g.restore()},
    /* COM: trifft je nach Stufe einen Teil der Kristalle, ab und zu ein Virus */
    com(w,dt,v){w._z=(w._z||0)+dt*1000;w._n=w._n||0;const st=comStufe();
      while(w._n<plan.length&&plan[w._n].t+700<=w._z){const p=plan[w._n++],rr=Math.random();
        if(p.art==="virus"){if(rr<.22-st*.025)v=Math.max(0,v-5)}else if(rr<.5+st*.075)v+=pkt(p.art)}
      return v},
  }};

/* --- 3) BOSS-ALARM: Alle tippen auf die leuchtenden Kerne am Boss. Spam-Raketen abfangen, sonst heilt er sich. --- */
const BOSSE=[{name:"BUG-KÖNIG",f:"#4a2fb0",f2:"#7a5af5",hut:"krone"},{name:"GLITCH-GOLEM",f:"#1f6f8b",f2:"#35b6d6",hut:"hoerner"},{name:"SPAM-TITAN",f:"#b0372f",f2:"#ff7a5a",hut:"antenne"}];
function bossMalen(g,B,x,y,s,zeit,flinch,wut){const fl=flinch>0?(Math.random()-.5)*12:0;
  g.save();g.translate(x+fl,y);const sk=1-flinch*.15;g.scale(sk,2-sk);
  g.fillStyle="rgba(0,0,0,.18)";g.beginPath();g.ellipse(0,s*1.15,s*.9,s*.12,0,0,7);g.fill();
  g.strokeStyle="#1f2340";g.lineWidth=7;g.lineCap="round";
  for(let k=-1;k<=1;k+=2)for(let j=0;j<3;j++){g.beginPath();g.moveTo(k*s*.6,s*(.05+j*.3));g.lineTo(k*s*(1.05+.08*Math.sin(zeit/200+j)),s*(.1+j*.32));g.lineTo(k*s*1.15,s*(.35+j*.32));g.stroke()}
  g.fillStyle=B.f;g.beginPath();g.ellipse(0,s*.35,s*.78,s*.72,0,0,7);g.fill();g.stroke();
  g.fillStyle=B.f2;[[-.35,.25,.16],[.3,.55,.2],[.25,.05,.11],[-.25,.7,.12]].forEach(([a,b,c])=>{g.beginPath();g.arc(a*s,b*s,c*s,0,7);g.fill()});
  g.fillStyle=B.f;g.beginPath();g.ellipse(0,-s*.42,s*.55,s*.4,0,0,7);g.fill();g.stroke();
  if(B.hut==="krone"){g.fillStyle="#ffd23f";g.beginPath();g.moveTo(-s*.4,-s*.72);[-.3,-.15,0,.15,.3].forEach((a,k)=>g.lineTo(a*s,-s*(k%2?.82:1.08)));g.lineTo(s*.4,-s*.72);g.closePath();g.fill();g.stroke()}
  else if(B.hut==="hoerner"){g.fillStyle="#f6f5fb";[-1,1].forEach(k=>{g.beginPath();g.moveTo(k*s*.3,-s*.75);g.quadraticCurveTo(k*s*.7,-s*1.05,k*s*.62,-s*1.25);g.quadraticCurveTo(k*s*.48,-s*.95,k*s*.12,-s*.8);g.closePath();g.fill();g.stroke()})}
  else{[-1,1].forEach(k=>{g.beginPath();g.moveTo(k*s*.2,-s*.78);g.lineTo(k*s*.45,-s*1.15);g.stroke();g.fillStyle="#ffd23f";g.beginPath();g.arc(k*s*.45,-s*1.15,s*.08,0,7);g.fill();g.stroke()})}
  [-1,1].forEach(k=>{g.fillStyle="#fff";g.beginPath();g.ellipse(k*s*.2,-s*.45,s*.14,s*.13,0,0,7);g.fill();g.lineWidth=5;g.stroke();
    g.fillStyle=wut?"#ff5a4f":"#ffd23f";g.beginPath();g.arc(k*s*.18,-s*.42,s*.065,0,7);g.fill();
    g.lineWidth=7;g.beginPath();g.moveTo(k*s*.36,-s*(wut?.66:.62));g.lineTo(k*s*.06,-s*.56);g.stroke()});
  g.fillStyle="#fff";g.lineWidth=4;g.beginPath();g.moveTo(-s*.2,-s*.25);for(let k=0;k<=6;k++)g.lineTo(-s*.2+k*s*.4/6,-s*(k%2?.17:.25));g.lineTo(s*.2,-s*.25);g.closePath();g.fill();g.stroke();
  g.restore()}
KAMPF_SPIELE.boss=api=>{
  const r=kampfZufall(api.seed),B=BOSSE[Math.floor(r()*BOSSE.length)],n=api.info.wer.length;
  const HP=Math.round(400*n);
  const meins=api.info.wer.find(w=>w.slot===api.ich),mal=meins?.hinten?2:1;
  api.feld.innerHTML=`<canvas class="kl-cv"></canvas><div class="bo-name">${B.name}</div>
    <div class="bo-team">${api.info.wer.map(w=>`<div class="bo-tm${w.slot===api.ich?" ich":""}" data-s="${w.slot}"><div class="kf-port">${kampfFigur(w.tier)}</div><b>0</b></div>`).join("")}</div>
    <div class="kl-tipp">Tipp auf die leuchtenden Kerne!</div>`;
  const cv=api.feld.querySelector("canvas"),g=cv.getContext("2d");let W=0,H=0;
  const groesse=()=>{const b=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)};
  groesse();addEventListener("resize",groesse);
  const hpBar=api.K.el.querySelector(".kf-bosshp i"),hpTxt=api.K.el.querySelector(".kf-bosshp span");
  let kerne=[],raketen=[],funken=[],texte=[],wert=0,heil=0,flinch=0,zeit=0,nK=0,nR=0;
  const schaden=()=>Object.values(api.W).reduce((a,b)=>a+b,0)-heil;
  const bx=()=>W/2,by=()=>H*.42,bs=()=>Math.min(W*.22,H*.36);
  cv.addEventListener("pointerdown",e=>{const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
    for(const k of kerne)if(!k.weg&&Math.hypot(x-k.x,y-k.y)<k.r+10){k.weg=true;const d=Math.round((8+12*(k.l/k.max))*mal);wert+=d;api.wert(wert);flinch=.25;
        for(let q=0;q<(kampfRuhig()?0:12);q++)funken.push({x:k.x,y:k.y,vx:(Math.random()-.5)*600,vy:(Math.random()-.5)*600,l:.5,f:q%2?"#ffd23f":"#fff"});
        texte.push({x:k.x,y:k.y,t:"−"+d,l:1});return}
    for(const q of raketen)if(!q.weg&&Math.hypot(x-q.x,y-q.y)<34){q.weg=true;wert+=4*mal;api.wert(wert);texte.push({x:q.x,y:q.y,t:"ABGEFANGEN",l:1,klein:true});
        for(let k=0;k<8;k++)funken.push({x:q.x,y:q.y,vx:(Math.random()-.5)*400,vy:(Math.random()-.5)*400,l:.4,f:"#ff9a2e"});return}});
  const zeichneBoss=()=>bossMalen(g,B,bx(),by()+Math.sin(zeit/600)*8,bs(),zeit,flinch,schaden()/HP>.6);
  return{
    stopp(){removeEventListener("resize",groesse)},
    tick(dt){zeit+=dt*1000;flinch=Math.max(0,flinch-dt);const s=bs();
      /* Kerne: wechseln schnell den Platz, werden kleiner, je länger sie leuchten */
      const takt=Math.max(380,900-zeit/90);
      while(nK*takt<zeit){nK++;const a=r()*Math.PI*2,d=r()*.62;
        kerne.push({x:bx()+Math.cos(a)*s*.7*d,y:by()+s*.2+Math.sin(a)*s*.62*d,r:Math.max(20,s*.13),l:1700,max:1700})}
      for(const k of kerne)k.l-=dt*1000;kerne=kerne.filter(k=>!k.weg&&k.l>0);
      /* Spam-Raketen: fallen nach unten; kommen sie an, heilt sich der Boss */
      while(nR*3800+2500<zeit){nR++;raketen.push({x:bx()+(r()-.5)*s*1.2,y:by()+s*.3,vx:(r()-.5)*160,vy:90+r()*60})}
      for(const q of raketen){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=30*dt;if(!q.weg&&q.y>H-20){q.weg=true;heil+=15;texte.push({x:q.x,y:H-60,t:"+15 ❤",l:1,heil:true})}}
      raketen=raketen.filter(q=>!q.weg);
      for(const f of funken){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.9;f.vy*=.9;f.l-=dt}funken=funken.filter(f=>f.l>0);
      for(const q of texte){q.y-=60*dt;q.l-=dt*1.2}texte=texte.filter(q=>q.l>0);
      const hp=Math.max(0,HP-schaden());
      if(hpBar){hpBar.style.transform=`scaleX(${hp/HP})`;hpTxt.textContent=`${B.name}: ${Math.ceil(hp)} / ${HP}`}
      api.feld.querySelectorAll(".bo-tm").forEach(e=>{e.querySelector("b").textContent=Math.round(api.W[+e.dataset.s]||0)});
      g.clearRect(0,0,W,H);zeichneBoss();
      for(const k of kerne){const p=k.l/k.max,R=k.r*(.6+.4*p),puls=1+Math.sin(zeit/80)*.08;
        g.save();g.translate(k.x,k.y);g.scale(puls,puls);g.fillStyle="rgba(255,210,63,.35)";g.beginPath();g.arc(0,0,R*1.6,0,7);g.fill();
        g.fillStyle="#ffd23f";g.strokeStyle="#1f2340";g.lineWidth=4;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.stroke();
        g.fillStyle="#fff";g.beginPath();g.arc(-R*.3,-R*.3,R*.25,0,7);g.fill();
        g.strokeStyle="#ff5a4f";g.lineWidth=4;g.beginPath();g.arc(0,0,R+7,-Math.PI/2,-Math.PI/2+p*Math.PI*2);g.stroke();g.restore()}
      for(const q of raketen){g.save();g.translate(q.x,q.y);g.rotate(Math.atan2(q.vy,q.vx)-Math.PI/2);
        g.fillStyle="#ff9a2e";g.beginPath();g.moveTo(-6,-20);g.lineTo(6,-20);g.lineTo(0,-34-Math.random()*8);g.fill();
        g.fillStyle="#f6f5fb";g.strokeStyle="#1f2340";g.lineWidth=3.5;g.beginPath();g.moveTo(0,22);g.lineTo(12,6);g.lineTo(12,-18);g.lineTo(-12,-18);g.lineTo(-12,6);g.closePath();g.fill();g.stroke();
        g.fillStyle="#ff5a4f";g.font='700 14px "Hyperlegible Mono",monospace';g.textAlign="center";g.fillText("@",0,0);g.restore()}
      for(const f of funken){g.globalAlpha=Math.max(0,f.l*2);g.fillStyle=f.f;g.fillRect(f.x-3,f.y-3,6,6)}g.globalAlpha=1;
      for(const q of texte){g.globalAlpha=Math.min(1,q.l*2);g.font=`${q.klein?22:34}px "Lilita One",sans-serif`;g.textAlign="center";g.lineWidth=6;g.strokeStyle="#1f2340";g.strokeText(q.t,q.x,q.y);g.fillStyle=q.heil?"#ff7a8a":"#ffd23f";g.fillText(q.t,q.x,q.y)}
      g.globalAlpha=1},
    vorbei:()=>schaden()>=HP,
    /* COM-Mitspieler: gleichmäßiger Schaden mit Schwankung, je nach Stufe */
    com(w,dt,v){return v+dt*(7+comStufe()*1.5)*(.6+Math.random()*.8)},
  }};

/* --- 4) KREATUREN-DUELL: Runden-Kampf. Beide wählen gleichzeitig: 🔥 schlägt 🌿, 🌿 schlägt 💧, 💧 schlägt 🔥.
   🛡️ Schild blockt Elemente (nicht zweimal hintereinander), ⚡ Spezial kostet 2 Energie und trifft immer. --- */
const KR_ZUEGE=[{k:"feuer",ic:"🔥",f:"#ff7a3c",n:"Feuer"},{k:"wasser",ic:"💧",f:"#2f9bff",n:"Wasser"},{k:"pflanze",ic:"🌿",f:"#19b48f",n:"Pflanze"},{k:"schild",ic:"🛡️",f:"#9aa3b5",n:"Schild"},{k:"spezial",ic:"⚡",f:"#ffd23f",n:"Spezial"}];
const KR_SCHLAEGT={feuer:"pflanze",pflanze:"wasser",wasser:"feuer"};
function krRunde(a,b){   // Schaden [an a, an b]
  const el=x=>x in KR_SCHLAEGT;
  if(a==="spezial"&&b==="spezial")return[30,30];
  if(a==="spezial")return[el(b)?10:0,b==="schild"?15:35];
  if(b==="spezial"){const r=krRunde(b,a);return[r[1],r[0]]}
  if(a==="schild"||b==="schild")return[0,0];
  if(a===b)return[12,12];
  return KR_SCHLAEGT[a]===b?[0,25]:[25,0];
}
KAMPF_SPIELE.kreatur=api=>{
  const ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const HP={[ich]:100,[geg.slot]:100},EN={[ich]:1,[geg.slot]:1},LETZT={},ZUG={};let runde=0,phase="wahl",phaseBis=0,meinZug=null,fertig=false;
  const MAXR=8,WAHL=6000,ZEIG=2600;
  api.W[ich]=100;api.W[geg.slot]=100;
  api.feld.classList.add("kr");
  api.feld.innerHTML=`<div class="kr-arena">
      <div class="kr-seite geg"><div class="kr-info"><b>${esc(tierInfo(geg.tier).name)}</b><div class="kr-hp"><i></i></div><div class="kr-en"></div></div>
        <div class="kr-wesen"><div class="kf-port">${kampfFigur(geg.tier)}</div><div class="kr-boden"></div></div></div>
      <div class="kr-mitte"><div class="kr-runde"></div><div class="kr-rad" title="Feuer schlägt Pflanze, Pflanze schlägt Wasser, Wasser schlägt Feuer"><span>🔥</span><i>›</i><span>🌿</span><i>›</i><span>💧</span><i>›</i><span>🔥</span></div></div>
      <div class="kr-seite ich"><div class="kr-wesen"><div class="kf-port">${kampfFigur(meins.tier)}</div><div class="kr-boden"></div></div>
        <div class="kr-info"><b>DU</b><div class="kr-hp"><i></i></div><div class="kr-en"></div></div></div>
      <div class="kr-wurf ich"></div><div class="kr-wurf geg"></div><div class="kr-knall"></div>
    </div>
    <div class="kr-wahl"><div class="kr-zeit"><i></i></div><div class="kr-knoepfe">${KR_ZUEGE.map((z,k)=>`<button class="kr-zug" data-z="${z.k}" style="--zf:${z.f}"><span>${z.ic}</span><b>${z.n}</b>${z.k==="spezial"?"<small>2 ⚡</small>":z.k==="schild"?"<small>blockt</small>":""}</button>`).join("")}</div></div>`;
  const $f=q=>api.feld.querySelector(q);
  const seite=s=>s===ich?".kr-seite.ich":".kr-seite.geg";
  const malen=()=>{[ich,geg.slot].forEach(s=>{const e=$f(seite(s));e.querySelector(".kr-hp i").style.transform=`scaleX(${Math.max(0,HP[s])/100})`;
      e.querySelector(".kr-hp").classList.toggle("knapp",HP[s]<=30);
      e.querySelector(".kr-en").innerHTML=[0,1,2,3].map(k=>`<i class="${k<EN[s]?"an":""}">⚡</i>`).join("");});
    api.feld.querySelectorAll(".kr-zug").forEach(b=>{const z=b.dataset.z;
      b.disabled=phase!=="wahl"||meinZug!==null||(z==="spezial"&&EN[ich]<2)||(z==="schild"&&LETZT[ich]==="schild");
      b.classList.toggle("gewaehlt",meinZug===z)});
    $f(".kr-runde").textContent=`RUNDE ${Math.min(runde+1,MAXR)}`};
  const waehle=z=>{if(phase!=="wahl"||meinZug!==null)return;meinZug=z;(ZUG[runde]=ZUG[runde]||{})[ich]=z;api.sende({r:runde,m:KR_ZUEGE.findIndex(x=>x.k===z)});malen();
    $f(".kr-wahl").classList.add("warte")};
  api.feld.querySelectorAll(".kr-zug").forEach(b=>b.onclick=()=>waehle(b.dataset.z));
  /* Tasten 1–5 für Schnelle */
  const taste=e=>{const n=+e.key;if(n>=1&&n<=5){const b=api.feld.querySelectorAll(".kr-zug")[n-1];if(b&&!b.disabled)waehle(b.dataset.z)}};
  addEventListener("keydown",taste);
  const zufallElement=()=>["feuer","wasser","pflanze"][Math.floor(Math.random()*3)];
  /* COM: wählt nach Stufe klüger (kontert, was du oft nimmst) */
  const comWahl=()=>{const st=comStufe(),meine=Object.entries(ZUG).filter(([r])=>+r<runde).map(([,x])=>x[ich]).filter(x=>x in KR_SCHLAEGT);   // nur frühere Runden, nie die aktuelle
    if(EN[geg.slot]>=2&&Math.random()<.35+st*.06)return"spezial";
    if(LETZT[geg.slot]!=="schild"&&Math.random()<.12)return"schild";
    if(meine.length&&Math.random()<.08+st*.1){const oft=meine.sort((a,b)=>meine.filter(x=>x===b).length-meine.filter(x=>x===a).length)[0];return Object.keys(KR_SCHLAEGT).find(k=>KR_SCHLAEGT[k]===oft)||zufallElement()}
    return zufallElement()};
  const empfang=p=>{if(p.s!==geg.slot||typeof p.m!=="number"||!KR_ZUEGE[p.m])return;(ZUG[p.r]=ZUG[p.r]||{})[geg.slot]=KR_ZUEGE[p.m].k};
  const zeige=()=>{const z=ZUG[runde],a=z[ich],b=z[geg.slot];phase="zeig";phaseBis=performance.now()+ZEIG;$f(".kr-wahl").classList.remove("warte");malen();
    const [sa,sb]=krRunde(a,b);
    const wa=$f(".kr-wurf.ich"),wb=$f(".kr-wurf.geg"),kn=$f(".kr-knall");
    wa.textContent=KR_ZUEGE.find(x=>x.k===a).ic;wb.textContent=KR_ZUEGE.find(x=>x.k===b).ic;
    [wa,wb,kn].forEach(e=>{e.classList.remove("los");void e.offsetWidth;e.classList.add("los")});
    setTimeout(()=>{if(api.K.beendet)return;
      [[ich,sa],[geg.slot,sb]].forEach(([s,d])=>{const e=$f(seite(s)+" .kr-wesen");
        if(d>0){HP[s]-=d;e.classList.remove("treffer");void e.offsetWidth;e.classList.add("treffer");
          e.insertAdjacentHTML("beforeend",`<div class="kr-zahl">−${d}</div>`);setTimeout(()=>e.querySelector(".kr-zahl")?.remove(),1200)}
        else if((s===ich?b:a)!=="schild"&&(s===ich?a:b)==="schild"){e.insertAdjacentHTML("beforeend",`<div class="kr-zahl blockt">GEBLOCKT!</div>`);setTimeout(()=>e.querySelector(".kr-zahl")?.remove(),1200)}});
      [ich,geg.slot].forEach(s=>{const m=s===ich?a:b;if(m==="spezial")EN[s]-=2;LETZT[s]=m;EN[s]=Math.min(3,EN[s]+1);
        if(HP[s]<=0)$f(seite(s)+" .kr-wesen").classList.add("ko")});
      api.W[ich]=Math.max(0,HP[ich]);api.W[geg.slot]=Math.max(0,HP[geg.slot]);malen()},900)};
  const neueRunde=()=>{runde++;meinZug=null;phase="wahl";phaseBis=performance.now()+WAHL;malen();
    api.feld.classList.remove("neu");void api.feld.offsetWidth;api.feld.classList.add("neu")};
  phaseBis=performance.now()+WAHL;malen();
  let warteSeit=0;
  return{eigeneWerte:true,empfang,
    stopp(){removeEventListener("keydown",taste)},
    com(w,dt,v){const z=ZUG[runde]=ZUG[runde]||{};if(phase==="wahl"&&!z[w.slot]&&performance.now()>phaseBis-WAHL+900+Math.random()*2500)z[w.slot]=comWahl();return api.W[w.slot]},
    tick(){const now=performance.now(),z=ZUG[runde]=ZUG[runde]||{};
      const bar=$f(".kr-zeit i");
      if(phase==="wahl"){bar.style.transform=`scaleX(${Math.max(0,(phaseBis-now)/WAHL)})`;
        if(now>=phaseBis&&meinZug===null)waehle(EN[ich]>=2&&Math.random()<.3?"spezial":zufallElement());   // nicht gewählt: Zufall
        if(z[ich]&&z[geg.slot]){warteSeit=0;zeige()}
        else if(z[ich]&&now>phaseBis+4000){z[geg.slot]=z[geg.slot]||"schild";}   // Gegner meldet sich nicht
      }else if(phase==="zeig"&&now>=phaseBis){if(HP[ich]<=0||HP[geg.slot]<=0||runde+1>=MAXR){fertig=true}else neueRunde()}},
    vorbei:()=>fertig,
  }};

/* --- 5) QUIZ-PARTY: beide bekommen dieselbe Frage zur selben Zeit. Richtig = Punkte, schneller = mehr Punkte. --- */
/*@@QUIZ@@*/const QUIZ_FRAGEN=[
  ["Welcher Tag macht die größte Überschrift?",["<h1>","<h6>","<p>","<big>"]],
  ["Womit beginnt ein Link?",["<a","<link","<img","<go"]],
  ["Wo steht der sichtbare Inhalt einer Seite?",["<body>","<head>","<title>","<meta>"]],
  ["Welcher Tag baut ein Bild ein?",["<img>","<pic>","<bild>","<src>"]],
  ["Was macht </p>?",["schließt den Absatz","öffnet den Absatz","macht fett","macht ein Bild"]],
  ["Welche Datei ist meist die Startseite?",["index.html","start.png","home.txt","seite.doc"]],
  ["Was ist ein „Bug“?",["ein Fehler im Programm","ein Virus-Tier","ein Kabel","ein Spiel"]],
  ["Was heißt alt bei einem Bild?",["Text, falls das Bild fehlt","das Alter des Bildes","die Größe","die Farbe"]],
  ["Welche Taste macht Großbuchstaben?",["Shift","Strg","Alt","Tab"]],
  ["Wie viele Bits hat ein Byte?",["8","2","10","100"]],
  ["Was ist 1 + 1 im Binärsystem?",["10","2","11","1"]],
  ["Was macht Strg + Z?",["Rückgängig","Speichern","Kopieren","Drucken"]],
  ["Was macht Strg + C?",["Kopieren","Ausschneiden","Schließen","Suchen"]],
  ["Welches Passwort ist am sichersten?",["Tr4m-Pol!n-77","123456","passwort","meinname"]],
  ["Was ist KEIN Eingabegerät?",["Monitor","Maus","Tastatur","Mikrofon"]],
  ["Welcher Planet ist der Sonne am nächsten?",["Merkur","Mars","Erde","Jupiter"]],
  ["Wie viele Beine hat eine Spinne?",["8","6","10","4"]],
  ["Welches Tier ist am schnellsten?",["Gepard","Löwe","Pferd","Hai"]],
  ["Was ist 7 × 8?",["56","54","48","64"]],
  ["Welche Farbe entsteht aus Blau + Gelb?",["Grün","Lila","Orange","Braun"]],
  ["Wie viele Sekunden hat eine Minute?",["60","100","30","90"]],
  ["Welcher Ozean ist der größte?",["Pazifik","Atlantik","Indischer","Arktischer"]],
  ["Welches Zeichen steht vor jedem Hashtag?",["#","@","&","%"]],
  ["Wofür steht „www“?",["World Wide Web","Wir wissen was","Welt Weit Wissen","Web Wide World"]],
];/*@@QUIZENDE@@*/
KAMPF_SPIELE.quiz=api=>{
  const r=kampfZufall(api.seed),ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const N=6,FRAGE=7000,ZEIG=2200,FARBEN=["#ff5a4f","#2f9bff","#19b48f","#ffb020"],FORMEN=["▲","●","■","◆"];
  const pool=[...QUIZ_FRAGEN];const fragen=[];
  while(fragen.length<N&&pool.length){const q=pool.splice(Math.floor(r()*pool.length),1)[0];const o=q[1].map((t,k)=>({t,ok:k===0}));
    for(let i=o.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]]}fragen.push({f:q[0],o})}
  const ANT={};let nr=-1,phase="",phaseBis=0,fertig=false,t0=0;
  api.W[ich]=0;api.W[geg.slot]=0;
  api.feld.classList.add("qz");
  api.feld.innerHTML=`<div class="qz-kopf"><span class="qz-nr"></span><div class="qz-zeit"><i></i></div></div>
    <div class="qz-frage"></div><div class="qz-antw"></div>
    <div class="qz-wer"><div class="qz-p ich"><div class="kf-port">${kampfFigur(meins.tier)}</div><span>?</span></div><div class="qz-p geg"><div class="kf-port">${kampfFigur(geg.tier)}</div><span>?</span></div></div>`;
  const $f=q=>api.feld.querySelector(q);
  const punkte=ms=>Math.round(100+100*Math.max(0,1-ms/FRAGE));
  const zeigFrage=()=>{nr++;phase="frage";t0=performance.now();phaseBis=t0+FRAGE;const q=fragen[nr];
    $f(".qz-nr").textContent=`FRAGE ${nr+1} / ${fragen.length}`;
    const fr=$f(".qz-frage");fr.textContent=q.f;fr.classList.remove("rein");void fr.offsetWidth;fr.classList.add("rein");
    $f(".qz-antw").innerHTML=q.o.map((o,k)=>`<button class="qz-a" style="--qf:${FARBEN[k]};--d:${k*.07}s" data-k="${k}"><i>${FORMEN[k]}</i><span>${esc(o.t)}</span></button>`).join("");
    api.feld.querySelectorAll(".qz-p>span").forEach(x=>{x.textContent="?";x.className=""});
    api.feld.querySelectorAll(".qz-a").forEach(b=>b.onclick=()=>antworte(+b.dataset.k))};
  const antworte=k=>{if(phase!=="frage")return;const a=ANT[nr]=ANT[nr]||{};if(a[ich]!=null)return;
    const ms=performance.now()-t0;a[ich]={k,ms};api.sende({r:nr,m:k,t:Math.round(ms)});
    api.feld.querySelectorAll(".qz-a").forEach(b=>{b.disabled=true;b.classList.toggle("mein",+b.dataset.k===k)});
    $f(".qz-p.ich>span").textContent="✓";$f(".qz-p.ich>span").className="drin"};
  const empfang=p=>{if(p.s!==geg.slot||typeof p.m!=="number")return;const a=ANT[p.r]=ANT[p.r]||{};if(a[geg.slot]==null){a[geg.slot]={k:p.m,ms:Math.max(0,+p.t||FRAGE)};
    if(p.r===nr){$f(".qz-p.geg>span").textContent="✓";$f(".qz-p.geg>span").className="drin"}}};
  const aufloesen=()=>{phase="zeig";phaseBis=performance.now()+ZEIG;const q=fragen[nr],a=ANT[nr]=ANT[nr]||{};
    api.feld.querySelectorAll(".qz-a").forEach(b=>{b.disabled=true;const ok=q.o[+b.dataset.k].ok;b.classList.add(ok?"richtig":"falsch")});
    [[ich,".qz-p.ich"],[geg.slot,".qz-p.geg"]].forEach(([s,sel])=>{const x=a[s],sp=$f(sel+">span");
      if(x&&q.o[x.k].ok){const p=punkte(x.ms);api.W[s]+=p;sp.textContent="+"+p;sp.className="gut"}else{sp.textContent=x?"✗":"–";sp.className="schlecht"}
      if(x){const b=api.feld.querySelector(`.qz-a[data-k="${x.k}"]`);b?.insertAdjacentHTML("beforeend",`<b class="qz-mini">${kampfFigur(s===ich?meins.tier:geg.tier)}</b>`)}})};
  zeigFrage();
  return{eigeneWerte:true,empfang,
    stopp(){},
    com(w,dt,v){const a=ANT[nr]=ANT[nr]||{};if(phase==="frage"&&a[w.slot]==null){a._comT=a._comT||1500+Math.random()*(5200-comStufe()*500);
        if(performance.now()-t0>a._comT){const q=fragen[nr],ok=Math.random()<.5+comStufe()*.07,k=ok?q.o.findIndex(o=>o.ok):[0,1,2,3].filter(i=>!q.o[i].ok)[Math.floor(Math.random()*3)];
          a[w.slot]={k,ms:performance.now()-t0};$f(".qz-p.geg>span").textContent="✓";$f(".qz-p.geg>span").className="drin"}}
      return api.W[w.slot]},
    tick(){const now=performance.now();
      if(phase==="frage"){$f(".qz-zeit i").style.transform=`scaleX(${Math.max(0,(phaseBis-now)/FRAGE)})`;
        const a=ANT[nr]||{};if(now>=phaseBis||(a[ich]&&a[geg.slot]))aufloesen()}
      else if(phase==="zeig"&&now>=phaseBis){if(nr+1>=fragen.length)fertig=true;else zeigFrage()}},
    vorbei:()=>fertig,
  }};

/* --- 6) RÄTSEL-RENNEN: Muster und Zahlenreihen. Wer zuerst 6 Rätsel löst, gewinnt. Falsch = 2 Sekunden Pause. --- */
function raetselBauen(r){const pick=a=>a[Math.floor(r()*a.length)],SYM=["🔴","🔵","🟡","🟢","🟣","🟠"],FORM=["⭐","🌙","☀️","⚡","💎","🍀"];
  const typ=Math.floor(r()*4);let reihe,loes,falsch;
  if(typ===0){const a=pick(SYM),b=pick(SYM.filter(x=>x!==a)),c=pick(SYM.filter(x=>x!==a&&x!==b)),m=r()<.5?[a,b]:[a,b,c];reihe=Array.from({length:6},(_,i)=>m[i%m.length]);loes=m[6%m.length];falsch=SYM.filter(x=>x!==loes)}
  else if(typ===1){const s=2+Math.floor(r()*8),d=pick([2,3,4,5,10]);reihe=[0,1,2,3].map(i=>s+i*d);loes=s+4*d;falsch=[loes+1,loes-d+1,loes+d,loes-1,loes+2].filter(x=>x!==loes)}
  else if(typ===2){const s=1+Math.floor(r()*3),f=pick([2,3]);reihe=[0,1,2,3].map(i=>s*f**i);loes=s*f**4;falsch=[loes+s,loes-f,reihe[3]*2+1,loes+f].filter(x=>x!==loes)}
  else{const a=pick(FORM),b=pick(FORM.filter(x=>x!==a));reihe=[a,b,b,a,b,b];loes=a;falsch=FORM.filter(x=>x!==a)}
  const opt=[loes,...[...new Set(falsch)].sort(()=>r()-.5).slice(0,3)];for(let i=opt.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[opt[i],opt[j]]=[opt[j],opt[i]]}
  return{reihe,loes,opt}}
KAMPF_SPIELE.raetsel=api=>{
  const r=kampfZufall(api.seed),ich=api.ich,geg=api.info.wer.find(w=>w.slot!==ich),meins=api.info.wer.find(w=>w.slot===ich);
  const ZIEL=6,R=Array.from({length:ZIEL+2},()=>raetselBauen(r));let n=0,sperreBis=0;
  api.W[ich]=0;api.W[geg.slot]=0;
  api.feld.classList.add("sp","rr");
  api.feld.innerHTML=`<div class="sp-bahn">
      <div class="sp-spur ich"><div class="sp-figur"><div class="kf-port">${kampfFigur(meins.tier)}</div></div></div>
      <div class="sp-spur geg"><div class="sp-figur"><div class="kf-port">${kampfFigur(geg.tier)}</div></div></div><div class="sp-ziel"></div></div>
    <div class="rr-karte"><div class="rr-reihe"></div><div class="rr-opt"></div></div>`;
  const $f=q=>api.feld.querySelector(q);
  const malen=()=>{const q=R[n];if(!q)return;
    $f(".rr-reihe").innerHTML=q.reihe.map((x,i)=>`<span style="--d:${i*.05}s">${x}</span>`).join("")+`<span class="rr-frage">?</span>`;
    $f(".rr-opt").innerHTML=q.opt.map(x=>`<button class="rr-o">${x}</button>`).join("");
    api.feld.querySelectorAll(".rr-o").forEach(b=>b.onclick=()=>{if(performance.now()<sperreBis)return;
      if(String(q.opt[[...b.parentNode.children].indexOf(b)])===String(q.loes)){b.classList.add("richtig");n++;api.wert(n*10);
        const k=$f(".rr-karte");k.classList.remove("weiter");void k.offsetWidth;k.classList.add("weiter");setTimeout(malen,250)}
      else{b.classList.add("falsch");sperreBis=performance.now()+2000;const k=$f(".rr-karte");k.classList.add("gesperrt");setTimeout(()=>k.classList.remove("gesperrt"),2000)}})};
  malen();
  const figIch=$f(".sp-spur.ich .sp-figur"),figGeg=$f(".sp-spur.geg .sp-figur");
  return{
    stopp(){},
    com(w,dt,v){w._t=(w._t||0)+dt;const proR=9-comStufe()*.8;if(w._t>proR*(.7+Math.random()*.6)){w._t=0;return Math.min(ZIEL*10,v+10)}return v},
    tick(){figIch.style.transform=`translateX(calc(${Math.min(1,api.W[ich]/(ZIEL*10))} * (var(--bahn) - 100%)))`;figGeg.style.transform=`translateX(calc(${Math.min(1,api.W[geg.slot]/(ZIEL*10))} * (var(--bahn) - 100%)))`},
    vorbei:()=>api.W[ich]>=ZIEL*10||api.W[geg.slot]>=ZIEL*10,
  }};

/* ---------- Lehrer-Ansicht: Karte „Zufallskämpfe“ ---------- */
let kampfLRegel=null,kampfLFehlt=false;
const KAMPF_TAKT={selten:"Selten (≈1 pro Stunde)",normal:"Normal (≈2–3 pro Stunde)",viel:"Viel (≈5 pro Stunde)"};
function kampfLehrerBox(kl){
  const r=kampfLRegel&&kampfLRegel.klasse===kl?kampfLRegel:db.online?{klasse:kl,an:false,takt:"normal",arten:{sprint:true,klinge:true,boss:true}}:{klasse:kl,...kampfRegelLokal()};
  const art=(a,t)=>`<label class="kfl-art"><input type="checkbox" data-art="${a}" ${r.arten?.[a]!==false?"checked":""}> ${KAMPF_ARTEN[a].ic} ${t}</label>`;
  return`<details class="block kfl" id="kfl" ${lsGet("if7-kfl-offen")?"open":""}><summary><h2 style="display:inline">⚡ Zufallskämpfe</h2> <span class="chip ${r.an?"good":""}">${r.an?"an":"aus"}</span></summary>
    ${kampfLFehlt?`<div class="msg no" style="margin-top:10px">Die Datenbank-Ergänzung fehlt noch. Öffne Supabase → SQL-Editor und führe die Datei <b>supabase/2026-12-05-kaempfe.sql</b> aus. Bis dahin gibt es Kämpfe nur in der Vorschau (gegen den COM).</div>`:""}
    <p class="muted small" style="margin:8px 0 12px">Nach einem geschafften Teil kann ein kurzer Kampf aufpoppen (40–50 Sekunden): Duell oder alle gegen einen Boss. Zählt nicht für die Note. Kein Chat, nur Figuren. Nie in den ersten 10 und letzten 5 Minuten.</p>
    <div class="kfl-reihe"><button class="btn ${r.an?"":"ghost"}" id="kfl-an">${r.an?"✓ Kämpfe an":"Kämpfe aus"}</button>
      <select id="kfl-takt" aria-label="Wie oft">${Object.entries(KAMPF_TAKT).map(([k,t])=>`<option value="${k}" ${r.takt===k?"selected":""}>${t}</option>`).join("")}</select></div>
    <div class="kfl-reihe">${Object.keys(KAMPF_ARTEN).map(a=>art(a,KAMPF_ARTEN[a].titel.charAt(0)+KAMPF_ARTEN[a].titel.slice(1).toLowerCase().replace(/-(.)/g,(m,c)=>"-"+c.toUpperCase()))).join("")}</div>
    <div class="kfl-reihe"><button class="btn ghost" id="kfl-boss" ${db.online?"":"disabled"}>👾 Boss für alle (jetzt)</button><button class="btn ghost" id="kfl-stopp" ${db.online?"":"disabled"}>✋ Alle Kämpfe stoppen</button></div>
    <div class="kfl-reihe"><span class="muted small">Selbst ausprobieren (gegen den COM):</span>${Object.entries(KAMPF_ARTEN).map(([a,x])=>`<button class="btn ghost kfl-test" data-test="${a}">${x.ic} ${x.titel}</button>`).join("")}</div>
    <div id="kfl-live" class="muted small"></div></details>`}
async function kampfLehrerLaden(kl){if(!db.online||!sb)return;
  try{const {data,error}=await sb.from("kampf_regel").select("*").eq("klasse",kl).maybeSingle();if(error)throw error;
    const neu=data||{klasse:kl,an:false,takt:"normal",arten:{sprint:true,klinge:true,boss:true}};
    const anders=JSON.stringify(neu)!==JSON.stringify(kampfLRegel)||kampfLFehlt;kampfLRegel=neu;kampfLFehlt=false;
    if(anders){const b=$("#kfl");if(b){b.outerHTML=kampfLehrerBox(kl);kampfLehrerAktiv(kl,true)}}
    const heute=new Date();heute.setHours(0,0,0,0);
    const {data:kf}=await sb.from("kaempfe").select("art,erstellt,start,teilnehmer,ergebnis").eq("klasse",kl).gte("erstellt",heute.toISOString()).order("erstellt",{ascending:false}).limit(60);
    const live=$("#kfl-live");if(live&&kf){const jetzt=Date.now(),lauf=kf.filter(k=>jetzt-new Date(k.start)<70000);
      live.innerHTML=`Heute ${kf.length} Kämpfe.${lauf.length?" Gerade: "+lauf.map(k=>`${KAMPF_ARTEN[k.art]?.ic||""} ${(k.teilnehmer||[]).map(t=>tierInfo(t.tier).emoji).join(k.art==="boss"?" ":" gegen ")}`).join(" · "):""}`}
  }catch(e){if(!kampfLFehlt){kampfLFehlt=true;const b=$("#kfl");if(b){b.outerHTML=kampfLehrerBox(kl);kampfLehrerAktiv(kl,true)}}}}
async function kampfRegelSpeichern(kl,aend){
  if(!db.online){lsSet("if7-kampfregel",{...kampfRegelLokal(),...aend});const b=$("#kfl");if(b){b.outerHTML=kampfLehrerBox(kl);kampfLehrerAktiv(kl,true)}return}
  const r={...(kampfLRegel||{klasse:kl,an:false,takt:"normal",arten:{sprint:true,klinge:true,boss:true}}),...aend,klasse:kl};
  try{const {error}=await sb.from("kampf_regel").upsert({klasse:kl,an:r.an,takt:r.takt,arten:r.arten,geaendert:new Date().toISOString()});if(error)throw error;
    kampfLRegel=null;await kampfLehrerLaden(kl);toast(aend.an===true?"Kämpfe sind an.":aend.an===false?"Kämpfe sind aus.":"Gespeichert.")}
  catch(e){toast("Hat nicht geklappt: "+(e.message||e))}}
let kampfLTimer=null;
function kampfLehrerAktiv(kl,nurKnoepfe){const b=$("#kfl");if(!b)return;
  b.ontoggle=()=>lsSet("if7-kfl-offen",b.open);
  const r=()=>kampfLRegel||(db.online?{an:false,takt:"normal",arten:{}}:kampfRegelLokal());
  $("#kfl-an").onclick=()=>kampfRegelSpeichern(kl,{an:!r().an});
  $("#kfl-takt").onchange=e=>kampfRegelSpeichern(kl,{takt:e.target.value});
  b.querySelectorAll("[data-art]").forEach(c=>c.onchange=()=>{const a={...(r().arten||{})};a[c.dataset.art]=c.checked;
    if(!Object.keys(KAMPF_ARTEN).some(k=>a[k]!==false)){c.checked=true;return toast("Mindestens eine Kampfart muss an bleiben.")}
    kampfRegelSpeichern(kl,{arten:a})});
  $("#kfl-boss").onclick=async()=>{try{const {error}=await sb.rpc("kampf_boss_alle",{p_klasse:kl});if(error)throw error;toast("👾 Boss kommt! Alle angemeldeten Kinder steigen in 15 Sekunden ein.")}catch(e){toast("Hat nicht geklappt: "+(e.message||e))}};
  $("#kfl-stopp").onclick=async()=>{try{const {error}=await sb.rpc("kampf_stopp",{p_klasse:kl});if(error)throw error;toast("Alle Kämpfe gestoppt.")}catch(e){toast("Hat nicht geklappt: "+(e.message||e))}};
  b.querySelectorAll("[data-test]").forEach(x=>x.onclick=()=>kampfCom(x.dataset.test,"Drache"));
  if(!nurKnoepfe){kampfLehrerLaden(kl);clearInterval(kampfLTimer);kampfLTimer=setInterval(()=>{if($("#kfl")&&!document.hidden)kampfLehrerLaden(kl);else if(!$("#kfl"))clearInterval(kampfLTimer)},10000)}
}
