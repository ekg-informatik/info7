/* WP7 Stunde 22 · Wiederholung vor der Klassenarbeit 2 (Blatt 22 als Code-Labor, gleiche Aufgabenarten wie die Arbeit) */
{
const GERUEST=`<!DOCTYPE html>
<____>
  <____>
    <title>Meine Seite</title>
  </____>
  <____>
    <h1>Hallo</h1>
  </____>
</____>`;
const LEERSEITE=`<!DOCTYPE html>
<html>
  <head>
    <title>Übung</title>
  </head>
  <body>

  </body>
</html>`;
station({id:"wdh",nr:22,ico:"🔁",titel:"Wiederholung",kapitel:"wdh",
  kurz:"Alles für die Klassenarbeit: Tags, Grundgerüst, Fehler finden, HTML oder CSS, Liste und Link schreiben",
  klp:"Informatiksysteme: HTML-Grundstruktur und Tags sicher anwenden; Inhalt und Gestaltung unterscheiden",
  schritte:[
    blitz({titel:"Wofür ist der Tag?",punkte:10,auftrag:"In der Arbeit musst du Tags erklären. Wie schnell weißt du es?",fragen:[
      ["Wofür ist <code>&lt;p&gt;</code>?",["ein Absatz","ein Bild","ein Link"],0],
      ["Wofür ist <code>&lt;li&gt;</code>?",["eine Überschrift","ein Listeneintrag","ein Link"],1],
      ["Wofür ist <code>&lt;a&gt;</code>?",["ein Absatz","ein Bild","ein Link"],2],
      ["Wofür ist <code>&lt;img&gt;</code>?",["ein Bild","eine Liste","der Titel"],0],
      ["Wofür ist <code>&lt;title&gt;</code>?",["die größte Überschrift","der Name oben im Browser-Tab","ein Absatz"],1],
      ["Wofür ist <code>&lt;h2&gt;</code>?",["eine kleinere Überschrift","ein Link","eine Liste mit Zahlen"],0],
      ["Wofür ist <code>&lt;ol&gt;</code>?",["eine Liste mit Punkten","ein Bild","eine Liste mit Zahlen"],2],
      ["Wofür ist <code>&lt;style&gt;</code>?",["das Aussehen (CSS)","ein Absatz","der Titel"],0]]}),
    labor({titel:"Das Grundgerüst",punkte:15,files:{"geruest.html":GERUEST},offen:"geruest.html",ansicht:"geruest.html",
      auftrag:"Im Grundgerüst fehlen sechs Tags. Ersetze jedes ____ durch den richtigen Tag.",
      tipp:"Von außen nach innen: <code>html</code>, dann <code>head</code> (mit title), dann <code>body</code>. Jeder Tag wird wieder geschlossen.",
      merke:"Grundgerüst: html → head (title) → body (alles, was man sieht).",
      pruef:F=>{const h=F["geruest.html"].replace(/\s+/g," ");return!h.includes("____")&&/<html> <head> <title>Meine Seite<\/title> <\/head> <body> <h1>Hallo<\/h1> <\/body> <\/html>/i.test(h)},
      teil:F=>{const n=(F["geruest.html"].match(/____/g)||[]).length;return n?`Noch ${n} Lücken.`:"Prüf die Reihenfolge: html, head, /head, body, /body, /html."},
      gut:"Grundgerüst komplett.",
      loesung:F=>{const t=["html","head","head","body","body","html"];let k=0;F["geruest.html"]=F["geruest.html"].replace(/____/g,()=>t[k++])}}),
    bugJagd({titel:"Fehlersuche",punkte:15,auftrag:"Fünf Fehler – wie in der Arbeit. Klick sie an!",
      zeilen:[
        [["<h2>Meine Hobbys</h3>","<h2>Meine Hobbys</h2>","h2 auf, also h2 zu."]],
        [["<p>Ich spiele gern Basketball.<p>","<p>Ich spiele gern Basketball.</p>","Der schließende Tag braucht einen Schrägstrich: </p>."]],
        [["<ul>"]],[["  "],["<li>Training</li>"]],[["  "],["<li>Spiele</li>"]],
        [["</ol>","</ul>","Die Liste fängt mit <ul> an – also </ul>."]],
        [["<img scr=\"ball.png\">","<img src=\"ball.png\" alt=\"Ball\">","Es heißt src – und ein alt-Text gehört dazu."]],
        [["<a href=https://wikipedia.de\">","<a href=\"https://wikipedia.de\">","Vor https fehlt das Anführungszeichen."],["Mehr dazu"],["</a>"]]]}),
    blitz({titel:"HTML oder CSS?",punkte:10,auftrag:"Was macht man mit HTML (was auf der Seite ist), was mit CSS (wie es aussieht)?",fragen:[
      ["ein Bild einfügen",["HTML","CSS"],0],["den Hintergrund färben",["HTML","CSS"],1],["eine Liste bauen",["HTML","CSS"],0],
      ["die Schriftart bestimmen",["HTML","CSS"],1],["einen Link setzen",["HTML","CSS"],0],["die Textfarbe ändern",["HTML","CSS"],1],
      ["eine Überschrift einbauen",["HTML","CSS"],0],["Text in die Mitte rücken",["HTML","CSS"],1]]}),
    labor({titel:"Eine Liste schreiben",punkte:10,files:{"liste.html":LEERSEITE},offen:"liste.html",ansicht:"liste.html",
      auftrag:"Schreib in den body eine Liste mit Punkten und drei Einträgen deiner Wahl – ganz ohne Vorlage.",
      tipp:"Eine Liste mit Punkten beginnt mit <code>&lt;ul&gt;</code>, jeder Eintrag steht in <code>&lt;li&gt;…&lt;/li&gt;</code>.",
      pruef:F=>{const h=F["liste.html"];return/<ul>[\s\S]*<\/ul>/i.test(h)&&(h.match(/<li>[^<]+<\/li>/gi)||[]).length>=3},
      teil:F=>/<ol/i.test(F["liste.html"])?"Das ist eine Liste mit Zahlen. Gefragt ist eine mit Punkten.":(F["liste.html"].match(/<li>/gi)||[]).length>0?"Prüf: drei Einträge, jeder mit <code>&lt;li&gt;</code> und <code>&lt;/li&gt;</code>, außen <code>&lt;ul&gt;</code>…<code>&lt;/ul&gt;</code>.":"",
      gut:"Genau so steht es in der Arbeit richtig.",
      loesung:F=>{F["liste.html"]=F["liste.html"].replace("<body>\n","<body>\n    <ul>\n      <li>Pizza</li>\n      <li>Döner</li>\n      <li>Sushi</li>\n    </ul>\n")}}),
    labor({titel:"Einen Link schreiben",punkte:10,files:{"liste.html":LEERSEITE},offen:"liste.html",ansicht:"liste.html",
      auftrag:"Schreib einen Link zur Seite https://www.ekgho.de. Auf der Seite soll „Unsere Schule“ stehen.",
      tipp:"<code>&lt;a href=\"Adresse\"&gt;Text&lt;/a&gt;</code>",
      pruef:F=>[...lbDoc(F["liste.html"]).querySelectorAll("a")].some(a=>/^https:\/\/(www\.)?ekgho\.de\/?$/.test((a.getAttribute("href")||"").trim())&&a.textContent.trim()==="Unsere Schule"),
      teil:F=>/<a/i.test(F["liste.html"])?"Prüf genau: Adresse im href, „Unsere Schule“ zwischen den Tags.":"",
      gut:"Perfekt.",
      loesung:F=>{F["liste.html"]=F["liste.html"].replace("</body>",'  <a href="https://www.ekgho.de">Unsere Schule</a>\n  </body>')}}),
    blitz({titel:"Große Blitzrunde",punkte:10,auftrag:"Zum Schluss: zehn Fragen quer durch alles.",fragen:[
      ["Welche Endung hat eine Webseite?",[".txt",".html",".png"],1],
      ["Welche Taste lädt eine Seite neu?",["F5","F12","Strg + U"],0],
      ["Was zeigt <code>Strg + U</code>?",["den Quelltext","ein neues Fenster","die Lautstärke"],0],
      ["Was macht der Browser mit deinen Zeilenumbrüchen?",["er zeigt sie","er ignoriert sie","er macht Absätze"],1],
      ["Wie viele Überschriften-Größen gibt es?",["3","6","10"],1],
      ["Was steht in <code>src</code>?",["der Dateiname des Bildes","der alt-Text","die Breite"],0],
      ["Wo steht der <code>style</code>-Bereich?",["im body","im head","im title"],1],
      ["Was steht am Ende jeder CSS-Zeile?",["ein Punkt","ein Semikolon ;","ein Komma"],1],
      ["Was ist ein Tag?",["ein Befehl in spitzen Klammern","ein Wochentag","eine Datei"],0],
      ["Ändert F12 die echte Webseite?",["ja, für alle","nein, nur bei mir","nur am Wochenende"],1]]}),
  ]});
}
