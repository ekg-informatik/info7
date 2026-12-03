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

station({id:"projekt1",nr:19,ico:"🗺️",titel:"Projekt I: Planen",kapitel:"projekt",
  kurz:"Thema wählen, drei Seiten planen und die Startseite ganz allein beginnen",
  klp:"Informatiksysteme: ein eigenes Informatiksystem (Website) planen und mit HTML umsetzen",
  schritte:[
    themaWahl({titel:"Dein Thema",punkte:5,auftrag:"In den nächsten drei Stunden baust du deine eigene Website. Wähl ein Thema, über das du etwas weißt."}),
    seitenPlan({titel:"Drei Seiten planen",punkte:10,auftrag:"Deine Website bekommt drei Seiten. Plan für jede Seite: Dateiname, Überschrift und was darauf kommt."}),
    labor({titel:"Das Grundgerüst – ganz allein",punkte:20,files:LEER,offen:"index.html",ansicht:"index.html",pflicht:true,
      auftrag:"Die Datei index.html ist leer. Schreib das ganze Grundgerüst selbst: DOCTYPE, html, head mit title, body mit h1 und einem Absatz.",
      tipp:`Das Grundgerüst: <code>${lbEsc(SPICK).replace(/\n/g," ")}</code>`,
      pruef:F=>{const h=F["index.html"]||"",d=lbDoc(h);return/<!doctype html>/i.test(h)&&/<html/i.test(h)&&/<head/i.test(h)&&/<body/i.test(h)&&!!d.querySelector("title")?.textContent.trim()&&!!d.querySelector("h1")?.textContent.trim()&&!!d.querySelector("p")?.textContent.trim()},
      teil:F=>{const h=F["index.html"]||"";if(h.trim().length<10)return"";const d=lbDoc(h),f=[];
        if(!/<!doctype html>/i.test(h))f.push("&lt;!DOCTYPE html&gt;");if(!/<head/i.test(h))f.push("head");if(!d.querySelector("title")?.textContent.trim())f.push("title");
        if(!/<body/i.test(h))f.push("body");if(!d.querySelector("h1")?.textContent.trim())f.push("h1");if(!d.querySelector("p")?.textContent.trim())f.push("p");
        return f.length?"Es fehlt noch: <code>"+f.join("</code>, <code>")+"</code>":""},
      gut:"Grundgerüst steht – ganz ohne Vorlage. Stark!",
      loesung:F=>{F["index.html"]=`<!DOCTYPE html>\n<html>\n  <head>\n    <title>Basketball</title>\n  </head>\n  <body>\n    <h1>Basketball</h1>\n    <p>Basketball ist ein schneller Teamsport.</p>\n  </body>\n</html>`}}),
    labor({titel:"Mehr Inhalt",punkte:15,files:LEER,offen:"index.html",ansicht:"index.html",pflicht:true,
      auftrag:"Füll deine Startseite: mindestens drei Absätze über dein Thema und eine Liste mit drei Punkten.",
      tipp:"Absatz: <code>&lt;p&gt;Text&lt;/p&gt;</code> · Liste: <code>&lt;ul&gt;&lt;li&gt;Eins&lt;/li&gt;&lt;li&gt;Zwei&lt;/li&gt;&lt;li&gt;Drei&lt;/li&gt;&lt;/ul&gt;</code>",
      pruef:F=>pf(F,"3 Absätze")&&[...lbDoc(F["index.html"]).querySelectorAll("ul,ol")].some(l=>l.querySelectorAll("li").length>=3),
      teil:F=>pf(F,"3 Absätze")?"Jetzt noch eine Liste mit drei Punkten.":"",
      gut:"Deine Startseite hat jetzt richtig Inhalt.",
      loesung:F=>{F["index.html"]=F["index.html"].replace("</body>","  <p>Man spielt fünf gegen fünf.</p>\n    <p>Ein Korb zählt zwei oder drei Punkte.</p>\n    <ul><li>Ball</li><li>Korb</li><li>Team</li></ul>\n  </body>")}}),
    blitz({titel:"Blitzrunde",punkte:10,auftrag:"Sechs schnelle Fragen zum Grundgerüst.",fragen:[
      ["Wie heißt die Startseite?",["index.html","start.html","seite1.txt"],0],
      ["Was gehört in den head?",["die h1","der title","die Liste"],1],
      ["Was gehört in den body?",["alles, was man sieht","nur der title","gar nichts"],0],
      ["Womit beginnt jede HTML-Datei?",["<code>&lt;body&gt;</code>","<code>&lt;!DOCTYPE html&gt;</code>","<code>&lt;h1&gt;</code>"],1],
      ["Welcher Tag macht eine Liste mit Punkten?",["<code>&lt;ol&gt;</code>","<code>&lt;li&gt;</code>","<code>&lt;ul&gt;</code>"],2],
      ["Wo erscheint der title?",["oben im Browser-Tab","ganz groß auf der Seite","gar nicht"],0]]}),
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
    bugJagd({titel:"Bug-Jagd",punkte:15,auftrag:"Diese Projektseite hat fünf Fehler. Klick sie an!",ordner:["index.html","regeln.html","teams.html"],
      zeilen:[
        [["<h1>Basketball</h2>","<h1>Basketball</h1>","h1 auf, h2 zu – das passt nicht."]],
        [["<p>"],["<a href=\"index.html\">"],["Start"],["</a>"],[" | "],["<a href=\"Regeln.html\">","<a href=\"regeln.html\">","Dateinamen klein: regeln.html."],["Regeln"],["</a>"],["</p>"]],
        [["<p>Basketball ist ein Teamsport.<p>","<p>Basketball ist ein Teamsport.</p>","Der Absatz wird nie geschlossen: </p>."]],
        [["<ul>"]],[["  "],["<li>Ball</li>"]],[["  "],["<li>Korb</li>"]],
        [["</ol>","</ul>","Die Liste fängt mit <ul> an, also endet sie mit </ul>."]],
        [["<a href=\"www.nba.com\">","<a href=\"https://www.nba.com\">","Ein Link ins Internet braucht https:// vorne."],["NBA"],["</a>"]]]}),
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
