/* KI-Führerschein Teil 4 (20.12.2026): Spiele für Station 31 „Mein KI-Konto“.
   1. kontoApp: nachgebautes Handy, Bildschirm für Bildschirm ein Konto anlegen (Wahl, Passwort, Schalter)
   2. gedaechtnis: Chatverlauf einer Woche, Kind tippt an, was privat war, die KI-„Erinnerung“ füllt sich (Boah) */

/* ---------- 1. Konto-App ----------
   app:{name,farbe} · schirme:[
     {typ:"wahl",kopf,inhalt(html im Handy),frage,optionen:[[Text,gut,Erklärung]]}
     {typ:"passwort",kopf,frage,kandidaten:[[Passwort,Stärke0-4,Erklärung]]}  (gut = Stärke 4)
     {typ:"schalter",kopf,frage,liste:[[Name,sollAn,Erklärung]]} ] · ende:"html" */
function kontoApp({titel,punkte=15,merke,auftrag,app={name:"KI-Chat",farbe:"#5a3fd6"},schirme,ende,leiste="Konto anlegen",art="Konto-App"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.ko||(ctx.daten.ko={});d.s=d.s||0;d.f=d.f||0;d.sw=d.sw||{};const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));let warte=false,richtung=0;
  const fertig=()=>d.s>=schirme.length;
  const ST=["sehr schwach","schwach","geht so","gut","sehr stark"],SF=["#c23b2e","#e8762b","#e8a21a","#2f9e6e","#0f7a5f"];
  const handy=s=>{if(fertig())return`<div class="kko-app fertig"><span class="kko-logo" style="--f:${app.farbe}">${KI_BOT}</span><b>Willkommen!</b><small>Dein Konto ist sicher eingerichtet.</small><span class="kko-haken">${I7_ICONS.haken}</span></div>`;
    let innen="";
    if(s.typ==="wahl")innen=s.inhalt||"";
    if(s.typ==="passwort"){const k=d.pw?.[d.s];const p=k!=null?s.kandidaten[k]:null;
      innen=`<label class="kko-lbl">Passwort</label><div class="kko-feld${p?" voll":""}">${p?`<span class="kko-tipp">${esc(p[0])}</span>`:`<span class="kko-leer">Passwort eingeben</span>`}</div>
        <div class="kko-meter"><i style="width:${p?(p[1]+1)*20:0}%;background:${p?SF[p[1]]:"#ccd"}"></i></div><small class="kko-stark" style="color:${p?SF[p[1]]:"#8a8fa8"}">${p?"Stärke: "+ST[p[1]]:"Stärke: noch leer"}</small>`}
    if(s.typ==="schalter"){const w=d.sw[d.s]||(d.sw[d.s]=s.liste.map(()=>true));
      innen=`<div class="kko-liste">${s.liste.map((l,k)=>`<button class="kko-sch${w[k]?" an":""}" data-k="${k}"><span>${l[0]}</span><i></i></button>`).join("")}</div>`}
    return`<div class="kko-app" style="--r:${richtung};--f:${app.farbe}"><div class="kko-kopf" style="--f:${app.farbe}"><span class="kko-logo">${KI_BOT}</span><div><b>${esc(app.name)}</b><small>${s.kopf||""}</small></div></div><div class="kko-innen">${innen}</div>
      <div class="kko-punkte">${schirme.map((_,k)=>`<i class="${k<d.s?"war":k===d.s?"an":""}"></i>`).join("")}</div></div>`};
  const seite=s=>{if(fertig())return`<div class="kan-info ende">${ende||"Geschafft!"}</div>`;
    if(s.typ==="wahl"){if(!d.mix||d.mix.s!==d.s){d.mix={s:d.s,o:lpMisch(s.optionen.map((_,k)=>k))};ctx.speichern()}
      return`<p class="kan-fr">${s.frage}</p><div class="kan-opt">${d.mix.o.map(k=>`<button class="kgg-a" data-k="${k}">${s.optionen[k][0]}</button>`).join("")}</div><p class="kan-erkl" id="kkoe"></p>`}
    if(s.typ==="passwort"){if(!d.mix||d.mix.s!==d.s){d.mix={s:d.s,o:lpMisch(s.kandidaten.map((_,k)=>k))};ctx.speichern()}
      return`<p class="kan-fr">${s.frage}</p><div class="kko-pw">${d.mix.o.map(k=>`<button class="kgg-a kko-pwk" data-k="${k}"><code>${esc(s.kandidaten[k][0])}</code></button>`).join("")}</div><p class="kan-erkl" id="kkoe"></p>`}
    return`<p class="kan-fr">${s.frage}</p><p class="kko-hin">Tipp im Handy auf die Schalter. Grün heißt an.</p><button class="btn kko-ok" id="kkok">Einstellungen speichern</button><p class="kan-erkl" id="kkoe"></p>`};
  const weiter=()=>{warte=true;tims.push(setTimeout(()=>{warte=false;d.s++;richtung=1;ctx.speichern();zeichne();
    if(fertig()){lpSchrei(el,"KONTO SICHER!","Du hast alles richtig eingestellt","#19b48f",true);tims.push(setTimeout(()=>{if(!ctx.geloest)ctx.geschafft(tfStrafe(punkte,d.f*3))},3200))}},1900))};
  const zeichne=()=>{const s=schirme[d.s];
    el.innerHTML=laptop(`<div class="kb-feld kko"><div class="kan-handy kko-handy">${handy(s)}</div><div class="kan-seite kko-seite">${seite(s)}</div></div>`,{leiste,fort:[Math.min(d.s,schirme.length),schirme.length]});
    richtung=0;if(fertig())return;const E=el.querySelector("#kkoe"),fx=lpFx(el);
    if(s.typ==="wahl")el.querySelectorAll(".kan-opt .kgg-a").forEach(b=>b.onclick=()=>{if(warte)return;const o=s.optionen[+b.dataset.k];E.textContent=o[2]||"";
      if(o[1]){b.classList.add("richtig");weiter()}else{d.f++;ctx.speichern();ctx.fehler();b.disabled=true;b.classList.add("falsch")}});
    if(s.typ==="passwort")el.querySelectorAll(".kko-pwk").forEach(b=>b.onclick=()=>{if(warte)return;const k=+b.dataset.k,p=s.kandidaten[k];(d.pw||(d.pw={}))[d.s]=k;
      const H=el.querySelector(".kko-innen");H.innerHTML=handy(s).match(/<div class="kko-innen">([\s\S]*)<\/div>\s*<div class="kko-punkte">/)[1];E.textContent=p[2]||"";
      if(p[1]>=4){b.classList.add("richtig");fx.popAn(el.querySelector(".kko-meter"),"Sehr stark!","#0f7a5f");weiter()}
      else{d.f++;ctx.speichern();ctx.fehler();b.disabled=true;b.classList.add("falsch");fx.popAn(el.querySelector(".kko-meter"),ST[p[1]],SF[p[1]])}});
    if(s.typ==="schalter"){el.querySelectorAll(".kko-sch").forEach(b=>b.onclick=()=>{if(warte)return;const k=+b.dataset.k;d.sw[d.s][k]=!d.sw[d.s][k];b.classList.toggle("an",d.sw[d.s][k]);b.classList.remove("wackel");ctx.speichern()});
      el.querySelector("#kkok").onclick=()=>{if(warte)return;const w=d.sw[d.s],falsch=s.liste.map((l,k)=>w[k]!==l[1]?k:-1).filter(k=>k>=0);
        if(!falsch.length){E.textContent="Alles richtig eingestellt.";el.querySelectorAll(".kko-sch").forEach(b=>b.classList.add("ok"));weiter();return}
        d.f++;ctx.speichern();ctx.fehler();const k=falsch[0],b=el.querySelector(`.kko-sch[data-k="${k}"]`);b.classList.remove("wackel");void b.offsetWidth;b.classList.add("wackel");
        E.textContent=`${falsch.length===1?"Ein Schalter stimmt":falsch.length+" Schalter stimmen"} noch nicht. ${s.liste[k][2]}`}}
  };
  zeichne();
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f*3));return true}meldung(el,false,"Richte das Konto Schritt für Schritt ein.");return false};
  ctx.loesung=()=>{d.s=schirme.length;ctx.speichern();zeichne();if(!ctx.geloest)ctx.geschafft(punkte)};
}}}

/* ---------- 2. Gedächtnis: Was hat die KI sich gemerkt? ----------
   tage:[[Tag,[[Nachricht,Erinnerung|null]]]]  Erinnerung = was die KI daraus speichert (nur bei privaten Nachrichten) */
function gedaechtnis({titel,punkte=15,merke,auftrag,tage,ende,art="KI-Gedächtnis"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.gd||(ctx.daten.gd={});d.ok=d.ok||[];d.f=d.f||0;const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));
  const alle=[];tage.forEach(([t,L],i)=>L.forEach(([m,e],j)=>alle.push({id:i+"-"+j,t,m,e})));const priv=alle.filter(x=>x.e);
  const fertig=()=>d.ok.length>=priv.length;
  const zettel=x=>`<li class="kgd-z" data-id="${x.id}">${x.e}</li>`;
  el.innerHTML=laptop(`<div class="kb-feld kgd"><div class="kgd-chat" id="kgdc">${tage.map(([t,L],i)=>`<div class="kgd-reihe" style="animation-delay:${i*90}ms"><span class="kgd-tag">${t}</span><div class="kgd-blasen">${L.map(([m],j)=>{const id=i+"-"+j;
      return`<button class="kgd-m${d.ok.includes(id)?" erwischt":""}" data-id="${id}">${m}</button>`}).join("")}</div></div>`).join("")}</div>
    <div class="kgd-kopf"><div class="kgd-hirn"><span>${KI_BOT}</span><div><b>Das merkt sich die KI</b><small><b id="kgdz">${d.ok.length}</b> von ${priv.length} privaten Infos gefunden</small></div></div>
      <ul class="kgd-liste" id="kgdl">${priv.filter(x=>d.ok.includes(x.id)).map(zettel).join("")}</ul>${fertig()?`<div class="kgd-ende">${ende||""}</div>`:""}</div></div>`,{leiste:"Mein Chatverlauf · Gedächtnis an",fort:[d.ok.length,priv.length]});
  const fx=lpFx(el),C=el.querySelector("#kgdc"),Lst=el.querySelector("#kgdl");
  el.querySelectorAll(".kgd-m").forEach(b=>b.onclick=()=>{if(fertig()||d.ok.includes(b.dataset.id))return;const x=alle.find(a=>a.id===b.dataset.id);
    if(!x.e){d.f++;ctx.speichern();if(d.f%3===0)ctx.fehler();b.classList.remove("harmlos");void b.offsetWidth;b.classList.add("harmlos");fx.popAn(b,"Harmlos","#6b6f88");return}
    d.ok.push(x.id);ctx.speichern();b.classList.add("erwischt");fx.popAn(b,"Privat!","#c23b2e");
    Lst.insertAdjacentHTML("beforeend",zettel(x).replace('class="kgd-z"','class="kgd-z neu"'));el.querySelector("#kgdz").textContent=d.ok.length;
    const dt=el.querySelector(".lp-dots");if(dt)dt.outerHTML=lpDots(d.ok.length,priv.length);
    if(fertig())tims.push(setTimeout(()=>{el.querySelector(".kgd-kopf").insertAdjacentHTML("beforeend",`<div class="kgd-ende">${ende||""}</div>`);
      lpSchrei(el,"DAS WEISS SIE JETZT!","Aus kleinen Sätzen wird ein ganzes Bild von dir","#5a3fd6",true);tims.push(setTimeout(()=>{if(!ctx.geloest)ctx.geschafft(tfStrafe(punkte,Math.floor(d.f/3)))},3500))},900))});
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(fertig()){ctx.geschafft(tfStrafe(punkte,Math.floor(d.f/3)));return true}meldung(el,false,`Finde alle ${priv.length} Nachrichten, die etwas Privates verraten.`);return false};
  ctx.loesung=()=>{d.ok=priv.map(x=>x.id);ctx.speichern();el.querySelectorAll(".kgd-m").forEach(b=>{if(d.ok.includes(b.dataset.id))b.classList.add("erwischt")});Lst.innerHTML=priv.map(zettel).join("");el.querySelector("#kgdz").textContent=priv.length;if(!ctx.geloest)ctx.geschafft(punkte)};
}}}

/* ---------- 3. Lern-Woche: Jeden Tag entscheiden, wie die KI hilft. Am Ende schreibt nur der Kopf die Arbeit. ----------
   tage:[{tag,aufgabe,optionen:[[Text,Kopf+ (0–30),gesparte Minuten,Erklärung]]}] · arbeit:"Mathe-Arbeit" · ziel: Kopf-Wert für Note 3 */
function lernWoche({titel,punkte=15,merke,auftrag,tage,arbeit="Die Arbeit",ziel=55,art="Lern-Woche"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.lw||(ctx.daten.lw={});d.t=d.t||0;d.kopf=d.kopf||0;d.zeit=d.zeit||0;d.f=d.f||0;d.wahl=d.wahl||[];const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));let warte=false;
  const note=k=>k>=85?1:k>=70?2:k>=ziel?3:k>=40?4:k>=20?5:6;
  const HIRN=`<svg viewBox="0 0 40 40"><path d="M20 7c-3-3-9-2-10 3-4 0-6 5-3 8-3 3-1 9 4 9 1 4 7 5 9 2 2 3 8 2 9-2 5 0 7-6 4-9 3-3 1-8-3-8-1-5-7-6-10-3z" fill="#ffb3c7" stroke="#1f2340" stroke-width="2"/><path d="M20 8v24M14 15c2 1 3 3 2 5M26 15c-2 1-3 3-2 5M13 25c2-1 4 0 5 2M27 25c-2-1-4 0-5 2" fill="none" stroke="#1f2340" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  const UHR=`<svg viewBox="0 0 40 40"><circle cx="20" cy="21" r="14" fill="#d8ecff" stroke="#1f2340" stroke-width="2.4"/><path d="M20 13v8l6 4" fill="none" stroke="#1f2340" stroke-width="2.4" stroke-linecap="round"/></svg>`;
  const fertig=()=>d.t>=tage.length&&note(d.kopf)<=3;
  const zeichne=()=>{const T=tage[d.t],ende=d.t>=tage.length;if(T&&(!d.mix||d.mix.t!==d.t)){d.mix={t:d.t,o:lpMisch(T.optionen.map((_,k)=>k))};ctx.speichern()}
    const kal=[...tage.map(x=>x.tag),arbeit].map((t,k)=>`<span class="klw-tag${k<d.t?" war":k===d.t?" jetzt":""}${k===tage.length?" ka":""}">${k<tage.length&&k<d.t?`<i class="${d.wahl[k]==="+"?"":"minus"}">${d.wahl[k]??""}</i>`:""}${t}</span>`).join("");
    const mitte=!ende?`<div class="klw-karte" key="${d.t}"><small>${T.tag}</small><p>${T.aufgabe}</p><div class="kan-opt">${d.mix.o.map(k=>`<button class="kgg-a" data-k="${k}">${T.optionen[k][0]}</button>`).join("")}</div><p class="kan-erkl" id="klwe"></p></div>`
      :`<div class="klw-karte ka ${note(d.kopf)<=3?"gut":"schlecht"}"><small>${arbeit}</small><div class="klw-note">Note <b>${note(d.kopf)}</b></div>
        <p>${note(d.kopf)<=3?`Geschafft! Was in deinem Kopf ist, kann dir keiner nehmen. ${d.zeit?`Und du hast trotzdem ${d.zeit} Minuten gespart.`:"Die KI war dein Trainer, gelernt hast du selbst."}`:`Die KI saß nicht mit in der Arbeit. Du hast ${d.zeit} Minuten gespart, aber kaum etwas ist im Kopf geblieben.`}</p>
        ${note(d.kopf)<=3?"":`<button class="btn" id="klwn">Woche nochmal</button>`}</div>`;
    el.innerHTML=laptop(`<div class="kb-feld klw"><div class="klw-kal">${kal}</div><div class="klw-haupt">${mitte}
      <div class="klw-meter"><div class="klw-m"><span>${HIRN}</span><div><small>Im Kopf</small><div class="klw-bar"><i style="width:${Math.min(100,d.kopf)}%"></i><em style="left:${ziel}%"></em></div></div><b id="klwk">${d.kopf}</b></div>
        <div class="klw-m"><span>${UHR}</span><div><small>Zeit gespart</small><div class="klw-bar zeit"><i style="width:${Math.min(100,d.zeit/3)}%"></i></div></div><b>${d.zeit} Min.</b></div>
        <p class="klw-hin">Strich = genug für eine 3</p></div></div></div>`,{leiste:"Meine Lern-Woche",fort:[Math.min(d.t,tage.length),tage.length]});
    el.querySelector("#klwn")?.addEventListener("click",()=>{Object.assign(d,{t:0,kopf:0,zeit:0,wahl:[],mix:null});ctx.speichern();zeichne()});
    if(ende)return;
    el.querySelectorAll(".klw-karte .kgg-a").forEach(b=>b.onclick=()=>{if(warte)return;warte=true;const o=T.optionen[+b.dataset.k];
      el.querySelectorAll(".klw-karte .kgg-a").forEach(x=>x.disabled=true);b.classList.add(o[1]>=15?"richtig":"falsch");el.querySelector("#klwe").textContent=o[3]||"";
      d.kopf+=o[1];d.zeit+=o[2];d.wahl[d.t]=o[1]>=15?"+":"–";const fx=lpFx(el);
      el.querySelector(".klw-bar i").style.width=Math.min(100,d.kopf)+"%";el.querySelector(".klw-bar.zeit i").style.width=Math.min(100,d.zeit/3)+"%";
      fx.popAn(el.querySelector("#klwk"),o[1]?`+${o[1]}`:"+0",o[1]>=15?"#0f7a5f":"#c23b2e");
      tims.push(setTimeout(()=>{warte=false;d.t++;ctx.speichern();zeichne();
        if(d.t>=tage.length){if(fertig()){lpSchrei(el,`NOTE ${note(d.kopf)}!`,"Die KI hat dir geholfen, gelernt hast du","#19b48f",true);tims.push(setTimeout(()=>{if(!ctx.geloest)ctx.geschafft(tfStrafe(punkte,d.f*4))},3500))}
          else{d.f++;ctx.speichern();ctx.fehler();agentSag("In der Arbeit hilft keine KI. Probier die Woche nochmal und lass dich von der KI trainieren.","oops")}}},2300))});
  };
  zeichne();
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f*4));return true}meldung(el,false,d.t>=tage.length?"Probier die Woche nochmal.":"Entscheide für jeden Tag.");return false};
  ctx.loesung=()=>{Object.assign(d,{t:tage.length,kopf:0,zeit:0,wahl:[]});tage.forEach((T,k)=>{const o=T.optionen.reduce((a,b)=>b[1]>a[1]?b:a);d.kopf+=o[1];d.zeit+=o[2];d.wahl[k]="+"});ctx.speichern();zeichne();if(!ctx.geloest)ctx.geschafft(punkte)};
}}}

/* ---------- 4. Budget-Plan: Ein KI-Projekt mit festem Credit-Budget planen, dann „produzieren“ ----------
   budget · ziele:[[tag,Text]] · posten:[{name,bereich,stufen:[[Text,Kosten,[tags]]]}] · panne:{posten:Index,text} (Neuversuch, braucht tag "reserve") */
function budgetPlan({titel,punkte=20,merke,auftrag,text,budget,ziele,posten,panne,art="Budget-Plan"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten.bp||(ctx.daten.bp={});d.w=d.w||posten.map(()=>null);d.f=d.f||0;const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));let laeuft=false;
  const summe=()=>d.w.reduce((a,w,k)=>a+(w==null?0:posten[k].stufen[w][1]),0);
  const tags=()=>new Set(d.w.flatMap((w,k)=>w==null?[]:posten[k].stufen[w][2]||[]));
  const zeichne=()=>{const s=summe(),T=tags(),rest=budget-s;
    el.innerHTML=laptop(`<div class="kb-feld kbp"><div class="kbp-links"><div class="kist-mission"><small>Dein Auftrag</small><b>${text}</b></div>
        <div class="kbp-posten">${posten.map((p,k)=>`<div class="kbp-p"><span class="kbp-ico" style="--f:${KI_B(p.bereich)?.farbe||"#5a3fd6"}">${KI_ICO[p.bereich]||KI_BOT}</span><b>${p.name}</b>
          <div class="kbp-stufen">${p.stufen.map((st,j)=>`<button class="kbp-s${d.w[k]===j?" an":""}" data-k="${k}" data-j="${j}" ${laeuft||d.fertig?"disabled":""}>${st[0]}<em>${st[1]}</em></button>`).join("")}</div></div>`).join("")}</div></div>
      <div class="kbp-rechts"><div class="kbp-konto${rest<0?" minus":""}"><small>Budget</small><b id="kbpr">${rest}</b><span>von ${budget} Credits übrig</span><div class="kbp-bar"><i style="width:${Math.max(0,Math.min(100,s/budget*100))}%"></i></div></div>
        <ul class="kbp-ziele">${ziele.map(([t,l])=>`<li class="${T.has(t)?"ok":""}"><i>${T.has(t)?I7_ICONS.haken:""}</i>${l}</li>`).join("")}</ul>
        <div class="kbp-prod" id="kbpp">${d.fertig?`<b class="kbp-fertig">Projekt fertig! ${d.rest} Credits übrig.</b>`:`<button class="btn" id="kbpgo" ${laeuft?"disabled":""}>Produktion starten</button>`}</div></div></div>`,{leiste:"KI-Studio · Projektplan",fort:[d.fertig?1:0,1]});
    if(d.fertig)return;
    el.querySelectorAll(".kbp-s").forEach(b=>b.onclick=()=>{if(laeuft)return;const k=+b.dataset.k,j=+b.dataset.j;d.w[k]=d.w[k]===j?null:j;ctx.speichern();const alt=summe();zeichne();
      const R=el.querySelector("#kbpr");lpFx(el).popAn(R,`${budget-alt}`,budget-alt<0?"#c23b2e":"#1f2340",0,24)});
    el.querySelector("#kbpgo").onclick=start};
  function start(){if(laeuft)return;const s=summe(),T=tags(),fx=lpFx(el),fehlt=ziele.filter(([t])=>!T.has(t));
    if(d.w.some(w=>w==null)){meldung(el,false,"Wähle für jeden Posten eine Stufe.");return}
    if(s>budget){d.f++;ctx.speichern();ctx.fehler();const K=el.querySelector(".kbp-konto");K.classList.remove("wackel");void K.offsetWidth;K.classList.add("wackel");agentSag(`Dein Plan kostet ${s} Credits, du hast nur ${budget}. Wo gibt es eine günstigere Stufe, die trotzdem reicht?`,"oops");return}
    if(fehlt.length){d.f++;ctx.speichern();ctx.fehler();el.querySelectorAll(".kbp-ziele li:not(.ok)").forEach(li=>{li.classList.remove("wackel");void li.offsetWidth;li.classList.add("wackel")});agentSag(`Im Plan fehlt noch: ${fehlt.map(f=>f[1]).join(", ")}.`,"oops");return}
    laeuft=true;el.querySelectorAll(".kbp-s,#kbpgo").forEach(b=>b.disabled=true);let rest=budget;el.querySelector(".kbp-ziele").classList.add("weg");const P=el.querySelector("#kbpp");P.innerHTML=`<ol class="kbp-log" id="kbpl"></ol>`;const L=el.querySelector("#kbpl"),R=el.querySelector("#kbpr");
    const schritte=[];posten.forEach((p,k)=>{const st=p.stufen[d.w[k]];if(!st[1]&&!(st[2]||[]).length)return;if((st[2]||[]).includes("reserve"))return;
      schritte.push({t:`${p.name}: ${st[0]}`,c:st[1]});if(panne&&panne.posten===k)schritte.push({t:panne.text,c:0,panne:true},{t:"Neuversuch aus der Reserve",c:posten.find(x=>x.stufen.some(z=>(z[2]||[]).includes("reserve")))?.stufen.find(z=>(z[2]||[]).includes("reserve"))?.[1]||0,ok:true})});
    schritte.forEach((x,i)=>tims.push(setTimeout(()=>{rest-=x.c;R.textContent=rest;L.insertAdjacentHTML("beforeend",`<li class="${x.panne?"panne":x.ok?"rettung":""}">${x.t}${x.c?` <em>−${x.c}</em>`:""}</li>`);
      if(x.c)fx.popAn(R,`−${x.c}`,"#c23b2e",0,24);el.querySelector(".kbp-bar i").style.width=Math.min(100,(budget-rest)/budget*100)+"%"},700+i*1000)));
    tims.push(setTimeout(()=>{d.fertig=true;d.rest=rest;laeuft=false;ctx.speichern();lpSchrei(el,"PROJEKT FERTIG!",panne?"Gut, dass du eine Reserve geplant hast":"Im Budget geblieben","#19b48f",true);
      tims.push(setTimeout(()=>{if(!ctx.geloest)ctx.geschafft(tfStrafe(punkte,d.f*3))},3000))},900+schritte.length*1000))}
  zeichne();
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(d.fertig){ctx.geschafft(tfStrafe(punkte,d.f*3));return true}meldung(el,false,"Plane alle Posten im Budget und starte die Produktion.");return false};
  ctx.loesung=()=>{/* günstigste gültige Kombination suchen */let best=null;const rek=(k,w)=>{if(k===posten.length){const s=w.reduce((a,j,i)=>a+posten[i].stufen[j][1],0),T=new Set(w.flatMap((j,i)=>posten[i].stufen[j][2]||[]));
      if(s<=budget&&ziele.every(([t])=>T.has(t))&&(!best||s<best.s))best={s,w:[...w]};return}posten[k].stufen.forEach((_,j)=>{w.push(j);rek(k+1,w);w.pop()})};rek(0,[]);
    if(best){d.w=best.w;d.fertig=true;d.rest=budget-best.s;ctx.speichern();zeichne()}if(!ctx.geloest)ctx.geschafft(punkte)};
}}}
