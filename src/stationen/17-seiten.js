/* WP7 Stunde 17 · Seiten verbinden (Blatt 17, seit 04.12.2026 als Spiele + geführtes Code-Labor) */
{
const seite=(title,body)=>`<!DOCTYPE html>
<html>
  <head>
    <title>${title}</title>
  </head>
  <body>
${body}
  </body>
</html>`;
const START=()=>({
  "index.html":seite("Meine Seite",`    <h1>Hallo, ich bin ${agentTier()}</h1>
    <p>Hier geht es um mich.</p>
`),
  "hobbys.html":seite("Hobbys",`    <h1>Meine Hobbys</h1>
    <ul>
      <li>Skaten</li>
      <li>Zocken</li>
      <li>Basketball</li>
    </ul>
`)});
/* Lücke einbauen: halbe/kaputte Link-Zeilen entfernen, dann vor </body> eine Zeile mit leerem href (09.12.2026) */
const lueckeRein=(F,datei,zeile,fertig)=>{if(F[datei]==null||fertig(F)||F[datei].split("\n").some(x=>x.trim()===zeile.trim()))return;let z=F[datei].split("\n").filter(x=>!(/<a\b/i.test(x)&&!/<\/a>/i.test(x)));
  const b=z.findIndex(x=>/<\/body>/i.test(x));if(b<0)return;while(b>0&&z[b-1].trim()===""){z.splice(b-1,1);break}
  const k=z.findIndex(x=>/<\/body>/i.test(x));z.splice(k,0,zeile);F[datei]=z.join("\n")};
const lueckeZeile=(F,datei)=>{const z=(F[datei]||"").split("\n"),k=z.findIndex(x=>/href=""/.test(x));return k>=0?k+1:Math.max(1,z.findIndex(x=>/<\/body>/i.test(x)))};
const MENUE='<p><a href="index.html">Start</a> | <a href="hobbys.html">Hobbys</a></p>';
const alleVerlinkt=F=>{const n=Object.keys(F);return n.length>=3&&n.every(d=>n.every(z=>lbLink(F,d,z)))};
const menueDa=(F,d)=>lbLink(F,d,"index.html")&&lbLink(F,d,"hobbys.html");
const GAMER={
  "index.html":{titel:"Pixel-Planet",emoji:"🎮",farbe:"#7a5af5",text:"Die Fanseite für Retro-Games.",links:[["Zu den Spielen","spiele.html"],["Unser Team","team.html"],["Turnier 2027","turnier.html"]]},
  "spiele.html":{titel:"Spiele",emoji:"🕹️",farbe:"#f2643b",text:"Tetris, Pac-Man, Snake …",links:[["Highscores ansehen","highscores.html"],["Zurück zur Startseite","index.html"]]},
  "highscores.html":{titel:"Highscores",emoji:"🏆",farbe:"#e0a500",text:"Platz 1: Panda mit 98 210 Punkten.",links:[["Zu den Spielen","spiele.html"]]},
  "team.html":{titel:"Unser Team",emoji:"👾",farbe:"#19b48f",text:"Wir sind drei Fans aus der 7.",links:[["Startseite","index.html"],["Geheimer Raum","geheim.html"]]},
  "geheim.html":{titel:"Geheimer Raum",emoji:"🗝️",farbe:"#1f2340",text:"Du hast ihn gefunden! Links sind Türen.",links:[["Zurück zum Team","team.html"]]}};
const NEWS_M=[["Start","index.html"],["Sport","sport.html"],["Musik","musik.html"],["Witze","witze.html"]];
const NEWS={
  "index.html":{titel:"EKG-News",emoji:"📰",farbe:"#2f6fd6",text:"Die Schülerzeitung. Oben ist das Menü – auf jeder Seite gleich.",menue:NEWS_M,artikel:[["⚽","Sport","Die 7b holt den Pokal."],["🎧","Musik","Die Schulband probt."],["😂","Witze","Lachen erlaubt!"]]},
  "sport.html":{titel:"Sport",emoji:"⚽",farbe:"#2f6fd6",text:"Die 7b gewinnt das Fußball-Turnier!",menue:[["Start","index.html"],["Sport","sport.html"],["Musik","Musik.html"],["Witze","witze.html"]],artikel:[["🏆","Endspiel","3 : 2 in der letzten Minute."],["👟","Sportfest","Am Freitag auf dem Platz."]]},
  "musik.html":{titel:"Musik",emoji:"🎧",farbe:"#2f6fd6",text:"Die Schulband sucht einen Schlagzeuger.",menue:NEWS_M,artikel:[["🥁","Gesucht","Schlagzeug, ab Klasse 6."],["🎤","Konzert","Im Mai in der Aula."]]},
  "witze.html":{titel:"Witze",emoji:"😂",farbe:"#2f6fd6",text:"Was macht ein Pirat am Computer? Er drückt die Enter-Taste.",menue:NEWS_M,artikel:[["🐟","Witz 2","Welcher Fisch kann tanzen? Der Discus."],["🖨️","Witz 3","Warum ist der Drucker sauer? Er hat Papierstau."]]}};
const LABY={
  "index.html":{titel:"Eingang",emoji:"🏰",farbe:"#7a5af5",text:"Willkommen im Link-Labyrinth. Irgendwo liegt ein Schatz.",links:[["Linker Gang","gang1.html"],["Rechter Gang","gang2.html"],["Treppe runter","keller.html"]]},
  "gang1.html":{titel:"Linker Gang",emoji:"🕯️",farbe:"#a0522d",text:"Hier ist es dunkel. Ein Gang führt nach oben.",links:[["Zum Eingang","index.html"],["Wendeltreppe","turm.html"],["Weiter geradeaus","sackgasse.html"]]},
  "sackgasse.html":{titel:"Sackgasse",emoji:"🧱",farbe:"#6b6880",text:"Hier geht es nicht weiter.",links:[["Zurück in den Gang","gang1.html"]]},
  "turm.html":{titel:"Turm",emoji:"🗼",farbe:"#2f6fd6",text:"Was für eine Aussicht! An der Wand hängt ein Schild.",links:[["Treppe runter","gang1.html"],["Geheimgang","Geheimgang.html"]]},
  "gang2.html":{titel:"Rechter Gang",emoji:"🦇",farbe:"#1f2340",text:"Fledermäuse! Schnell weiter.",links:[["Zum Eingang","index.html"],["Große Halle","halle.html"]]},
  "halle.html":{titel:"Große Halle",emoji:"🛡️",farbe:"#c23b2e",text:"Ritter-Rüstungen stehen an den Wänden.",links:[["Durch die Goldtür","schatz.html"],["Runter in den Keller","keller.html"],["Zurück","gang2.html"]]},
  "keller.html":{titel:"Keller",emoji:"🕸️",farbe:"#5b5f7a",text:"Spinnweben überall. Eine Falltür quietscht.",links:[["Falltür","verlies.html"],["Treppe hoch","index.html"]]},
  "verlies.html":{titel:"Verlies",emoji:"⛓️",farbe:"#3d3f5c",text:"Brr. Hier will niemand bleiben.",links:[["Zurück in den Keller","keller.html"],["Leiter zur Halle","halle.html"]]},
  "schatz.html":{titel:"Schatzkammer",emoji:"💎",farbe:"#e0a500",text:"Du hast den Schatz gefunden!",links:[["Zum Eingang","index.html"]]}};
const extern=(F,mitTab)=>Object.values(F).some(h=>[...lbDoc(h).querySelectorAll("a")].some(a=>/^https?:\/\/\S+\.\S+/i.test((a.getAttribute("href")||"").trim())&&(!mitTab||(a.getAttribute("target")||"").trim()==="_blank")));
const sprung=h=>{const D=lbDoc(h||"");return[...D.querySelectorAll('a[href^="#"]')].some(a=>{const id=(a.getAttribute("href")||"").slice(1).trim();return id&&D.getElementById(id)})};
const mitId=h=>[...lbDoc(h||"").querySelectorAll("[id]")].some(x=>x.id.trim());
const leerZeile=(F,d)=>{const z=(F[d]||"").split("\n"),k=z.findIndex(x=>/=""/.test(x));return k>=0?k+1:null};
/* 09.12.2026 abends (Talib-Fotos Teil 19/21): alte Stände aufräumen – bei jedem Öffnen eines Labors.
   kaputten Link aus „Mach es kaputt“ (hobby.html) reparieren, doppelte Menüzeilen entfernen (die vollständigste bleibt) */
const MZ=x=>/^\s*<p>\s*<a\b.*<\/a>\s*<\/p>\s*$/i.test(x)&&/>Start<\/a>/.test(x);
const sauber17=F=>{Object.keys(F).forEach(d=>{let h=F[d];if(typeof h!=="string")return;
  if(F["hobby.html"]==null)h=h.replace(/href="hobby\.html"/g,'href="hobbys.html"');
  const z=h.split("\n"),m=z.map((x,i)=>MZ(x)?i:-1).filter(i=>i>=0);
  if(m.length>1){const wert=x=>(x.match(/<a\b/g)||[]).length*10-(x.match(/href=""/g)||[]).length;let best=m[0];m.forEach(i=>{if(wert(z[i])>wert(z[best]))best=i});
    h=z.filter((x,i)=>!m.includes(i)||i===best).join("\n")}
  F[d]=h})};
/* ab Teil 19: Fotos-Lücke im Menü ist längst dran → still füllen, damit nur die neue Lücke gelb ist */
const sauberSpaet=F=>{sauber17(F);if(F["fotos.html"]!=null)Object.keys(F).forEach(d=>{F[d]=F[d].replace(/<a href="">Fotos<\/a>/g,'<a href="fotos.html">Fotos</a>')})};
const MENUE4='    <p><a href="index.html">Start</a> | <a href="hobbys.html">Hobbys</a> | <a href="fotos.html">Fotos</a> | <a href="">Kontakt</a></p>';
const P4=["index.html","hobbys.html","fotos.html","kontakt.html"];
const eigeneSeiten=F=>Object.keys(F).filter(n=>/\.html$/.test(n));
const seiteGefuellt=h=>{const D=lbDoc(h||""),t=D.querySelector("h1");return!!t&&t.textContent.trim().length>1&&(!!D.querySelector("ul,ol,img")||[...D.querySelectorAll("p")].some(p=>!p.querySelector("a")&&p.textContent.trim().length>2))};

station({
  id:"seiten",nr:17,ico:"🔗",titel:"Seiten verbinden",kapitel:"web",
  kurz:"Links zwischen eigenen Seiten, ein Menü und kaputte Links finden",
  klp:"Informatiksysteme: Dokumente mit Hyperlinks strukturieren; relative und absolute Verweise unterscheiden",
  schritte:[
    webSurfer({titel:"Surf-Training",punkte:10,seiten:GAMER,auftrag:"Deine Mission steht links. Klick dich über die Links genau zu dieser Seite.",
      missionen:[{ziel:"spiele.html",max:1},{ziel:"highscores.html",max:2},{ziel:"geheim.html",max:2},{kaputt:true}],
      merke:"Ein <b>Link</b> ist eine Tür zu einer anderen Seite. Zeigst du mit der Maus darauf, verrät der Browser unten links das Ziel."}),
    codeKlick({titel:"Ein Link unter der Lupe",punkte:10,auftrag:"So sieht ein Link im Code aus. Klick auf das Stück, nach dem gefragt wird.",
      runden:[{teile:[["<a","s"],['href="spiele.html"',"z"],[">","s2"],["Zu den Spielen","t"],["</a>","e"]],vorschau:'<a class="ck2-link" data-k="t">Zu den Spielen</a><ul class="ck2-infos"><li class="ck2-info" data-k="s">🔗 Ab hier ist es ein Link</li><li class="ck2-info" data-k="z">🚪 Ein Klick öffnet <b>spiele.html</b></li><li class="ck2-info" data-k="t">👆 Diesen Text klickt man an</li><li class="ck2-info" data-k="e">🔚 Hier endet der Link</li></ul>',
          fragen:[["Wo <b>beginnt</b> der Link?","s","Anfang"],["Wohin führt der Link? Klick auf das <b>Ziel</b>.","z","Ziel","Das Ziel steht hinter href=."],["Was sieht man im Browser? Klick den <b>Linktext</b>.","t","Linktext"],["Wo <b>endet</b> der Link?","e","Ende","Das Ende erkennst du am Schrägstrich /."]]},
        {teile:[["<a","s"],['href="team.html"',"z"],[">","s2"],["Unser Team","t"],["</a>","e"]],vorschau:'<a class="ck2-link" data-k="t">Unser Team</a><ul class="ck2-infos"><li class="ck2-info" data-k="s">🔗 Ab hier ist es ein Link</li><li class="ck2-info" data-k="z">🚪 Ein Klick öffnet <b>team.html</b></li><li class="ck2-info" data-k="t">👆 Diesen Text klickt man an</li><li class="ck2-info" data-k="e">🔚 Hier endet der Link</li></ul>',
          fragen:[["Worauf klickt man im Browser?","t","Linktext"],["Welche Datei öffnet sich?","z","Ziel"],["Welches Stück <b>schließt</b> den Link?","e","Ende"]]}],
      merke:"<code>&lt;a href=\"ziel.html\"&gt;Linktext&lt;/a&gt;</code>: Hinter <b>href</b> steht das Ziel, zwischen den Tags der Text zum Anklicken."}),
    codePuzzle({titel:"Link-Baukasten",punkte:10,auftrag:"Bau den Link aus den Stücken – in der richtigen Reihenfolge!",
      runden:[{ziel:[["🚪","führt zu","hobbys.html"],["👆","Text","Meine Hobbys"]],teile:["<a",'href="hobbys.html"',">","Meine Hobbys","</a>"],extra:["<p>"],vorschau:'<a class="ck2-link">Meine Hobbys</a><div class="cp2-hin">🚪 führt zu <b>hobbys.html</b></div>'},
        {ziel:[["🚪","führt zu","fotos.html"],["👆","Text","Fotos"]],teile:["<a",'href="fotos.html"',">","Fotos","</a>"],extra:['href="Fotos.html"',"</p>"],warum:"Dateinamen genau so schreiben, wie die Datei heißt – klein!",vorschau:'<a class="ck2-link">Fotos</a><div class="cp2-hin">🚪 führt zu <b>fotos.html</b></div>'},
        {ziel:[["🚪","führt zu","index.html"],["👆","Text","Start"]],teile:["<a",'href="index.html"',">","Start","</a>"],extra:["<a>",'href="start.html"'],warum:"Die Startseite heißt index.html.",vorschau:'<a class="ck2-link">Start</a><div class="cp2-hin">🚪 führt zu <b>index.html</b></div>'}]}),
    labor({sauber:sauber17,titel:"Dein erster Link",punkte:15,files:START,offen:"index.html",ansicht:"index.html",zeile:9,luecke:F=>lueckeRein(F,"index.html",'    <a href="">Meine Hobbys</a>',F=>lbLink(F,"index.html","hobbys.html")),zeileF:F=>lueckeZeile(F,"index.html"),
      auftrag:"Deine Seite bekommt eine Tür zur Hobby-Seite.",
      schritte:[["Klick in der gelben Zeile zwischen die zwei Anführungszeichen \"\" und tipp: `hobbys.html`",F=>lbLink(F,"index.html","hobbys.html")],["Klick rechts im Browser auf deinen Link",(F,s)=>s.geklickt.includes("hobbys.html")]],
      tipp:"Achte auf die Anführungszeichen um <code>hobbys.html</code> und auf den Schrägstrich in <code>&lt;/a&gt;</code>.",
      merke:"Liegt die Datei im selben Ordner, reicht ihr Name im <b>href</b>.",
      pruef:F=>lbLink(F,"index.html","hobbys.html"),klick:"hobbys.html",ok:"Dein Link ist da. Jetzt klick ihn rechts an!",
      loesung:F=>{F["index.html"]=F["index.html"].replace("</body>",'  <p><a href="hobbys.html">Meine Hobbys</a></p>\n  </body>')}}),
    labor({sauber:sauber17,titel:"Der Weg zurück",punkte:15,files:START,offen:"hobbys.html",ansicht:"hobbys.html",zeile:13,luecke:F=>lueckeRein(F,"hobbys.html",'    <a href="">Zurück</a>',F=>lbLink(F,"hobbys.html","index.html")),zeileF:F=>lueckeZeile(F,"hobbys.html"),
      auftrag:"Auf der Hobby-Seite steckst du fest. Bau eine Tür zurück!",
      schritte:[["Klick in der gelben Zeile zwischen die zwei Anführungszeichen \"\" und tipp: `index.html`",F=>lbLink(F,"hobbys.html","index.html")],["Klick im Browser auf deinen Link",(F,s)=>s.geklickt.includes("index.html")]],
      tipp:"Genau wie beim ersten Link, nur das Ziel ist jetzt <code>index.html</code>: <code>&lt;a href=\"index.html\"&gt;Zurück&lt;/a&gt;</code>",
      pruef:F=>lbLink(F,"hobbys.html","index.html"),klick:"index.html",ok:"Jetzt klick deinen Link im Browser an!",
      loesung:F=>{F["hobbys.html"]=F["hobbys.html"].replace("</ul>",'</ul>\n    <p><a href="index.html">Zurück</a></p>')}}),
    codeInvasion({titel:"Code-Invasion",punkte:15,auftrag:"Tipp den Code auf den UFOs ab – dann feuert dein Laser! Bei schweren Zeichen zeigt dir ein Tipp die Tasten.",
      wellen:[{s:"ANGRIFF!",sub:"Tipp die Tags!",woerter:["<a>","</a>","<p>","</p>","<h1>"],n:6},
        {s:"WELLE 2!",sub:"Jetzt mit href!",woerter:["href=","index.html","hobbys.html","</h1>","<ul>"],n:6}],
      boss:'<a href="index.html">Start</a>',
      merke:"<b>&lt;</b> ist links neben dem Y. Mit <b>⇧</b> bekommst du <b>&gt;</b>, <b>/</b> (⇧ + 7), <b>=</b> (⇧ + 0) und <b>\"</b> (⇧ + 2)."}),
    webWisch({titel:"Klappt der Link?",punkte:10,oben:k=>wwOrdner(["index.html","hobbys.html","fotos.html"],k[0]),zeigeMs:1100,auftrag:"Klappt der Link – oder ist er kaputt? Schau, welche Dateien im Ordner liegen.",
      karten:[['&lt;a href="fotos.html"&gt;Fotos&lt;/a&gt;',true,"Alles richtig."],['&lt;a href="Fotos.html"&gt;Fotos&lt;/a&gt;',false,"Großes F – die Datei heißt fotos.html."],
        ['&lt;a href="hobby.html"&gt;Hobbys&lt;/a&gt;',false,"Da fehlt das s: hobbys.html."],['&lt;a href="index.html"&gt;Start&lt;/a&gt;',true,"Alles richtig."],
        ['&lt;a href="fotos"&gt;Fotos&lt;/a&gt;',false,"Da fehlt .html am Ende."],['&lt;a href="hobbys.html"&gt;Was ich mag&lt;/a&gt;',true,"Der Linktext ist egal – das Ziel stimmt."],
        ['&lt;a href="meine fotos.html"&gt;Fotos&lt;/a&gt;',false,"So eine Datei gibt es nicht – und Leerzeichen sind verboten."],['&lt;a href="index.html"&gt;Zurück&lt;/a&gt;',true,"Alles richtig."]],
      merke:"Der Dateiname im <b>href</b> muss <b>genau</b> stimmen: jeder Buchstabe, klein, mit <b>.html</b>."}),
    labor({sauber:sauber17,titel:"Ein Menü für beide Seiten",punkte:15,fest:true,files:START,offen:"index.html",ansicht:"index.html",zeile:7,
      /* Seit 09.12.2026 (Talib: Kinder wissen nicht, was ein Menü ist): Menü ist fertig eingebaut, die Kinder erleben es im Browser */
      luecke:F=>["index.html","hobbys.html"].forEach(d=>{if(F[d]==null||menueDa(F,d))return;
        if(/<p><a href="[^"]*">Start<\/a> \| <a href="[^"]*">Hobbys<\/a><\/p>/.test(F[d]))F[d]=F[d].replace(/<p><a href="[^"]*">Start<\/a> \| <a href="[^"]*">Hobbys<\/a><\/p>/,MENUE);
        else F[d]=F[d].replace(/<body>[^\n]*\n/,m=>m+"    "+MENUE+"\n")}),
      zeileF:F=>{const z=(F["index.html"]||"").split("\n"),k=z.findIndex(x=>/^\s*<a href="hobbys.html">Hobbys<\/a>\s*$/.test(x));return k>=0?k+1:7},
      auftrag:"Ein Menü ist eine Zeile mit Links oben auf jeder Seite – wie auf echten Websites. Wir haben es eingebaut. Probier es aus!",
      schritte:[["Das Menü sind die Links ganz oben, einer pro Zeile. Klick rechts im Browser auf `Hobbys`",(F,s)=>s.geklickt.includes("hobbys.html")],["Jetzt klick im Menü auf `Start`",(F,s)=>s.geklickt.join(">").includes("hobbys.html>index.html")]],
      tipp:"Rechts im Browser stehen ganz oben die Links Start und Hobbys. Das ist das Menü. Klick erst auf Hobbys, dann auf Start.",
      merke:"Das Menü steht auf <b>jeder</b> Seite gleich, ganz oben: ein Link pro Zeile. So kommt man von überall überall hin.",
      pruef:F=>["index.html","hobbys.html"].every(d=>menueDa(F,d)),
      tour:"hobbys.html>index.html",weiterFrei:true/* 10.12.2026: Nur-Ausprobieren-Teil, „Weiter“ geht immer (auch wenn Code gelöscht) */,ok:"Klick dich einmal durch: erst Hobbys, dann Start.",tourText:"Gut! Jetzt im Menü auf Start.",
      loesung:F=>{["index.html","hobbys.html"].forEach(d=>{if(!menueDa(F,d))F[d]=F[d].replace("<body>","<body>\n    "+MENUE)})}}),
    memoryPaare({titel:"Link-Wörter",punkte:10,
      auftrag:"Dreh zwei Karten um: Finde zu jedem Begriff die passende Bedeutung.",paare:[["🔗 <a>","Anfang eines Links",'<a href="fotos.html">Fotos</a>'],["🎯 href","Ziel des Links",'href="hobbys.html"'],["👆 Linktext","das, worauf man klickt",'<a href="index.html">Start</a>'],["🏠 index.html","die Startseite",'<a href="index.html">Start</a>'],["🔍 404","Seite nicht gefunden",'<a href="Fotos.html">  ← Datei fehlt'],["🧭 Menü","Links auf jeder Seite",'<p><a href="index.html">Start</a> | <a href="fotos.html">Fotos</a></p>']]}),
    promptDuell({titel:"Prompt-Duell: Websites",punkte:10,
      runden:[{a:"Mach eine Website.",b:"{ziel:Erstelle eine Website} {thema:über unseren Basketball-Club} {aufbau:mit 3 Seiten: Start, Training und Team}. {aufbau:Oben ein Menü mit Links zu allen Seiten}.",besser:"b",
          ea:pmSeite({schlicht:true,titel:"Website",text:"Willkommen auf meiner Website."}),eb:pmSeite({farbe:"#f2643b",emoji:"🏀",titel:"Basketball-Club",menue:["Start","Training","Team"],text:"Neue Spieler sind willkommen!",liste:["Training: Mo und Mi","Halle an der Schule"],link:"Zum Team"}),
          warum:[["📌","genaues Thema"],["🧱","3 Seiten"],["🧭","Menü mit Links"]],lehre:"„Mach eine Website“ – die KI muss raten. Thema und Aufbau sagen ihr, was du willst."},
        {a:"{ziel:Füge einen Link ein} {ort:auf meiner Startseite}, {detail:der zur Datei hobbys.html führt}. {detail:Der Linktext soll „Meine Hobbys“ heißen}.",b:"mach link",besser:"a",
          ea:pmSeite({farbe:"#2f6fd6",emoji:"🏠",titel:"Meine Seite",text:"Hallo, ich bin Fuchs.",link:"Meine Hobbys"}),eb:pmSeite({schlicht:true,titel:"Meine Seite",text:"link"}),
          warum:[["🎯","welche Datei"],["🔍","welcher Linktext"],["📍","wo genau"]],lehre:"Wohin? Welcher Text? Wo auf der Seite? Ein guter Prompt beantwortet diese Fragen."},
        {a:"Bau ein Menü.",b:"{ziel:Bau ein Menü} {ort:oben auf der Seite} {aufbau:mit den Links Start, Fotos und Kontakt}. {farbe:Es soll blau sein} und {detail:auf jeder Seite gleich aussehen}.",besser:"b",
          ea:pmSeite({schlicht:true,titel:"Menü",text:"Menü Menü Menü"}),eb:pmSeite({farbe:"#2f6fd6",emoji:"🧭",titel:"Meine Website",menue:["Start","Fotos","Kontakt"],text:"Auf jeder Seite das gleiche Menü."}),
          warum:[["🧱","welche Links"],["🎨","Farbe"],["🔁","auf jeder Seite"]],lehre:"Auch kurze Wünsche brauchen Details: welche Links, welche Farbe, wo."},
        {a:"{ziel:Mach eine Website} {thema:über unsere Klassenfahrt nach Hamburg} {wer:für unsere Eltern}, {aufbau:mit einer Seite für jeden Tag} und {detail:einem Foto pro Tag}.",b:"Mach eine richtig coole, mega schöne Website über unsere Klassenfahrt, die allen gefällt, bitte!!!",besser:"a",
          ea:pmSeite({farbe:"#19b48f",emoji:"🚢",titel:"Klassenfahrt Hamburg",menue:["Montag","Dienstag","Mittwoch"],bild:"⚓ 🐟 🎡",text:"Liebe Eltern, so war unsere Woche:",liste:["Mo: Hafenrundfahrt","Di: Miniatur Wunderland"]}),eb:pmSeite({farbe:"#9a98b0",emoji:"✨",titel:"Klassenfahrt",text:"Es war cool. Alles war schön."}),
          warum:[["📌","Ort"],["👥","für wen"],["🧱","Aufbau"]],lehre:"Knifflig: Beide sind lang. Aber „cool“ und „schön“ sagen der KI nichts. Fakten schon."}],
      verbessern:{start:"Mach eine Website über Haustiere",bausteine:[["mit 3 Seiten: Hunde, Katzen und Hasen","🧱","aufbau",true],["und oben einem Menü zu allen Seiten","🧭","detail",true],["in warmen Orange-Tönen","🎨","farbe",true],["für Kinder aus der 5. Klasse","👥","wer",true],["aber schnell!!!","⚡","",false,"Ausrufezeichen und Druck machen das Ergebnis nicht besser."],["bitte bitte","🙏","",false,"Höflich ist nett, sagt der KI aber nicht, was sie bauen soll."]],
        ergebnis:(s,x)=>s===0?pmSeite({schlicht:true,titel:"Haustiere",text:"Haustiere sind toll."}):pmSeite({farbe:s>=2?"#f2643b":"#9a98b0",emoji:"🐾",titel:"Haustiere",menue:s>=2?["Hunde","Katzen","Hasen"]:[],bild:s>=3?"🐶 🐱 🐰":"",text:s>=2?"Für Kinder erklärt:":"Hier geht es um Haustiere.",liste:s>=3?["Hunde brauchen Auslauf","Katzen schlafen viel","Hasen mögen Gesellschaft"]:[],link:s>=3?"Zu den Katzen":""})},
      merke:"Je genauer der Prompt, desto besser das Ergebnis: Sag der KI <b>was</b>, <b>wie viele Seiten</b>, <b>welche Links</b> und <b>wie es aussehen</b> soll."}),
    labor({sauber:sauber17,titel:"Die dritte Seite",punkte:20,files:START,offen:"fotos.html",ansicht:"fotos.html",neueDatei:true,
      /* Seit 09.12.2026 (Talib: leichter machen): fotos.html liegt schon da, die Kinder füllen nur Lücken */
      luecke:F=>{if(F["fotos.html"]==null&&Object.keys(F).length<3)F["fotos.html"]=seite("Fotos",'    <p><a href="index.html">Start</a> | <a href="hobbys.html">Hobbys</a> | <a href="fotos.html">Fotos</a></p>\n    <h1></h1>\n');
        ["index.html","hobbys.html"].forEach(d=>{if(F[d]==null||lbLink(F,d,"fotos.html"))return;const z=F[d].split("\n"),k=menueDa(F,d)?z.findIndex(x=>/<p>.*<a\b.*<\/a>\s*<\/p>/i.test(x)):-1;
          if(k>=0)z[k]=z[k].replace(/<\/p>\s*$/i,' | <a href="">Fotos</a></p>');else{const bb=z.findIndex(x=>/<body>/i.test(x));if(bb<0)return;z.splice(bb+1,0,'    <p><a href="index.html">Start</a> | <a href="hobbys.html">Hobbys</a> | <a href="">Fotos</a></p>')}F[d]=z.join("\n")})},
      zeileF:F=>lbLueckeZeile(F,"fotos.html"),
      auftrag:"Aus zwei Seiten werden drei: Die neue Datei fotos.html liegt schon da. Jetzt kommt sie ins Menü.",
      schritte:[["Tipp in die gelbe Zeile zwischen `<h1>` und `</h1>` eine Überschrift, z. B. `Meine Fotos`",F=>{const n=Object.keys(F).filter(x=>x!=="index.html"&&x!=="hobbys.html")[0];if(!n)return false;const h=lbDoc(F[n]).querySelector("h1");return!!h&&!!h.textContent.trim()&&!/Hallo, ich bin/.test(h.textContent)}],
        ["Jetzt in index.html: Tipp in die gelbe Lücke `\"\"` im Menü: `fotos.html`",F=>lbLink(F,"index.html","fotos.html"),"index.html"],
        ["Jetzt in hobbys.html: dieselbe Lücke, wieder `fotos.html`",F=>lbLink(F,"hobbys.html","fotos.html"),"hobbys.html"]],
      tipp:"In index.html und hobbys.html steht im Menü schon <code>&lt;a href=\"\"&gt;Fotos&lt;/a&gt;</code>. Zwischen die Anführungszeichen kommt <code>fotos.html</code>.",
      merke:"Eine neue Seite ist eine neue Datei. Damit man hinkommt, braucht <b>jede</b> Seite im Menü einen Link darauf. Dateinamen: klein, ohne Leerzeichen, mit <b>.html</b> am Ende.",
      pruef:F=>alleVerlinkt(F)&&Object.keys(F).filter(x=>x!=="index.html"&&x!=="hobbys.html").every(n=>{const h=lbDoc(F[n]).querySelector("h1");return!!h&&!!h.textContent.trim()&&!/Hallo, ich bin/.test(h.textContent)}),
      gut:"Drei Seiten, ein Menü: Das ist eine echte kleine Website.",
      loesung:F=>{if(Object.keys(F).length<3)F["fotos.html"]=seite("Fotos","    <h1>Meine Fotos</h1>\n");Object.keys(F).forEach(d=>{F[d]=F[d].replace('href=""','href="fotos.html"').replace(/<h1><\/h1>/,"<h1>Meine Fotos</h1>")});
        const n=Object.keys(F);if(!alleVerlinkt(F)){const m="<p>"+n.map(z=>`<a href="${z}">${z.replace(".html","")}</a>`).join(" | ")+"</p>";n.forEach(d=>F[d]=F[d].replace("<body>","<body>\n    "+m))}}}),
    webSurfer({titel:"Menü-Profi",punkte:10,seiten:NEWS,auftrag:"Die Schülerzeitung hat oben ein Menü. Nutz es!",
      missionen:[{ziel:"witze.html",max:1},{ziel:"musik.html",max:1},{kaputt:true}],
      merke:"Mit einem Menü kommst du von <b>jeder</b> Seite mit einem Klick überall hin. Aber nur, wenn jeder Link stimmt!"}),
    labor({sauber:sauber17,titel:"Mach es kaputt",punkte:10,auch:/hobbys\.html/,luecke:F=>{/* Teile davor übersprungen: ohne Link gibt es nichts kaputt zu machen */if(F["index.html"]&&!lbLink(F,"index.html","hobbys.html"))F["index.html"]=F["index.html"].replace(/<body>[^\n]*\n/,m=>m+"    "+MENUE+"\n")},files:START,offen:"index.html",ansicht:"index.html",
      zeileF:F=>{const z=(F["index.html"]||"").split("\n"),k=z.findIndex(x=>/href\s*=\s*"hobbys?\.html"/.test(x));return k>=0?k+1:null},
      auftrag:"Profis testen, was passiert, wenn etwas schiefgeht.",
      schritte:[["In der gelben Zeile: Lösch bei `hobbys.html` das s – also `hobby.html`",F=>/href\s*=\s*"hobby\.html"/.test(F["index.html"]||"")],["Klick im Browser auf den kaputten Link",(F,s)=>s.geklickt.includes("hobby.html")]],
      pruef:()=>true,frage:{q:"Was zeigt der Browser, wenn der Dateiname falsch ist?",a:["Die Seite wird leer, bleibt aber da","Eine Fehlerseite: „nicht gefunden“","Er findet die Datei trotzdem"],r:1,
        danach:"Genau: Der Browser sucht die Datei und findet sie nicht. Mach den Fehler jetzt wieder rückgängig."},
      ok:"Klick den kaputten Link an!"}),
    bugJagd({titel:"Bug-Jagd",punkte:15,auftrag:"Im Menü stecken drei Bugs. Klick genau auf die falsche Stelle!",ordner:["index.html","hobbys.html","fotos.html"],
      code:['<a href="index.html">Start[[</p>|</a>|Ein Link endet immer mit </a>.]]','<a href=[["hobby.html"|"hobbys.html"|Die Datei heißt hobbys.html – mit s.]]>Hobbys</a>','<a href=[[fotos.html"|"fotos.html"|Vor fotos.html fehlt ein Anführungszeichen.]]>Fotos</a>']}),
    labor({sauber:sauber17,titel:"Profi: Ein Link ins Internet",punkte:15,files:START,offen:"index.html",ansicht:"index.html",
      luecke:F=>lueckeRein(F,"index.html",'    <p><a href="">Wikipedia</a></p>',F=>[...lbDoc(F["index.html"]).querySelectorAll("a")].some(a=>/^https:\/\/(www\.)?wikipedia\.de\/?$/i.test((a.getAttribute("href")||"").trim())&&a.textContent.trim())),zeileF:F=>lueckeZeile(F,"index.html"),
      auftrag:"Links können auch zu fremden Websites führen. Dann brauchst du die ganze Adresse.",
      schritte:[["Tipp in die Lücke `\"\"` die ganze Adresse: `https://www.wikipedia.de`",F=>[...lbDoc(F["index.html"]).querySelectorAll("a")].some(a=>/^https:\/\/(www\.)?wikipedia\.de\/?$/i.test((a.getAttribute("href")||"").trim())&&a.textContent.trim())],["Klick ihn im Browser an",(F,s)=>s.geklickt.some(h=>/^https?:/i.test(h))]],
      tipp:"Bei fremden Seiten gehört <code>https://</code> mit ins <code>href</code>: <code>&lt;a href=\"https://www.wikipedia.de\"&gt;Wikipedia&lt;/a&gt;</code>",
      merke:"Eigene Datei: nur der Name (<code>hobbys.html</code>). Fremde Website: die ganze Adresse mit <code>https://</code>.",
      pruef:F=>[...lbDoc(F["index.html"]).querySelectorAll("a")].some(a=>/^https:\/\/(www\.)?wikipedia\.de\/?$/i.test((a.getAttribute("href")||"").trim())&&a.textContent.trim()),
      klick:h=>/^https?:/i.test(h),ok:"Der Link ist da. Klick ihn an!",gut:"Super! Dieser Link führt raus ins Internet.",
      loesung:F=>{F["index.html"]=F["index.html"].replace("</body>",'  <p><a href="https://www.wikipedia.de">Wikipedia</a></p>\n  </body>')}}),
    blitz({titel:"Blitzrunde",punkte:10,auftrag:"Acht schnelle Fragen. Wie viele schaffst du ohne Fehler?",fragen:[
      ["Wie heißt die Startseite einer Website?",["start.html","index.html","home.txt"],1],
      ["Was steht im <code>href</code> bei einer eigenen Datei?",["nur der Dateiname","https:// und der Name","der Linktext"],0],
      ["Was steht im <code>href</code> bei einer fremden Seite?",["nur ein Wort","die ganze Adresse mit https://","gar nichts"],1],
      ["Wo muss die zweite Datei liegen?",["im selben Ordner","auf dem Desktop","egal wo"],0],
      ["Was passiert bei einem falschen Dateinamen?",["Die Seite lädt trotzdem","Fehler 404: nicht gefunden","Der PC stürzt ab"],1],
      ["Wie kommt man von Seite zu Seite?",["mit F5","über ein Menü aus Links","mit Strg + U"],1],
      ["Welcher Dateiname ist gut?",["Meine Fotos.html","meine-fotos.html","fotos"],1],
      ["Was sieht man im Browser von <code>&lt;a href=\"team.html\"&gt;Unser Team&lt;/a&gt;</code>?",["Unser Team","team.html","href"],0]]}),

    /* ===== Profi-Zone: für alle, die schneller sind ===== */
    labor({sauber:sauber17,titel:"Profi: Neuer Tab",punkte:15,files:START,offen:"index.html",ansicht:"index.html",
      luecke:F=>{if(extern(F,true))return;let h=F["index.html"]||"";if(/<a href="(https?:[^"]+)"(?! target)/.test(h))h=h.replace(/<a href="(https?:[^"]+)"(?! target)/,'<a href="$1" target=""');
        else h=h.replace("</body>",'  <p><a href="https://www.wikipedia.de" target="">Wikipedia</a></p>\n  </body>');F["index.html"]=h},zeileF:F=>leerZeile(F,"index.html"),
      auftrag:"Fremde Websites öffnet man in einem neuen Tab. Dann bleibt deine Seite offen.",
      schritte:[["Tipp in die Lücke hinter `target=` genau: `_blank`",F=>extern(F,true)]],
      tipp:'So sieht es aus: <code>&lt;a href="https://www.wikipedia.de" target="_blank"&gt;Wikipedia&lt;/a&gt;</code>',
      merke:"<code>target=\"_blank\"</code> öffnet den Link in einem neuen Tab. Gut für fremde Seiten, schlecht für dein eigenes Menü.",
      pruef:F=>extern(F,true),gut:"Profi! Jetzt bleibt deine Seite offen, wenn jemand rausklickt.",
      loesung:F=>{if(extern(F,false))F["index.html"]=F["index.html"].replace(/<a href="(https?:[^"]+)"/,'<a href="$1" target="_blank"');if(!extern(F,true))F["index.html"]=F["index.html"].replace("</body>",'  <p><a href="https://www.wikipedia.de" target="_blank">Wikipedia</a></p>\n  </body>')}}),
    webSurfer({titel:"Profi: Link-Labyrinth",punkte:15,seiten:LABY,auftrag:"Finde den kürzesten Weg. Zu viele Klicks kosten Punkte!",
      missionen:[{ziel:"schatz.html",max:3},{ziel:"turm.html",max:2},{ziel:"verlies.html",max:2},{kaputt:true}],
      merke:"Große Websites sind wie ein Labyrinth. Ein gutes Menü sorgt dafür, dass man nie lange suchen muss."}),
    labor({titel:"Profi: Sprung nach oben",punkte:20,files:START,offen:"hobbys.html",ansicht:"hobbys.html",
      /* 09.12.2026 abends (Talib: „zu viel los“): Datei aufgeräumt, je Schritt genau eine gelbe Lücke, Marke wandert selbst weiter */
      sauber:F=>{sauberSpaet(F);let h=F["hobbys.html"];if(h==null||sprung(h))return;if(!/<h1\b[^>]*\bid=/.test(h))h=h.replace(/<h1>/,'<h1 id="">');
        if(!/Nach oben/.test(h))h=h.replace(/\n\s*<\/body>/,'\n    <p><a href="">Nach oben</a></p>\n  </body>');F["hobbys.html"]=h},
      zeileF:F=>lbLueckeZeile(F,"hobbys.html"),
      auftrag:"Ein Link kann auch nach oben springen – auf derselben Seite.",
      schritte:[["Die Überschrift bekommt einen Namen. Tipp in die gelbe Lücke: `oben`",F=>mitId(F["hobbys.html"]),"hobbys.html"],["Jetzt unten der Link. Tipp in die gelbe Lücke: `#oben`",F=>sprung(F["hobbys.html"]),"hobbys.html"]],
      tipp:'Oben: <code>&lt;h1 id="oben"&gt;</code>. Unten: <code>&lt;a href="#oben"&gt;</code>. Das # heißt: Such die Marke auf dieser Seite.',
      merke:"<code>id=\"oben\"</code> ist ein Name für eine Stelle. <code>href=\"#oben\"</code> springt genau dorthin.",
      pruef:F=>sprung(F["hobbys.html"]),
      gut:"Sprungmarke gesetzt! So funktionieren die Inhaltsverzeichnisse bei Wikipedia.",
      loesung:F=>{let h=F["hobbys.html"];h=h.replace(/<h1 id="">/,'<h1 id="oben">').replace(/<a href="">Nach oben/,'<a href="#oben">Nach oben');if(!mitId(h))h=h.replace(/<h1>/,'<h1 id="oben">');if(!sprung(h))h=h.replace("</body>",'  <p><a href="#oben">Nach oben</a></p>\n  </body>');F["hobbys.html"]=h}}),
    codeInvasion({titel:"Profi: Mutterschiff",punkte:15,auftrag:"Die schwerste Welle: ganze Links. Tipp genau!",
      wellen:[{s:"PROFI-WELLE!",sub:"Lange Wörter!",woerter:['href="index.html"','href="#oben"','target="_blank"',"https://","</a>",'id="oben"'],n:7},
        {s:"LETZTE WELLE!",sub:"Ganze Links!",woerter:['<a href="fotos.html">','<a href="#oben">','<h1 id="oben">','<a href="team.html">'],n:5}],
      boss:'<a href="https://www.wikipedia.de" target="_blank">Wiki</a>',
      merke:"Profis tippen Code blind. Je öfter du die Sonderzeichen tippst, desto schneller wirst du."}),
    labor({titel:"Profi-Projekt: Deine Website",punkte:30,files:START,offen:"kontakt.html",ansicht:"kontakt.html",
      /* 09.12.2026 abends (Talib: zu hart): festes Thema, Seite 4 „Kontakt“ liegt fertig da, Schritt für Schritt je eine Lücke, Tab wechselt selbst */
      sauber:F=>{sauberSpaet(F);
        if(F["fotos.html"]==null)F["fotos.html"]=seite("Fotos",'    <p><a href="index.html">Start</a> | <a href="hobbys.html">Hobbys</a> | <a href="fotos.html">Fotos</a></p>\n    <h1>Meine Fotos</h1>\n    <p>Hier kommen bald Fotos hin.</p>\n');
        if(F["kontakt.html"]==null)F["kontakt.html"]=seite("Kontakt",MENUE4.replace('href="">Kontakt','href="kontakt.html">Kontakt')+'\n    <h1></h1>\n    <p>Du findest mich in der Klasse 7.</p>\n    <p><a href="https://www.wikipedia.de" target="">Wikipedia</a></p>\n');
        ["index.html","hobbys.html","fotos.html"].forEach(d=>{if(F[d]==null||/>Kontakt<\/a>/.test(F[d]))return;const z=F[d].split("\n").filter(x=>!MZ(x)),b=z.findIndex(x=>/<body>/i.test(x));if(b<0)return;z.splice(b+1,0,MENUE4);F[d]=z.join("\n")})},
      zeileF:F=>lbLueckeZeile(F,"kontakt.html"),
      auftrag:"Deine Website bekommt Seite 4: Kontakt. Verbinde sie mit allen Seiten.",
      schritte:[["Die neue Seite kontakt.html ist da. Tipp in die gelbe Lücke: `Kontakt`",F=>{const h=lbDoc(F["kontakt.html"]||"").querySelector("h1");return!!h&&h.textContent.trim().length>1},"kontakt.html"],
        ["In index.html fehlt Kontakt im Menü. Tipp in die gelbe Lücke: `kontakt.html`",F=>lbLink(F,"index.html","kontakt.html"),"index.html"],
        ["Jetzt in hobbys.html: wieder `kontakt.html`",F=>lbLink(F,"hobbys.html","kontakt.html"),"hobbys.html"],
        ["Und in fotos.html: wieder `kontakt.html`",F=>lbLink(F,"fotos.html","kontakt.html"),"fotos.html"],
        ["Zurück in kontakt.html: Der Wikipedia-Link soll in einem neuen Tab aufgehen. Tipp in die Lücke: `_blank`",F=>extern(F,true),"kontakt.html"],
        ["Fertig! Klick dich rechts im Browser durchs Menü: Start, Hobbys, Fotos, Kontakt",(F,s)=>new Set(s.geklickt).size>=3]],
      tipp:"Zwischen die Anführungszeichen kommt immer der Dateiname: <code>kontakt.html</code>. Beim Wikipedia-Link: <code>target=\"_blank\"</code>.",
      merke:"Eine gute Website: jede Seite mit Überschrift, und ein Menü, das auf jeder Seite gleich ist.",
      pruef:F=>P4.every(d=>F[d]!=null&&P4.every(z=>z===d||lbLink(F,d,z)))&&!!lbDoc(F["kontakt.html"]).querySelector("h1")?.textContent.trim()&&extern(F,true),
      gut:"Vier Seiten, ein Menü, ein Link ins Internet: Das ist eine echte Website. In Stunde 18 machst du sie fit fürs Handy.",
      loesung:F=>{Object.keys(F).forEach(d=>{F[d]=F[d].replace(/<a href="">Kontakt<\/a>/g,'<a href="kontakt.html">Kontakt</a>')});if(F["kontakt.html"])F["kontakt.html"]=F["kontakt.html"].replace("<h1></h1>","<h1>Kontakt</h1>").replace('target=""','target="_blank"')}}),
  ]});
}
