/* WP7 Stunde 17 · Zwei Seiten verbinden (Blatt 17 als Code-Labor) */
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
const MENUE='<p><a href="index.html">Start</a> | <a href="hobbys.html">Hobbys</a></p>';
const alleVerlinkt=F=>{const n=Object.keys(F);return n.length>=3&&n.every(d=>n.every(z=>lbLink(F,d,z)))};
station({
  id:"seiten",nr:17,ico:"🔗",titel:"Zwei Seiten verbinden",kapitel:"web",
  kurz:"Aus einer Seite wird eine Website: Links zwischen eigenen Dateien und ein Menü",
  klp:"Informatiksysteme: Dokumente mit Hyperlinks strukturieren; relative und absolute Verweise unterscheiden",
  schritte:[
    labor({titel:"Bau den Weg hin",punkte:10,files:START,offen:"index.html",ansicht:"index.html",
      auftrag:"Schreib in index.html einen Link zu hobbys.html. Dann klick ihn rechts im Browser an.",
      tipp:"So sieht ein Link zu einer eigenen Datei aus: <code>&lt;a href=\"hobbys.html\"&gt;Zu meinen Hobbys&lt;/a&gt;</code>",
      merke:"Bei einer Datei im selben Ordner reicht der Dateiname im <b>href</b>.",
      pruef:F=>lbLink(F,"index.html","hobbys.html"),klick:"hobbys.html",ok:"Dein Link ist da. Jetzt klick ihn im Browser an!",
      loesung:F=>{F["index.html"]=F["index.html"].replace("</body>",'  <p><a href="hobbys.html">Zu meinen Hobbys</a></p>\n  </body>')}}),
    labor({titel:"Bau den Weg zurück",punkte:10,files:START,offen:"hobbys.html",ansicht:"hobbys.html",
      auftrag:"Auf der Hobby-Seite kommst du nicht mehr weg. Schreib in hobbys.html selbst einen Link zurück zu index.html.",
      tipp:"Schau dir deinen ersten Link an. Was muss jetzt im <code>href</code> stehen?",
      pruef:F=>lbLink(F,"hobbys.html","index.html"),klick:"index.html",ok:"Klick deinen Link zurück im Browser an!",
      loesung:F=>{F["hobbys.html"]=F["hobbys.html"].replace("<h1>",'<p><a href="index.html">Zurück</a></p>\n    <h1>')}}),
    labor({titel:"Ein Menü für beide Seiten",punkte:10,files:START,offen:"index.html",ansicht:"index.html",
      auftrag:"Echte Websites haben oben ein Menü. Schreib ganz oben in den body von BEIDEN Dateien einen Link zu index.html und einen zu hobbys.html.",
      tipp:`So ein Menü: <code>${lbEsc(MENUE)}</code>. Kopieren mit Strg + C, einfügen mit Strg + V.`,
      pruef:F=>["index.html","hobbys.html"].every(d=>lbLink(F,d,"index.html")&&lbLink(F,d,"hobbys.html")),
      teil:F=>{const f=["index.html","hobbys.html"].filter(d=>!(lbLink(F,d,"index.html")&&lbLink(F,d,"hobbys.html")));return f.length===1?`In <code>${f[0]}</code> fehlt noch das Menü.`:""},
      tour:"hobbys.html>index.html",ok:"Klick dich einmal durch: erst Hobbys, dann wieder Start.",
      loesung:F=>{["index.html","hobbys.html"].forEach(d=>{if(!(lbLink(F,d,"index.html")&&lbLink(F,d,"hobbys.html")))F[d]=F[d].replace("<body>","<body>\n    "+MENUE)})}}),
    labor({titel:"Die dritte Seite",punkte:15,files:START,offen:"index.html",ansicht:"index.html",neueDatei:true,
      auftrag:"Klick oben auf ＋ und leg eine dritte Seite an, zum Beispiel fotos.html. Dann muss das Menü in allen drei Dateien zu allen drei Seiten führen.",
      tipp:"Neue Seite: ＋ und ein Name mit <code>.html</code>. Dann in jeder Datei ins Menü: <code> | &lt;a href=\"fotos.html\"&gt;Fotos&lt;/a&gt;</code>",
      merke:"Dateinamen: klein, ohne Leerzeichen, mit <b>.html</b> am Ende.",
      pruef:alleVerlinkt,
      teil:F=>{const n=Object.keys(F);if(n.length<3)return"";const f=n.filter(d=>!n.every(z=>lbLink(F,d,z)));return f.length?`Noch nicht überall: Menü in <code>${f.join("</code>, <code>")}</code>.`:""},
      gut:"Drei Seiten, ein Menü: Das ist eine echte kleine Website.",
      loesung:F=>{if(Object.keys(F).length<3)F["fotos.html"]=seite("Fotos","    <h1>Fotos</h1>\n");const n=Object.keys(F),m="<p>"+n.map(z=>`<a href="${z}">${z.replace(".html","")}</a>`).join(" | ")+"</p>";n.forEach(d=>F[d]=F[d].replace("<body>","<body>\n    "+m))}}),
    labor({titel:"Mach es kaputt",punkte:10,files:START,offen:"index.html",ansicht:"index.html",
      auftrag:"Ändere in index.html in einem Link hobbys.html in hobby.html. Klick ihn dann an. Was passiert?",
      tipp:"Lösch im <code>href</code> das <b>s</b> von hobbys. Dann im Browser draufklicken.",
      pruef:()=>true,frage:{q:"Was zeigt der Browser, wenn der Dateiname falsch ist?",a:["Die Seite wird leer, aber bleibt da","Eine Fehlerseite: „nicht gefunden“","Er findet die Datei trotzdem"],r:1,
        danach:"Genau: Der Browser sucht die Datei und findet sie nicht. Mach den Fehler jetzt wieder rückgängig."},
      ok:"Klick den kaputten Link an!"}),
    bugJagd({titel:"Bug-Jagd",punkte:15,auftrag:"In diesem Menü stecken drei Fehler. Klick sie an!",ordner:["index.html","hobbys.html","fotos.html"],
      zeilen:[[["<p>"]],
        [["  "],['<a href="index.html">'],["Start"],["</a>"],[" |"]],
        [["  "],['<a href="hobby.html">','<a href="hobbys.html">',"Die Datei heißt hobbys.html – mit s."],["Hobbys"],["</a>"],[" |"]],
        [["  "],['<a href=fotos.html">','<a href="fotos.html">',"Vor fotos.html fehlt ein Anführungszeichen."],["Fotos"],["</a>"]],
        [["</a>","</p>","Das Menü fängt mit <p> an – also endet es mit </p>."]]]}),
    blitz({titel:"Blitzrunde",punkte:10,auftrag:"Acht schnelle Fragen. Wie viele schaffst du ohne Fehler?",fragen:[
      ["Wie heißt die Startseite einer Website?",["start.html","index.html","home.txt"],1],
      ["Was steht im <code>href</code> bei einer eigenen Datei?",["nur der Dateiname","https:// und der Name","der Linktext"],0],
      ["Was steht im <code>href</code> bei einer fremden Seite?",["nur ein Wort","die ganze Adresse mit https://","gar nichts"],1],
      ["Wo muss die zweite Datei liegen?",["im selben Ordner","auf dem Desktop","egal wo"],0],
      ["Was passiert bei einem falschen Dateinamen?",["Die Seite lädt trotzdem","Fehler: nicht gefunden","Der PC stürzt ab"],1],
      ["Wie kommt man von Seite zu Seite?",["mit F5","über ein Menü aus Links","mit Strg + U"],1],
      ["Welcher Dateiname ist gut?",["Meine Fotos.html","meine-fotos.html","fotos"],1],
      ["<code>&lt;a href=\"https://wikipedia.de\"&gt;</code> führt …",["ins Internet","zu einer Datei im Ordner","nirgendwohin"],0]]}),
  ]});
}
