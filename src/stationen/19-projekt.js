/* WP7 Stunden 19–20 (21 in 21-prompt.js) · Projekt: eigene Website (Blätter 19–21 als Code-Labor). Die Website wandert von Stunde zu Stunde mit (erbe). */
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
/* Beamer-Folien (00-folien.js), Muster für alle Stationen: Do 07.01. nach der KA-Rückgabe */
const FOLIEN19={einstieg:[
  {typ:"titel",titel:"Projekt Weltraum-Agentur",unter:"Station 19",bild:"rakete",notiz:"Willkommen zurück. Die Klassenarbeit ist zurück, jetzt geht es mit dem Website-Projekt weiter."},
  {titel:"Das könnt ihr schon",unter:"Bausteine einer Website",punkte:["<code>&lt;h1&gt;</code> Überschrift","<code>&lt;p&gt;</code> Absatz","<code>&lt;img&gt;</code> Bild","<code>&lt;a&gt;</code> Link zu einer anderen Seite","<code>&lt;ul&gt;</code> Liste"],bild:"bausteine",notiz:"Kurz durchgehen, die Kinder dürfen reinrufen: Wofür war nochmal …?"},
  {titel:"Wusstet ihr?",boah:"YouTube, Wikipedia und unsere Schul-Website bestehen aus genau diesen Bausteinen.",bild:"browser",notiz:"Frage an die Klasse: Welche Website benutzt ihr am meisten? Auch die ist aus h1, p, img und a gebaut."},
  {titel:"Euer Auftrag",unter:"Heute seid ihr Profis",punkte:["Ihr seid eine Web-Agentur.","Euer Kunde: das Weltraum-Museum.","Ihr plant eine Infoseite über einen Planeten."],bild:"agentur",notiz:"Profis planen erst und bauen dann. Heute ist Planungstag."},
  {titel:"So läuft die Stunde",punkte:["Planet wählen","Bausteine planen","Design wählen","Profi-Teile: Prompt-Duell"],bild:"plan",notiz:"Wer hängt, drückt „Ich hänge“. Nach 3 Fehlversuchen gibt es einen Joker."},
  {typ:"los",titel:"Los geht's!",unter:"App öffnen · Station 19",bild:"rakete"}],
 abschluss:[
  {titel:"Zeigt her!",punkte:["Zwei Agenturen zeigen ihre Planetenseite.","Was war schwer? Was war cool?"],bild:"zeigen",notiz:"Zwei Kinder an den Beamer, je etwa 1 Minute."},
  {typ:"merke",titel:"Merksatz",boah:"Eine Website ist Inhalt (HTML) plus Aussehen (Design). Erst planen, dann bauen.",bild:"merke"},
  {titel:"Nächstes Mal",punkte:["Mi 13.01.: Ihr schreibt den Code eurer Seite selbst.","Euer Plan von heute kommt mit."],bild:"code"}]};
station({id:"projekt1",nr:19,ico:"🪐",titel:"Projekt I: Weltraum-Agentur",kapitel:"projekt",folien:FOLIEN19,
  kurz:"Einen Planeten wählen und seine Infoseite aus Bausteinen entwerfen und gestalten",
  klp:"Informatiksysteme: eine Website planen (Aufbau aus Elementen) und gestalten; Inhalt und Darstellung unterscheiden",
  ergebnis:wkErgebnis,
  schritte:[
    planetWahl({titel:"Deine Mission",punkte:5,auftrag:"Die Weltraum-Agentur braucht Infoseiten. Tipp die Planeten an, lies die Steckbriefe – und wähl deinen!"}),
    blitzQuiz({titel:"Welcher Baustein bin ich?",punkte:10,auftrag:"Agenten-Test: Lies die Hinweise. Welcher Baustein einer Website ist gemeint?",
      fragen:[{hinweise:["Ich mache Text groß und fett.","Auf einer guten Seite gibt es mich nur einmal.","Ich bin die Hauptüberschrift."],richtig:"<h1>",falsch:["<p>","<li>"],code:"<h1>Der Mars</h1>"},
        {hinweise:["Ich habe kein Schluss-Tag.","Ich brauche src, damit ich weiß, welche Datei.","Ohne mich gibt es keine Bilder auf der Seite."],richtig:"<img>",falsch:["<a>","<ul>"],code:'<img src="mars.png" alt="Der Mars">'},
        {hinweise:["Man kann mich anklicken.","In mir steckt href.","Ich bringe dich auf eine andere Seite."],richtig:"<a>",falsch:["<img>","<h1>"],code:'<a href="rekorde.html">Rekorde</a>'},
        {hinweise:["Ich bin eine Datei.","Der Browser öffnet mich zuerst.","Ich bin immer die Startseite."],richtig:"index.html",falsch:["start.png","mars.html"]},
        {hinweise:["Ich wohne im img-Tag.","Man sieht mich nur, wenn das Bild fehlt.","Ich beschreibe das Bild in Worten, auch für blinde Menschen."],richtig:"alt",falsch:["src","href"],code:'alt="Der rote Planet"'}],
      merke:"Jeder Baustein hat seine Aufgabe: <b>h1</b> Überschrift, <b>img</b> Bild, <b>a</b> Link. Die Startseite heißt immer <b>index.html</b>."}),
    satzWerkstatt({titel:"Satz-Werkstatt",punkte:10,auftrag:"Deine Seite braucht Text. Such zu jedem Satzanfang das Ende, das zu DEINEM Planeten passt. Der Steckbrief hilft!"}),
    fliessband({titel:"Agentur-Archiv",punkte:10,tempo:60,leiste:"Agentur-Archiv",schild:"AGENTUR-ARCHIV",leerText:"Sortier eine Datei!",auftrag:"Im Archiv liegen Dateien durcheinander. Was ist eine Webseite, was ein Bild, und welcher Name ist kaputt? Ab in die richtige Kiste!",
      toepfe:[["web","Webseite",I7_ICONS.datei],["bild","Bild",`<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" fill="#d8ecff" stroke="#1f2340" stroke-width="1.6"/><circle cx="9" cy="10" r="2" fill="#ffd23f" stroke="#1f2340" stroke-width="1.2"/><path d="M4 18l5-5 3 3 3-4 5 6z" fill="#19b48f" stroke="#1f2340" stroke-width="1.2" stroke-linejoin="round"/></svg>`],["kap","Kaputter Name",I7_ICONS.kaputt]],
      karten:[["index.html","","web",""],["mars.html","","web",""],["rekorde.html","","web",""],["saturn-infos.html","","web",""],
        ["mars.png","","bild",""],["saturn.jpg","","bild",""],["rakete.png","","bild",""],["erde-foto.jpg","","bild",""],
        ["mein planet.html","","kap",""],["Rekorde Seite.html","","kap",""],["saturn bild.png","","kap",""],["MARS.HTML","","kap",""]],
      merke:"Am Ende des Namens erkennt der Computer, was drin ist: <b>.html</b> = Webseite, <b>.png</b> oder <b>.jpg</b> = Bild. Gute Namen sind klein und ohne Leerzeichen."}),
    memoryPaare({titel:"Bausteine einer Website",punkte:10,auftrag:"Jede Website besteht aus Bausteinen. Finde zu jedem Baustein, was er macht.",
      paare:[["<h1>","große Überschrift","<h1>Der Mars</h1>"],["<p>","ein Absatz Text","<p>Der Mars ist rot.</p>"],["<ul>","Liste mit Punkten","<ul><li>2 Monde</li></ul>"],["<li>","ein Punkt der Liste","<li>687 Tage</li>"],["<img>","ein Bild","<img src=\"mars.png\" alt=\"Mars\">"],["<a>","ein Link","<a href=\"rekorde.html\">Rekorde</a>"]]}),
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
    webWisch({titel:"Gut lesbar?",punkte:10,klein:"CSS",links:[I7_ICONS.kaputt,"schlecht lesbar"],rechts:[I7_ICONS.haken,"gut lesbar"],
      oben:k=>{const b=(k[0].match(/background-color: (\w+)/)||[])[1],c=(k[0].match(/; color: (\w+)/)||[])[1];return`<div style="background:${b};color:${c};padding:12px 22px;border-radius:12px;font:700 1.3rem var(--sans);border:2px solid #1f2340">Der Mars ist der rote Planet.</div>`},
      auftrag:"Kann man das gut lesen? Schau dir Hintergrund und Textfarbe an.",
      karten:[["body { background-color: midnightblue; color: white; }",true,"Weiß auf Dunkelblau: super lesbar."],["body { background-color: yellow; color: white; }",false,"Gelb und Weiß sind beide hell – kaum lesbar."],
        ["body { background-color: lightyellow; color: navy; }",true,"Dunkelblau auf Hellgelb: gut lesbar."],["body { background-color: red; color: green; }",false,"Rot und Grün flimmern und sind für manche gar nicht zu unterscheiden."],
        ["body { background-color: white; color: black; }",true,"Schwarz auf Weiß: der Klassiker."],["body { background-color: blue; color: purple; }",false,"Beide Farben sind dunkel – zu wenig Unterschied."],
        ["body { background-color: indigo; color: gold; }",true,"Gold auf Dunkellila: gut lesbar und schick."],["body { background-color: black; color: darkslategray; }",false,"Dunkelgrau auf Schwarz – fast unsichtbar."]],
      merke:"Gut lesbar ist, wenn Text und Hintergrund sich stark unterscheiden: <b>hell auf dunkel</b> oder <b>dunkel auf hell</b>."}),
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
    blitzQuiz({titel:"Welcher Baustein bin ich? Teil 2",punkte:10,auftrag:"Neue Agenten-Rätsel: Lies die Hinweise. Wer ist gemeint?",
      fragen:[{hinweise:["Ich bin eine Hülle für Punkte.","In mir wohnen li-Tags.","Ich mache eine Liste mit Punkten."],richtig:"<ul>",falsch:["<p>","<title>"],code:"<ul><li>2 Monde</li></ul>"},
        {hinweise:["Ich stehe im head.","Auf der Seite selbst sieht man mich nicht.","Ich stehe oben im Browser-Tab."],richtig:"<title>",falsch:["<h1>","<body>"],code:"<title>Der Mars</title>"},
        {hinweise:["Ich bin ein großer Bereich.","Alles, was man auf der Seite sieht, steht in mir.","Ich bin der Körper der Seite."],richtig:"<body>",falsch:["<head>","<style>"]},
        {hinweise:["Ich bin ein Programm.","Ich lese HTML-Code.","Ich mache aus Code eine Seite zum Anschauen."],richtig:"Browser",falsch:["Server","Dateiname"]}],
      merke:"Der <b>Browser</b> liest den Code und baut daraus die Seite. Was im <b>body</b> steht, sieht man; der <b>title</b> steht oben im Tab."}),
    memoryPaare({titel:"Agenten-Wörterbuch",punkte:10,auftrag:"Echte Agenten kennen die Fachwörter. Finde zu jedem Wort, was es bedeutet.",
      paare:[["Browser","zeigt Webseiten an","Chrome, Safari"],["Tag","Befehl in spitzen Klammern","<p>"],["Quelltext","der Code hinter der Seite","Strg + U"],["Dateiname","so heißt die Datei","mars.html"],["Link","führt zu einer anderen Seite","<a href>"],["Attribut","Zusatz-Info im Tag","alt=\"Mars\""]],
      merke:"Mit den richtigen Wörtern kannst du über Websites reden, mit Menschen und mit einer KI."}),
    bugJagd({titel:"Bug-Jagd im All",punkte:15,auftrag:"Auf dieser Saturn-Seite stecken vier Bugs. Klick genau auf die falsche Stelle!",ordner:["index.html","saturn.png"],
      code:["<h1>Der Saturn[[</h2>|</h1>|h1 auf – also auch h1 zu.]]",'<img [[scr|src|Es heißt src (source = Quelle), nicht scr.]]="saturn.png" alt="Saturn mit Ringen">',"<p>Der Saturn hat Ringe aus Eis.[[<p>|</p>|Ein Absatz wird mit </p> geschlossen.]]","<ul>","  [[<il>|<li>|Ein Listenpunkt heißt <li> (list item).]]über 200 Monde</li>","</ul>"]}),
    blitz({titel:"Blitzrunde",punkte:10,auftrag:"Sechs schnelle Fragen. Wie viele schaffst du ohne Fehler?",fragen:[
      ["Welcher Baustein macht eine große Überschrift?",["<code>&lt;p&gt;</code>","<code>&lt;h1&gt;</code>","<code>&lt;ul&gt;</code>"],1],
      ["Welcher Baustein macht eine Liste mit Punkten?",["<code>&lt;ul&gt;</code>","<code>&lt;img&gt;</code>","<code>&lt;a&gt;</code>"],0],
      ["Wie viele <code>&lt;h1&gt;</code> hat eine gute Seite?",["genau eine","drei","so viele wie möglich"],0],
      ["Wo steht das Aussehen der Seite (Farben, Schrift)?",["im <code>&lt;style&gt;</code>-Bereich","im <code>&lt;h1&gt;</code>","im Dateinamen"],0],
      ["Welche Farben sind gut lesbar?",["Weiß auf Dunkelblau","Grau auf Schwarz","Gelb auf Weiß"],0],
      ["Welche Datei öffnet der Browser zuerst?",["mars.html","index.html","start.png"],1]]}),
    seitenBaukasten({titel:"Profi: Die Rekorde-Seite",punkte:15,seite:"rekorde.html",bauplan:BP_REKORDE,
      auftrag:"Deine Startseite verlinkt auf rekorde.html. Bau jetzt diese zweite Seite – mit einem Link zurück!",
      merke:"Zwei Seiten werden mit Links verbunden: hin <b>und</b> zurück."}),
    codePuzzle({titel:"Profi: Code-Puzzle",punkte:15,auftrag:"Bau die Bausteine aus echtem Code – Vorsicht, Fallen!",
      runden:[{ziel:[["🔠","Überschrift","Der Mars"]],teile:["<h1>","Der Mars","</h1>"],extra:["</h2>"],warum:"Was mit h1 aufgeht, geht mit h1 zu.",vorschau:'<b style="font:400 1.6rem \'Lilita One\',sans-serif">Der Mars</b>'},
        {ziel:[["📁","Bild","mars.png"],["💬","alt-Text","Der rote Planet"]],teile:["<img",'src="mars.png"','alt="Der rote Planet"',">"],extra:["</img>"],warum:"Ein Bild hat kein End-Tag.",vorschau:'<img class="cp2-bild" src="'+LB_ASSETS["mars.png"]+'" alt="">'},
        {ziel:[["📋","Liste","2 Punkte"]],teile:["<ul>","<li>2 Monde</li>","<li>687 Tage</li>","</ul>"],extra:["</ol>"],warum:"Eine Liste, die mit <ul> beginnt, endet mit </ul>.",vorschau:"<ul style=\"text-align:left\"><li>2 Monde</li><li>687 Tage</li></ul>"}]}),
    bugJagd({titel:"Profi: CSS-Bugs",punkte:15,auftrag:"Im Design-Code der Mars-Seite stecken vier Bugs. Klick genau drauf!",ordner:["index.html","mars.png"],
      code:["<style>","  body {","    background-color: midnightblue;","    color: white[[:|;|Am Ende jeder CSS-Zeile steht ein Semikolon.]]","    [[font-famly|font-family|Es heißt font-family.]]: Verdana;","  [[)|}|Eine CSS-Regel endet mit einer geschweiften Klammer }.]]","  h1 { color: [[golt|gold|Die Farbe heißt gold.]]; }","</style>"]}),
    codeInvasion({titel:"Profi: Agenten-Tippen",punkte:15,auftrag:"Die schwersten UFOs tragen echten Planeten-Code. Tipp genau!",
      wellen:[{s:"PROFI-WELLE!",sub:"Steckbrief-Code!",woerter:["<li>Monde: 2</li>","Durchmesser","Temperatur","<h1>Der Mars</h1>",'alt="Mars"'],n:5},{s:"LETZTE WELLE!",sub:"Design-Code!",woerter:["background-color","font-family","midnightblue","color: gold;"],n:4}],
      boss:'<img src="mars.png" alt="Der Mars">',merke:"Wer Code sicher abtippt, macht später beim Selbst-Schreiben weniger Fehler."}),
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
const designOk=F=>{const c=css20(F[IX]);return wert(c,"body","background-color")&&wert(c,"body","color")&&wert(c,"body","font-family")&&wert(c,"h1","color")};
const leer20=()=>({[IX]:""});
/* Lücken statt frei tippen (Talib 09.12.2026): Werte prüfen, nicht nur ob die Eigenschaft dasteht */
const wert=(c,sel,eig)=>{const m=c.match(new RegExp("(^|[^a-z0-9-])"+sel+"\\s*\\{([^}]*)\\}","i"));return!!m&&new RegExp("(^|[;\\s{])"+eig+"\\s*:\\s*[^;\\s}]","i").test(m[2])};
const liWert=(F,k)=>{const li=[...d20(F).querySelectorAll("ul li")][k];if(!li)return false;const t=li.textContent,i=t.indexOf(":");return(i<0?t:t.slice(i+1)).trim().length>0};
const g20=F=>{if(!/<body/i.test(F[IX]||""))F[IX]=GERUEST20()};
const mitG20=f=>F=>{g20(F);return f(F)};
/* 19.12.2026 (Testbot „Problem-Kind“): Fehlt das Grundgerüst (Teile übersprungen, Code gelöscht), legen Lücke und „Lösung zeigen“ es zuerst an.
   Fehlt rekorde.html, kommt sie leer dazu. Sonst findet die Lösung keine Stelle zum Einsetzen und das Kind hängt. */
const RK_LEER="<!DOCTYPE html>\n<html>\n  <head>\n    <title>Rekorde</title>\n  </head>\n  <body>\n    <h1>Zahlen und Rekorde</h1>\n    <a href=\"index.html\">Zurück</a>\n  </body>\n</html>";
const wk20=o=>wkLabor({...o,/* freie Profi-Teile: nie mit leerer Datei anfangen */sauber:F=>{g20(F);if(!o.luecke&&o.offen===RK&&!/<body/i.test(F[RK]||""))F[RK]=RK_LEER},luecke:o.luecke&&mitG20(o.luecke),loesung:o.loesung&&(F=>{g20(F);if(o.offen===RK&&!/<body/i.test(F[RK]||""))F[RK]=RK_LEER;o.loesung(F)})});
const GERUEST20=n=>`<!DOCTYPE html>\n<html>\n  <head>\n    <title></title>\n  </head>\n  <body>\n  </body>\n</html>`;
const seite20=(F,body)=>{F[IX]=`<!DOCTYPE html>\n<html>\n  <head>\n    <title>${W20().P.name}</title>\n  </head>\n  <body>\n${body}\n  </body>\n</html>`};
const FOLIEN20={einstieg:[
  {typ:"titel",titel:"Selbst coden",unter:"Station 20",bild:"code",notiz:"Letztes Mal habt ihr eure Seite geplant. Heute schreibt ihr sie selbst, Zeile für Zeile."},
  {titel:"Jede Seite hat ein Gerüst",unter:"Wie ein Haus",punkte:["<code>&lt;head&gt;</code>: der Kopf, unsichtbar (Titel im Tab)","<code>&lt;body&gt;</code>: der Körper, alles was man sieht","Ohne Gerüst weiß der Browser nicht, was er zeigen soll"],bild:"geruest",notiz:"Vergleich Haus: Fundament und Wände zuerst, dann Möbel. Fragt: Was gehört in den Kopf, was in den Körper?"},
  {titel:"Wusstet ihr?",boah:"Die allererste Website der Welt ist von 1991 und nur Text. Sie ist bis heute online, unter info.cern.ch.",bild:"browser",notiz:"Wenn Zeit ist: info.cern.ch kurz am Beamer zeigen. Genau dieselben Bausteine wie heute."},
  {titel:"So läuft die Stunde",punkte:["Gerüst bauen","Überschrift, Bild, Absätze","Steckbrief-Liste","Design mit CSS"],bild:"plan",notiz:"Fehler sind normal. Wer hängt, drückt „Ich hänge“. Nach 3 Fehlversuchen gibt es einen Joker."},
  {typ:"los",titel:"Los geht's!",unter:"App öffnen · Station 20",bild:"rakete"}],
 abschluss:[
  {titel:"Zeigt her!",punkte:["Zwei Kinder zeigen ihren Code.","Welcher Fehler kam am häufigsten?"],bild:"zeigen",notiz:"Häufig: fehlendes Anführungszeichen, fehlender Schrägstrich beim Schließen."},
  {typ:"merke",titel:"Merksatz",boah:"Erst das Gerüst, dann der Inhalt. Was man sehen soll, kommt in den body.",bild:"merke"},
  {titel:"Nächstes Mal",punkte:["Do 14.01.: Ihr arbeitet mit einer KI.","Wer schreibt den besseren Prompt?"],bild:"roboter"}]};
station({id:"projekt2",nr:20,ico:"👨‍💻",titel:"Projekt II: Selbst coden",kapitel:"projekt",folien:FOLIEN20,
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
    wk20({titel:"Dein Grundgerüst",punkte:15,files:leer20,offen:IX,ansicht:IX,
      luecke:F=>{if(!hatGeruest(F[IX]||"")&&!/<html/i.test(F[IX]||""))F[IX]=GERUEST20()},zeileF:F=>lbLueckeZeile(F,IX),
      auftrag:"Das Grundgerüst steht schon in deiner index.html. Schau es dir an: head oben, body darunter.",
      schritte:()=>[[`Tipp in die gelbe Zeile zwischen \`<title>\` und \`</title>\`: \`${W20().P.name}\``,F=>!!d20(F).querySelector("title")?.textContent.trim()],["Schau oben im Browser-Tab: Dort steht jetzt dein Titel",F=>!!d20(F).querySelector("title")?.textContent.trim()]],
      tipp:()=>`Das Grundgerüst: <code>${lbEsc(SPICK).replace(/\n/g," ")}</code>`,
      pruef:F=>hatGeruest(F[IX]||""),gut:"Das Grundgerüst steht – ganz allein. Stark!",
      loesung:F=>seite20(F,"")}),
    wk20({titel:"Deine Überschrift",punkte:10,files:leer20,offen:IX,ansicht:IX,
      auftrag:()=>`Jetzt kommt Inhalt. Deine Überschrift aus dem Baukasten: „${W20().P.h1}“.`,
      luecke:mitG20(F=>lbLuecke(F,IX,"    <h1></h1>",{vor:/<\/body>/},h1Ok)),zeileF:F=>lbLueckeZeile(F,IX),
      schritte:()=>[[`Tipp in die gelbe Zeile zwischen \`<h1>\` und \`</h1>\`: \`${W20().P.h1}\``,h1Ok]],
      pruef:h1Ok,gut:"Da ist sie – deine Überschrift!",
      loesung:F=>{if(!hatGeruest(F[IX]||""))seite20(F,"");F[IX]=F[IX].replace("</body>",`  <h1>${W20().P.h1}</h1>\n  </body>`)}}),
    wk20({titel:"Dein Planetenbild",punkte:10,files:leer20,offen:IX,ansicht:IX,assets:()=>[W20().bild],
      auftrag:()=>`Im Ordner liegt ${W20().bild}. Bau es unter die Überschrift – mit alt-Text!`,
      luecke:mitG20(F=>lbLuecke(F,IX,'    <img src="" alt="">',{vor:/<\/body>/},F=>bildOk(F))),zeileF:F=>lbLueckeZeile(F,IX),
      schritte:()=>[[`In der gelben Zeile bei src: \`${W20().bild}\``,F=>bildOk(F)],["Bei alt: was man auf dem Bild sieht",F=>bildOk(F,true)]],
      tipp:()=>`So: <code>&lt;img src="${W20().bild}" alt="${lbEsc(W20().P.h1)}"&gt;</code>`,
      pruef:F=>bildOk(F,true),teil:F=>bildOk(F)?"Das Bild ist da. Jetzt noch der alt-Text.":"",gut:"Dein Planet ist auf der Seite!",
      loesung:F=>{F[IX]=F[IX].replace("</body>",`  <img src="${W20().bild}" alt="${W20().P.h1}">\n  </body>`)}}),
    wk20({titel:"Zwei Absätze",punkte:15,files:leer20,offen:IX,ansicht:IX,assets:()=>[W20().bild],
      auftrag:"Deine Sätze aus der Satz-Werkstatt kommen auf die Seite. Jeder Satz bekommt einen eigenen Absatz.",
      luecke:mitG20(F=>{const fehlt=2-absaetze(F)-(F[IX]||"").split("\n").filter(x=>x.trim()==="<p></p>").length;for(let k=0;k<fehlt;k++){const z=F[IX].split("\n"),e=z.findIndex(x=>/<\/body>/.test(x));if(e<0)return;z.splice(e,0,"    <p></p>");F[IX]=z.join("\n")}}),zeileF:F=>lbLueckeZeile(F,IX),
      schritte:()=>W20().S.slice(0,2).map((t,k)=>[`In ${k?"die zweite":"die erste"} Lücke \`<p></p>\`: \`${t}\``,F=>absaetze(F)>k]),
      pruef:F=>absaetze(F)>=2,gut:"Zwei Absätze – jetzt hat deine Seite echte Infos.",
      loesung:F=>{F[IX]=F[IX].replace("</body>",W20().S.slice(0,2).map(t=>`  <p>${t}</p>\n`).join("")+"  </body>")}}),
    wk20({titel:"Der Steckbrief",punkte:15,files:leer20,offen:IX,ansicht:IX,assets:()=>[W20().bild],
      auftrag:"Jetzt der Steckbrief als Liste mit drei Punkten.",
      luecke:mitG20(F=>{if(listeOk(F))return;const L=WK_SEITEN[IX].liste(W20().P);lbLuecke(F,IX,`    <ul>\n${L.map(([,l])=>`      <li>${l}: </li>`).join("\n")}\n    </ul>`,{vor:/<\/body>/})}),zeileF:F=>lbLueckeZeile(F,IX),
      schritte:()=>{const L=WK_SEITEN[IX].liste(W20().P);return L.map(([,l,w],k)=>[`Punkt ${k+1}: Tipp hinter „${l}:“ den Wert \`${w}\``,F=>liWert(F,k)])},
      pruef:F=>listeOk(F)&&[0,1,2].every(k=>liWert(F,k)),gut:"Der Steckbrief steht!",
      loesung:F=>{const L=WK_SEITEN[IX].liste(W20().P);F[IX]=F[IX].replace(/\s*<ul>[\s\S]*?<\/ul>/g,"").replace("</body>",`  <ul>\n${L.map(([,l,w])=>`      <li>${l}: ${w}</li>`).join("\n")}\n    </ul>\n  </body>`)}}),
    lueckenCode({titel:"Lücken: Bild, Liste, Design",punkte:10,auftrag:"Kurzes Training vor dem Design: Tipp die fehlenden Stücke in die Lücken.",
      runden:['<img [[src]]="mars.png" [[alt]]="Der Mars">','<[[ul]]>\n  <[[li]]>Monde: 2</[[li]]>\n  <li>Platz: 4. Planet</[[li]]>\n</[[ul]]>','<style>\n  body { [[background-color]]: midnightblue; [[color]]: white; }\n  h1 { color: gold[[;]] }\n</style>'],
      merke:"<code>src</code> = welche Datei, <code>alt</code> = was man sieht. Hinter jeder CSS-Zeile steht ein <code>;</code>."}),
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
    codePuzzle({titel:"CSS-Baukasten",punkte:10,auftrag:"So sieht Design im Code aus. Bau die CSS-Regel aus den Stücken – Vorsicht, Fallen!",
      runden:[{ziel:[[i7Ico("pinsel","mini"),"Hintergrund","midnightblue"],[i7Ico("datei","mini"),"Text","white"]],teile:["body","{","background-color: midnightblue;","color: white;","}"],extra:["color = white;"],warum:"In CSS steht zwischen Eigenschaft und Wert ein Doppelpunkt.",vorschau:'<div style="background:midnightblue;color:#fff;padding:10px 18px;border-radius:10px;font-weight:700">Der Mars ist der rote Planet.</div>'},
        {ziel:[[i7Ico("pinsel","mini"),"Überschrift","gold"]],teile:["h1","{","color: gold;","}"],extra:["(","colour: gold;"],warum:"Eine CSS-Regel steht in geschweiften Klammern { } – und es heißt color.",vorschau:'<div style="background:midnightblue;padding:8px 18px;border-radius:10px"><b style="font:400 1.6rem \'Lilita One\',sans-serif;color:gold">Der Mars</b></div>'}],
      merke:"Eine CSS-Regel: <b>Selektor</b> (für wen) <b>{ Eigenschaft: Wert; }</b>."}),
    wk20({titel:"Dein Design",punkte:15,files:leer20,offen:IX,ansicht:IX,assets:()=>[W20().bild],
      auftrag:"Jetzt das Design aus deinem Design-Studio: Schreib einen style-Bereich in den head.",
      luecke:mitG20(F=>{if(designOk(F))return;lbLuecke(F,IX,"    <style>\n      body { background-color: ; color: ; font-family: ; }\n      h1 { color: ; }\n    </style>",{vor:/<\/head>/})}),zeileF:F=>lbLueckeZeile(F,IX),
      schritte:()=>{const D=W20().D;return[[`Füll die Lücken im body: \`${D.bg}\`, \`${D.fg}\` und \`${D.font}\``,F=>{const c=css20(F[IX]);return wert(c,"body","background-color")&&wert(c,"body","color")&&wert(c,"body","font-family")}],[`Und bei h1: \`${D.h1}\``,F=>wert(css20(F[IX]),"h1","color")]]},
      pruef:designOk,gut:"Jetzt sieht deine Seite aus wie im Design-Studio!",
      loesung:F=>{const D=W20().D;F[IX]=F[IX].replace(/\s*<style>[\s\S]*?<\/style>/g,"").replace("</head>",`  <style>\n      body { background-color: ${D.bg}; color: ${D.fg}; font-family: ${D.font}; }\n      h1 { color: ${D.h1}; }\n    </style>\n  </head>`)}}),
    wk20({titel:"Die Rekorde-Seite",punkte:20,files:leer20,offen:RK,ansicht:RK,assets:()=>[W20().bild],
      luecke:F=>{if(F[RK]==null)F[RK]="<!DOCTYPE html>\n<html>\n  <head>\n    <title>Rekorde</title>\n  </head>\n  <body>\n    <h1></h1>\n    <a href=\"\">Zurück</a>\n  </body>\n</html>";
        lbLuecke(F,IX,'    <a href="">Zu den Rekorden</a>',{vor:/<\/body>/},G=>lbLink(G,IX,RK))},zeileF:F=>lbLueckeZeile(F,RK),
      auftrag:"Deine Website hat jetzt eine zweite Seite: rekorde.html. Füll die Lücken und verbinde beide Seiten.",
      schritte:()=>[[`In rekorde.html zwischen \`<h1>\` und \`</h1>\`: \`Zahlen und Rekorde\``,F=>!!lbDoc(F[RK]||"").querySelector("h1")?.textContent.trim(),RK],["Im Link darunter bei href: `index.html`",F=>lbLink(F,RK,IX),RK],["Klick oben auf den Tab index.html: im Link unten bei href `rekorde.html`",F=>lbLink(F,IX,RK),IX]],
      pruef:F=>F[RK]!=null&&!!lbDoc(F[RK]).querySelector("h1")&&lbLink(F,RK,IX)&&lbLink(F,IX,RK),gut:"Zwei Seiten, hin und zurück verbunden!",
      loesung:F=>{F[RK]=`<!DOCTYPE html>\n<html>\n  <head>\n    <title>Rekorde</title>\n  </head>\n  <body>\n    <h1>Zahlen und Rekorde</h1>\n    <a href="index.html">Zurück</a>\n  </body>\n</html>`;F[IX]=F[IX].replace(/\s*<a href="[^"]*">Zu den Rekorden<\/a>/g,"").replace("</body>",'  <a href="rekorde.html">Zu den Rekorden</a>\n  </body>')}}),
    bugJagd({titel:"Bug-Jagd",punkte:15,auftrag:"Diese Jupiter-Seite hat fünf Bugs. Klick genau auf die falsche Stelle!",ordner:["index.html","jupiter.png","rekorde.html"],
      code:["<head>","  <title>Jupiter[[</titel>|</title>|Es heißt title, nicht titel.]]","</head>","<h1>Der Jupiter</h1>",'<img src=[["jupiter.jpg"|"jupiter.png"|Die Datei heißt jupiter.png.]] alt="Der Jupiter">',"<p>Der Jupiter ist riesig.[[</b>|</p>|Ein Absatz endet mit </p>.]]","<ul>","  <li>Monde: über 90</li>","[[</ol>|</ul>|Die Liste beginnt mit <ul>, also endet sie mit </ul>.]]",'<a [[herf|href|Es heißt href.]]="rekorde.html">Rekorde</a>']}),
    webWisch({titel:"Klappt der Code?",punkte:10,oben:()=>`<div class="ph-vor"><small>Prüf diese Zeichen genau</small><span class="ph-zeichen"><b>&lt;</b><b>&gt;</b><b>/</b><b>"</b><b>=</b><b>:</b><b>;</b></span></div>`,links:[I7_ICONS.kaputt,"kaputt"],rechts:[I7_ICONS.haken,"klappt"],auftrag:"Klappt die Zeile – oder ist sie kaputt? Schau genau auf Klammern, Anführungszeichen und Schrägstriche.",
      karten:[['&lt;img src="mars.png" alt="Der Mars"&gt;',true,"Alles richtig."],['&lt;img src="mars.png alt="Der Mars"&gt;',false,"Nach mars.png fehlt ein Anführungszeichen."],
        ["&lt;li&gt;Monde: 2&lt;/li&gt;",true,"Alles richtig."],["&lt;h1&gt;Der Mars&lt;h1&gt;",false,"Beim Schließen fehlt der Schrägstrich."],
        ["body { color: white; }",true,"Alles richtig."],["body { color white; }",false,"Zwischen color und white fehlt der Doppelpunkt."],
        ["&lt;p&gt;Der Mars ist rot.&lt;/p&gt;",true,"Alles richtig."],["&lt;ul&gt;&lt;li&gt;2 Monde&lt;/li&gt;&lt;/ol&gt;",false,"Die Liste beginnt mit ul, also endet sie mit /ul."]],
      merke:"Die häufigsten Fehler: fehlendes <b>\"</b>, fehlender <b>/</b> beim Schließen, fehlender <b>:</b> oder <b>;</b> im CSS."}),
    blitz({titel:"Blitzrunde",punkte:10,auftrag:"Acht schnelle Fragen. Wie viele schaffst du ohne Fehler?",fragen:[
      ["Womit beginnt jede HTML-Datei?",["<code>&lt;html&gt;</code>","<code>&lt;!DOCTYPE html&gt;</code>","<code>&lt;head&gt;</code>"],1],
      ["Wo steht der title?",["im head","im body","ganz unten"],0],
      ["Wo steht alles, was man auf der Seite sieht?",["im head","im body","im title"],1],
      ["Welche Zeile zeigt ein Bild?",["<code>&lt;img src=\"mars.png\"&gt;</code>","<code>&lt;a href=\"mars.png\"&gt;</code>","<code>&lt;p&gt;mars.png&lt;/p&gt;</code>"],0],
      ["Welcher Tag ist ein Listenpunkt?",["<code>&lt;ul&gt;</code>","<code>&lt;li&gt;</code>","<code>&lt;p&gt;</code>"],1],
      ["Wo steht der style-Bereich?",["im head","in der h1","im Bild"],0],
      ["Welche CSS-Zeile färbt den Hintergrund?",["<code>color: navy;</code>","<code>background-color: navy;</code>","<code>font-family: navy;</code>"],1],
      ["Wie kommst du von rekorde.html zurück?",["mit einem Link zu index.html","mit einem Bild","gar nicht"],0]]}),
    wk20({titel:"Profi: Fürs Handy",punkte:15,files:leer20,offen:IX,ansicht:IX,geraet:true,assets:()=>[W20().bild],
      auftrag:"Deine Seite soll auch auf dem Handy gut aussehen.",
      schritte:()=>[["In den head: `<meta name=\"viewport\" content=\"width=device-width\">`",F=>/name=["']viewport["'][^>]*width=device-width/i.test(F[IX]||"")],["Im style: `img { max-width: 100%; }`",F=>regel(css20(F[IX]),"img","max-width")],["Prüf die Seite auf dem 📱 Handy",(F,s)=>s.geraet==="handy"]],
      pruef:F=>/name=["']viewport["'][^>]*width=device-width/i.test(F[IX]||"")&&regel(css20(F[IX]),"img","max-width"),gut:"Deine Seite passt jetzt auf jedes Handy.",
      loesung:F=>{F[IX]=F[IX].replace("</title>",'</title>\n    <meta name="viewport" content="width=device-width">');if(/<\/style>/.test(F[IX]))F[IX]=F[IX].replace("</style>","  img { max-width: 100%; }\n    </style>");else F[IX]=F[IX].replace("</head>","  <style> img { max-width: 100%; } </style>\n  </head>")}}),
    wk20({titel:"Profi: Rekorde füllen",punkte:15,files:leer20,offen:RK,ansicht:RK,assets:()=>[W20().bild],
      auftrag:"Füll die Rekorde-Seite: eine Liste mit Zahlen und derselbe style wie auf der Startseite.",
      schritte:()=>{const L=WK_SEITEN[RK].liste(W20().P);return[[`In rekorde.html eine Liste: \`<li>${L[0][1]}: ${L[0][2]}</li>\` und zwei weitere`,F=>[...lbDoc(F[RK]||"").querySelectorAll("ul li")].length>=3,RK],["Kopier deinen style-Bereich aus index.html in den head von rekorde.html",F=>{const c=css20(F[RK]);return regel(c,"body","background-color")},RK]]},
      pruef:F=>[...lbDoc(F[RK]||"").querySelectorAll("ul li")].length>=3&&regel(css20(F[RK]),"body","background-color"),gut:"Beide Seiten sehen jetzt gleich gut aus.",
      loesung:F=>{const L=WK_SEITEN[RK].liste(W20().P),D=W20().D;if(F[RK]==null)F[RK]="<!DOCTYPE html>\n<html>\n  <head>\n    <title>Rekorde</title>\n  </head>\n  <body>\n  </body>\n</html>";
        F[RK]=F[RK].replace("</head>",`  <style> body { background-color: ${D.bg}; color: ${D.fg}; font-family: ${D.font}; } </style>\n  </head>`).replace("</body>",`  <ul>\n${L.map(([,l,w])=>`      <li>${l}: ${w}</li>`).join("\n")}\n    </ul>\n  </body>`)}}),
    wk20({titel:"Profi: Mehr Infos",punkte:15,files:leer20,offen:IX,ansicht:IX,assets:()=>[W20().bild],
      auftrag:"Deine Seite bekommt noch zwei Absätze: die übrigen Sätze aus deiner Satz-Werkstatt.",
      schritte:()=>W20().S.slice(2,4).map((t,k)=>[`Absatz ${k+3}: \`<p>${t}</p>\``,F=>absaetze(F)>k+2]),
      pruef:F=>absaetze(F)>=4,gut:"Vier Absätze – jetzt ist deine Seite richtig informativ.",
      loesung:F=>{if(!hatGeruest(F[IX]||""))seite20(F,"");const n=absaetze(F);F[IX]=F[IX].replace("</body>",W20().S.slice(Math.min(n,2),4).map(t=>`  <p>${t}</p>\n`).join("")+"  </body>")}}),
    codeInvasion({titel:"Profi: CSS-Invasion",punkte:15,auftrag:"Die letzte Welle trägt CSS. Tipp genau – mit Doppelpunkt und Semikolon!",
      wellen:[{s:"CSS-WELLE!",sub:"Eigenschaften!",woerter:["color:","background-color:","font-family:","max-width:","text-align:"],n:5},{s:"LETZTE WELLE!",sub:"Ganze Zeilen!",woerter:["color: gold;","font-family: Verdana;","text-align: center;","max-width: 100%;"],n:4}],
      boss:"body { background-color: midnightblue; }",merke:"CSS-Zeilen haben immer dieselbe Form: <b>Eigenschaft: Wert;</b>"}),
  ]});

/* Stunde 21 (projekt3) seit 06.12.2026 neu als Prompt-Werkstatt: src/stationen/21-prompt.js */

/* Teil: drei Sätze zum Zeigen */
function zeigen(o){return{titel:o.titel,punkte:o.punkte,auftrag:o.auftrag,art:"Schreiben",labor:true,zeige(el,ctx){
  const d=ctx.daten;d.s=d.s||["","",""];const A=["Mein Thema ist …","Am schwierigsten war …","Stolz bin ich auf …"];
  el.innerHTML=lbKopf(o)+`<div class="pj">${A.map((a,k)=>`<label class="pj-feld">${a}<input type="text" data-k="${k}" maxlength="120" value="${lbEsc(d.s[k])}" autocomplete="off"></label>`).join("")}</div><div class="lb-hinweis" id="lbh"></div>`;
  el.querySelectorAll(".pj-feld input").forEach(i=>i.oninput=()=>{d.s[+i.dataset.k]=i.value.trim();ctx.speichern()});
  ctx.pruefer=()=>{if(ctx.geloest)return true;if(d.s.some(x=>x.length<8)){const h=el.querySelector("#lbh");h.className="lb-hinweis bad";h.textContent="Schreib zu jedem Punkt einen ganzen Satz.";return false}ctx.geschafft(o.punkte);return true};
  ctx.loesung=()=>{d.s=["Mein Thema ist Basketball.","Das Menü war schwierig.","Ich bin stolz auf mein Bild."];ctx.pruefer()};
}}}
}
