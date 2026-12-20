/* WP7 Stunde 21 · Projekt III: Prompt-Werkstatt (neu 06.12.2026, Konzept Talib 04.12.: simulierte KI, Prompt-Qualität bestimmt das Ergebnis).
   Spiele in src/stationen/00-weltraum2.js. Die Labore bauen auf der eigenen Planetenseite aus Stunde 20 weiter (erbe projekt2);
   wer 20 verpasst hat, bekommt eine fertige Seite aus seinem Planeten (pwNotSeite). Profi-Zone = Teile 17–20, zählen voll. */
{
const IX="index.html";
const D=F=>lbDoc(F[IX]||"");
const footerOk=F=>{const f=D(F).querySelector("footer");return!!f&&/\bki\b/i.test(f.textContent)};
const bildAlt=F=>[...D(F).querySelectorAll("img")].some(i=>(i.getAttribute("alt")||"").trim().length>1);
const absaetze=F=>[...D(F).querySelectorAll("p")].filter(p=>!p.querySelector("a")&&p.textContent.trim().length>=15).length;
const liste3=F=>[...D(F).querySelectorAll("ul,ol")].some(u=>u.querySelectorAll("li").length>=3);
const h2Ok=F=>!!D(F).querySelector("h2")?.textContent.trim();
const faktOk=F=>[...D(F).querySelectorAll("p")].some(p=>/fun ?fact/i.test(p.textContent)&&p.textContent.trim().length>=20);
const design=F=>["background-color","color","font-family"].every(e=>pwHat(pwCss(F[IX]),"body",e));
/* Seit 09.12.2026 (Talib: Code nur als Lücke): CSS-Werte müssen wirklich drinstehen, eine leere Lücke zählt nicht */
const hatW=(F,sel,eig)=>[...pwCss(F[IX]).matchAll(/([^{}]+)\{([^}]*)\}/g)].some(m=>m[1].split(",").some(x=>x.trim().toLowerCase()===sel)&&new RegExp("(^|[;\\s])"+eig+"\\s*:\\s*[^;\\s}]","i").test(m[2]));
const cssLuecke=(F,regel,fertig)=>{if(fertig(F))return;if(!/<\/style>/i.test(F[IX]||""))pwRegelRein(F,IX,"");lbLuecke(F,IX,"      "+regel,{vor:/<\/style>/})};
const LAB={files:pwNotSeite,erbe:"projekt2",offen:IX,ansicht:IX,assets:()=>[wkDatei(wkMein())]};

const FOLIEN21={einstieg:[
  {typ:"titel",titel:"Prompt-Werkstatt",unter:"Station 21",bild:"roboter",notiz:"Heute baut eine KI mit. Ihr seid die Chefs und gebt den Auftrag."},
  {titel:"Was ist ein Prompt?",punkte:["Der Auftrag, den du der KI gibst","Je genauer, desto besser das Ergebnis","Was fehlt, muss die KI raten"],bild:"plan",notiz:"Frage an die Klasse: Wer hat schon mal mit einer KI geschrieben? Wofür?"},
  {titel:"Wusstet ihr?",boah:"Jede Woche schreiben hunderte Millionen Menschen Prompts. Gut fragen ist eine neue Grundfertigkeit, so wie Lesen und Tippen.",bild:"browser",notiz:"Überleitung: Wer genau fragt, bekommt bessere Antworten. Das üben wir heute."},
  {titel:"Sechs Bausteine für gute Prompts",punkte:["Ziel und Thema","Aufbau und Aussehen","Zielgruppe und Details"],bild:"bausteine",notiz:"Beispiel vorlesen: „Mach eine Seite über den Mars“ gegen einen Prompt mit allen sechs Bausteinen."},
  {titel:"Aber Vorsicht",punkte:["Die KI kann sich irren und klingt trotzdem sicher.","Zahlen immer nachprüfen.","Keine Namen, Adressen oder Passwörter in den Chat."],bild:"lupe",notiz:"Die Station enthält einen Teil, in dem die KI eine falsche Zahl liefert. Mal sehen, wer es merkt."},
  {typ:"los",titel:"Los geht's!",unter:"App öffnen · Station 21",bild:"rakete"}],
 abschluss:[
  {titel:"Zeigt her!",punkte:["Wer hat den besten Prompt geschrieben?","Wo hat die KI geschummelt?"],bild:"zeigen",notiz:"Zwei Prompts vorlesen lassen, die Klasse sagt, welche Bausteine drin sind."},
  {typ:"merke",titel:"Merksatz",boah:"Du gibst den Auftrag, du prüfst das Ergebnis. Die KI ist ein Werkzeug.",bild:"merke"},
  {titel:"Nächstes Mal",punkte:["Mi 20.01.: Ihr präsentiert eure Planetenseite.","Überlegt euch: Was ist euer schönster Teil?"],bild:"zeigen"}]};
station({id:"projekt3",nr:21,ico:"🤖",titel:"Projekt III: Prompt-Werkstatt",kapitel:"projekt",folien:FOLIEN21,
  kurz:"Mit einer simulierten KI Planetenseiten bauen: genaue Prompts schreiben, KI-Antworten prüfen und KI-Tipps selbst einbauen",
  klp:"Informatik, Mensch und Gesellschaft: KI-Werkzeuge zielgerichtet nutzen und ihre Ergebnisse kritisch prüfen; Website mit HTML und CSS weiterentwickeln",
  schritte:[
    blitz({titel:"KI-Führerschein",punkte:10,auftrag:"Heute arbeitest du mit einer KI. Erst der Führerschein: acht schnelle Fragen.",fragen:[
      ["Was ist ein <b>Prompt</b>?",["der Auftrag, den du der KI gibst","ein Computer-Virus","eine Programmiersprache"],0],
      ["Kann eine KI Fehler machen?",["nein, nie","ja – und sie klingt dabei trotzdem sicher","nur am Wochenende"],1],
      ["Was macht einen guten Prompt aus?",["er ist möglichst kurz","er sagt genau, was ich will","er hat viele Ausrufezeichen"],1],
      ["Was gehört <b>nie</b> in einen Prompt?",["dein Passwort","das Thema","die Farben"],0],
      ["Die KI schreibt: „Der Mars hat 5 Monde.“ Was tust du?",["glauben","im Steckbrief nachprüfen","sofort auf die Seite schreiben"],1],
      ["Die Antwort der KI ist schlecht. Was hilft am meisten?",["aufgeben","den Prompt genauer machen","denselben Prompt nochmal schicken"],1],
      ["Woher „weiß“ eine KI etwas?",["sie hat aus riesigen Mengen Text gelernt","sie denkt wie ein Mensch","sie fragt heimlich die Lehrkraft"],0],
      ["Wer ist verantwortlich für das, was auf <b>deiner</b> Seite steht?",["die KI","du selbst","niemand"],1]],
      merke:"Eine KI ist ein Werkzeug: Sie ist schnell, kann sich aber irren. Du gibst den Auftrag – und du prüfst das Ergebnis."}),
    memoryPaare({titel:"Die sechs Prompt-Bausteine",punkte:10,auftrag:"Ein guter Prompt hat sechs Bausteine. Finde zu jedem Baustein das passende Beispiel.",
      paare:[["Ziel","„Erstelle eine Infoseite …“","Was soll die KI tun?"],["Thema","„… über den Mars …“","Worum geht es?"],["Aufbau","„… mit Bild und Liste …“","Welche Teile kommen hinein?"],
        ["Aussehen","„… dunkler Hintergrund …“","Farben und Schrift"],["Zielgruppe","„… für Klasse 5 …“","Für wen ist es?"],["Details","„… mit Fun Fact …“","Was soll besonders sein?"]],
      merke:"<b>Ziel</b>, <b>Thema</b>, <b>Aufbau</b>, <b>Aussehen</b>, <b>Zielgruppe</b>, <b>Details</b>: Je mehr davon im Prompt steht, desto weniger muss die KI raten."}),
    promptDetektiv({titel:"Prompt-Detektiv",punkte:10,auftrag:"Links siehst du, was gewünscht war, rechts, was die KI gebaut hat. Welcher Baustein fehlte im Prompt?",
      runden:[{ziel:["z_seite","t_mein","a_bild","a_liste","f_dunkel","f_gold","w_k5"],weg:"farbe",warum:"Genau: Ohne <b>Aussehen</b> nimmt die KI weiß und schwarz – langweilig."},
        {ziel:["z_seite","t_jupiter","a_bild","a_abs","w_k5"],weg:"thema",warum:"Genau: Ohne <b>Thema</b> rät die KI den Planeten – und liegt daneben."},
        {ziel:["z_seite","t_mein","a_bild","a_abs","a_liste","w_k5"],weg:"aufbau",warum:"Genau: Ohne <b>Aufbau</b> gibt es nur Überschrift und einen Absatz."},
        {ziel:["z_seite","t_venus","a_bild","a_abs","w_k5"],weg:"wer",warum:"Genau: Ohne <b>Zielgruppe</b> schreibt die KI lang und nichtssagend."},
        {ziel:["z_seite","t_mein","a_bild","d_fakt","f_hell","w_k5"],weg:"detail",warum:"Genau: Den Fun Fact gibt es nur, wenn man ihn als <b>Detail</b> nennt."},
        {ziel:["z_seite","t_erde","a_bild","a_liste","w_k5"],weg:"ziel",warum:"Genau: Ohne <b>Ziel</b> weiß die KI nicht mal, dass sie eine Seite bauen soll."}],
      merke:"Was im Prompt fehlt, muss die KI <b>raten</b>. Und Raten geht oft schief."}),
    promptBauer({titel:"Dein erster Auftrag",punkte:15,auftrag:"Bau einen Prompt, damit die KI genau die Seite in der Mitte baut. Tipp Bausteine an und schick ab!",
      missionen:[["z_seite","t_mein","a_bild","a_liste","w_k5"]],
      merke:"Schau dir das Ziel genau an und übersetze jedes Teil in einen Baustein: Bild → <b>mit einem Bild</b>, Liste → <b>mit Steckbrief-Liste</b>."}),
    promptRanking({titel:"Prompt-Ranking",punkte:10,auftrag:"Drei Prompts, eine KI. Welcher bringt das beste Ergebnis?",
      runden:[[["z_seite","t_mein","a_bild","a_liste","f_dunkel"],["z_seite","t_mein"],["t_alle","x_schnell"]],
        [["z_seite","t_mars","a_bild","w_k5","d_fakt"],["z_seite","t_mars","x_krass"],["z_seite","t_mars","a_bild","a_abs","x_bunt"]],
        [["z_seite","t_saturn","a_bild","a_liste","f_hell","f_rot","w_k5"],["z_seite","t_saturn","a_bild","f_hell"],["z_seite","t_saturn","a_bild","x_bunt","x_schnell","x_alle"]],
        [["z_seite","t_uranus","a_bild","w_k5"],["x_krass","t_alle","x_bunt","x_alle","x_schnell"],["z_seite","t_uranus","a_bild","a_abs","a_liste","x_bunt","x_schnell"]]],
      merke:"Länger ist nicht automatisch besser. Zähl die <b>guten</b> Bausteine – graue wie „schön bunt“ oder „bitte schnell!!!“ helfen nie."}),
    promptBauer({titel:"Auftrag: Nachtdesign",punkte:15,auftrag:"Die Agentur will deine Seite im Nachtdesign – für echte Weltraum-Forscher. Bau den Prompt!",
      missionen:[["z_seite","t_mein","a_bild","a_abs","f_dunkel","f_gold","w_profi"]],
      merke:"Farben immer genau nennen: Hintergrund, Schrift und Überschrift."}),
    codeInvasion({titel:"Prompt-Invasion",punkte:15,auftrag:"Die UFOs tragen Prompt-Wörter. Tipp sie ab – dann feuert dein Laser!",
      wellen:[{s:"ANGRIFF!",sub:"Prompt-Wörter!",woerter:["Erstelle","Infoseite","Bild","Liste","Thema","Prompt"],n:6},
        {s:"WELLE 2!",sub:"Ganze Bausteine!",woerter:["mit einem Bild","für Klasse 5","Überschrift gold","dunkler Hintergrund","mit Fun Fact"],n:5}],
      boss:"Erstelle eine Infoseite über den Mars",
      merke:"Wer schnell tippt, schreibt bessere Prompts – weil er sich traut, mehr Details hineinzuschreiben."}),
    kiCheck({titel:"Faktencheck",punkte:15,auftrag:"Die KI liefert Steckbriefe – mit Fehlern. Vergleich mit dem Steckbrief der Agentur und tipp die falschen Zeilen an.",
      runden:["mein","jupiter"],
      merke:"Eine KI erfindet manchmal Fakten und klingt dabei total sicher. Darum: <b>immer mit einer sicheren Quelle vergleichen</b>."}),
    nachbessern({titel:"Nachbessern",punkte:15,auftrag:"Die KI hat etwas gebaut, aber da stimmt etwas nicht. Welche Antwort an die KI hilft wirklich?",
      runden:[{start:["z_seite","t_mein","a_bild","a_abs","x_bunt"],problem:"Man kann den Text kaum lesen.",richtig:1,antworten:[["Mach es schöner.",null,"„Schöner“ – was heißt das? Die KI ändert nichts."],["Nimm einen dunklen Hintergrund mit heller Schrift statt bunter Farben.",s=>{s.bunt=0;s.bg="midnightblue";s.fg="white"}],["Noch bunter!!!",null,"Damit wird es nicht lesbarer."]]},
        {start:["z_seite","t_alle","a_bild","a_liste"],problem:"Das ist der falsche Planet!",richtig:1,antworten:[["Falsch!!!",null,"Was ist falsch? Die KI rät wieder."],["Nein: Die Seite soll über {mein} sein, nicht über {rat}.",(s,m)=>{s.planet=m}],["Mach eine andere Seite.",null,"Eine andere – welche? Die KI rät wieder."]]},
        {start:["z_seite","t_mein","a_abs","w_profi"],problem:"Die 5. Klasse versteht kein Wort.",richtig:0,antworten:[["Schreib es einfacher: für Kinder in Klasse 5, in kurzen Sätzen.",s=>{s.wer="k5"}],["Was soll das???",null,"Die KI weiß nicht, was sie ändern soll."],["Schreib mehr Text.",null,"Mehr Fachwörter helfen der 5. Klasse nicht."]]},
        {start:["z_seite","t_mein","a_abs","w_k5"],problem:"Es fehlen das Bild und der Steckbrief.",richtig:2,antworten:[["Da fehlt was.",null,"Was denn? Die KI kann nicht raten."],["Mach alles neu.",null,"Dann ist vielleicht auch das Gute weg."],["Füge ein Bild vom Planeten und eine Steckbrief-Liste hinzu.",s=>{s.img=1;s.ul=1}]]},
        {start:["z_seite","t_mein","a_bild","a_liste","f_dunkel","w_k5"],problem:"Man kommt nicht zur Rekorde-Seite.",richtig:0,antworten:[["Füge ganz unten einen Link zur Datei rekorde.html ein.",s=>{s.a=1}],["Link!!!",null,"Wohin soll der Link führen – und wo soll er stehen?"],["Mach es klickbar.",null,"Was soll klickbar sein?"]]}],
      merke:"Passt das Ergebnis nicht, sag der KI <b>genau</b>, was anders sein soll. „Mach es schöner“ hilft nie."}),
    promptBauer({titel:"Auftrag: Für die 5. Klasse",punkte:15,auftrag:"Die 5. Klasse lernt über den Saturn. Bau den Prompt für genau diese Seite!",
      missionen:[["z_seite","t_saturn","a_bild","a_abs","f_hell","f_rot","w_k5","d_fakt"]],
      merke:"Die <b>Zielgruppe</b> verändert den Text: Für die 5. Klasse schreibt die KI einfach und kurz."}),
    bugJagd({titel:"KI-Code mit Bugs",punkte:15,auftrag:"Die KI hat Code für eine Mars-Seite geschrieben. Klingt sicher – hat aber fünf Bugs. Klick genau auf die falsche Stelle!",ordner:["index.html","mars.png","rekorde.html"],
      code:["<style>","  body { background-color: midnightblue; color: white[[,|;|Am Ende jeder CSS-Zeile steht ein Semikolon ;]] }","  h1 { color: gold; }","</style>","<h1>Der Mars</h1>",
        '<img src="mars.png" alt=[[Der Mars|"Der Mars"|Der alt-Text gehört in Anführungszeichen.]]>',"<p>Der Mars hat [[5|2|Die KI hat sich geirrt: Der Mars hat 2 Monde. Fakten immer prüfen!]] Monde.</p>","<ul>","  <li>Platz: 4. Planet</li>","  <li>Ein Jahr: 687 Erdtage[[</il>|</li>|Es heißt </li> – list item.]]","</ul>",'<a href="rekorde.html">Zu den Rekorden[[</b>|</a>|Ein Link wird mit </a> geschlossen.]]']}),
    wkLabor({titel:"KI-Tipps einbauen",punkte:15,...LAB,
      auftrag:"Der KI-Coach schlägt vor: Überschrift in die Mitte, Bild mit runden Ecken. Füll die zwei Lücken im `<style>`-Bereich.",
      luecke:F=>{cssLuecke(F,"h1 { text-align: ; }",F=>hatW(F,"h1","text-align"));cssLuecke(F,"img { border-radius: ; }",F=>hatW(F,"img","border-radius"))},zeileF:F=>lbLueckeZeile(F,IX),
      schritte:()=>[["Gelbe Zeile bei h1: nach `text-align:` tippst du `center`",F=>hatW(F,"h1","text-align")],["Bei img: nach `border-radius:` tippst du `20px`",F=>hatW(F,"img","border-radius")]],
      tipp:"Klick in die Lücke zwischen <code>:</code> und <code>;</code> und tipp nur den Wert.",
      merke:"Die KI darf dir Tipps geben. Einbauen und verstehen musst du sie selbst. <code>text-align: center</code> = mittig, <code>border-radius</code> = runde Ecken.",
      pruef:F=>hatW(F,"h1","text-align")&&hatW(F,"img","border-radius"),
      teil:F=>hatW(F,"h1","text-align")?"Die Überschrift ist in der Mitte. Jetzt noch das Bild.":"",gut:"Sieht gleich viel professioneller aus!",
      loesung:F=>{F[IX]=(F[IX]||"").replace(/text-align:\s*;/,"text-align: center;").replace(/border-radius:\s*;/,"border-radius: 20px;");if(!hatW(F,"h1","text-align"))pwRegelRein(F,IX,"h1 { text-align: center; }");if(!hatW(F,"img","border-radius"))pwRegelRein(F,IX,"img { border-radius: 20px; }")}}),
    blitz({titel:"Darf das in den Prompt?",punkte:10,auftrag:"Was du einer KI schreibst, landet auf fremden Computern. Was ist okay, was lieber nicht?",fragen:[
      ["„Mein Planet ist der Mars.“",["okay","lieber nicht"],0],["„Mein Passwort ist tiger123.“",["okay","lieber nicht"],1],
      ["„Ich wohne in der Hauptstraße 12.“",["okay","lieber nicht"],1],["„Die Seite ist für Klasse 5.“",["okay","lieber nicht"],0],
      ["ein Foto von deinem Gesicht",["okay","lieber nicht"],1],["„Die Überschrift soll gold sein.“",["okay","lieber nicht"],0],
      ["der volle Name eines Mitschülers und was ihm Peinliches passiert ist",["okay","lieber nicht"],1],["dein Code mit einem Fehler darin",["okay","lieber nicht"],0]],
      merke:"In einen Prompt gehören Aufgaben und Fakten – <b>keine</b> Passwörter, Adressen, Fotos oder Infos über andere Menschen."}),
    wkLabor({titel:"Ehrlich bleiben",punkte:10,...LAB,
      auftrag:"Wer mit KI arbeitet, sagt das ehrlich. Deine Seite bekommt unten einen Fußbereich mit einem KI-Hinweis.",
      luecke:F=>{if(!D(F).querySelector("footer"))lbLuecke(F,IX,"    <footer></footer>",{vor:/<\/body>/});if(!hatW(F,"footer","font-size"))pwRegelRein(F,IX,"footer { font-size: 12px; }")},zeileF:F=>lbLueckeZeile(F,IX),
      schritte:()=>[["In die gelbe Zeile zwischen `<footer>` und `</footer>`: `Texte mit KI-Hilfe. Fakten geprüft.`",footerOk]],
      tipp:"Klick zwischen <code>&lt;footer&gt;</code> und <code>&lt;/footer&gt;</code>. Wichtig ist das Wort KI.",
      merke:"<code>&lt;footer&gt;</code> ist der Fußbereich ganz unten auf einer Seite. Dort stehen oft Quellen und Hinweise. Oben im style macht <code>footer { font-size: 12px; }</code> die Schrift dort klein.",
      pruef:F=>footerOk(F)&&hatW(F,"footer","font-size"),gut:"Ehrlich und sauber – so machen es Profis.",
      loesung:F=>{if(!footerOk(F)){if(/<footer><\/footer>/.test(F[IX]||""))F[IX]=F[IX].replace("<footer></footer>","<footer>Texte mit KI-Hilfe. Fakten geprüft.</footer>");else pwBodyRein(F,IX,"<footer>Texte mit KI-Hilfe. Fakten geprüft.</footer>")}F[IX]=F[IX].replace(/font-size:\s*;/,"font-size: 12px;");if(!hatW(F,"footer","font-size"))pwRegelRein(F,IX,"footer { font-size: 12px; }")}}),
    promptBauer({titel:"Boss-Auftrag",punkte:20,auftrag:"Der große Auftrag: Deine Planetenseite mit allem Drum und Dran. Schau genau hin – jedes Detail zählt!",
      missionen:[["z_seite","t_mein","a_bild","a_abs","a_liste","a_link","f_dunkel","f_gold","f_font","w_k5","d_fakt","d_unter"]],
      merke:"Profi-Prompts sind lang, aber jedes Wort hat eine Aufgabe: Ziel, Thema, Aufbau, Aussehen, Zielgruppe, Details."}),
    blitz({titel:"Blitzrunde",punkte:10,auftrag:"Acht schnelle Fragen. Wie viele schaffst du ohne Fehler?",fragen:[
      ["Welcher Baustein sagt, <b>für wen</b> die Seite ist?",["Ziel","Zielgruppe","Aufbau"],1],
      ["„mit Bild und Steckbrief-Liste“ ist der Baustein …",["Aufbau","Thema","Aussehen"],0],
      ["Was macht die KI, wenn das Thema fehlt?",["sie fragt immer nach","sie rät – oft falsch","gar nichts"],1],
      ["Welcher Prompt ist am genauesten?",["Mach was Cooles!","Erstelle eine Infoseite über den Mars für Klasse 5","Seite Mars bitte schnell!!!"],1],
      ["Die KI schreibt etwas über deinen Planeten. Was tust du?",["mit dem Steckbrief vergleichen","sofort übernehmen","die KI fragen, ob sie lügt"],0],
      ["Das Ergebnis passt nicht. Was hilft?",["genau sagen, was anders sein soll","„Nochmal!“ schreiben","den PC neu starten"],0],
      ["Welcher Tag ist der Fußbereich einer Seite?",["<code>&lt;footer&gt;</code>","<code>&lt;foot&gt;</code>","<code>&lt;end&gt;</code>"],0],
      ["Welche CSS-Zeile rückt die Überschrift in die Mitte?",["<code>text-align: center;</code>","<code>color: center;</code>","<code>font-family: center;</code>"],0]]}),

    /* ===== Profi-Zone: für alle, die schneller sind (zählt voll) ===== */
    promptTippen({titel:"Profi: Prompt selbst tippen",punkte:20,auftrag:"Keine Bausteine mehr: Schreib den Prompt selbst. Unten siehst du, was die KI verstanden hat.",
      missionen:[["z_seite","t_mein","a_bild","a_liste","f_dunkel","f_gold","w_k5"],["z_seite","t_merkur","a_abs","f_hell","w_k5","d_fakt"]],
      merke:"Echte KI-Werkzeuge haben keine Bausteine. Aber die sechs Bausteine im Kopf machen jeden Prompt besser."}),
    kiCheck({titel:"Profi: Faktencheck schwer",punkte:15,schwer:true,auftrag:"Jetzt sind nur Ziffern vertauscht. Der Steckbrief ist zu – aufklappen kostet einen Punkt.",
      runden:["neptun","venus"],merke:"Gerade bei Zahlen erfindet eine KI gern etwas. Profis prüfen jede Zahl nach."}),
    promptBauer({titel:"Profi: Doppel-Auftrag",punkte:15,auftrag:"Zwei Aufträge, zwei Planeten. Nur ein perfekter Prompt bringt dich weiter.",
      missionen:[["z_seite","t_neptun","a_bild","a_liste","f_dunkel","f_gold","w_profi","d_unter"],["z_seite","t_mond","a_abs","a_liste","a_link","f_hell","f_font","w_k5","d_fakt"]]}),
    wkLabor({titel:"Profi: Der letzte Schliff",punkte:20,...LAB,
      auftrag:()=>`Die Agentur will noch mehr: eine Zwischenüberschrift, den Fun Fact als Absatz und mehr Stil. Dein Fun Fact: „${wkP(wkMein()).saetze[2][1]}“`,
      schritte:()=>[["Über die Liste: `<h2>Steckbrief</h2>`",h2Ok],[`Ein Absatz mit deinem Fun Fact: \`<p>Fun Fact: ...</p>\``,faktOk],["Im `<style>`: `h2 { color: orange; }`",F=>pwHat(pwCss(F[IX]),"h2","color")],["Im `<style>`: `img { width: 200px; }`",F=>pwHat(pwCss(F[IX]),"img","width")],["Link zu `rekorde.html` und `<footer>` mit KI-Hinweis sind da",F=>lbLink(F,IX,"rekorde.html")&&footerOk(F)]],
      tipp:"<code>&lt;h2&gt;</code> ist eine kleinere Überschrift. Neue CSS-Regeln kommen in den <code>&lt;style&gt;</code>-Bereich im head.",
      merke:"<code>&lt;h1&gt;</code> gibt es einmal, <code>&lt;h2&gt;</code> so oft wie nötig: Zwischenüberschriften machen lange Seiten übersichtlich.",
      pruef:F=>h2Ok(F)&&faktOk(F)&&pwHat(pwCss(F[IX]),"h2","color")&&pwHat(pwCss(F[IX]),"img","width")&&lbLink(F,IX,"rekorde.html")&&footerOk(F),
      gut:"Abgenommen! Deine Planetenseite ist fertig.",
      loesung:F=>{if(!lbLink(F,IX,"rekorde.html")||!D(F).querySelector("h1"))F[IX]=pwNotSeite()[IX];
        if(!h2Ok(F))F[IX]=/<ul>/i.test(F[IX])?F[IX].replace(/<ul>/i,"<h2>Steckbrief</h2>\n    <ul>"):F[IX].replace(/<\/body>/i,"  <h2>Steckbrief</h2>\n  </body>");
        if(!faktOk(F))pwBodyRein(F,IX,`<p>Fun Fact: ${wkP(wkMein()).saetze[2][1]}</p>`);
        if(!pwHat(pwCss(F[IX]),"h2","color"))pwRegelRein(F,IX,"h2 { color: orange; }");if(!pwHat(pwCss(F[IX]),"img","width"))pwRegelRein(F,IX,"img { width: 200px; }");
        if(!footerOk(F))pwBodyRein(F,IX,"<footer>Texte mit KI-Hilfe. Fakten geprüft.</footer>")}}),
  ]});
}
