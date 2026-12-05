/* WP7 Stunden 19–21 · Projekt: eigene Website (Blätter 19–21 als Code-Labor). Die Website wandert von Stunde zu Stunde mit (erbe). */
{
const LEER={"index.html":""};
/* Wer Stunde 19 verpasst hat, startet in 20/21 mit einem Grundgerüst */
const NOTSTART=()=>({"index.html":`<!DOCTYPE html>\n<html>\n  <head>\n    <title>${lbEsc(projektThema()||"Mein Thema")}</title>\n  </head>\n  <body>\n    <h1>${lbEsc(projektThema()||"Mein Thema")}</h1>\n    <p>Hier schreibe ich über mein Thema.</p>\n  </body>\n</html>`});
const SPICK=`<!DOCTYPE html>
<html>
  <head>
    <title>…</title>
  </head>
  <body>
    <h1>…</h1>
    <p>…</p>
  </body>
</html>`;
const THEMEN=[["⚽","Ein Sport"],["🎵","Musik"],["🎮","Ein Spiel"],["🐾","Ein Tier"],["🌍","Ein Land"],["👩‍🔧","Ein Beruf"],["🚗","Ein Fahrzeug"],["✨","Etwas anderes"]];
const projektThema=()=>{for(const id of ["projekt1","projekt2","projekt3"]){const p=meineStaende()[id];const t=p?.daten?.[0]?.thema;if(t)return t}return""};
const projektPlan=()=>{const p=meineStaende().projekt1||(laufend?.st.id==="projekt1"?laufend.prog:null);return p?.daten?.[1]?.seiten||null};
/* Teil: Thema wählen */
function themaWahl(o){return{titel:o.titel,punkte:o.punkte,auftrag:o.auftrag,art:"Planen",labor:true,zeige(el,ctx){
  const d=ctx.daten;
  el.innerHTML=lbKopf(o)+`<div class="pj"><div class="pj-themen">${THEMEN.map(([e,t],k)=>`<button class="pj-th${d.art===k?" an":""}" data-k="${k}"><span>${e}</span>${t}</button>`).join("")}</div>
    <label class="pj-feld">Mein Thema genau: <input type="text" id="pjt" maxlength="40" placeholder="z. B. Basketball, K-Pop, Minecraft, Japan …" value="${lbEsc(d.thema||"")}" autocomplete="off"></label>
    <p class="pj-regel">Nicht erlaubt: Themen, die nicht in die Schule gehören, und Seiten über echte Personen aus der Klasse oder der Schule.</p></div><div class="lb-hinweis" id="lbh"></div>`;
  el.querySelectorAll(".pj-th").forEach(b=>b.onclick=()=>{d.art=+b.dataset.k;ctx.speichern();el.querySelectorAll(".pj-th").forEach(x=>x.classList.toggle("an",x===b));el.querySelector("#pjt").focus()});
  const t=el.querySelector("#pjt");t.oninput=()=>{d.thema=t.value.trim();ctx.speichern()};
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(d.art==null){toast("Tipp zuerst eine Art von Thema an.");return false}
    if((d.thema||"").length<3){el.querySelector("#lbh").className="lb-hinweis bad";el.querySelector("#lbh").textContent="Schreib dein Thema genau auf, mindestens ein Wort.";return false}
    ctx.geschafft(o.punkte);return true};
  ctx.loesung=()=>{d.art=0;d.thema="Basketball";t.value="Basketball";ctx.pruefer()};
}}}
/* Teil: drei Seiten planen */
function seitenPlan(o){return{titel:o.titel,punkte:o.punkte,auftrag:o.auftrag,art:"Planen",labor:true,zeige(el,ctx){
  const d=ctx.daten;d.seiten=d.seiten||[["index.html","",""],["","",""],["","",""]];
  el.innerHTML=lbKopf(o)+`<div class="pj"><p class="pj-thema">Dein Thema: <b>${lbEsc(projektThema()||"(noch keins)")}</b></p><table class="pj-plan"><thead><tr><th>Datei</th><th>Überschrift (h1)</th><th>Was kommt darauf?</th></tr></thead><tbody>
    ${d.seiten.map((z,k)=>`<tr><td><input data-k="${k}" data-f="0" value="${lbEsc(z[0])}" ${k===0?"readonly":""} placeholder="name.html" maxlength="30" spellcheck="false"></td><td><input data-k="${k}" data-f="1" value="${lbEsc(z[1])}" maxlength="40"></td><td><input data-k="${k}" data-f="2" value="${lbEsc(z[2])}" maxlength="80"></td></tr>`).join("")}</tbody></table>
    <p class="pj-regel">Dateinamen: klein, ohne Leerzeichen, mit <code>.html</code> am Ende. Die Startseite heißt immer <code>index.html</code>.</p></div><div class="lb-hinweis" id="lbh"></div>`;
  el.querySelectorAll(".pj-plan input").forEach(i=>i.oninput=()=>{d.seiten[+i.dataset.k][+i.dataset.f]=i.value.trim();ctx.speichern()});
  const h=(t,k)=>{const x=el.querySelector("#lbh");x.className="lb-hinweis "+k;x.innerHTML=t};
  ctx.pruefer=()=>{if(ctx.geloest)return true;const S=d.seiten;
    for(const [n,u,w] of S){if(!n||!u||!w){h("Füll alle Felder aus.","bad");return false}}
    const bad=S.map(z=>z[0]).find(n=>!/^[a-z0-9_-]+\.html$/.test(n));if(bad){h(`<code>${lbEsc(bad)}</code> ist kein guter Dateiname: klein, ohne Leerzeichen, mit .html am Ende.`,"bad");ctx.fehler();return false}
    if(new Set(S.map(z=>z[0])).size<3){h("Jede Seite braucht einen eigenen Dateinamen.","bad");return false}
    ctx.geschafft(o.punkte);return true};
  ctx.loesung=()=>{d.seiten=[["index.html","Basketball","Was ist Basketball?"],["regeln.html","Die Regeln","Die wichtigsten Regeln"],["teams.html","Teams","Meine Lieblingsteams"]];ctx.pruefer()};
}}}
const PF=["3 Seiten verlinkt","h1 auf jeder Seite","3 Absätze","Liste","Bild mit alt","Farbe + Schrift","Link ins Internet"];
const pf=(F,t)=>lbPflicht(F).find(x=>x[0]===t)[1];
const PROJ_ASSETS=["ball.png","gitarre.png","controller.png","katze.png","auto.png","erde.png","bild.png"];
const plan2=()=>{const s=projektPlan();return s?s.slice(1).map(z=>z[0]).filter(Boolean):["seite2.html","seite3.html"]};

/* Stunde 19 neu (05.12.2026): Weltraum-Agentur. Festes Thema, vorbereitete Bausteine – erst entwerfen, in Stunde 20 dann selbst coden. */
const BP_START=[["Überschrift ganz oben",b=>b[0]?.t==="h1"],["Ein Bild von deinem Planeten",b=>b.some(x=>x.t==="img")],["Zwei Absätze mit Infos",b=>b.filter(x=>x.t==="p").length>=2],["Eine Liste: der Steckbrief",b=>b.some(x=>x.t==="ul")],["Ganz unten: Link zu den Rekorden",b=>b.at(-1)?.t==="a"]];
BP_START.loesung=["h1","img","p","p","ul","a"];
const BP_REKORDE=[["Überschrift ganz oben",b=>b[0]?.t==="h1"],["Eine Liste mit Zahlen",b=>b.some(x=>x.t==="ul")],["Ein Absatz",b=>b.some(x=>x.t==="p")],["Ein Link zurück zur Startseite",b=>b.some(x=>x.t==="a")]];
BP_REKORDE.loesung=["h1","ul","p","a"];
const wkCodeSeite=`<h1>Der Saturn</h1>
<img src="saturn.png" alt="Der Saturn">
<p>Der Saturn hat Ringe.</p>`;
station({id:"projekt1",nr:19,ico:"🪐",titel:"Projekt I: Weltraum-Agentur",kapitel:"projekt",
  kurz:"Einen Planeten wählen und seine Infoseite aus Bausteinen entwerfen und gestalten",
  klp:"Informatiksysteme: eine Website planen (Aufbau aus Elementen) und gestalten; Inhalt und Darstellung unterscheiden",
  ergebnis:wkErgebnis,
  schritte:[
    planetWahl({titel:"Deine Mission",punkte:5,auftrag:"Die Weltraum-Agentur braucht Infoseiten. Tipp die Planeten an, lies die Steckbriefe – und wähl deinen!"}),
    blitzQuiz({titel:"Welcher Planet bin ich?",punkte:10,auftrag:"Agenten-Test: Lies die Hinweise. Welcher Planet ist gemeint?",
      fragen:[{hinweise:["Ich bin ein riesiger Gasplanet.","Auf mir tobt seit Hunderten von Jahren ein Sturm.","Ich bin der größte Planet."],richtig:"Jupiter",falsch:["Saturn","Neptun"],erkl:"ist so groß, dass über 1.300 Erden hineinpassen würden.",demo:planetSVG("jupiter",96)},
        {hinweise:["Ich bin der sechste Planet.","Ich bin leichter als Wasser.","Man erkennt mich an meinen Ringen."],richtig:"Saturn",falsch:["Uranus","Jupiter"],erkl:"hat Ringe aus Milliarden Brocken aus Eis und Gestein.",demo:planetSVG("saturn",96)},
        {hinweise:["Ich habe zwei kleine Monde.","Auf mir steht der höchste Vulkan.","Man nennt mich den roten Planeten."],richtig:"Mars",falsch:["Venus","Merkur"],erkl:"ist rot, weil sein Boden voller Rost ist.",demo:planetSVG("mars",96)},
        {hinweise:["Ich habe keinen Mond.","Mich umhüllen dicke Wolken.","Ich bin der heißeste Planet."],richtig:"Venus",falsch:["Merkur","Mars"],erkl:"ist heißer als der Merkur, weil ihre Wolken die Hitze festhalten.",demo:planetSVG("venus",96)},
        {hinweise:["Ich bin tiefblau.","Ein Jahr dauert bei mir 165 Erdjahre.","Ich bin am weitesten von der Sonne entfernt."],richtig:"Neptun",falsch:["Uranus","Saturn"],erkl:"hat die stärksten Winde im ganzen Sonnensystem.",demo:planetSVG("neptun",96)}]}),
    satzWerkstatt({titel:"Satz-Werkstatt",punkte:10,auftrag:"Deine Seite braucht Text. Such zu jedem Satzanfang das Ende, das zu DEINEM Planeten passt. Der Steckbrief hilft!"}),
    memoryPaare({titel:"Bausteine einer Website",punkte:10,auftrag:"Jede Website besteht aus Bausteinen. Finde zu jedem Baustein, was er macht.",
      paare:[["🔠 <h1>","große Überschrift","<h1>Der Mars</h1>"],["📝 <p>","ein Absatz Text","<p>Der Mars ist rot.</p>"],["📋 <ul>","Liste mit Punkten","<ul><li>2 Monde</li></ul>"],["• <li>","ein Punkt der Liste","<li>687 Tage</li>"],["🖼️ <img>","ein Bild","<img src=\"mars.png\" alt=\"Mars\">"],["🔗 <a>","ein Link","<a href=\"rekorde.html\">Rekorde</a>"]]}),
    seitenBaukasten({titel:"Die Startseite bauen",punkte:20,seite:"index.html",bauplan:BP_START,
      auftrag:"Zieh die Bausteine auf deine Seite – oder tipp sie an. Halte dich an den Bauplan links. Absatz antippen = anderer Satz.",
      merke:"Eine Website ist aus Bausteinen gebaut: <b>&lt;h1&gt;</b> Überschrift, <b>&lt;img&gt;</b> Bild, <b>&lt;p&gt;</b> Absatz, <b>&lt;ul&gt;</b> Liste, <b>&lt;a&gt;</b> Link."}),
    fliessband({titel:"Block-Fabrik",punkte:10,tempo:70,auftrag:"Code rollt an. Zu welchem Baustein gehört er? Klick die richtige Kiste!",leiste:"Block-Fabrik",
      toepfe:[["ue","Überschrift","🔠"],["ab","Absatz","📝"],["li","Liste","📋"],["b","Bild","🖼️"]],
      karten:[["<h1>Der Mars</h1>","","ue","<h1>Der Mars</h1>"],["<h1>","","ue","<h1>Saturn</h1>"],["</h1>","","ue","<h1>Venus</h1>"],
        ["<p>Der Mars ist rot.</p>","","ab","<p>Der Mars ist rot.</p>"],["<p>","","ab","<p>Ein Tag dauert 24 Stunden.</p>"],["</p>","","ab","<p>Es ist kalt.</p>"],
        ["<ul>","","li","<ul><li>2 Monde</li></ul>"],["<li>2 Monde</li>","","li","<li>2 Monde</li>"],["</ul>","","li","<ul><li>687 Tage</li></ul>"],
        ["<img src=\"mars.png\">","","b","<img src=\"mars.png\" alt=\"Mars\">"],["alt=\"Der Saturn\"","","b","<img src=\"saturn.png\" alt=\"Der Saturn\">"],["src=\"erde.png\"","","b","<img src=\"erde.png\" alt=\"Erde\">"]],
      merke:"Jeder Baustein hat seinen Tag: <b>h1</b>, <b>p</b>, <b>ul/li</b>, <b>img</b>."}),
    designStudio({titel:"Design-Studio",punkte:15,auftrag:"Gib deiner Seite Stil: Hintergrund, Textfarbe, Überschrift und Schrift. Der Messer zeigt, ob man alles gut lesen kann!",
      merke:"Das Aussehen steht im <b>&lt;style&gt;</b>-Bereich (CSS). Wichtig: genug <b>Kontrast</b> – heller Text auf dunklem Grund oder umgekehrt."}),
    codeKlick({titel:"Röntgenblick",punkte:10,auftrag:"So sieht deine Seite im Code aus. Klick auf das Stück, nach dem gefragt wird.",
      runden:[{teile:[["<h1>Der Saturn</h1>","h"],['<img src="saturn.png" alt="Der Saturn">',"i"],["<p>Der Saturn hat Ringe.</p>","p"]],
        vorschau:`<div class="ck2-info" data-k="h"><b style="font:400 1.5rem 'Lilita One',sans-serif;color:#1f2340">Der Saturn</b></div><div class="ck2-info" data-k="i">${planetSVG("saturn",70)}</div><div class="ck2-info" data-k="p">Der Saturn hat Ringe.</div>`,
        fragen:[["Welches Stück macht die <b>große Überschrift</b>?","h","Überschrift"],["Welches Stück zeigt das <b>Bild</b>?","i","Bild"],["Wo steht der <b>Absatz</b>?","p","Absatz"]]},
        {teile:[["<ul>","u"],["<li>2 Monde</li>","l"],["<li>687 Tage</li>","l2"],["</ul>","e"]],
        vorschau:`<ul class="ck2-infos"><li class="ck2-info" data-k="l">2 Monde</li><li class="ck2-info" data-k="l2">687 Tage</li></ul>`,
        fragen:[["Welches Stück <b>beginnt</b> die Liste?","u","Anfang"],["Wo steht der Punkt <b>„687 Tage“</b>?","l2","Punkt"],["Welches Stück <b>beendet</b> die Liste?","e","Ende"]]}],
      merke:"Was du im Baukasten ziehst, ist in Wahrheit Code. Nächste Stunde schreibst du ihn selbst."}),
    promptDuell({titel:"Prompt-Duell: Weltraum",punkte:10,
      runden:[{a:"Mach eine Seite über Planeten.",b:"{ziel:Mach eine Infoseite über den Mars} {wer:für Kinder in Klasse 7}: {aufbau:oben eine Überschrift, dann ein Bild, zwei Absätze und eine Liste mit Steckbrief}.",besser:"b",
          ea:pmSeite({schlicht:true,titel:"Planeten",text:"Es gibt Planeten."}),eb:pmSeite({farbe:"#cf5530",emoji:"🪐",titel:"Der Mars",bild:"🔴",text:"Der rote Planet – sein Boden ist voller Rost.",liste:["2 Monde","687 Erdtage"]}),
          warum:[["🎯","welcher Planet"],["👥","für wen"],["🧱","Aufbau"]],lehre:"Thema, Zielgruppe und Aufbau – dann weiß die KI, was du willst."},
        {a:"{ziel:Gestalte meine Saturn-Seite} {farbe:mit dunkelblauem Hintergrund und weißer Schrift}, {detail:die Überschrift in Gold}, {aufbau:gut lesbar}.",b:"Mach es schön bunt.",besser:"a",
          ea:pmSeite({farbe:"#191970",emoji:"🪐",titel:"Der Saturn",text:"Weiße Schrift auf Dunkelblau – gut lesbar."}),eb:pmSeite({farbe:"#ff00aa",emoji:"🌈",titel:"Saturn???",text:"Pink auf Gelb … man kann nichts lesen."}),
          warum:[["🎨","welche Farben"],["🔠","Überschrift"],["👓","lesbar"]],lehre:"„Schön bunt“ kann alles heißen. Nenn die Farben – und dass man es lesen können muss."},
        {a:"Schreib was über den Mond, irgendwas.",b:"{ziel:Schreib drei kurze Sätze über den Mond}: {detail:wie weit weg er ist, wie lange eine Runde um die Erde dauert und wer zuerst dort war}.",besser:"b",
          ea:pmSeite({schlicht:true,titel:"Mond",text:"Der Mond ist am Himmel."}),eb:pmSeite({farbe:"#6b6880",emoji:"🌕",titel:"Der Mond",text:"384.400 km entfernt, 27 Tage pro Runde, 1969 der erste Mensch.",liste:["Abstand","Umlauf","Mondlandung"]}),
          warum:[["🔢","wie viele Sätze"],["📋","welche Infos"],["🎯","klar"]],lehre:"Sag genau, welche Infos rein sollen – sonst kommt „irgendwas“."}],
      verbessern:{start:"Mach eine Seite über den Jupiter",bausteine:[["für Kinder in Klasse 7","👥","wer",true],["mit Bild, zwei Absätzen und Steckbrief-Liste","🧱","aufbau",true],["auf dunklem Hintergrund mit heller Schrift","🎨","farbe",true],["mit dem Großen Roten Fleck","🔍","detail",true],["mach es mega krass","🤯","",false,"„Mega krass“ versteht jeder anders. Was genau soll drauf?"],["irgendwie halt","🤷","",false,"Dann rät die KI – und rät oft falsch."]],
        ergebnis:(s,x)=>s===0?pmSeite({schlicht:true,titel:"Jupiter",text:"Jupiter ist ein Planet."}):pmSeite({farbe:s>=3?"#191970":"#c98e5a",emoji:"🪐",titel:"Der Jupiter",bild:s>=2?"🟠":"",text:s>=4?"Der Große Rote Fleck ist ein Sturm, größer als die Erde.":"Der größte Planet.",liste:s>=2?["Platz: 5","Monde: über 90"]:[]})},
      merke:"Ein guter Prompt sagt: <b>was</b>, <b>für wen</b>, <b>welcher Aufbau</b> und <b>welches Aussehen</b>."}),
    codeInvasion({titel:"Weltraum-Invasion",punkte:15,auftrag:"UFOs mit Baustein-Code! Abtippen, dann feuert dein Laser.",
      wellen:[{s:"ANGRIFF!",sub:"Bausteine!",woerter:["<h1>","</h1>","<p>","</p>","<ul>","<li>"],n:6},{s:"WELLE 2!",sub:"Planeten-Code!",woerter:["mars.png","alt=","</ul>","<img","Saturn"],n:6}],
      boss:"<h1>Der Saturn</h1>",
      merke:"Wer die spitzen Klammern &lt; &gt; und den Schrägstrich / schnell findet, baut schneller Websites."}),
    bugJagd({titel:"Bug-Jagd im All",punkte:15,auftrag:"Auf dieser Saturn-Seite stecken vier Bugs. Klick genau auf die falsche Stelle!",ordner:["index.html","saturn.png"],
      code:["<h1>Der Saturn[[</h2>|</h1>|h1 auf – also auch h1 zu.]]",'<img [[scr|src|Es heißt src (source = Quelle), nicht scr.]]="saturn.png" alt="Saturn mit Ringen">',"<p>Der Saturn hat Ringe aus Eis.[[<p>|</p>|Ein Absatz wird mit </p> geschlossen.]]","<ul>","  [[<il>|<li>|Ein Listenpunkt heißt <li> (list item).]]über 200 Monde</li>","</ul>"]}),
    blitz({titel:"Blitzrunde",punkte:10,auftrag:"Sechs schnelle Fragen. Wie viele schaffst du ohne Fehler?",fragen:[
      ["Welcher Baustein macht eine große Überschrift?",["<code>&lt;p&gt;</code>","<code>&lt;h1&gt;</code>","<code>&lt;ul&gt;</code>"],1],
      ["Welcher Baustein macht eine Liste mit Punkten?",["<code>&lt;ul&gt;</code>","<code>&lt;img&gt;</code>","<code>&lt;a&gt;</code>"],0],
      ["Wie viele <code>&lt;h1&gt;</code> hat eine gute Seite?",["genau eine","drei","so viele wie möglich"],0],
      ["Wo steht das Aussehen der Seite (Farben, Schrift)?",["im <code>&lt;style&gt;</code>-Bereich","im <code>&lt;h1&gt;</code>","im Dateinamen"],0],
      ["Welche Farben sind gut lesbar?",["Weiß auf Dunkelblau","Grau auf Schwarz","Gelb auf Weiß"],0],
      ["Welcher Planet ist der größte?",["Mars","Jupiter","Neptun"],1]]}),
    seitenBaukasten({titel:"Profi: Die Rekorde-Seite",punkte:15,seite:"rekorde.html",bauplan:BP_REKORDE,
      auftrag:"Deine Startseite verlinkt auf rekorde.html. Bau jetzt diese zweite Seite – mit einem Link zurück!",
      merke:"Zwei Seiten werden mit Links verbunden: hin <b>und</b> zurück."}),
    codePuzzle({titel:"Profi: Code-Puzzle",punkte:15,auftrag:"Bau die Bausteine aus echtem Code – Vorsicht, Fallen!",
      runden:[{ziel:[["🔠","Überschrift","Der Mars"]],teile:["<h1>","Der Mars","</h1>"],extra:["</h2>"],warum:"Was mit h1 aufgeht, geht mit h1 zu.",vorschau:'<b style="font:400 1.6rem \'Lilita One\',sans-serif">Der Mars</b>'},
        {ziel:[["📁","Bild","mars.png"],["💬","alt-Text","Der rote Planet"]],teile:["<img",'src="mars.png"','alt="Der rote Planet"',">"],extra:["</img>"],warum:"Ein Bild hat kein End-Tag.",vorschau:'<img class="cp2-bild" src="'+LB_ASSETS["mars.png"]+'" alt="">'},
        {ziel:[["📋","Liste","2 Punkte"]],teile:["<ul>","<li>2 Monde</li>","<li>687 Tage</li>","</ul>"],extra:["</ol>"],warum:"Eine Liste, die mit <ul> beginnt, endet mit </ul>.",vorschau:"<ul style=\"text-align:left\"><li>2 Monde</li><li>687 Tage</li></ul>"}]}),
  ]});

/* Stunde 20 neu (05.12.2026): Die Seite aus dem Baukasten jetzt selbst coden – Schritt für Schritt, mit den eigenen Inhalten aus Stunde 19. */
const W20=()=>{const id=wkMein(),P=wkP(id);return{id,P,S:wkSaetze(),D:wkDes(),bild:wkDatei(id)}};
const IX="index.html",RK="rekorde.html";
const d20=F=>lbDoc(F[IX]||"");
const hatGeruest=h=>{const d=lbDoc(h);return/<!doctype html>/i.test(h)&&/<html/i.test(h)&&/<head/i.test(h)&&/<body/i.test(h)&&!!d.querySelector("title")?.textContent.trim()};
const h1Ok=F=>{const t=(d20(F).querySelector("h1")?.textContent||"").toLowerCase();return t.includes(W20().P.name.toLowerCase())};
const bildOk=(F,alt)=>[...d20(F).querySelectorAll("img")].some(i=>(i.getAttribute("src")||"").trim()===W20().bild&&(!alt||(i.getAttribute("alt")||"").trim().length>1));
const absaetze=F=>[...d20(F).querySelectorAll("p")].filter(p=>!p.querySelector("a")&&p.textContent.trim().length>=15).length;
const listeOk=F=>[...d20(F).querySelectorAll("ul")].some(u=>u.querySelectorAll("li").length>=3);
const css20=h=>[...lbDoc(h||"").querySelectorAll("style")].map(x=>x.textContent).join("\n");
const regel=(c,sel,eig)=>{const m=c.match(new RegExp("(^|[^a-z0-9-])"+sel+"\\s*\\{([^}]*)\\}","i"));return!!m&&new RegExp("(^|[;\\s{])"+eig+"\\s*:","i").test(m[2])};
const designOk=F=>{const c=css20(F[IX]);return regel(c,"body","background-color")&&regel(c,"body","color")&&regel(c,"body","font-family")&&regel(c,"h1","color")};
const leer20=()=>({[IX]:""});
const seite20=(F,body)=>{F[IX]=`<!DOCTYPE html>\n<html>\n  <head>\n    <title>${W20().P.name}</title>\n  </head>\n  <body>\n${body}\n  </body>\n</html>`};
station({id:"projekt2",nr:20,ico:"👨‍💻",titel:"Projekt II: Selbst coden",kapitel:"projekt",
  kurz:"Die Planetenseite aus dem Baukasten jetzt selbst in HTML und CSS schreiben",
  klp:"Informatiksysteme: eine geplante Website mit HTML umsetzen und mit CSS gestalten",
  schritte:[
    codePuzzle({titel:"Das Grundgerüst",punkte:10,auftrag:"Jede Seite steht auf einem Grundgerüst. Bau es aus den Stücken – in der richtigen Reihenfolge!",
      runden:[{ziel:[["📄","Datei","HTML"],["🗂️","Tab-Titel","Mars"]],teile:["<!DOCTYPE html>","<html>","<head>","<title>Mars</title>","</head>"],extra:["<body>"],warum:"Erst kommt der Kopf (head) – der Körper (body) danach.",vorschau:'<div class="cp2-hin">🗂️ Im Browser-Tab steht: <b>Mars</b></div>'},
        {ziel:[["👀","Sichtbar","Überschrift"],["🔚","Ende","Datei zu"]],teile:["<body>","<h1>Der Mars</h1>","</body>","</html>"],extra:["</head>"],warum:"Der head ist schon zu – jetzt kommt nur noch der body und das Ende.",vorschau:'<b style="font:400 1.6rem \'Lilita One\',sans-serif">Der Mars</b>'}],
      merke:"Grundgerüst: <b>DOCTYPE</b> → <b>html</b> → <b>head</b> (mit title) → <b>body</b> (alles Sichtbare)."}),
    lueckenCode({titel:"Lücken im Gerüst",punkte:10,auftrag:"Im Grundgerüst fehlen Stücke. Tipp sie in die Lücken!",
      runden:["<!DOCTYPE html>\n<[[html]]>\n  <head>\n    <[[title]]>Mars</title>\n  </[[head]]>\n  <body>\n    <h1>Der Mars</h1>\n  </body>\n</html>",
        "<!DOCTYPE html>\n<html>\n  <[[head]]>\n    <title>Saturn</[[title]]>\n  </head>\n  <[[body]]>\n    <h1>Der Saturn</h1>\n  </[[body]]>\n</[[html]]>",
        "<![[DOCTYPE]] html>\n<[[html]]>\n  <[[head]]>\n    <[[title]]>Jupiter</[[title]]>\n  </[[head]]>\n  <[[body]]>\n    <[[h1]]>Der Jupiter</[[h1]]>\n  </[[body]]>\n</[[html]]>"],
      merke:"Was aufgeht, geht wieder zu: <code>&lt;head&gt;</code> … <code>&lt;/head&gt;</code>."}),
    codeInvasion({titel:"Gerüst-Invasion",punkte:10,auftrag:"Die UFOs tragen das Grundgerüst. Abtippen, dann feuert dein Laser!",
      wellen:[{s:"ANGRIFF!",sub:"Gerüst-Teile!",woerter:["<html>","<head>","<body>","</head>","</body>","<title>"],n:6},{s:"WELLE 2!",sub:"Jetzt ganz!",woerter:["<!DOCTYPE html>","</html>","</title>","<h1>","</h1>"],n:5}],
      boss:"<!DOCTYPE html>",merke:"Wer das Grundgerüst blind tippen kann, ist in 30 Sekunden startklar."}),
    wkLabor({titel:"Das Grundgerüst – ganz allein",punkte:15,files:leer20,offen:IX,ansicht:IX,
      auftrag:"Deine index.html ist leer. Schreib das Grundgerüst – ganz ohne Vorlage!",
      schritte:()=>[["Erste Zeile: `<!DOCTYPE html>`",F=>/<!doctype html>/i.test(F[IX]||"")],["`<html>` mit `<head>` und `<body>` darin",F=>/<html/i.test(F[IX]||"")&&/<head/i.test(F[IX]||"")&&/<body/i.test(F[IX]||"")],[`Im head: \`<title>${W20().P.name}</title>\``,F=>!!d20(F).querySelector("title")?.textContent.trim()]],
      tipp:()=>`Das Grundgerüst: <code>${lbEsc(SPICK).replace(/\n/g," ")}</code>`,
      pruef:F=>hatGeruest(F[IX]||""),gut:"Das Grundgerüst steht – ganz allein. Stark!",
      loesung:F=>seite20(F,"")}),
    wkLabor({titel:"Deine Überschrift",punkte:10,files:leer20,offen:IX,ansicht:IX,
      auftrag:()=>`Jetzt kommt Inhalt. Deine Überschrift aus dem Baukasten: „${W20().P.h1}“.`,
      schritte:()=>[[`Schreib in den body: \`<h1>${W20().P.h1}</h1>\``,h1Ok]],
      pruef:h1Ok,gut:"Da ist sie – deine Überschrift!",
      loesung:F=>{if(!hatGeruest(F[IX]||""))seite20(F,"");F[IX]=F[IX].replace("</body>",`  <h1>${W20().P.h1}</h1>\n  </body>`)}}),
    wkLabor({titel:"Dein Planetenbild",punkte:10,files:leer20,offen:IX,ansicht:IX,assets:()=>[W20().bild],
      auftrag:()=>`Im Ordner liegt ${W20().bild}. Bau es unter die Überschrift – mit alt-Text!`,
      schritte:()=>[[`Unter die h1: \`<img src="${W20().bild}" alt="...">\``,F=>bildOk(F)],["Schreib bei alt, was man sieht",F=>bildOk(F,true)]],
      tipp:()=>`So: <code>&lt;img src="${W20().bild}" alt="${lbEsc(W20().P.h1)}"&gt;</code>`,
      pruef:F=>bildOk(F,true),teil:F=>bildOk(F)?"Das Bild ist da. Jetzt noch der alt-Text.":"",gut:"Dein Planet ist auf der Seite!",
      loesung:F=>{F[IX]=F[IX].replace("</body>",`  <img src="${W20().bild}" alt="${W20().P.h1}">\n  </body>`)}}),
    wkLabor({titel:"Zwei Absätze",punkte:15,files:leer20,offen:IX,ansicht:IX,assets:()=>[W20().bild],
      auftrag:"Deine Sätze aus der Satz-Werkstatt kommen auf die Seite. Jeder Satz bekommt einen eigenen Absatz.",
      schritte:()=>W20().S.slice(0,2).map((t,k)=>[`Absatz ${k+1}: \`<p>${t}</p>\``,F=>absaetze(F)>k]),
      pruef:F=>absaetze(F)>=2,gut:"Zwei Absätze – jetzt hat deine Seite echte Infos.",
      loesung:F=>{F[IX]=F[IX].replace("</body>",W20().S.slice(0,2).map(t=>`  <p>${t}</p>\n`).join("")+"  </body>")}}),
    wkLabor({titel:"Der Steckbrief",punkte:15,files:leer20,offen:IX,ansicht:IX,assets:()=>[W20().bild],
      auftrag:"Jetzt der Steckbrief als Liste mit drei Punkten.",
      schritte:()=>{const L=WK_SEITEN[IX].liste(W20().P);return[["Beginn die Liste: `<ul>` … `</ul>`",F=>/<ul/i.test(F[IX]||"")&&/<\/ul>/i.test(F[IX]||"")],...L.map(([,l,w],k)=>[`Punkt ${k+1}: \`<li>${l}: ${w}</li>\``,F=>[...d20(F).querySelectorAll("ul li")].length>k])]},
      pruef:listeOk,gut:"Der Steckbrief steht!",
      loesung:F=>{const L=WK_SEITEN[IX].liste(W20().P);F[IX]=F[IX].replace("</body>",`  <ul>\n${L.map(([,l,w])=>`      <li>${l}: ${w}</li>`).join("\n")}\n    </ul>\n  </body>`)}}),
    promptDuell({titel:"Prompt-Duell: Code-Hilfe",punkte:10,
      runden:[{a:"Mein Code geht nicht.",b:"{ziel:Meine Überschrift wird nicht angezeigt.} {detail:Ich habe <h1>Der Mars</h2> geschrieben.} {aufbau:Was ist falsch und wie schreibe ich es richtig?}",besser:"b",
          ea:pmSeite({schlicht:true,titel:"KI",text:"Was genau geht nicht? Zeig mir deinen Code."}),eb:pmSeite({farbe:"#19b48f",emoji:"✅",titel:"Gefunden!",text:"Du öffnest h1, schließt aber h2. Richtig: <h1>Der Mars</h1>"}),
          warum:[["🎯","was passiert"],["📋","der Code"],["❓","klare Frage"]],lehre:"Zeig der KI deinen Code und sag, was passieren soll – dann findet sie den Fehler."},
        {a:"{ziel:Erklär mir in zwei Sätzen}, {detail:was <ul> und <li> machen}, {wer:für ein Kind in Klasse 7}.",b:"html liste??",besser:"a",
          ea:pmSeite({farbe:"#7a5af5",emoji:"📋",titel:"Listen",text:"<ul> macht eine Liste mit Punkten. Jeder Punkt steht in einem <li>."}),eb:pmSeite({schlicht:true,titel:"KI",text:"Meinst du ul, ol, dl oder eine Python-Liste?"}),
          warum:[["🔢","wie lang"],["🏷️","welche Tags"],["👥","für wen"]],lehre:"Zwei Fragezeichen sind keine Frage. Sag genau, was du wissen willst."},
        {a:"Schreib mir meine ganze Seite.",b:"{ziel:Prüf meinen Code} {detail:und sag mir nur, wo ein Fehler ist – nicht die Lösung}, {aufbau:damit ich ihn selbst finde}.",besser:"b",
          ea:pmSeite({farbe:"#9a98b0",emoji:"🤖",titel:"Fertig!",text:"Hier ist eine Seite. Gelernt hast du dabei nichts."}),eb:pmSeite({farbe:"#f2643b",emoji:"🔍",titel:"Tipp",text:"Schau in Zeile 7: Da fehlt ein Schrägstrich."}),
          warum:[["🧠","selbst lernen"],["🔍","nur Hinweis"],["🎯","klarer Auftrag"]],lehre:"Profis nutzen KI als Trainer, nicht als Abschreib-Maschine."}],
      merke:"Bei Code-Fragen an eine KI: <b>Code zeigen</b>, sagen <b>was passieren soll</b> und <b>was stattdessen passiert</b>."}),
    wkLabor({titel:"Dein Design",punkte:15,files:leer20,offen:IX,ansicht:IX,assets:()=>[W20().bild],
      auftrag:"Jetzt das Design aus deinem Design-Studio: Schreib einen style-Bereich in den head.",
      schritte:()=>{const D=W20().D;return[["Im head: `<style>` … `</style>`",F=>/<style/i.test(F[IX]||"")],[`\`body { background-color: ${D.bg}; color: ${D.fg}; font-family: ${D.font}; }\``,F=>{const c=css20(F[IX]);return regel(c,"body","background-color")&&regel(c,"body","color")&&regel(c,"body","font-family")}],[`\`h1 { color: ${D.h1}; }\``,F=>regel(css20(F[IX]),"h1","color")]]},
      pruef:designOk,gut:"Jetzt sieht deine Seite aus wie im Design-Studio!",
      loesung:F=>{const D=W20().D;F[IX]=F[IX].replace("</head>",`  <style>\n      body { background-color: ${D.bg}; color: ${D.fg}; font-family: ${D.font}; }\n      h1 { color: ${D.h1}; }\n    </style>\n  </head>`)}}),
    wkLabor({titel:"Die Rekorde-Seite",punkte:20,files:leer20,offen:IX,ansicht:IX,neueDatei:true,assets:()=>[W20().bild],
      auftrag:"Deine Website bekommt eine zweite Seite: rekorde.html. Verbinde beide Seiten mit Links.",
      schritte:()=>[["Leg mit ＋ die Datei `rekorde.html` an",F=>F[RK]!=null],[`In rekorde.html: \`<h1>Zahlen und Rekorde</h1>\``,F=>!!lbDoc(F[RK]||"").querySelector("h1")?.textContent.trim()],["In rekorde.html: `<a href=\"index.html\">Zurück</a>`",F=>lbLink(F,RK,IX)],["In index.html unten: `<a href=\"rekorde.html\">Zu den Rekorden</a>`",F=>lbLink(F,IX,RK),IX]],
      pruef:F=>F[RK]!=null&&!!lbDoc(F[RK]).querySelector("h1")&&lbLink(F,RK,IX)&&lbLink(F,IX,RK),gut:"Zwei Seiten, hin und zurück verbunden!",
      loesung:F=>{F[RK]=`<!DOCTYPE html>\n<html>\n  <head>\n    <title>Rekorde</title>\n  </head>\n  <body>\n    <h1>Zahlen und Rekorde</h1>\n    <a href="index.html">Zurück</a>\n  </body>\n</html>`;F[IX]=F[IX].replace("</body>",'  <a href="rekorde.html">Zu den Rekorden</a>\n  </body>')}}),
    bugJagd({titel:"Bug-Jagd",punkte:15,auftrag:"Diese Jupiter-Seite hat fünf Bugs. Klick genau auf die falsche Stelle!",ordner:["index.html","jupiter.png","rekorde.html"],
      code:["<!DOCTYPE html>","<html>","  <head>","    <title>Jupiter[[</titel>|</title>|Es heißt title, nicht titel.]]","  </head>","  <body>","    <h1>Der Jupiter</h1>",'    <img src=[["jupiter.jpg"|"jupiter.png"|Die Datei heißt jupiter.png.]] alt="Der Jupiter">',"    <p>Der Jupiter ist riesig.[[</b>|</p>|Ein Absatz endet mit </p>.]]","    <ul>","      <li>Monde: über 90</li>","    [[</ol>|</ul>|Die Liste beginnt mit <ul>, also endet sie mit </ul>.]]",'    <a [[herf|href|Es heißt href.]]="rekorde.html">Rekorde</a>',"  </body>","</html>"]}),
    blitz({titel:"Blitzrunde",punkte:10,auftrag:"Acht schnelle Fragen. Wie viele schaffst du ohne Fehler?",fragen:[
      ["Womit beginnt jede HTML-Datei?",["<code>&lt;html&gt;</code>","<code>&lt;!DOCTYPE html&gt;</code>","<code>&lt;head&gt;</code>"],1],
      ["Wo steht der title?",["im head","im body","ganz unten"],0],
      ["Wo steht alles, was man auf der Seite sieht?",["im head","im body","im title"],1],
      ["Welche Zeile zeigt ein Bild?",["<code>&lt;img src=\"mars.png\"&gt;</code>","<code>&lt;a href=\"mars.png\"&gt;</code>","<code>&lt;p&gt;mars.png&lt;/p&gt;</code>"],0],
      ["Welcher Tag ist ein Listenpunkt?",["<code>&lt;ul&gt;</code>","<code>&lt;li&gt;</code>","<code>&lt;p&gt;</code>"],1],
      ["Wo steht der style-Bereich?",["im head","in der h1","im Bild"],0],
      ["Welche CSS-Zeile färbt den Hintergrund?",["<code>color: navy;</code>","<code>background-color: navy;</code>","<code>font-family: navy;</code>"],1],
      ["Wie kommst du von rekorde.html zurück?",["mit einem Link zu index.html","mit einem Bild","gar nicht"],0]]}),
    wkLabor({titel:"Profi: Fürs Handy",punkte:15,files:leer20,offen:IX,ansicht:IX,geraet:true,assets:()=>[W20().bild],
      auftrag:"Deine Seite soll auch auf dem Handy gut aussehen.",
      schritte:()=>[["In den head: `<meta name=\"viewport\" content=\"width=device-width\">`",F=>/name=["']viewport["'][^>]*width=device-width/i.test(F[IX]||"")],["Im style: `img { max-width: 100%; }`",F=>regel(css20(F[IX]),"img","max-width")],["Prüf die Seite auf dem 📱 Handy",(F,s)=>s.geraet==="handy"]],
      pruef:F=>/name=["']viewport["'][^>]*width=device-width/i.test(F[IX]||"")&&regel(css20(F[IX]),"img","max-width"),gut:"Deine Seite passt jetzt auf jedes Handy.",
      loesung:F=>{F[IX]=F[IX].replace("</title>",'</title>\n    <meta name="viewport" content="width=device-width">');if(/<\/style>/.test(F[IX]))F[IX]=F[IX].replace("</style>","  img { max-width: 100%; }\n    </style>");else F[IX]=F[IX].replace("</head>","  <style> img { max-width: 100%; } </style>\n  </head>")}}),
    wkLabor({titel:"Profi: Rekorde füllen",punkte:15,files:leer20,offen:RK,ansicht:RK,assets:()=>[W20().bild],
      auftrag:"Füll die Rekorde-Seite: eine Liste mit Zahlen und derselbe style wie auf der Startseite.",
      schritte:()=>{const L=WK_SEITEN[RK].liste(W20().P);return[[`In rekorde.html eine Liste: \`<li>${L[0][1]}: ${L[0][2]}</li>\` und zwei weitere`,F=>[...lbDoc(F[RK]||"").querySelectorAll("ul li")].length>=3,RK],["Kopier deinen style-Bereich aus index.html in den head von rekorde.html",F=>{const c=css20(F[RK]);return regel(c,"body","background-color")},RK]]},
      pruef:F=>[...lbDoc(F[RK]||"").querySelectorAll("ul li")].length>=3&&regel(css20(F[RK]),"body","background-color"),gut:"Beide Seiten sehen jetzt gleich gut aus.",
      loesung:F=>{const L=WK_SEITEN[RK].liste(W20().P),D=W20().D;if(F[RK]==null)F[RK]="<!DOCTYPE html>\n<html>\n  <head>\n    <title>Rekorde</title>\n  </head>\n  <body>\n  </body>\n</html>";
        F[RK]=F[RK].replace("</head>",`  <style> body { background-color: ${D.bg}; color: ${D.fg}; font-family: ${D.font}; } </style>\n  </head>`).replace("</body>",`  <ul>\n${L.map(([,l,w])=>`      <li>${l}: ${w}</li>`).join("\n")}\n    </ul>\n  </body>`)}}),
  ]});

station({id:"projekt3",nr:21,ico:"🎨",titel:"Projekt III: Fertig und zeigen",kapitel:"projekt",
  kurz:"Bild und Gestaltung dazu, die Pflichtliste abhaken und die Website zeigen",
  klp:"Informatiksysteme: Inhalt (HTML) und Gestaltung (CSS) trennen; ein eigenes Produkt präsentieren",
  schritte:[
    labor({titel:"Ein Bild mit alt",punkte:10,files:NOTSTART,erbe:"projekt2",offen:"index.html",ansicht:"index.html",pflicht:true,assets:PROJ_ASSETS,
      auftrag:"Im Ordner liegen Bilder (unten im Editor). Bau eins ein, das zu deinem Thema passt – mit alt-Text.",
      tipp:"So: <code>&lt;img src=\"ball.png\" alt=\"Ein Basketball\"&gt;</code>",
      pruef:F=>pf(F,"Bild mit alt"),
      teil:F=>Object.values(F).some(h=>[...lbDoc(h).querySelectorAll("img")].some(i=>!LB_ASSETS[(i.getAttribute("src")||"").trim()]))?"Ein Bild wird nicht gefunden. Prüf den Dateinamen im src.":Object.values(F).some(h=>/<img/i.test(h))?"Es fehlt noch der alt-Text.":"",
      gut:"Bild mit alt-Text: erledigt.",
      loesung:F=>{F["index.html"]=F["index.html"].replace("</body>",'  <img src="ball.png" alt="Ein Basketball">\n  </body>')}}),
    labor({titel:"Gestaltung",punkte:15,files:NOTSTART,erbe:"projekt2",offen:"index.html",ansicht:"index.html",pflicht:true,assets:PROJ_ASSETS,
      auftrag:"Schreib in den head ALLER Seiten einen style-Bereich mit Hintergrundfarbe, Textfarbe und Schriftart. Achte darauf, dass man den Text gut lesen kann.",
      tipp:"<code>&lt;style&gt; body { background-color: lightyellow; color: darkblue; font-family: Verdana; } h1 { color: darkred; } img { max-width: 100%; } &lt;/style&gt;</code>",
      pruef:F=>Object.values(F).every(h=>{const c=[...lbDoc(h).querySelectorAll("style")].map(x=>x.textContent).join("");return/background(-color)?\s*:/.test(c)&&/(^|[^-])color\s*:/.test(c)&&/font-family\s*:/.test(c)}),
      teil:F=>{const f=Object.keys(F).filter(k=>{const c=[...lbDoc(F[k]).querySelectorAll("style")].map(x=>x.textContent).join("");return!(/background(-color)?\s*:/.test(c)&&/(^|[^-])color\s*:/.test(c)&&/font-family\s*:/.test(c))});return f.length&&f.length<Object.keys(F).length?`Noch ohne komplette Gestaltung: <code>${f.join("</code>, <code>")}</code>`:""},
      gut:"Jetzt sieht deine Website nach dir aus.",
      loesung:F=>{Object.keys(F).forEach(k=>F[k]=F[k].replace("</head>","  <style>\n      body { background-color: lightyellow; color: darkblue; font-family: Verdana; }\n    </style>\n  </head>"))}}),
    labor({titel:"Die Abnahme",punkte:20,files:NOTSTART,erbe:"projekt2",offen:"index.html",ansicht:"index.html",pflicht:true,assets:PROJ_ASSETS,neueDatei:true,
      auftrag:"Jetzt muss alles auf der Pflichtliste grün sein. Was fehlt noch? Bau es ein.",
      pruef:F=>lbPflicht(F).every(x=>x[1]),
      teil:F=>{const f=lbPflicht(F).filter(x=>!x[1]).map(x=>x[0]);return f.length?"Noch offen: "+f.join(", "):""},
      gut:"Alles grün. Deine Website ist fertig!",
      loesung:F=>{const st='<style> body { background-color: lightyellow; color: darkblue; font-family: Verdana; } </style>';const n=["index.html","regeln.html","teams.html"];
        const m="<p>"+n.map(z=>`<a href="${z}">${z}</a>`).join(" | ")+"</p>";Object.keys(F).forEach(k=>delete F[k]);
        n.forEach((z,i)=>F[z]=`<!DOCTYPE html>\n<html>\n  <head>\n    <title>${z}</title>\n    ${st}\n  </head>\n  <body>\n    ${m}\n    <h1>Seite ${i+1}</h1>\n    <p>Ein ganzer Absatz Text auf Seite ${i+1}.</p>\n  </body>\n</html>`);
        F["index.html"]=F["index.html"].replace("</body>",'  <ul><li>Eins</li><li>Zwei</li></ul>\n    <img src="ball.png" alt="Ball">\n    <p><a href="https://de.wikipedia.org">Wikipedia</a></p>\n  </body>')}}),
    zeigen({titel:"Zeigen",punkte:5,auftrag:"Gleich zeigst du deine Website. Schreib dir drei Sätze auf: Worum geht es? Was war am schwierigsten? Worauf bist du stolz?"}),
  ]});

/* Teil: drei Sätze zum Zeigen */
function zeigen(o){return{titel:o.titel,punkte:o.punkte,auftrag:o.auftrag,art:"Schreiben",labor:true,zeige(el,ctx){
  const d=ctx.daten;d.s=d.s||["","",""];const A=["Mein Thema ist …","Am schwierigsten war …","Stolz bin ich auf …"];
  el.innerHTML=lbKopf(o)+`<div class="pj">${A.map((a,k)=>`<label class="pj-feld">${a}<input type="text" data-k="${k}" maxlength="120" value="${lbEsc(d.s[k])}" autocomplete="off"></label>`).join("")}</div><div class="lb-hinweis" id="lbh"></div>`;
  el.querySelectorAll(".pj-feld input").forEach(i=>i.oninput=()=>{d.s[+i.dataset.k]=i.value.trim();ctx.speichern()});
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(d.s.some(x=>x.length<8)){const h=el.querySelector("#lbh");h.className="lb-hinweis bad";h.textContent="Schreib zu jedem Punkt einen ganzen Satz.";return false}ctx.geschafft(o.punkte);return true};
  ctx.loesung=()=>{d.s=["Mein Thema ist Basketball.","Das Menü war schwierig.","Ich bin stolz auf mein Bild."];ctx.pruefer()};
}}}
}
