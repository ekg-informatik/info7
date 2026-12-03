/* WP7 Stunde 18 · Deine Seite auf dem Handy (Blatt 18 als Code-Labor: Handy-Ansicht statt Hochladen auf das iPad) */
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
  "index.html":seite("Meine Seite",`    <p><a href="index.html">Start</a> | <a href="hobbys.html">Hobbys</a></p>
    <h1>Hallo, ich bin ${agentTier()}</h1>
    <p>Hier geht es um mich. Ich mag Musik, Sport und gute Serien.</p>
`),
  "hobbys.html":seite("Hobbys",`    <p><a href="index.html">Start</a> | <a href="hobbys.html">Hobbys</a></p>
    <h1>Meine Hobbys</h1>
    <ul>
      <li>Skaten</li>
      <li>Zocken</li>
      <li>Basketball</li>
    </ul>
`)});
const VP='<meta name="viewport" content="width=device-width">';
const vp=h=>[...lbDoc(h).querySelectorAll('meta[name="viewport"]')].some(m=>/width\s*=\s*device-width/i.test(m.getAttribute("content")||""));
const bild=h=>[...lbDoc(h).querySelectorAll("img")].find(i=>(i.getAttribute("src")||"").trim()==="bild.png");
const css=h=>[...lbDoc(h).querySelectorAll("style")].map(x=>x.textContent).join("\n");
station({
  id:"handy",nr:18,ico:"📱",titel:"Deine Seite auf dem Handy",kapitel:"web",
  kurz:"Bilder einbauen und die Seite so bauen, dass sie auch auf Handy und Tablet passt",
  klp:"Informatiksysteme: Darstellung von Webseiten auf verschiedenen Geräten; Bilder mit Alternativtext einbinden",
  schritte:[
    labor({titel:"Ein Bild für deine Seite",punkte:10,files:START,erbe:"seiten",offen:"index.html",ansicht:"index.html",assets:true,
      auftrag:'In deinem Ordner liegt bild.png. Bau es in index.html ein: mit alt-Text und `width="600"`.',
      tipp:'So geht es: <code>&lt;img src="bild.png" alt="Landschaft" width="600"&gt;</code>',
      merke:"In <b>src</b> steht der Dateiname, in <b>alt</b> steht, was man auf dem Bild sieht.",
      pruef:F=>{const i=bild(F["index.html"]);return!!i&&(i.getAttribute("alt")||"").trim().length>0&&(i.getAttribute("width")||"").trim()==="600"},
      teil:F=>{const i=bild(F["index.html"]);if(!i)return"";if(!(i.getAttribute("alt")||"").trim())return"Das Bild ist da. Es fehlt noch der <code>alt</code>-Text.";return'Fast. Gib dem Bild noch <code>width="600"</code>.'},
      gut:"Dein Bild ist da. Am PC sieht alles gut aus …",
      loesung:F=>{F["index.html"]=F["index.html"].replace("</body>",'  <img src="bild.png" alt="Landschaft" width="600">\n  </body>')}}),
    labor({titel:"Der Handy-Test",punkte:10,files:START,erbe:"seiten",offen:"index.html",ansicht:"index.html",geraet:true,assets:true,
      auftrag:"Schalte oben im Browser auf 📱 Handy. Schau dir deine Seite genau an.",
      pruef:(F,x)=>x.geraet==="handy",frageSofort:true,
      frage:{q:"Was ist das Problem auf dem Handy?",a:["Alles ist winzig klein","Die Seite ist verschwunden","Die Farben sind falsch"],r:0,
        danach:"Genau. Das Handy tut so, als wäre es ein breiter PC-Bildschirm, und verkleinert alles."}}),
    labor({titel:"Die Zauber-Zeile",punkte:10,files:START,erbe:"seiten",offen:"index.html",ansicht:"index.html",geraet:true,assets:true,
      auftrag:`Schreib in den head von index.html diese Zeile: \`${VP}\` Schau dann im Handy wieder hin.`,
      tipp:`Kopiere genau: <code>${lbEsc(VP)}</code> – direkt unter den <code>title</code>.`,
      merke:"Die viewport-Zeile sagt dem Handy: Nimm deine echte Breite.",
      pruef:(F,x)=>vp(F["index.html"])&&x.geraet==="handy",
      teil:(F,x)=>vp(F["index.html"])?"Gut! Jetzt schalte auf 📱 Handy.":"",
      gut:"Lesbar! Aber siehst du das Bild? Es ist breiter als das Handy.",
      loesung:F=>{F["index.html"]=F["index.html"].replace("</title>","</title>\n    "+VP)}}),
    labor({titel:"Das Bild passt sich an",punkte:15,files:START,erbe:"seiten",offen:"index.html",ansicht:"index.html",geraet:true,assets:true,handyPruef:true,
      auftrag:'Lösch im img das `width="600"`. Schreib dafür in den head einen style-Bereich mit `img { max-width: 100%; }` – dann passt das Bild auf jedes Gerät.',
      tipp:"So sieht der style-Bereich aus: <code>&lt;style&gt; img { max-width: 100%; } &lt;/style&gt;</code>",
      merke:"Feste Breiten in Pixeln sind auf dem Handy der häufigste Fehler. <b>max-width: 100%</b> passt immer.",
      pruef:(F,x)=>x.geraet==="handy"&&!!x.mass&&x.mass.breit<=x.mass.sicht+2&&/max-width\s*:\s*100%/.test(css(F["index.html"]))&&vp(F["index.html"]),
      teil:(F,x)=>{if(!vp(F["index.html"]))return"Die viewport-Zeile fehlt im head.";if(!/max-width\s*:\s*100%/.test(css(F["index.html"])))return"";if(x.geraet!=="handy")return"Schalte auf 📱 Handy.";return x.mass&&x.mass.breit>x.mass.sicht+2?'Noch zu breit. Steht noch <code>width="600"</code> im img?':""},
      gut:"Perfekt. Jetzt passt die Seite auf jedes Handy.",
      loesung:F=>{let h=F["index.html"].replace(/ width="600"/,"");if(!vp(h))h=h.replace("</title>","</title>\n    "+VP);h=h.replace("</head>","  <style>\n      img { max-width: 100%; }\n    </style>\n  </head>");F["index.html"]=h}}),
    labor({titel:"Alle Seiten handytauglich",punkte:10,files:START,erbe:"seiten",offen:"hobbys.html",ansicht:"hobbys.html",geraet:true,assets:true,
      auftrag:"Deine anderen Seiten sind auf dem Handy noch winzig. Bau die Zauber-Zeile in den head von ALLEN Dateien ein.",
      tipp:`Strg + C bei der Zeile in index.html, dann in jeder Datei Strg + V unter den <code>title</code>.`,
      pruef:F=>Object.values(F).every(vp),
      teil:F=>{const f=Object.keys(F).filter(n=>!vp(F[n]));return f.length&&f.length<Object.keys(F).length?`Noch ohne Zauber-Zeile: <code>${f.join("</code>, <code>")}</code>`:""},
      gut:"Alle Seiten passen jetzt aufs Handy.",
      loesung:F=>Object.keys(F).forEach(n=>{if(!vp(F[n]))F[n]=F[n].replace("</title>","</title>\n    "+VP)})}),
    bugJagd({titel:"Bug-Jagd",punkte:15,auftrag:"Hier stecken vier Fehler. Klick sie an!",ordner:["index.html","bild.png","foto.png","urlaub.png"],
      zeilen:[
        [['<meta name="viewport" content="width=300">','<meta name="viewport" content="width=device-width">',"Das Handy soll seine echte Breite nehmen: device-width."]],
        [['<img src=bild.png" alt="Mein Hund">','<img src="bild.png" alt="Mein Hund">',"Vor bild.png fehlt ein Anführungszeichen."]],
        [['<img scr="foto.png" alt="Mein Foto">','<img src="foto.png" alt="Mein Foto">',"Es heißt src, nicht scr."]],
        [['<img src="urlaub.png">','<img src="urlaub.png" alt="Urlaub am Meer">',"Jedes Bild braucht einen alt-Text."]],
        [['<p>Das ist mein Hund.</p>']]]}),
    blitz({titel:"Blitzrunde",punkte:10,auftrag:"Acht schnelle Fragen. Wie viele schaffst du ohne Fehler?",fragen:[
      ["Welcher Tag baut ein Bild ein?",["<code>&lt;p&gt;</code>","<code>&lt;a&gt;</code>","<code>&lt;img&gt;</code>"],2],
      ["Was steht in <code>alt</code>?",["was man auf dem Bild sieht","die Breite","der Dateiname"],0],
      ["Was siehst du, wenn der Bildname falsch ist?",["ein anderes Bild","nur den alt-Text","eine leere Seite"],1],
      ["Wo steht die viewport-Zeile?",["im body","im head","im img"],1],
      ["Was ist auf dem Handy der häufigste Fehler?",["zu viele Überschriften","Links","feste Breiten in Pixeln"],2],
      ["<code>max-width: 100%</code> heißt …",["höchstens so breit wie der Platz","immer 100 Pixel","doppelt so groß"],0],
      ["Wem hilft der alt-Text?",["blinden Menschen","dem Drucker","der Tastatur"],0],
      ["Auf welchem Gerät läuft keine Webseite?",["Handy","Toaster","Fernseher"],1]]}),
  ]});
}
