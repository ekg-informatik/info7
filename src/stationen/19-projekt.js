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

station({id:"projekt2",nr:20,ico:"🏗️",titel:"Projekt II: Bauen",kapitel:"projekt",
  kurz:"Alle drei Seiten anlegen, mit einem Menü verbinden und mit Inhalt füllen",
  klp:"Informatiksysteme: Hyperlink-Struktur einer Website umsetzen",
  schritte:[
    labor({titel:"Die anderen zwei Seiten",punkte:10,files:NOTSTART,erbe:"projekt1",offen:"index.html",ansicht:"index.html",neueDatei:true,pflicht:true,
      get auftrag(){const n=plan2();return`Leg mit ＋ deine zwei weiteren Seiten an, so wie du sie geplant hast: ${n.join(" und ")}.`},
      tipp:"Klick oben auf ＋, tipp den Dateinamen ein und drück Enter. Die neue Datei ist eine Kopie – ändere title und h1.",
      pruef:F=>Object.keys(F).length>=3,teil:F=>Object.keys(F).length===2?"Eine Seite fehlt noch.":"",
      gut:"Drei Dateien. Jetzt fehlt noch der Weg zwischen ihnen.",
      loesung:F=>{const [a,b]=plan2();F[a]=F["index.html"];F[b]=F["index.html"]}}),
    labor({titel:"Das Menü",punkte:15,files:NOTSTART,erbe:"projekt1",offen:"index.html",ansicht:"index.html",pflicht:true,
      auftrag:"Schreib ganz oben in den body von ALLEN drei Seiten das gleiche Menü. Dann klick dich einmal durch alle Seiten.",
      tipp:"Menü: <code>&lt;p&gt;&lt;a href=\"index.html\"&gt;Start&lt;/a&gt; | &lt;a href=\"…\"&gt;…&lt;/a&gt; | &lt;a href=\"…\"&gt;…&lt;/a&gt;&lt;/p&gt;</code> – einmal schreiben, dann kopieren.",
      pruef:F=>pf(F,"3 Seiten verlinkt"),
      teil:F=>{const n=Object.keys(F),f=n.filter(d=>!n.every(z=>lbLink(F,d,z)));return f.length&&f.length<n.length?`Noch nicht komplett: <code>${f.join("</code>, <code>")}</code>`:""},
      gut:"Von jeder Seite kommst du zu jeder anderen.",
      loesung:F=>{const n=Object.keys(F),m="<p>"+n.map(z=>`<a href="${z}">${z.replace(".html","")}</a>`).join(" | ")+"</p>";n.forEach(d=>F[d]=F[d].replace("<body>","<body>\n    "+m))}}),
    labor({titel:"Jede Seite bekommt Inhalt",punkte:15,files:NOTSTART,erbe:"projekt1",offen:"index.html",ansicht:"index.html",pflicht:true,
      auftrag:"Gib jeder Seite eine eigene h1 und mindestens einen eigenen Absatz – so wie du es geplant hast.",
      pruef:F=>{const n=Object.keys(F);if(n.length<3)return false;const h=n.map(k=>lbDoc(F[k]).querySelector("h1")?.textContent.trim()||"");return h.every(Boolean)&&new Set(h).size===n.length&&n.every(k=>[...lbDoc(F[k]).querySelectorAll("p")].some(p=>!p.querySelector("a")&&p.textContent.trim().length>=10))},
      teil:F=>{const n=Object.keys(F),h=n.map(k=>lbDoc(F[k]).querySelector("h1")?.textContent.trim()||"");return new Set(h).size<n.length?"Zwei Seiten haben noch dieselbe Überschrift.":""},
      gut:"Jede Seite hat ihren eigenen Inhalt.",
      loesung:F=>{Object.keys(F).forEach((k,i)=>{F[k]=F[k].replace(/<h1>[\s\S]*?<\/h1>/,`<h1>Seite ${i+1}</h1>\n    <p>Hier steht etwas Eigenes auf Seite ${i+1}.</p>`)})}}),
    labor({titel:"Ein Link ins Internet",punkte:10,files:NOTSTART,erbe:"projekt1",offen:"index.html",ansicht:"index.html",pflicht:true,
      auftrag:"Bau auf einer Seite einen Link zu einer echten Website, die zu deinem Thema passt – mit https:// vorne.",
      tipp:"Zum Beispiel: <code>&lt;a href=\"https://www.blinde-kuh.de\"&gt;Mehr zum Thema&lt;/a&gt;</code>",
      pruef:F=>pf(F,"Link ins Internet"),klickExtern:true,
      gut:"Dein Link führt ins Internet.",
      loesung:F=>{F["index.html"]=F["index.html"].replace("</body>",'  <p><a href="https://de.wikipedia.org">Mehr auf Wikipedia</a></p>\n  </body>')}}),
    bugJagd({titel:"Bug-Jagd",punkte:15,auftrag:"Diese Projektseite hat fünf Bugs. Klick genau auf die falsche Stelle!",ordner:["index.html","regeln.html","teams.html"],
      code:['<h1>Basketball[[</h2>|</h1>|h1 auf, h2 zu – das passt nicht.]]','<p><a href="index.html">Start</a> | <a href=[["Regeln.html"|"regeln.html"|Dateinamen klein: regeln.html.]]>Regeln</a></p>','<p>Basketball ist ein Teamsport.[[<p>|</p>|Der Absatz wird nie geschlossen: </p>.]]','<ul>','  <li>Ball</li>','  <li>Korb</li>','[[</ol>|</ul>|Die Liste fängt mit <ul> an, also endet sie mit </ul>.]]','<a href=[["www.nba.com"|"https://www.nba.com"|Ein Link ins Internet braucht https:// vorne.]]>NBA</a>']}),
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
