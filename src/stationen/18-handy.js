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
const bilderMitAlt=(h,alt)=>[...lbDoc(h||"").querySelectorAll("img")].filter(i=>LB_ASSETS[(i.getAttribute("src")||"").trim()]&&(!alt||(i.getAttribute("alt")||"").trim().length>1)).length;
const css=h=>[...lbDoc(h).querySelectorAll("style")].map(x=>x.textContent).join("\n");
const bildLink=h=>[...lbDoc(h||"").querySelectorAll("a[href] img")].some(i=>LB_ASSETS[(i.getAttribute("src")||"").trim()]&&(i.getAttribute("alt")||"").trim().length>1);
const mitUnterschrift=h=>[...lbDoc(h||"").querySelectorAll("figure")].some(f=>f.querySelector("img")&&(f.querySelector("figcaption")?.textContent||"").trim().length>1);
const SB="steckbrief.html";
const sbVoll=F=>{const l=[...lbDoc(F[SB]||"").querySelectorAll("li")];return l.length>=4&&l.every(x=>{const t=x.textContent;return t.includes(":")?t.split(":").slice(1).join(":").trim().length>0:t.trim().length>0})};
const sbOk=F=>{const h=F[SB];if(!h)return{};const D=lbDoc(h);return{h1:!!(D.querySelector("h1")?.textContent||"").trim(),bild:bilderMitAlt(h,true)>=1,liste:D.querySelectorAll("li").length>=4,vp:vp(h),css:/max-width\s*:\s*100%/.test(css(h)),link:lbLink(F,"index.html",SB)}};
station({
  id:"handy",nr:18,ico:"📱",titel:"Bilder und Handy",kapitel:"web",
  kurz:"Bilder einbauen und die Seite so bauen, dass sie auf jedes Handy passt",
  klp:"Informatiksysteme: Darstellung von Webseiten auf verschiedenen Geräten; Bilder mit Alternativtext einbinden",
  schritte:[
    codeKlick({titel:"Ein Bild unter der Lupe",punkte:10,auftrag:"So baut man ein Bild ein. Klick auf das Stück, nach dem gefragt wird.",
      runden:[{teile:[["<img","s"],['src="katze.png"',"src"],['alt="Eine Katze"',"alt"],['width="300"',"w"],[">","e"]],vorschau:'<img class="ck2-bild" src="'+LB_ASSETS["katze.png"]+'" alt=""><ul class="ck2-infos"><li class="ck2-info" data-k="s">🖼️ Ab hier kommt ein Bild</li><li class="ck2-info" data-k="src">📁 Gezeigt wird <b>katze.png</b></li><li class="ck2-info" data-k="alt">💬 Fehlt das Bild, steht da: <b>Eine Katze</b></li><li class="ck2-info" data-k="w">↔️ Es ist <b>300 Pixel</b> breit</li></ul>',
          fragen:[["Welche <b>Bilddatei</b> wird gezeigt?","src","Datei","Der Dateiname steht hinter src=."],["Was liest ein Vorlese-Programm für <b>blinde Menschen</b> vor?","alt","alt-Text"],["Wo steht, wie <b>breit</b> das Bild ist?","w","Breite"]]},
        {teile:[["<img","s"],['src="auto.png"',"src"],['alt="Ein rotes Auto"',"alt"],[">","e"]],vorschau:'<img class="ck2-bild" src="'+LB_ASSETS["auto.png"]+'" alt=""><ul class="ck2-infos"><li class="ck2-info" data-k="s">🖼️ Ab hier kommt ein Bild</li><li class="ck2-info" data-k="src">📁 Gezeigt wird <b>auto.png</b></li><li class="ck2-info" data-k="alt">💬 Fehlt das Bild, steht da: <b>Ein rotes Auto</b></li></ul>',
          fragen:[["Was steht da, wenn das Bild <b>nicht lädt</b>?","alt","alt-Text"],["Welches Stück <b>beginnt</b> das Bild?","s","Anfang"],["Was müsstest du ändern, um ein <b>anderes Bild</b> zu zeigen?","src","Datei"]]}],
      merke:"<code>&lt;img src=\"datei.png\" alt=\"Beschreibung\"&gt;</code> – ein Bild hat <b>kein</b> End-Tag."}),
    codePuzzle({titel:"Bild-Baukasten",punkte:10,auftrag:"Bau das Bild aus den Stücken – Vorsicht, Fallen!",
      runden:[{ziel:[["📁","Datei","ball.png"],["💬","alt-Text","Ein Fußball"]],teile:["<img",'src="ball.png"','alt="Ein Fußball"',">"],extra:["</img>"],warum:"Ein Bild hat kein End-Tag – <img> reicht.",vorschau:'<img class="cp2-bild" src="'+LB_ASSETS["ball.png"]+'" alt="">'},
        {ziel:[["📁","Datei","gitarre.png"],["💬","alt-Text","Meine Gitarre"],["↔️","Breite","200"]],teile:["<img",'src="gitarre.png"','alt="Meine Gitarre"','width="200"',">"],extra:['href="gitarre.png"','width="200px"'],warum:"href ist für Links. Bei width steht nur die Zahl.",vorschau:'<img class="cp2-bild" src="'+LB_ASSETS["gitarre.png"]+'" alt="">'},
        {ziel:[["📁","Bild","erde.png"],["💬","alt-Text","Die Erde"],["🚪","Link zu","planeten.html"]],teile:["<a",'href="planeten.html"',">","<img",'src="erde.png"','alt="Die Erde"',">","</a>"],extra:["</img>"],warum:"Ein Bild hat kein End-Tag.",vorschau:'<img class="cp2-bild link" src="'+LB_ASSETS["erde.png"]+'" alt=""><div class="cp2-hin">🚪 Klick aufs Bild öffnet <b>planeten.html</b></div>'}]}),
    labor({titel:"Ein Bild für deine Seite",punkte:10,files:START,erbe:"seiten",offen:"index.html",ansicht:"index.html",assets:true,
      luecke:F=>lbLuecke(F,"index.html",'    <img src="" alt="" width="">',{vor:/<\/body>/},F=>!!bild(F["index.html"])),zeileF:F=>lbLueckeZeile(F,"index.html"),
      auftrag:"Deine Startseite bekommt ein Bild. Es liegt schon im Ordner.",
      schritte:[["In der gelben Zeile: Tipp bei src den Dateinamen `bild.png`",F=>!!bild(F["index.html"])],["Tipp bei alt, was man auf dem Bild sieht",F=>!!(bild(F["index.html"])?.getAttribute("alt")||"").trim()],["Tipp bei width die Breite `600`",F=>(bild(F["index.html"])?.getAttribute("width")||"").trim()==="600"]],
      tipp:'So geht es: <code>&lt;img src="bild.png" alt="Landschaft" width="600"&gt;</code>',
      merke:"In <b>src</b> steht der Dateiname, in <b>alt</b> steht, was man auf dem Bild sieht.",
      pruef:F=>{const i=bild(F["index.html"]);return!!i&&(i.getAttribute("alt")||"").trim().length>0&&(i.getAttribute("width")||"").trim()==="600"},
      teil:F=>{const i=bild(F["index.html"]);if(!i)return"";if(!(i.getAttribute("alt")||"").trim())return"Das Bild ist da. Es fehlt noch der <code>alt</code>-Text.";return'Fast. Gib dem Bild noch <code>width="600"</code>.'},
      gut:"Dein Bild ist da. Am PC sieht alles gut aus …",
      loesung:F=>{F["index.html"]=F["index.html"].replace("</body>",'  <img src="bild.png" alt="Landschaft" width="600">\n  </body>')}}),
    fliessband({titel:"Link, Bild oder Handy?",punkte:10,tempo:72,auftrag:"Echter Code rollt an: Gehört er zu <b>Link</b>, <b>Bild</b> oder <b>Handy</b>? Klick die richtige Kiste!",leiste:"Code-Band",
      toepfe:[["l","Link","🔗"],["b","Bild","🖼️"],["h","Handy","📱"]],
      karten:[['<a href="team.html">',"","l",'<a href="team.html">Team</a>'],['href="fotos.html"',"","l",'<a href="fotos.html">Fotos</a>'],["</a>","","l",'<a href="index.html">Start</a>'],['>Zu den Hobbys</a>',"","l",'<a href="hobbys.html">Zu den Hobbys</a>'],['target="_blank"',"","l",'<a href="https://www.wikipedia.de" target="_blank">Wiki</a>'],
        ['<img src="ball.png">',"","b",'<img src="ball.png" alt="Ball">'],['src="katze.png"',"","b",'<img src="katze.png" alt="Katze">'],['alt="Mein Hund"',"","b",'<img src="hund.png" alt="Mein Hund">'],['width="300"',"","b",'<img src="ball.png" alt="Ball" width="300">'],
        ['name="viewport"',"","h",'<meta name="viewport" content="width=device-width">'],["max-width: 100%;","","h","img { max-width: 100%; }"],["width=device-width","","h",'content="width=device-width"']],
      merke:"Links: <b>&lt;a href=…&gt;</b>. Bilder: <b>&lt;img src=… alt=…&gt;</b>. Handy: die <b>viewport</b>-Zeile und <b>max-width: 100%</b>."}),
    labor({titel:"Der Handy-Test",punkte:10,fest:true,files:START,erbe:"seiten",offen:"index.html",ansicht:"index.html",geraet:true,assets:true,
      auftrag:"Viele schauen Websites auf dem Handy an. Teste deine Seite!",
      schritte:[["Klick oben im Browser auf 📱 Handy",(F,s)=>s.geraet==="handy"],["Schau genau hin und beantworte die Frage",()=>false]],
      pruef:(F,x)=>x.geraet==="handy",frageSofort:true,
      frage:{q:"Was ist das Problem auf dem Handy?",a:["Alles ist winzig klein","Die Seite ist verschwunden","Die Farben sind falsch"],r:0,
        danach:"Genau. Das Handy tut so, als wäre es ein breiter PC-Bildschirm, und verkleinert alles."}}),
    labor({titel:"Die Zauber-Zeile",punkte:10,files:START,erbe:"seiten",offen:"index.html",ansicht:"index.html",geraet:true,assets:true,
      luecke:F=>lbLuecke(F,"index.html",'    <meta name="viewport" content="">',{nach:/<\/title>/},F=>vp(F["index.html"])),zeileF:F=>lbLueckeZeile(F,"index.html"),
      auftrag:"Eine einzige Zeile repariert das winzige Handy-Bild.",
      schritte:[["Tipp in die Lücke der gelben Zeile: `width=device-width`",F=>vp(F["index.html"])],["Schalte auf 📱 Handy und schau hin",(F,s)=>vp(F["index.html"])&&s.geraet==="handy"]],
      tipp:`Kopiere genau: <code>${lbEsc(VP)}</code> – direkt unter den <code>title</code>.`,
      merke:"Die viewport-Zeile sagt dem Handy: Nimm deine echte Breite.",
      pruef:(F,x)=>vp(F["index.html"])&&x.geraet==="handy",
      teil:(F,x)=>vp(F["index.html"])?"Gut! Jetzt schalte auf 📱 Handy.":"",
      gut:"Lesbar! Aber siehst du das Bild? Es ist breiter als das Handy.",
      loesung:F=>{F["index.html"]=F["index.html"].replace("</title>","</title>\n    "+VP)}}),
    codeInvasion({titel:"Code-Invasion 2",punkte:15,auftrag:"Die UFOs sind zurück – diesmal mit Bild-Code! Abtippen, dann feuert dein Laser.",
      wellen:[{s:"ANGRIFF!",sub:"Bild-Wörter!",woerter:["<img","src=","alt=",".png","width="],n:6},{s:"WELLE 2!",sub:"Jetzt schwerer!",woerter:["<meta>","<style>","max-width","100%","katze.png"],n:6}],
      boss:'<img src="katze.png" alt="Katze">',
      merke:"Je sicherer du die Sonderzeichen findest, desto schneller baust du Websites."}),
    webWisch({titel:"Passt aufs Handy?",punkte:10,auftrag:"Das Handy ist etwa <b>400 Pixel</b> breit. Passt das – oder ist es zu breit?",links:["📵","zu breit"],rechts:["📱","passt"],oben:k=>wwHandy(k[0]),zeigeMs:1300,
      karten:[['&lt;img src="ball.png" width="900"&gt;',false,"900 Pixel – viel breiter als das Handy."],['&lt;img src="ball.png" width="200"&gt;',true,"200 Pixel passen locker."],
        ['img { max-width: 100%; }',true,"So ist ein Bild nie breiter als der Platz."],['&lt;p&gt;Ein ganz langer Text …&lt;/p&gt;',true,"Text bricht von selbst um."],
        ['&lt;div style="width:1200px"&gt;',false,"1200 Pixel – zu breit für jedes Handy."],['&lt;img src="auto.png" width="600"&gt;',false,"600 Pixel – breiter als 400."]],
      merke:"Feste Breiten über 400 Pixel sprengen das Handy. <b>max-width: 100%</b> passt immer."}),
    labor({titel:"Das Bild passt sich an",punkte:15,auch:/ width="600"/,files:START,erbe:"seiten",offen:"index.html",ansicht:"index.html",geraet:true,assets:true,handyPruef:true,
      luecke:F=>{/* Zauber-Zeile übersprungen: fertig einsetzen, sonst ist dieser Teil nicht lösbar */if(F["index.html"]&&!vp(F["index.html"]))F["index.html"]=F["index.html"].replace(/<meta name="viewport"[^>]*>\s*/g,"").replace("</title>","</title>\n    "+VP);
        lbLuecke(F,"index.html","    <style> img { max-width: ; } </style>",{vor:/<\/head>/},F=>/max-width\s*:\s*100%/.test(css(F["index.html"])))},zeileF:F=>lbLueckeZeile(F,"index.html"),
      auftrag:"Das Bild ist breiter als das Handy. Mach es flexibel!",
      schritte:[['Lösch im img das `width="600"`',F=>!/width\s*=\s*"600"/.test(F["index.html"])],["Tipp in der gelben Zeile hinter max-width: `100%`",F=>/max-width\s*:\s*100%/.test(css(F["index.html"]))],["Prüf auf dem 📱 Handy: nichts ist zu breit",(F,s)=>s.geraet==="handy"&&!!s.mass&&s.mass.breit<=s.mass.sicht+2&&/max-width\s*:\s*100%/.test(css(F["index.html"]))]],
      tipp:"So sieht der style-Bereich aus: <code>&lt;style&gt; img { max-width: 100%; } &lt;/style&gt;</code>",
      merke:"Feste Breiten in Pixeln sind auf dem Handy der häufigste Fehler. <b>max-width: 100%</b> passt immer.",
      pruef:(F,x)=>x.geraet==="handy"&&!!x.mass&&x.mass.breit<=x.mass.sicht+2&&/max-width\s*:\s*100%/.test(css(F["index.html"]))&&vp(F["index.html"]),
      teil:(F,x)=>{if(!vp(F["index.html"]))return"Die viewport-Zeile fehlt im head.";if(!/max-width\s*:\s*100%/.test(css(F["index.html"])))return"";if(x.geraet!=="handy")return"Schalte auf 📱 Handy.";return x.mass&&x.mass.breit>x.mass.sicht+2?'Noch zu breit. Steht noch <code>width="600"</code> im img?':""},
      gut:"Perfekt. Jetzt passt die Seite auf jedes Handy.",
      loesung:F=>{let h=F["index.html"].replace(/ width="600"/,"");if(!vp(h))h=h.replace("</title>","</title>\n    "+VP);h=h.replace("</head>","  <style>\n      img { max-width: 100%; }\n    </style>\n  </head>");F["index.html"]=h}}),
    memoryPaare({titel:"Bild- und Handy-Wörter",punkte:10,auftrag:"Dreh zwei Karten um: Finde zu jedem Begriff die passende Bedeutung.",
      paare:[["📁 src","welche Bilddatei",'<img src="hund.png">'],["💬 alt","Text, wenn das Bild fehlt",'<img src="hund.png" alt="Mein Hund">'],["↔️ width","Breite in Pixeln",'<img src="hund.png" width="300">'],["📱 viewport","Seite nimmt die Handy-Breite",'<meta name="viewport" content="width=device-width">'],["📏 max-width: 100%","nie breiter als der Platz",'img { max-width: 100%; }'],["🎨 <style>","hier steht CSS",'<style> h1 { color: blue; } </style>']]}),
    promptDuell({titel:"Prompt-Duell: Bilder",punkte:10,
      runden:[{a:"Bild rein.",b:"{ziel:Füge ein Bild von einem Fußball ein}, {ort:unter die Überschrift}, {detail:mit dem alt-Text „Ein Fußball auf dem Rasen“}, {aufbau:300 Pixel breit}.",besser:"b",
          ea:pmSeite({schlicht:true,titel:"Meine Seite",text:"[Bild]"}),eb:pmSeite({farbe:"#19b48f",emoji:"⚽",titel:"Mein Sport",bild:"⚽",text:"Ein Fußball auf dem Rasen"}),
          warum:[["📍","wo genau"],["💬","alt-Text"],["↔️","Breite"]],lehre:"Welches Bild, wo, wie groß, welcher alt-Text – vier Infos, ein tolles Ergebnis."},
        {a:"{ziel:Mach meine Seite fürs Handy passend}: {detail:Füge die viewport-Zeile ein} und {aufbau:sorg mit max-width: 100% dafür, dass kein Bild zu breit ist}.",b:"Handy geht nicht, mach besser.",besser:"a",
          ea:pmSeite({farbe:"#7a5af5",emoji:"📱",titel:"Passt aufs Handy",text:"Alles ist gut lesbar, nichts ist zu breit."}),eb:pmSeite({schlicht:true,titel:"Meine Seite",text:"winzig klein …"}),
          warum:[["🎯","klares Ziel"],["🔍","viewport-Zeile"],["📏","max-width"]],lehre:"„Geht nicht“ ist kein Auftrag. Sag, was passieren soll – und wie."},
        {a:"Mach eine Galerie.",b:"{ziel:Mach eine Galerie} {thema:mit 3 Bildern von meinen Hobbys} {aufbau:nebeneinander}, {detail:jedes mit alt-Text}. {aufbau:Auf dem Handy sollen sie untereinander stehen}.",besser:"b",
          ea:pmSeite({schlicht:true,titel:"Galerie",text:"Galerie."}),eb:pmSeite({farbe:"#e0a500",emoji:"🖼️",titel:"Meine Hobbys",bild:"🎸 🎮 ⚽",text:"Drei Bilder, alle mit alt-Text."}),
          warum:[["🔢","wie viele"],["🧱","Anordnung"],["📱","Handy"]],lehre:"Zahlen und Anordnung machen aus einer Idee einen klaren Bauplan."},
        {a:"Mach ein total schönes, perfektes Bild auf meine Seite, so wie ich es mir vorstelle, aber besser.",b:"{ziel:Setz ein Foto meines Hundes ein} {ort:rechts neben den Text}, {aufbau:200 Pixel breit}, {wer:mit alt-Text für blinde Menschen}: {detail:„Brauner Hund spielt im Park“}.",besser:"b",
          ea:pmSeite({farbe:"#9a98b0",emoji:"🖼️",titel:"Mein Bild",text:"Hier ist ein schönes Bild. Hoffentlich das richtige."}),eb:pmSeite({farbe:"#f2643b",emoji:"🐶",titel:"Mein Hund",bild:"🐕 🌳",text:"Brauner Hund spielt im Park"}),
          warum:[["🎯","welches Foto"],["📍","wo"],["👥","alt-Text für wen"]],lehre:"Knifflig: Die KI kann nicht in deinen Kopf schauen. „Wie ich es mir vorstelle“ musst du beschreiben."}],
      verbessern:{start:"Mach eine Seite über mein Haustier",bausteine:[["– einen Kater namens Mimi","🐱","thema",true],["mit einem großen Foto und alt-Text","🖼️","detail",true],["die auch auf dem Handy gut aussieht","📱","aufbau",true],["in Pastellfarben","🎨","farbe",true],["mach es cool","😎","",false,"„Cool“ ist zu ungenau. Was genau soll die KI machen?"],["egal wie","🤷","",false,"Dann entscheidet die KI zufällig."]],
        ergebnis:(s,x)=>s===0?pmSeite({schlicht:true,titel:"Haustier",text:"Ein Haustier."}):pmSeite({farbe:s>=2?"#c3a6ff":"#9a98b0",emoji:"🐱",titel:s>=1?"Kater Mimi":"Mein Haustier",bild:s>=2?"🐱":"",text:s>=3?"Mimi schläft am liebsten auf dem Sofa.":"Das ist mein Haustier.",liste:s>=3?["Alter: 3 Jahre","Mag: Sofa","Mag nicht: Wasser"]:[]})},
      merke:"Eine KI kann nur so gut sein wie dein Prompt: Sag ihr <b>welches Bild</b>, <b>wo</b>, <b>wie groß</b> und <b>für welches Gerät</b>."}),
    labor({titel:"Alle Seiten handytauglich",punkte:10,files:START,erbe:"seiten",offen:"hobbys.html",ansicht:"hobbys.html",geraet:true,assets:true,
      luecke:F=>Object.keys(F).forEach(n=>lbLuecke(F,n,'    <meta name="viewport" content="">',{nach:/<\/title>/},G=>vp(G[n]))),zeileF:F=>lbLueckeZeile(F,"hobbys.html"),
      auftrag:"Deine anderen Seiten sind auf dem Handy noch winzig.",
      schritte:[["Hier in hobbys.html: Füll die gelbe Lücke mit `width=device-width`",F=>vp(F["hobbys.html"]),"hobbys.html"],["Jetzt in index.html: dieselbe Lücke, wieder `width=device-width`",F=>vp(F["index.html"]),"index.html"],["Gibt es noch mehr Tabs (z. B. fotos.html)? Dort genauso",F=>Object.values(F).every(vp)],["Prüf auf dem 📱 Handy",(F,s)=>Object.values(F).every(vp)&&s.geraet==="handy"]],
      tipp:`Strg + C bei der Zeile in index.html, dann in jeder Datei Strg + V unter den <code>title</code>.`,
      pruef:F=>Object.values(F).every(vp),
      teil:F=>{const f=Object.keys(F).filter(n=>!vp(F[n]));return f.length&&f.length<Object.keys(F).length?`Noch ohne Zauber-Zeile: <code>${f.join("</code>, <code>")}</code>`:""},
      gut:"Alle Seiten passen jetzt aufs Handy.",
      loesung:F=>Object.keys(F).forEach(n=>{if(!vp(F[n]))F[n]=F[n].replace("</title>","</title>\n    "+VP)})}),
    blitzQuiz({titel:"Was bin ich?",punkte:10,auftrag:"Lies die Hinweise. Was bin ich?",
      fragen:[{hinweise:["Ich stehe im img-Tag.","Blinde Menschen hören mich.","Ich erscheine, wenn das Bild fehlt."],richtig:"alt",falsch:["src","href"],code:'<img src="hund.png" alt="Mein Hund">',erkl:"ist der Text, der erscheint oder vorgelesen wird, wenn man das Bild nicht sehen kann.",demo:'<div class="bqd-alt"><span class="bqd-kaputt">🖼️</span><span>Mein Hund</span></div><small>Bild lädt nicht → der alt-Text steht da</small>'},
        {hinweise:["Ich stehe im head.","Ohne mich ist auf dem Handy alles winzig.","Ich beginne mit &lt;meta."],richtig:"die viewport-Zeile",falsch:["der title","das img"],code:'<meta name="viewport" content="width=device-width">',erkl:"sagt dem Handy: Nimm deine echte Breite – dann ist die Schrift groß genug.",demo:'<div class="bqd-handys"><div class="bqd-h"><div class="bqd-s"><i class="mini">Hallo! Das ist meine Seite.</i></div><small>ohne</small></div><div class="bqd-h"><div class="bqd-s"><i>Hallo!</i></div><small>mit</small></div></div>'},
        {hinweise:["Ich bin eine Regel im style-Bereich.","Ich passe Bilder an jeden Bildschirm an.","Ich ende mit 100%."],richtig:"max-width",falsch:["width","color"],code:"img { max-width: 100%; }",erkl:"sorgt dafür, dass ein Bild nie breiter wird als der Platz – es ragt nicht mehr aus dem Handy.",demo:'<div class="bqd-handys"><div class="bqd-h"><div class="bqd-s"><span class="bqd-bild zu"></span></div><small>ohne</small></div><div class="bqd-h"><div class="bqd-s"><span class="bqd-bild"></span></div><small>mit</small></div></div>'},
        {hinweise:["Ich stehe im img-Tag.","In mir steht ein Dateiname.","Ich bin nicht href!"],richtig:"src",falsch:["alt","width"],code:'<img src="ball.png" alt="Ball">',erkl:"sagt dem Browser, welche Bilddatei er zeigen soll.",demo:'<div class="bqd-src"><code>ball.png</code><span>➜</span><img src="'+LB_ASSETS["ball.png"]+'" alt=""></div>'}]}),
    bugJagd({titel:"Bug-Jagd",punkte:15,auftrag:"Hier stecken vier Bugs. Klick genau auf die falsche Stelle!",ordner:["index.html","bild.png","foto.png","urlaub.png"],
      code:['<meta name="viewport" content=[["width=300"|"width=device-width"|Das Handy soll seine echte Breite nehmen: device-width.]]>','<img src=[[bild.png"|"bild.png"|Vor bild.png fehlt ein Anführungszeichen.]] alt="Mein Hund">','<img [[scr|src|Es heißt src (source = Quelle), nicht scr.]]="foto.png" alt="Mein Foto">','<img src="urlaub.png" [[alt=""|alt="Urlaub am Meer"|Ein leerer alt-Text hilft niemandem. Schreib hinein, was man sieht.]]>','<p>Das ist mein Hund.</p>']}),
    labor({titel:"Profi: Deine Bildergalerie",punkte:20,files:START,erbe:"seiten",offen:"hobbys.html",ansicht:"hobbys.html",geraet:true,assets:["ball.png","gitarre.png","controller.png","katze.png","auto.png","erde.png"],
      luecke:F=>lbLuecke(F,"hobbys.html",'    <img src="" alt="" width="110">\n    <img src="" alt="" width="110">\n    <img src="" alt="" width="110">',{vor:/<\/body>/},G=>bilderMitAlt(G["hobbys.html"],false)>=3),zeileF:F=>lbLueckeZeile(F,"hobbys.html"),
      auftrag:"Mach aus deiner Hobby-Seite eine kleine Galerie. Klick unten auf 🖼️, um die Bilder zu sehen.",
      schritte:[["Bei jedem `src=\"\"` einen Bildnamen aus dem Ordner, z. B. `ball.png`",F=>bilderMitAlt(F["hobbys.html"],false)>=3,"hobbys.html"],["Bei jedem `alt=\"\"` ein paar Wörter, was man sieht",F=>bilderMitAlt(F["hobbys.html"],true)>=3],["Prüf auf dem 📱 Handy: nichts ist zu breit",(F,s)=>bilderMitAlt(F["hobbys.html"],true)>=3&&s.geraet==="handy"&&!!s.mass&&s.mass.breit<=s.mass.sicht+2]],
      tipp:'Zum Beispiel: <code>&lt;img src="ball.png" alt="Mein Fußball" width="150"&gt;</code>. Drei Bilder nebeneinander passen, wenn jedes 150 breit ist – oder mit max-width.',
      merke:"Eine gute Galerie: jedes Bild mit alt-Text, und auf dem Handy nichts zu breit.",
      pruef:(F,x)=>bilderMitAlt(F["hobbys.html"],true)>=3&&x.geraet==="handy"&&!!x.mass&&x.mass.breit<=x.mass.sicht+2,handyPruef:true,
      teil:(F,x)=>{const n=bilderMitAlt(F["hobbys.html"],false),a=bilderMitAlt(F["hobbys.html"],true);if(!n)return"";if(n<3)return`Schon ${n} von 3 Bildern.`;if(a<3)return"Ein Bild hat noch keinen alt-Text.";if(x.geraet!=="handy")return"Schalte auf 📱 Handy.";return x.mass&&x.mass.breit>x.mass.sicht+2?"Auf dem Handy ist etwas zu breit. Nimm kleinere width-Werte oder max-width.":""},
      gut:"Eine echte Galerie – und sie passt aufs Handy!",
      loesung:F=>{F["hobbys.html"]=F["hobbys.html"].replace("</body>",'  <img src="ball.png" alt="Mein Fußball" width="110">\n    <img src="gitarre.png" alt="Meine Gitarre" width="110">\n    <img src="controller.png" alt="Mein Controller" width="110">\n  </body>');if(!vp(F["hobbys.html"]))F["hobbys.html"]=F["hobbys.html"].replace("</title>","</title>\n    "+VP)}}),
    blitz({titel:"Blitzrunde",punkte:10,auftrag:"Acht schnelle Fragen. Wie viele schaffst du ohne Fehler?",fragen:[
      ["Welcher Tag baut ein Bild ein?",["<code>&lt;p&gt;</code>","<code>&lt;a&gt;</code>","<code>&lt;img&gt;</code>"],2],
      ["Was steht in <code>alt</code>?",["was man auf dem Bild sieht","die Breite","der Dateiname"],0],
      ["Was siehst du, wenn der Bildname falsch ist?",["ein anderes Bild","nur den alt-Text","eine leere Seite"],1],
      ["Wo steht die viewport-Zeile?",["im body","im head","im img"],1],
      ["Was ist auf dem Handy der häufigste Fehler?",["zu viele Überschriften","Links","feste Breiten in Pixeln"],2],
      ["<code>max-width: 100%</code> heißt …",["höchstens so breit wie der Platz","immer 100 Pixel","doppelt so groß"],0],
      ["Wem hilft der alt-Text?",["blinden Menschen","dem Drucker","der Tastatur"],0],
      ["Auf welchem Gerät läuft keine Webseite?",["Handy","Toaster","Fernseher"],1]]}),

    /* ===== Profi-Zone: für alle, die schneller sind ===== */
    labor({titel:"Profi: Ein Bild als Link",punkte:15,files:START,erbe:"seiten",offen:"index.html",ansicht:"index.html",assets:true,
      luecke:F=>lbLuecke(F,"index.html",'    <a href="hobbys.html"><img src="" alt="" width="150"></a>',{vor:/<\/body>/},G=>bildLink(G["index.html"])),zeileF:F=>lbLueckeZeile(F,"index.html"),
      auftrag:"Auf vielen Websites kann man auf Bilder klicken. Der Link ist schon da – innen fehlt noch das Bild.",
      schritte:[["In der gelben Zeile: bei `src` ein Bild wie `ball.png`, bei `alt` z. B. `Zu meinen Hobbys`",F=>bildLink(F["index.html"])],["Klick im Browser auf das Bild",(F,s)=>s.geklickt.includes("hobbys.html")]],
      tipp:'Außen der Link, innen das Bild: <code>&lt;a href="hobbys.html"&gt;&lt;img src="ball.png" alt="Zu meinen Hobbys" width="150"&gt;&lt;/a&gt;</code>',
      merke:"Alles, was zwischen <code>&lt;a&gt;</code> und <code>&lt;/a&gt;</code> steht, kann man anklicken – auch ein Bild.",
      pruef:F=>bildLink(F["index.html"]),klick:"hobbys.html",ok:"Das Bild ist ein Link. Klick es im Browser an!",gut:"Klickbares Bild – wie bei echten Online-Shops.",
      loesung:F=>{F["index.html"]=F["index.html"].replace("</body>",'  <a href="hobbys.html"><img src="ball.png" alt="Zu meinen Hobbys" width="150"></a>\n  </body>')}}),
    labor({titel:"Profi: Bild mit Unterschrift",punkte:15,files:START,erbe:"seiten",offen:"hobbys.html",ansicht:"hobbys.html",assets:true,
      auftrag:"In Zeitungen steht unter Bildern ein kurzer Text. In HTML geht das mit figure.",
      luecke:F=>lbLuecke(F,"hobbys.html",'    <figure>\n      <img src="gitarre.png" alt="Meine Gitarre" width="200">\n      <figcaption></figcaption>\n    </figure>',{vor:/<\/body>/},G=>mitUnterschrift(G["hobbys.html"])),zeileF:F=>lbLueckeZeile(F,"hobbys.html"),
      schritte:[["Tipp zwischen `<figcaption>` und `</figcaption>` einen Satz, z. B. `Meine erste Gitarre`",F=>mitUnterschrift(F["hobbys.html"])]],
      tipp:'<code>&lt;figure&gt;<br>&nbsp;&nbsp;&lt;img src="gitarre.png" alt="Meine Gitarre" width="200"&gt;<br>&nbsp;&nbsp;&lt;figcaption&gt;Meine erste Gitarre&lt;/figcaption&gt;<br>&lt;/figure&gt;</code>',
      merke:"<code>&lt;figure&gt;</code> hält Bild und Unterschrift zusammen. Die Unterschrift steht in <code>&lt;figcaption&gt;</code>.",
      pruef:F=>mitUnterschrift(F["hobbys.html"]),gut:"Wie in einer echten Zeitung!",
      loesung:F=>{F["hobbys.html"]=F["hobbys.html"].replace("</body>",'  <figure>\n      <img src="gitarre.png" alt="Meine Gitarre" width="200">\n      <figcaption>Meine erste Gitarre</figcaption>\n    </figure>\n  </body>')}}),
    codePuzzle({titel:"Profi-Baukasten",punkte:15,auftrag:"Drei Profi-Bauteile. Pass auf die Fallen auf!",
      runden:[{ziel:[["🖼️","Bild","katze.png"],["📝","Unterschrift","Meine Katze"]],teile:["<figure>","<img",'src="katze.png"','alt="Meine Katze"',">","<figcaption>","Meine Katze","</figcaption>","</figure>"],extra:["</img>","<caption>"],warum:"Die Unterschrift heißt figcaption – und img hat kein End-Tag.",vorschau:'<img class="cp2-bild" src="'+LB_ASSETS["katze.png"]+'" alt=""><div class="cp2-hin">📝 Meine Katze</div>'},
        {ziel:[["🎨","CSS-Regel","für alle Bilder"],["📏","Breite","höchstens 100%"]],teile:["<style>","img","{","max-width:","100%;","}","</style>"],extra:["width:","100px;"],warum:"width macht das Bild immer gleich breit. Für das Handy brauchst du max-width.",vorschau:'<div class="cp2-hin">📱 Kein Bild ist mehr breiter als das Handy.</div>'},
        {ziel:[["📱","Zeile für","das Handy"],["↔️","Breite","device-width"]],teile:["<meta",'name="viewport"','content="width=device-width"',">"],extra:['content="width=300"','name="handy"'],warum:"Das Handy soll seine echte Breite nehmen: device-width. Und der Name ist viewport.",vorschau:'<div class="cp2-hin">📱 Die Seite nimmt die Breite des Handys.</div>'}]}),
    vorleseCheck({titel:"Profi: Der Bildschirmleser",punkte:10,auftrag:"Blinde Menschen hören den alt-Text. Welcher beschreibt das Bild am besten?",
      runden:[{bild:"ball.png",gut:"Ein Fußball auf grünem Rasen",schlecht:[["Bild","Dass es ein Bild ist, weiß man schon. Aber was ist drauf?"],["ball.png","Ein Dateiname klingt komisch und beschreibt nichts."]]},
        {bild:"katze.png",gut:"Eine orange Katze mit Schnurrhaaren",schlecht:[["Katze Katze Katze Katze","Wörter wiederholen hilft niemandem – es nervt nur."],["Hier klicken","Das sagt nicht, was zu sehen ist."]]},
        {bild:"gitarre.png",gut:"Eine rote Gitarre",schlecht:[["IMG_2034.png","Eine Kamera-Nummer sagt nichts über das Bild."],["","Ein leerer alt-Text: Der Leser sagt gar nichts. Das passt nur für reine Deko."]]},
        {bild:"controller.png",gut:"Ein schwarzer Game-Controller mit bunten Knöpfen",schlecht:[["Cool!","Das ist eine Meinung, keine Beschreibung."],["Ein Bild von einem Ding","Viel zu ungenau – welches Ding?"]]},
        {bild:"auto.png",gut:"Ein rotes Auto auf der Straße",schlecht:[["Fahrzeug, Auto, Wagen, PKW, Karre","Eine Wörter-Liste ist keine Beschreibung."],["Bild 5","Eine Nummer hilft nicht."]]}],
      merke:"Ein guter alt-Text beschreibt in wenigen Wörtern, was <b>auf dem Bild zu sehen ist</b> – kein Dateiname, kein „Bild“, keine Meinung."}),
    labor({titel:"Profi-Projekt: Dein Steckbrief",punkte:30,files:START,erbe:"seiten",offen:SB,ansicht:SB,geraet:true,assets:true,handyPruef:true,
      /* 09.12.2026 abends (Talib: Projekt-Teile zu hart): festes Thema Katzen-Steckbrief, Datei liegt fertig da, je Schritt eine Lücke, Tab wechselt selbst */
      sauber:F=>{if(F[SB]==null)F[SB]=`<!DOCTYPE html>\n<html>\n  <head>\n    <title>Steckbrief</title>\n    ${VP}\n    <style>\n      img { max-width: 100%; }\n    </style>\n  </head>\n  <body>\n    <h1></h1>\n    <img src="katze.png" alt="">\n    <ul>\n      <li>Name: </li>\n      <li>Alter: </li>\n      <li>Mag: </li>\n      <li>Mag nicht: </li>\n    </ul>\n  </body>\n</html>`;
        if(F["index.html"]!=null&&!lbLink(F,"index.html",SB)&&!/Steckbrief<\/a>/.test(F["index.html"]))F["index.html"]=F["index.html"].replace(/\n\s*<\/body>/,'\n    <p><a href="">Mein Steckbrief</a></p>\n  </body>')},
      zeileF:F=>lbLueckeZeile(F,SB),
      auftrag:"Die Katze Mimi bekommt einen Steckbrief. Die Seite liegt schon da – du füllst die Lücken.",
      schritte:[["Tipp in die gelbe Lücke eine Überschrift, z. B. `Mimi`",F=>sbOk(F).h1,SB],
        ["Das Bild braucht einen alt-Text. Tipp in die Lücke, z. B. `Meine Katze`",F=>sbOk(F).bild,SB],
        ["Füll die Liste: Hinter jeden Doppelpunkt ein Wort (z. B. `Mimi`, `3`, `Sofa`, `Wasser`)",F=>sbVoll(F),SB],
        ["In index.html: Tipp in die Lücke `steckbrief.html`",F=>sbOk(F).link,"index.html"],
        ["Zum Schluss: Schalt oben auf Handy. Passt der Steckbrief aufs Handy?",(F,s)=>s.geraet==="handy"]],
      tipp:"Die Lücken sind gelb markiert. Beim Link kommt der Dateiname zwischen die Anführungszeichen: <code>steckbrief.html</code>.",
      merke:"Eine fertige Seite hat: Zauber-Zeile, Überschrift, Bilder mit alt-Text, Listen – und einen Link, damit man sie findet.",
      pruef:(F,x)=>{const o=sbOk(F);return o.h1&&o.bild&&sbVoll(F)&&o.vp&&o.css&&o.link&&x.geraet==="handy"},
      gut:"Ein kompletter Steckbrief, der auf jedes Handy passt. Stark!",
      loesung:F=>{F[SB]=(F[SB]||"").replace("<h1></h1>","<h1>Mimi</h1>").replace('alt=""','alt="Meine Katze"').replace("Name: </li>","Name: Mimi</li>").replace("Alter: </li>","Alter: 3</li>").replace("Mag: </li>","Mag: Sofa</li>").replace("Mag nicht: </li>","Mag nicht: Wasser</li>");
        if(F["index.html"])F["index.html"]=F["index.html"].replace('<a href="">Mein Steckbrief','<a href="steckbrief.html">Mein Steckbrief');if(!sbOk(F).link)F["index.html"]=F["index.html"].replace("</body>",'  <p><a href="steckbrief.html">Mein Steckbrief</a></p>\n  </body>')}}),
  ]});
}
