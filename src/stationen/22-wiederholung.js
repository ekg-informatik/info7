/* WP7 Stunde 22 · Wiederholung vor der Klassenarbeit 2 (neu 06.12.2026).
   Gleiche Aufgabenarten wie die Arbeit (Tags erklären, Grundgerüst-Lücken, Fehlersuche mit Begründung, HTML oder CSS,
   Liste, Link und CSS-Regel ohne Vorlage schreiben, Bonus: gefährliche Links) – aber mit anderen Werten als in der Arbeit.
   Erst erkennen, dann selbst schreiben, am Ende eine ganze Probe-Seite. Profi-Zone = Teile 18–21, zählen voll. */
{
/* ===== Tags erklären wie auf dem Papier: Kind tippt eine kurze Erklärung, die App prüft Schlüsselwörter =====
   karten:[[Tag (Text), /Schlüsselwörter/, "Musterantwort"]] */
function erklaerTipp({titel,punkte=15,merke,auftrag,karten:K,art="Erklären"}){return{titel,punkte,merke,auftrag,art,zeige(el,ctx){
  const d=ctx.daten;d.i=d.i||0;d.f=d.f||0;d.erg=d.erg||[];let versuch=0,warte=false;const tims=[];ctx.beimVerlassen(()=>tims.forEach(clearTimeout));
  const N=K.length,fertig=()=>d.i>=N;
  const zeichne=()=>{
    if(fertig()){el.innerHTML=laptop(`<div class="kb-feld wk et"></div>`,{leiste:"Erklären",fort:[N,N]});tfFertig(el,"Alles erklärt!");return}
    const [tag,,muster]=K[d.i];
    el.innerHTML=laptop(`<div class="kb-feld wk et"><div class="et-karte"><small>Wofür ist er da? · ${d.i+1} von ${N}</small><code class="et-tag">${esc(tag)}</code>
        <div class="et-zeile"><input id="eti" maxlength="80" autocomplete="off" spellcheck="false" placeholder="Schreib es in eigenen Worten …"><button class="btn" id="etp">Prüfen</button></div>
        <div class="et-hinweis" id="eth"></div></div>
      <div class="et-liste"><small>Deine Antworten</small>${d.erg.map(([t,a,ok])=>`<p class="${ok?"ok":"hilfe"}"><code>${esc(t)}</code><span>${esc(a)}</span></p>`).join("")||`<p class="leer">Noch keine – so sieht dein Spickzettel gleich aus.</p>`}</div></div>`,{leiste:"Erklären",fort:[d.i,N]});
    const inp=el.querySelector("#eti"),fx=lpFx(el),h=el.querySelector("#eth");inp.focus();
    const weiter=(ok,text)=>{warte=true;d.erg.push([tag,text,ok]);d.i++;versuch=0;ctx.speichern();tims.push(setTimeout(()=>{warte=false;zeichne();if(fertig())ctx.geschafft(tfStrafe(punkte,d.f*2))},ok?900:2600))};
    const pruef=()=>{if(warte)return;const v=inp.value.trim();if(v.length<3){h.className="et-hinweis bad";h.textContent="Schreib ein paar Wörter dazu.";return}
      if(K[d.i][1].test(v.toLowerCase())){inp.classList.add("ok");fx.jubel(inp,"Richtig!");h.className="et-hinweis gut";h.innerHTML=`Genau. In der Arbeit reicht: <b>${esc(muster)}</b>`;weiter(true,v)}
      else{versuch++;d.f++;ctx.speichern();ctx.fehler();fx.wackel(inp);
        if(versuch<2){h.className="et-hinweis bad";h.textContent="Noch nicht. Denk daran, was man im Browser davon sieht."}
        else{h.className="et-hinweis hilfe";h.innerHTML=`Merk dir: <b>${esc(muster)}</b>`;weiter(false,muster)}}};
    el.querySelector("#etp").onclick=pruef;inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();pruef()}}};
  zeichne();
  ctx.pruefer=()=>{if(fertig()){ctx.geschafft(tfStrafe(punkte,d.f*2));return true}meldung(el,false,"Erklär zuerst alle Tags.");return false};
  ctx.loesung=()=>{while(d.i<N){d.erg.push([K[d.i][0],K[d.i][2],true]);d.i++}ctx.speichern();zeichne()};
}}}

const LEER=`<!DOCTYPE html>
<html>
  <head>
    <title>Übung</title>
  </head>
  <body>

  </body>
</html>`;
const L={files:{"uebung.html":LEER},offen:"uebung.html",ansicht:"uebung.html"};
const D=F=>lbDoc(F["uebung.html"]||"");
const leeren=F=>{F["uebung.html"]=LEER};
const cssU=F=>[...D(F).querySelectorAll("style")].map(x=>x.textContent).join("\n");
const hat=(F,sel,eig,wert)=>[...cssU(F).matchAll(/([^{}]+)\{([^}]*)\}/g)].some(m=>m[1].split(",").some(s=>s.trim().toLowerCase()===sel)&&new RegExp("(^|[;\\s])"+eig+"\\s*:\\s*"+(wert||"[^;}]+"),"i").test(m[2]));
const ganzeSeite=F=>{const h=F["probe.html"]||"",d=lbDoc(h);return{geruest:/<!doctype html>/i.test(h)&&/<html/i.test(h)&&/<head/i.test(h)&&/<body/i.test(h),title:!!d.querySelector("title")?.textContent.trim(),
  h1:!!d.querySelector("h1")?.textContent.trim(),p:[...d.querySelectorAll("p")].some(p=>p.textContent.trim().length>=10),ul:[...d.querySelectorAll("ul")].some(u=>[...u.querySelectorAll("li")].filter(l=>l.textContent.trim()).length>=3),
  a:[...d.querySelectorAll("a")].some(a=>/^https:\/\/\S+\.\S+/.test((a.getAttribute("href")||"").trim())&&a.textContent.trim()),
  css:[...[...d.querySelectorAll("style")].map(x=>x.textContent).join("\n").matchAll(/([^{}]+)\{([^}]*)\}/g)].some(m=>m[1].trim().toLowerCase()==="body"&&/background-color\s*:\s*[^;\s}]/i.test(m[2]))}};
/* Seit 09.12.2026 (Talib: Code nur als Lücke, frei tippen nur Profi): Pflicht-Labore bekommen eine gelbe Lücken-Zeile */
const UZ=F=>lbLueckeZeile(F,"uebung.html");
const PROBE_L=`<!DOCTYPE html>\n<html>\n  <head>\n    <title></title>\n    <style>\n      body { background-color: ; }\n    </style>\n  </head>\n  <body>\n    <h1></h1>\n    <p></p>\n    <ul>\n      <li></li>\n      <li></li>\n      <li></li>\n    </ul>\n    <a href="">Mehr dazu</a>\n  </body>\n</html>`;
const PROBE=`<!DOCTYPE html>\n<html>\n  <head>\n    <title>Mein Lieblingsspiel</title>\n    <style>\n      body { background-color: lightyellow; }\n    </style>\n  </head>\n  <body>\n    <h1>Mein Lieblingsspiel</h1>\n    <p>Ich spiele es jeden Freitag.</p>\n    <ul>\n      <li>Level 1</li>\n      <li>Level 2</li>\n      <li>Level 3</li>\n    </ul>\n    <a href="https://www.wikipedia.de">Mehr dazu</a>\n  </body>\n</html>`;

station({id:"wdh",nr:22,ico:"🔁",titel:"Wiederholung",kapitel:"wdh",
  kurz:"Fit für die Klassenarbeit: Tags erklären, Grundgerüst, Fehler finden und begründen, HTML oder CSS, Liste, Link und CSS selbst schreiben",
  klp:"Informatiksysteme: HTML-Grundstruktur und Tags sicher anwenden; Inhalt (HTML) und Gestaltung (CSS) unterscheiden",
  schritte:[
    blitz({titel:"Tag-Blitz",punkte:10,auftrag:"In der Arbeit musst du Tags erklären. Wie schnell weißt du es?",fragen:[
      ["Wofür ist <code>&lt;p&gt;</code>?",["ein Absatz","ein Bild","ein Link"],0],
      ["Wofür ist <code>&lt;li&gt;</code>?",["eine Überschrift","ein Listeneintrag","ein Link"],1],
      ["Wofür ist <code>&lt;a&gt;</code>?",["ein Absatz","ein Bild","ein Link"],2],
      ["Wofür ist <code>&lt;img&gt;</code>?",["ein Bild","eine Liste","der Titel"],0],
      ["Wofür ist <code>&lt;title&gt;</code>?",["die größte Überschrift","der Name oben im Browser-Tab","ein Absatz"],1],
      ["Wofür ist <code>&lt;h2&gt;</code>?",["eine kleinere Überschrift","ein Link","eine Liste mit Zahlen"],0],
      ["Wofür ist <code>&lt;ol&gt;</code>?",["eine Liste mit Punkten","ein Bild","eine Liste mit Zahlen"],2],
      ["Wofür ist <code>&lt;style&gt;</code>?",["das Aussehen (CSS)","ein Absatz","der Titel"],0]]}),
    memoryPaare({titel:"Tag-Memory",punkte:10,auftrag:"Dreh zwei Karten um: Finde zu jedem Tag, wofür er da ist.",
      paare:[["<h1>","die größte Überschrift","<h1>Mein Hobby</h1>"],["<p>","ein Absatz Text","<p>Ich spiele Fußball.</p>"],["<li>","ein Eintrag in einer Liste","<li>Training</li>"],
        ["<a>","ein Link zu einer anderen Seite",'<a href="team.html">Team</a>'],["<img>","ein Bild",'<img src="ball.png" alt="Ball">'],["<title>","der Name im Browser-Tab","<title>Mein Hobby</title>"]]}),
    erklaerTipp({titel:"Tags erklären – wie in der Arbeit",punkte:15,auftrag:"In der Arbeit schreibst du selbst. Erklär jeden Tag in ein paar Wörtern – die App prüft mit.",
      karten:[["<p>",/absatz|text|abschnitt/,"ein Absatz (Text)"],["<li>",/liste|punkt|eintrag|aufz/,"ein Eintrag (Punkt) in einer Liste"],["<a>",/link|verlink|verweis|andere seite|weiterleit/,"ein Link zu einer anderen Seite"],
        ["<img>",/bild|foto|grafik/,"ein Bild"],["<title>",/titel|tab|reiter|name|browser/,"der Name oben im Browser-Tab"],["<h2>",/[üu]e?berschrift|headline|titel/,"eine kleinere Überschrift"],
        ["<ul>",/liste/,"eine Liste mit Punkten"],["<body>",/sicht|inhalt|k[öo]rper|alles|seite/,"alles, was man auf der Seite sieht"]],
      merke:"Kurz und klar reicht: <b>&lt;a&gt;</b> = ein Link zu einer anderen Seite. Ganze Sätze sind nicht nötig."}),
    codePuzzle({titel:"Grundgerüst-Puzzle",punkte:10,auftrag:"Das Grundgerüst kommt sicher in der Arbeit. Bau es aus den Stücken – in der richtigen Reihenfolge!",
      runden:[{ziel:[[i7Ico("datei","mini"),"Kopf","mit Titel"]],teile:["<!DOCTYPE html>","<html>","<head>","<title>Mein Hobby</title>","</head>"],extra:["<body>"],warum:"Erst kommt der Kopf (head), danach der Körper (body).",vorschau:'<div class="cp2-hin">Im Browser-Tab steht: <b>Mein Hobby</b></div>'},
        {ziel:[[i7Ico("datei","mini"),"Körper","und Ende"]],teile:["<body>","<h1>Mein Hobby</h1>","</body>","</html>"],extra:["</head>","<html>"],warum:"Der head ist schon zu. Jetzt nur noch body und das Ende.",vorschau:'<b style="font:400 1.6rem \'Lilita One\',sans-serif">Mein Hobby</b>'}],
      merke:"<b>DOCTYPE</b> → <b>html</b> → <b>head</b> (mit title) → <b>body</b> (alles Sichtbare) → alles wieder zu."}),
    lueckenCode({titel:"Gerüst-Lücken",punkte:10,auftrag:"Genau wie in der Arbeit: Tipp die fehlenden Tags in die Lücken.",
      runden:["<!DOCTYPE html>\n<[[html]]>\n  <[[head]]>\n    <title>Meine Seite</title>\n  </[[head]]>\n  <[[body]]>\n    <h1>Hallo</h1>\n  </[[body]]>\n</[[html]]>",
        "<!DOCTYPE html>\n<html>\n  <head>\n    <[[title]]>Mein Verein</[[title]]>\n  </head>\n  <body>\n    <[[h1]]>Mein Verein</[[h1]]>\n    <[[p]]>Wir trainieren montags.</[[p]]>\n  </body>\n</html>",
        "<[[!DOCTYPE html]]>\n<[[html]]>\n  <[[head]]>\n    <[[title]]>Ferien</[[title]]>\n  </[[head]]>\n  <[[body]]>\n    <h1>Ferien</h1>\n  </[[body]]>\n</[[html]]>"],
      merke:"Was aufgeht, geht wieder zu – in umgekehrter Reihenfolge: zuerst <code>&lt;/head&gt;</code>, ganz am Ende <code>&lt;/html&gt;</code>."}),
    bugJagd({titel:"Fehlersuche 1",punkte:15,auftrag:"Fünf Fehler – wie in der Arbeit. Klick genau auf die falsche Stelle!",
      code:['<h2>Meine Hobbys[[</h3>|</h2>|h2 auf, also h2 zu.]]','<p>Ich spiele gern Basketball.[[<p>|</p>|Der schließende Tag braucht einen Schrägstrich: </p>.]]','<ul>','  <li>Training</li>','  <li>Spiele</li>','[[</ol>|</ul>|Die Liste fängt mit <ul> an – also </ul>.]]','<img [[scr|src|Es heißt src (source = Quelle), nicht scr.]]="ball.png" alt="Ball">','<a href=[[https://wikipedia.de"|"https://wikipedia.de"|Vor https fehlt das Anführungszeichen.]]>Mehr dazu</a>']}),
    blitz({titel:"Fehler begründen",punkte:10,auftrag:"In der Arbeit musst du aufschreiben, WAS falsch ist. Welche Begründung passt?",fragen:[
      ["<code>&lt;h1&gt;Mein Hund&lt;/h2&gt;</code>",["Anfang und Ende passen nicht zusammen","Hunde sind verboten","Der Text ist zu kurz"],0],
      ["<code>&lt;p&gt;Hallo&lt;p&gt;</code>",["Beim schließenden Tag fehlt der Schrägstrich","Hallo ist kein Wort","p gibt es nicht"],0],
      ["<code>&lt;img scr=\"hund.png\"&gt;</code>",["Es muss src heißen","Das Bild ist zu groß","img braucht ein Ende-Tag"],0],
      ["<code>&lt;a href=\"https://wdr.de&gt;WDR&lt;/a&gt;</code>",["Hinter der Adresse fehlt das Anführungszeichen","WDR ist falsch geschrieben","Links brauchen kein href"],0],
      ["<code>&lt;ul&gt;&lt;li&gt;Eis&lt;/li&gt;&lt;/ol&gt;</code>",["Die Liste beginnt mit ul, endet aber mit ol","Eis ist kein Listeneintrag","li muss groß geschrieben werden"],0],
      ["<code>&lt;titel&gt;Ferien&lt;/titel&gt;</code>",["Der Tag heißt title, nicht titel","Ferien gehört in den body","titel braucht kein Ende"],0]],
      merke:"Eine gute Begründung nennt die Stelle und sagt, wie es richtig wäre: „Es muss <code>&lt;/p&gt;</code> heißen.“"}),
    bugJagd({titel:"Fehlersuche 2",punkte:15,auftrag:"Neue Seite, neue Fehler. Fünf Stück – klick genau drauf!",
      code:["<head>","  <title>Mein Verein[[</titel>|</title>|Es heißt title, nicht titel.]]","</head>","<body>","  <h1>FC Homberg[[</h2>|</h1>|h1 auf, also h1 zu.]]",'  <img src="team.png" [[alt=Mannschaft|alt="Mannschaft"|Der alt-Text gehört in Anführungszeichen.]]>',"  <p>Training ist montags.[[</b>|</p>|Ein Absatz endet mit </p>.]]","  <ol>","    [[<il>|<li>|Ein Listeneintrag heißt <li>.]]Montag</li>","  </ol>",'  <a [[herf|href|Es heißt href.]]="kontakt.html">Kontakt</a>',"</body>"]}),
    fliessband({titel:"HTML oder CSS?",punkte:10,tempo:60,leiste:"HTML oder CSS?",auftrag:"Was macht man mit HTML (was auf der Seite ist), was mit CSS (wie es aussieht)? Ab in die richtige Kiste!",
      toepfe:[["h","HTML",I7_ICONS.datei],["c","CSS",I7_ICONS.pinsel]],
      karten:[["ein Bild einfügen","","h","ein Bild einfügen"],["den Hintergrund färben","","c","den Hintergrund färben"],["eine Liste bauen","","h","eine Liste bauen"],["die Schriftart bestimmen","","c","die Schriftart bestimmen"],
        ["einen Link setzen","","h","einen Link setzen"],["die Textfarbe ändern","","c","die Textfarbe ändern"],["eine Überschrift einbauen","","h","eine Überschrift einbauen"],["Text in die Mitte rücken","","c","Text in die Mitte rücken"],
        ["einen Absatz schreiben","","h","einen Absatz schreiben"],["die Schrift größer machen","","c","die Schrift größer machen"],["den Seitentitel festlegen","","h","den Seitentitel festlegen"],["dem Bild runde Ecken geben","","c","dem Bild runde Ecken geben"]],
      merke:"<b>HTML</b> = was auf der Seite ist (Inhalt). <b>CSS</b> = wie es aussieht (Farben, Schrift, Größe)."}),
    labor({titel:"Eine Liste schreiben",punkte:10,...L,
      auftrag:"Die Liste mit Punkten steht schon. Schreib in jede gelbe Zeile einen Eintrag deiner Wahl.",
      luecke:F=>lbLuecke(F,"uebung.html","    <ul>\n      <li></li>\n      <li></li>\n      <li></li>\n    </ul>",{vor:/<\/body>/}),zeileF:UZ,
      schritte:[["Zwischen jedes `<li>` und `</li>` ein Wort, zum Beispiel `Pizza`",F=>[...D(F).querySelectorAll("ul li")].filter(l=>l.textContent.trim()).length>=3]],
      tipp:"Klick zwischen <code>&lt;li&gt;</code> und <code>&lt;/li&gt;</code> und tipp ein Wort. Das machst du dreimal.",
      merke:"<code>&lt;ul&gt;</code> macht eine Liste mit Punkten. Jeder Eintrag steht in <code>&lt;li&gt;…&lt;/li&gt;</code>. Genau das wird in der Arbeit gefragt.",
      vorher:leeren,
      pruef:F=>[...D(F).querySelectorAll("ul")].some(u=>[...u.querySelectorAll("li")].filter(l=>l.textContent.trim()).length>=3)&&/<\/ul>/i.test(F["uebung.html"]),
      teil:F=>/<ol/i.test(F["uebung.html"])?"Das ist eine Liste mit Zahlen. Gefragt ist eine mit Punkten.":(F["uebung.html"].match(/<li>/gi)||[]).length>0?"Prüf: drei Einträge, jeder mit <code>&lt;li&gt;</code> und <code>&lt;/li&gt;</code>, außen <code>&lt;ul&gt;</code>…<code>&lt;/ul&gt;</code>.":"",
      gut:"Genau so steht es in der Arbeit richtig.",
      loesung:F=>{F["uebung.html"]=LEER.replace("<body>\n","<body>\n    <ul>\n      <li>Pizza</li>\n      <li>Döner</li>\n      <li>Sushi</li>\n    </ul>\n")}}),
    labor({titel:"Eine Liste mit Zahlen",punkte:10,auch:/\bul\b/,...L,
      auftrag:"Mach aus deiner Punkte-Liste eine Zahlen-Liste mit 4 Einträgen.",
      luecke:F=>{let h=F["uebung.html"]||LEER;if(!/<(ul|ol)/i.test(h))h=h.replace("</body>","  <ul>\n      <li>Pizza</li>\n      <li>Döner</li>\n      <li>Sushi</li>\n    </ul>\n  </body>");F["uebung.html"]=h.replace(/(\n[ \t]*)<\/(ul|ol)>/i,"$1  <li></li>$1</$2>")},zeileF:UZ,
      schritte:[["Tausch oben `<ul>` gegen `<ol>` und unten `</ul>` gegen `</ol>`",F=>/<ol/i.test(F["uebung.html"])&&/<\/ol>/i.test(F["uebung.html"])],["Füll die neue gelbe Zeile mit deinem 4. Eintrag",F=>[...D(F).querySelectorAll("li")].filter(l=>l.textContent.trim()).length>=4]],
      tipp:"Eine Liste mit Zahlen beginnt mit <code>&lt;ol&gt;</code> (ordered list) – die Einträge bleiben <code>&lt;li&gt;</code>.",
      pruef:F=>[...D(F).querySelectorAll("ol")].some(u=>[...u.querySelectorAll("li")].filter(l=>l.textContent.trim()).length>=4)&&/<\/ol>/i.test(F["uebung.html"]),
      teil:F=>/<ol/i.test(F["uebung.html"])?"Prüf: vier Einträge mit <code>&lt;li&gt;</code>, am Ende <code>&lt;/ol&gt;</code>.":/<ul/i.test(F["uebung.html"])?"Das ist noch die Liste mit Punkten. Für Zahlen brauchst du <code>&lt;ol&gt;</code>.":"",
      merke:"<code>&lt;ul&gt;</code> = Punkte, <code>&lt;ol&gt;</code> = Zahlen. Die Einträge sind bei beiden <code>&lt;li&gt;</code>.",
      gut:"Top 4 steht!",
      loesung:F=>{F["uebung.html"]=LEER.replace("<body>\n","<body>\n    <ol>\n      <li>Minecraft</li>\n      <li>Fortnite</li>\n      <li>FIFA</li>\n      <li>Mario Kart</li>\n    </ol>\n")}}),
    labor({titel:"Einen Link schreiben",punkte:10,...L,
      auftrag:"Der Link „Meine Videos“ soll die Datei videos.html öffnen. Füll das Ziel aus.",
      luecke:F=>lbLuecke(F,"uebung.html",'    <a href="">Meine Videos</a>',{vor:/<\/body>/},F=>lbLink(F,"uebung.html","videos.html")),zeileF:UZ,
      schritte:[["In der gelben Zeile zwischen die Anführungszeichen `\"\"` tippst du `videos.html`",F=>lbLink(F,"uebung.html","videos.html")]],
      tipp:"<code>&lt;a href=\"Datei\"&gt;Text&lt;/a&gt;</code> – bei einer Datei im selben Ordner reicht ihr Name.",
      merke:"Im <b>href</b> steht, wohin der Link führt. Zwischen <code>&gt;</code> und <code>&lt;/a&gt;</code> steht der Text, den man sieht.",
      pruef:F=>lbLink(F,"uebung.html","videos.html")&&[...D(F).querySelectorAll("a")].some(a=>a.textContent.trim()==="Meine Videos"),
      teil:F=>/<a/i.test(F["uebung.html"])?"Prüf genau: <code>videos.html</code> im href (mit Anführungszeichen), „Meine Videos“ zwischen den Tags.":"",
      gut:"Perfekt – genau so geht es in der Arbeit.",
      loesung:F=>{F["uebung.html"]=F["uebung.html"].replace("</body>",'  <a href="videos.html">Meine Videos</a>\n  </body>')}}),
    labor({titel:"Eine CSS-Regel schreiben",punkte:10,...L,
      auftrag:"Die ganze Seite soll einen hellgrünen Hintergrund bekommen. Füll die Lücke in der CSS-Regel.",
      luecke:F=>{const h=F["uebung.html"]||LEER;if(!/<\/style>/i.test(h))F["uebung.html"]=h.replace("</head>","  <style>\n      body { background-color: ; }\n    </style>\n  </head>");else lbLuecke(F,"uebung.html","      body { background-color: ; }",{vor:/<\/style>/},F=>hat(F,"body","background-color","lightgreen"))},zeileF:UZ,
      schritte:[["Nach `background-color:` tippst du `lightgreen`",F=>hat(F,"body","background-color","lightgreen")]],
      tipp:"<code>&lt;style&gt; body { background-color: lightgreen; } &lt;/style&gt;</code> – zwischen <code>&lt;head&gt;</code> und <code>&lt;/head&gt;</code>.",
      pruef:F=>hat(F,"body","background-color","lightgreen")&&/<head>[\s\S]*<style[\s\S]*<\/head>/i.test(F["uebung.html"]),
      teil:F=>/<style/i.test(F["uebung.html"])?"Prüf: <code>body { background-color: lightgreen; }</code> – mit Doppelpunkt, Semikolon und geschweiften Klammern, im head.":"",
      merke:"Eine CSS-Regel: <b>wer</b> (body) <b>{ was: wie; }</b>. Für die ganze Seite nimmt man <code>body</code>.",
      gut:"Grün! Diese Regel kannst du jetzt im Schlaf.",
      loesung:F=>{F["uebung.html"]=F["uebung.html"].replace("</head>","  <style>\n      body { background-color: lightgreen; }\n    </style>\n  </head>")}}),
    webWisch({titel:"Echt oder Falle?",punkte:10,klein:"Link",oben:k=>{const h=(k[0].match(/href="([^"]*)"/)||[])[1]||"",t=(k[0].match(/&gt;([^&]*)&lt;\/a/)||[])[1]||"";return`<div class="ph-vor"><small>So sieht man ihn im Browser:</small><u>${t}</u><span class="ph-status">Unten links beim Draufzeigen: <b>${h}</b></span></div>`},links:[I7_ICONS.kaputt,"Falle"],rechts:[I7_ICONS.haken,"echt"],
      auftrag:"Bonus-Frage der Arbeit: Ein Link kann etwas anderes zeigen, als er öffnet. Vergleich Linktext und href!",
      karten:[['&lt;a href="https://www.wdr.de"&gt;WDR&lt;/a&gt;',true,"Text und Ziel passen zusammen."],['&lt;a href="https://gratis-handy.win"&gt;Deine Bank&lt;/a&gt;',false,"Da steht „Bank“, es öffnet aber eine ganz fremde Seite."],
        ['&lt;a href="https://www.wikipedia.de"&gt;Wikipedia&lt;/a&gt;',true,"Text und Ziel passen zusammen."],['&lt;a href="https://login-paypa1.ru"&gt;PayPal&lt;/a&gt;',false,"paypa1 mit einer 1 – eine gefälschte Seite."],
        ['&lt;a href="hausaufgaben.html"&gt;Hausaufgaben&lt;/a&gt;',true,"Eine Datei im selben Ordner – alles in Ordnung."],['&lt;a href="https://free-skins.xyz"&gt;Schulportal&lt;/a&gt;',false,"Das ist nicht das Schulportal. Hier sollen Passwörter geklaut werden."],
        ['&lt;a href="https://www.tagesschau.de"&gt;Nachrichten&lt;/a&gt;',true,"Die Tagesschau bringt Nachrichten – passt."],['&lt;a href="https://amaz0n-gewinn.de"&gt;Amazon&lt;/a&gt;',false,"amaz0n mit einer Null – eine Falle."]],
      merke:"Der Linktext kann lügen – das Ziel steht im <b>href</b>. Darum vor dem Klicken mit der Maus drauf zeigen und unten links die echte Adresse lesen."}),
    labor({titel:"Probe-Arbeit: Eine ganze Seite",punkte:25,files:{"probe.html":""},offen:"probe.html",ansicht:"probe.html",
      auftrag:"Die Generalprobe: Das Gerüst steht. Füll alle Lücken für eine Seite über dein Lieblingsspiel.",
      luecke:F=>{if(!/<body/i.test(F["probe.html"]||""))F["probe.html"]=PROBE_L},zeileF:F=>lbLueckeZeile(F,"probe.html"),
      schritte:[["Bei `<title>`: der Name deines Spiels",F=>{const s=ganzeSeite(F);return s.geruest&&s.title}],["Eine Farbe nach `background-color:`, z. B. `lightyellow`",F=>ganzeSeite(F).css],["`<h1>` = Name des Spiels, `<p>` = ein Satz dazu",F=>{const s=ganzeSeite(F);return s.h1&&s.p}],["Drei Wörter in die Liste",F=>ganzeSeite(F).ul],["Link-Ziel mit `https://`, z. B. `https://www.wikipedia.de`",F=>ganzeSeite(F).a]],
      tipp:"Arbeite von oben nach unten: jede gelbe Lücke einmal füllen.",
      merke:"Wenn du das kannst, kannst du die ganze Arbeit.",
      pruef:F=>Object.values(ganzeSeite(F)).every(Boolean),gut:"Generalprobe bestanden. Du bist bereit für die Arbeit!",
      loesung:F=>{F["probe.html"]=PROBE}}),
    blitz({titel:"Prompt-Check: Lernen mit KI",punkte:5,auftrag:"Du willst mit einer KI für die Arbeit üben. Welcher Prompt hilft dir wirklich?",fragen:[
      ["Du willst üben. Welcher Prompt ist besser?",["„Gib mir 5 Fehlersuch-Aufgaben zu HTML für Klasse 7, ohne Lösung.“","„HTML!!!“","„Mach meine Hausaufgaben.“"],0],
      ["Du verstehst <code>&lt;ol&gt;</code> nicht. Welcher Prompt ist besser?",["„Liste???“","„Erklär mir in zwei Sätzen den Unterschied zwischen ul und ol, mit Beispiel.“","„Was ist alles in HTML?“"],1],
      ["Die KI sagt: „title steht im body.“ Was tust du?",["glauben","im Heft nachschauen – der title steht im head","die Arbeit so schreiben"],1],
      ["Was hilft beim Lernen am meisten?",["die KI alles lösen lassen","selbst lösen und die KI nur zum Prüfen fragen","gar nicht üben"],1]]}),
    blitz({titel:"Große Blitzrunde",punkte:10,auftrag:"Zum Schluss: zehn Fragen quer durch alles.",fragen:[
      ["Welche Endung hat eine Webseite?",[".txt",".html",".png"],1],
      ["Welche Taste lädt eine Seite neu?",["F5","F12","Strg + U"],0],
      ["Was zeigt <code>Strg + U</code>?",["den Quelltext","ein neues Fenster","die Lautstärke"],0],
      ["Was macht der Browser mit deinen Zeilenumbrüchen im Code?",["er zeigt sie","er ignoriert sie","er macht Absätze"],1],
      ["Wie viele Überschriften-Größen gibt es?",["3","6","10"],1],
      ["Was steht in <code>src</code>?",["der Dateiname des Bildes","der alt-Text","die Breite"],0],
      ["Wo steht der <code>style</code>-Bereich?",["im body","im head","im title"],1],
      ["Was steht am Ende jeder CSS-Zeile?",["ein Punkt","ein Semikolon ;","ein Komma"],1],
      ["Was ist ein Tag?",["ein Befehl in spitzen Klammern","ein Wochentag","eine Datei"],0],
      ["Ändert F12 die echte Webseite?",["ja, für alle","nein, nur bei mir","nur am Wochenende"],1]]}),

    /* ===== Profi-Zone: für alle, die schneller sind (zählt voll) ===== */
    erklaerTipp({titel:"Profi: Fachwörter erklären",punkte:15,auftrag:"Profis kennen nicht nur Tags, sondern auch die Fachwörter. Erklär sie in ein paar Wörtern.",
      karten:[["href",/ziel|adresse|link|wohin|datei|seite/,"das Ziel eines Links"],["src",/quelle|datei|bild|pfad|name/,"die Bilddatei (Quelle) bei img"],["alt",/beschreib|text|blind|ersatz|vorlese|nicht (geladen|angezeigt)/,"der Ersatztext, der das Bild beschreibt"],
        ["CSS",/aussehen|design|farb|gestalt|schrift|style|stil/,"die Sprache für das Aussehen einer Seite"],["Browser",/programm|app|seiten (an|öffn)|internet|anzeig|öffnet|chrome|firefox|safari|edge/,"das Programm, das Webseiten anzeigt"],["Quelltext",/code|html|text der seite|hinter|strg|bauplan/,"der HTML-Code hinter einer Seite"]],
      merke:"Fachwörter in einem Satz erklären können – das bringt in der Arbeit sichere Punkte."}),
    bugJagd({titel:"Profi: CSS-Fehler",punkte:15,auftrag:"Jetzt im CSS: fünf Fehler. Klick genau drauf!",
      code:["<style>","  body {","    [[backgroud-color|background-color|Es heißt background – mit n.]]: lightblue;","    color: navy[[,|;|Am Ende jeder CSS-Zeile steht ein Semikolon.]]","    font-family: Verdana;","  [[)|}|Die Regel endet mit einer geschweiften Klammer }.]]","  h1 { [[colour|color|In CSS heißt es color – amerikanisch, ohne u.]]: darkred; }","  img { width[[=|:|Zwischen Eigenschaft und Wert steht ein Doppelpunkt.]] 200px; }","</style>"]}),
    labor({titel:"Profi: Bild mit alt und Größe",punkte:15,...L,assets:["ball.png"],
      auftrag:"Im Ordner liegt ball.png. Bau es mit alt-Text ein und mach es mit CSS genau 150px breit.",
      schritte:[["Im body: `<img src=\"ball.png\" alt=\"...\">`",F=>[...D(F).querySelectorAll("img")].some(i=>(i.getAttribute("src")||"").trim()==="ball.png"&&(i.getAttribute("alt")||"").trim().length>1)],["Im `<style>`: `img { width: 150px; }`",F=>hat(F,"img","width","150px")]],
      pruef:F=>[...D(F).querySelectorAll("img")].some(i=>(i.getAttribute("src")||"").trim()==="ball.png"&&(i.getAttribute("alt")||"").trim().length>1)&&hat(F,"img","width","150px"),
      gut:"Bild mit alt-Text und fester Breite – Profi-Arbeit.",
      loesung:F=>{let h=F["uebung.html"];if(!/<img[^>]*ball\.png/i.test(h))h=h.replace("</body>",'  <img src="ball.png" alt="Ein Fußball">\n  </body>');if(/<\/style>/i.test(h))h=h.replace(/<\/style>/i,"  img { width: 150px; }\n    </style>");else h=h.replace("</head>","  <style>\n      img { width: 150px; }\n    </style>\n  </head>");F["uebung.html"]=h}}),
    labor({titel:"Profi: Zwei Seiten verbinden",punkte:20,files:{"start.html":LEER.replace("Übung","Start").replace("<body>\n","<body>\n    <h1>Start</h1>\n"),"galerie.html":LEER.replace("Übung","Galerie").replace("<body>\n","<body>\n    <h1>Galerie</h1>\n")},offen:"start.html",ansicht:"start.html",
      auftrag:"Zwei Seiten, eine Website: Verbinde start.html und galerie.html hin und zurück und klick dich durch.",
      schritte:[["In `start.html`: Link zu `galerie.html`",F=>lbLink(F,"start.html","galerie.html")],["In `galerie.html`: Link zurück zu `start.html`",F=>lbLink(F,"galerie.html","start.html"),"galerie.html"],["Klick dich im Browser hin und zurück",(F,s)=>s.geklickt.join(">").includes("galerie.html>start.html")]],
      pruef:F=>lbLink(F,"start.html","galerie.html")&&lbLink(F,"galerie.html","start.html"),tour:"galerie.html>start.html",ok:"Beide Links sind da. Klick dich einmal hin und zurück!",
      gut:"Eine echte kleine Website. Viel Erfolg in der Arbeit!",
      loesung:F=>{F["start.html"]=F["start.html"].replace("</body>",'  <a href="galerie.html">Zur Galerie</a>\n  </body>');F["galerie.html"]=F["galerie.html"].replace("</body>",'  <a href="start.html">Zurück</a>\n  </body>')}}),
  ]});
}
