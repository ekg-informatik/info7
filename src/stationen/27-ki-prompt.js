/* WP7 Block B „KI-Führerschein“ · Station 27 „Prompt-Handwerk 1“ und 28 „Prompt-Handwerk 2“ (gebaut 20.12.2026, Entwurf).
   27: neue Prompt-Werkzeuge über Station 21 hinaus: Rolle, Format, Länge, Beispiel, Ton (Prompt-Mischpult).
   28: Gespräch statt Befehl: nachbessern, sich fragen lassen, Schritt für Schritt, abfragen lassen, KI schmeichelt (Boah). Spiele in 00-ki3.js. */
{
const ICO_NEIN=`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#ffe1dc" stroke="#1f2340" stroke-width="2"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="#c23b2e" stroke-width="2.4" stroke-linecap="round"/></svg>`;
const ICO_SCHLOSS=`<svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2.5" fill="#ffd23f" stroke="#1f2340" stroke-width="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="#1f2340" stroke-width="2"/></svg>`;
const liste=a=>`<ul class="kpm-liste">${a.map(x=>`<li>${x}</li>`).join("")}</ul>`;
const VOKABELN={text:"Du willst für den Englisch-Test Sport-Vokabeln lernen.",
  ziel:[["thema","Sport-Vokabeln"],["liste","als Liste mit Übersetzung"],["fuenf","genau 5 Wörter"],["k7","leicht genug für Klasse 7"]],
  bausteine:[{t:"Gib mir Englisch-Vokabeln zum Thema Sport,",art:"Ziel + Thema",macht:"thema"},{t:"als Liste mit Übersetzung,",art:"Format",macht:"liste"},{t:"genau 5 Wörter,",art:"Länge",macht:"fuenf"},
    {t:"passend für Klasse 7.",art:"Zielgruppe",macht:"k7"},{t:"Mach so viele wie möglich!",macht:"viele",schlecht:"Dann kommen 80 Wörter, die keiner lernen kann."},{t:"Mach es irgendwie cool.",schlecht:"Was ist „cool“? Die KI muss raten."}],
  antwort:(e,b)=>{if(!e.has("thema"))return"<p>Gern! Zu welchem Thema? Und in welcher Sprache?</p>";
    const W=e.has("k7")?[["ball","Ball"],["team","Mannschaft"],["goal","Tor"],["to win","gewinnen"],["coach","Trainer"],["to run","laufen"]]:[["referee","Schiedsrichter"],["tournament","Turnier"],["offside","Abseits"],["substitution","Auswechslung"],["penalty shootout","Elfmeterschießen"],["equaliser","Ausgleichstreffer"]];
    const n=e.has("fuenf")?5:6,mehr=e.has("fuenf")?"":e.has("viele")?"… und 74 weitere Wörter":"… und 25 weitere Wörter",cool=b.some(x=>/cool/.test(x.t))?"<p>Yo, hier kommen krass coole Vokabeln, Digga!</p>":"";
    return cool+(e.has("liste")?liste(W.slice(0,n).map(([a,c])=>`<b>${a}</b> – ${c}`)):`<p>Sport-Vokabeln sind zum Beispiel ${W.slice(0,n).map(w=>w[0]).join(", ")}.</p>`)+(mehr?`<p class="kpm-mehr">${mehr}</p>`:"")}};
const TRAINER={text:"Du verschießt beim Fußball jeden Elfmeter und willst Tipps.",
  ziel:[["thema","Tipps zum Elfmeter"],["rolle","klingt wie ein Trainer"],["kurz","höchstens 3 Sätze"],["ton","macht dir Mut"]],
  bausteine:[{t:"Erklär mir, wie ich beim Elfmeter besser treffe.",art:"Ziel",macht:"thema"},{t:"Du bist ein erfahrener Fußballtrainer.",art:"Rolle",macht:"rolle"},{t:"Antworte in höchstens 3 Sätzen.",art:"Länge",macht:"kurz"},
    {t:"Mach mir Mut.",art:"Ton",macht:"ton"},{t:"Antworte auf Englisch.",schlecht:"Du willst es doch auf Deutsch lesen."},{t:"Schreib alles, was du über Fußball weißt.",macht:"roman",schlecht:"Dann bekommst du einen Roman statt Tipps."}],
  antwort:(e,b)=>{if(!e.has("thema"))return"<p>Gern! Wobei soll ich dir helfen?</p>";const en=b.some(x=>/Englisch/.test(x.t));
    const s=en?[e.has("rolle")?"As your coach: pick a corner before you shoot.":"You should pick a corner.","Look at the ball, not at the goalkeeper.","Shoot low and hard."]
      :[e.has("rolle")?"Als dein Trainer sag ich dir: Such dir vorher eine Ecke aus und bleib dabei.":"Beim Elfmeter sollte man vorher eine Ecke wählen.","Schau auf den Ball, nicht auf den Torwart.","Schieß flach und fest."];
    if(e.has("ton"))s.push(en?"You can do it!":"Du schaffst das, jeder Profi hat schon mal verschossen!");
    if(!e.has("kurz"))s.push("Übrigens wurde der Elfmeter 1891 erfunden.","Es gibt auch den Panenka-Elfmeter, den Stutter-Step und den Anlauf mit Pause.","Außerdem sollte man auf die Schuhe achten, auf das Wetter, auf den Rasen …");
    if(e.has("roman"))s.push("<i>(Es folgen 12 Seiten über die Geschichte des Fußballs.)</i>");
    return`<p>${(e.has("kurz")&&!e.has("ton")?s.slice(0,3):e.has("kurz")?[s[0],s[2],s[3]]:s).join(" ")}</p>`}};
const SPRUCH={text:"Du malst ein Plakat für den 13. Geburtstag deines Bruders. Er liebt Gaming.",
  ziel:[["thema","ein Spruch fürs Plakat"],["gaming","passt zu Gaming"],["stil","so wie dein Beispiel"],["kurz","höchstens 6 Wörter"]],
  bausteine:[{t:"Schreib einen Spruch für ein Geburtstagsplakat",art:"Ziel",macht:"thema"},{t:"für meinen Bruder (13), der Gaming liebt,",art:"Zielgruppe",macht:"gaming"},{t:"so ähnlich wie: „Level 12 geschafft!“",art:"Beispiel",macht:"stil"},
    {t:"mit höchstens 6 Wörtern.",art:"Länge",macht:"kurz"},{t:"Lustig, aber nicht zu lustig, und irgendwie besonders.",schlecht:"Das widerspricht sich. Die KI weiß nicht, was du willst."},{t:"Mach 50 Vorschläge.",macht:"viele",schlecht:"Wer soll 50 Sprüche lesen und auswählen?"}],
  antwort:(e)=>{if(!e.has("thema"))return"<p>Gern! Wofür brauchst du einen Spruch?</p>";
    const s=e.has("gaming")&&e.has("stil")?(e.has("kurz")?"„Level 13 freigeschaltet!“":"„Herzlichen Glückwunsch, Level 13 ist geschafft, und das nächste große Abenteuer wartet schon auf dich, lieber Bruder!“")
      :e.has("gaming")?(e.has("kurz")?"„Alles Gute, Zocker!“":"„Alles Gute zum Geburtstag! Viel Spaß beim Zocken mit deinen Freunden heute!“"):e.has("kurz")?"„Alles Gute zum Geburtstag!“":"„Alles Gute zum Geburtstag, bleib so, wie du bist, und genieß deinen Tag!“";
    return e.has("viele")?`<p>Hier sind 50 Sprüche:</p>${liste([s,"„Happy Birthday!“","„Hoch soll er leben!“"])}<p class="kpm-mehr">… und 47 weitere</p>`:`<p class="kpm-gross">${s}</p>`}};
const PARTY={text:"Du planst deine Geburtstagsfeier und willst einen Ablaufplan.",
  ziel:[["thema","ein Plan für die Feier"],["tabelle","als Tabelle"],["zeit","mit Uhrzeiten von 15 bis 18 Uhr"],["gaeste","für 8 Gäste"]],
  bausteine:[{t:"Mach mir einen Ablaufplan für meine Geburtstagsfeier",art:"Ziel",macht:"thema"},{t:"als Tabelle mit Uhrzeit und Programm,",art:"Format",macht:"tabelle"},{t:"von 15 bis 18 Uhr,",art:"Länge",macht:"zeit"},
    {t:"für 8 Gäste, alle 13 Jahre alt.",art:"Zielgruppe",macht:"gaeste"},{t:"Mach es episch!!!",schlecht:"„Episch“ heißt alles und nichts."},{t:"Plan es für 200 Leute.",macht:"viele",schlecht:"Du hast 8 Freunde eingeladen, nicht 200."}],
  antwort:(e)=>{if(!e.has("thema"))return"<p>Gern! Wofür brauchst du einen Plan?</p>";
    const g=e.has("viele")?"67 große Pizzen für 200 Gäste":e.has("gaeste")?"3 große Pizzen für 8 Gäste":"Pizza für alle";
    const Z=e.has("zeit")?[["15:00","Ankommen, Geschenke"],["15:30","Spiele-Turnier"],["16:30",g],["17:15","Kuchen und Kerzen"],["17:45","Abschluss-Spiel"]]:[["Nachmittags","Spiele"],["Später",g],["Am Abend","Kuchen, Party bis spät"]];
    return e.has("tabelle")?`<table class="kpm-tab">${Z.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table>`:`<p>${Z.map(([a,b])=>`${a}: ${b}.`).join(" ")}</p>`}};
const kiSteckbrief=g=>`<div class="kist-erg kpm-steck"><b>Steckbrief: Haie</b>${g>=4?liste(["über 500 Arten","seit 400 Millionen Jahren auf der Erde","Skelett aus Knorpel","Gebiss wächst immer nach","riechen Blut von weit her","meist ungefährlich für Menschen"]):g>=2?"<p>Haie sind Fische. Sie leben im Meer und haben Zähne. Manche sind groß.</p>":"<p>Fische leben im Wasser.</p>"}</div>`;
const HAI={text:"Ein Steckbrief über Haie für dein Referat in Klasse 7.",bereich:"text",budget:5,kosten:{text:1,bild:4,video:30,musik:10,code:2,suche:1},noetig:4,
  bausteine:[["Du bist Biologie-Lehrerin.",true],["Schreib einen Steckbrief über Haie",true],["als Liste mit 6 Punkten",true],["für Klasse 7.",true],["Schreib was über Fische.",false],["Mach es lang.",false]],ergebnis:g=>kiSteckbrief(g)};

station({id:"prompt1",nr:27,ico:"🛠️",titel:"Prompt-Handwerk 1",kapitel:"ki",entwurf:true,
  kurz:"Neue Werkzeuge für bessere Prompts: Rolle, Format, Länge, Beispiel und Ton",
  klp:"KI: Anfragen an KI-Systeme zielgerichtet formulieren und Ergebnisse durch gezielte Vorgaben steuern",
  schritte:[
    blitz({titel:"Prompt-Aufwärmen",punkte:10,auftrag:"Fünf schnelle Fragen. Weißt du noch?",fragen:[
      ["Was ist ein Prompt?",["der Auftrag an die KI","ein Computerspiel","ein Passwort"],0],
      ["Wie schreibt eine Text-KI?",["Wort für Wort","alles auf einmal","sie kopiert Google"],0],
      ["Die KI antwortet schlecht. Was hilft?",["den Prompt genauer machen","lauter tippen","aufgeben"],0],
      ["Was gehört NIE in einen Prompt?",["dein Passwort","das Thema","die Länge"],0],
      ["Die KI erfindet etwas. Wie heißt das?",["Halluzinieren","Programmieren","Streamen"],0]],
      merke:"Ein Prompt ist dein Auftrag. Heute lernst du fünf neue Werkzeuge dafür."}),
    memoryPaare({titel:"Neue Prompt-Werkzeuge",punkte:10,auftrag:"Finde zu jedem Werkzeug das Beispiel.",
      paare:[["Rolle","„Du bist ein Trainer.“","Wer soll die KI sein?"],["Format","„als Tabelle“","Wie soll es aussehen?"],["Länge","„in 3 Sätzen“","Wie lang?"],
        ["Beispiel","„so wie: Level 12 geschafft!“","Zeig, was du meinst"],["Ton","„Mach mir Mut.“","Wie soll es klingen?"],["Zielgruppe","„für Klasse 7“","Für wen?"]],
      merke:"<b>Rolle, Format, Länge, Beispiel, Ton, Zielgruppe</b>: Damit steuerst du, wie die Antwort aussieht."}),
    promptMischpult({titel:"Das Prompt-Mischpult",punkte:15,mission:VOKABELN,auftrag:"Schalte Bausteine an und aus. Rechts siehst du sofort, was die KI antworten würde.",
      merke:"Schon ein Baustein ändert die ganze Antwort. <b>Format</b> und <b>Länge</b> sagen der KI, wie das Ergebnis aussehen soll."}),
    promptMischpult({titel:"Gib der KI eine Rolle",punkte:15,mission:TRAINER,auftrag:"Bau einen Prompt, damit die KI wie ein Trainer klingt, kurz bleibt und dir Mut macht.",
      merke:"Mit einer <b>Rolle</b> („Du bist …“) klingt die KI wie ein Profi aus diesem Bereich."}),
    kiWisch({titel:"Hilft das dem Prompt?",punkte:10,leiste:"Hilft der Baustein?",links:[ICO_NEIN,"hilft nicht"],rechts:[I7_ICONS.haken,"hilft"],
      auftrag:"Macht dieser Baustein den Prompt besser? Wisch nach links oder rechts.",
      karten:[["„in 3 Sätzen“",true,"Klare Länge: Die KI weiß, wann sie aufhören soll."],["„!!!!!“",false,"Ausrufezeichen machen nichts genauer."],
        ["„als Tabelle“",true,"Klares Format."],["„mach es irgendwie gut“",false,"„Gut“ sagt nicht, was du willst."],
        ["„Du bist Geschichtslehrerin.“",true,"Eine Rolle hilft der KI, passend zu antworten."],["„schnell!!“",false,"Die KI ist sowieso schnell. Es fehlt, was sie tun soll."],
        ["„für meine Oma, die kein Englisch kann“",true,"Zielgruppe: Die KI vermeidet englische Wörter."],["„egal wie“",false,"Dann ist das Ergebnis auch egal."]],
      merke:"Gute Bausteine sind <b>genau</b>. Gefühle, Ausrufezeichen und „irgendwie“ helfen der KI nicht."}),
    promptMischpult({titel:"Zeig ein Beispiel",punkte:15,mission:SPRUCH,auftrag:"Bau den Prompt für einen kurzen Gaming-Spruch. Tipp: Ein Beispiel zeigt der KI den Stil.",
      merke:"Ein <b>Beispiel</b> sagt mehr als viele Worte: „So ähnlich wie …“"}),
    blitzQuiz({titel:"Welches Werkzeug fehlte?",punkte:10,auftrag:"Die Antwort war daneben. Welches Werkzeug hätte geholfen?",
      fragen:[{hinweise:["Du wolltest 3 Sätze.","Die KI schrieb 3 Seiten.","Was hat gefehlt?"],richtig:"Länge",falsch:["Rolle","Ton"]},
        {hinweise:["Du wolltest einen Plan mit Uhrzeiten.","Die KI schrieb einen langen Fließtext.","Was hat gefehlt?"],richtig:"Format",falsch:["Beispiel","Ton"]},
        {hinweise:["Die Antwort war für Erwachsene.","Voller Fremdwörter.","Was hat gefehlt?"],richtig:"Zielgruppe",falsch:["Länge","Format"]}],
      merke:"Wenn die Antwort daneben ist: Frag dich, <b>welches Werkzeug gefehlt hat</b>, und gib es dazu."}),
    kiStudio({titel:"Auftrag: Hai-Steckbrief",punkte:15,mission:HAI,auftrag:"Nur 5 Credits. Wähl die richtige KI und bau den Prompt mit Rolle, Format und Zielgruppe.",
      merke:"Ein guter Prompt spart Credits: Ein Versuch, ein Treffer."}),
    blitz({titel:"Werkzeug-Check",punkte:10,auftrag:"Sechs schnelle Fragen zu den Prompt-Werkzeugen.",fragen:[
      ["„Du bist ein Koch.“ ist eine …",["Rolle","Länge","Tabelle"],0],
      ["„als Tabelle“ ist ein …",["Format","Ton","Thema"],0],
      ["Was sagt „in 3 Sätzen“?",["die Länge","die Rolle","das Thema"],0],
      ["„So ähnlich wie: …“ ist ein …",["Beispiel","Befehl","Fehler"],0],
      ["Was hilft der KI nicht?",["„mach es irgendwie cool“","„für Klasse 7“","„als Liste“"],0],
      ["„Mach mir Mut.“ bestimmt den …",["Ton","Preis","Code"],0]],
      merke:"Merksatz: <b>Sag der KI, wer sie ist, was sie tun soll und wie die Antwort aussehen soll.</b>"}),
    promptMischpult({titel:"Profi: Der Party-Plan",punkte:15,mission:PARTY,auftrag:"Profi: Ein Ablaufplan als Tabelle. Achtung, zwei Bausteine sind Fallen!",
      merke:"Profis prüfen jeden Baustein: Passt er wirklich zu meinem Ziel?"}),
    blitzQuiz({titel:"Profi: Prompt-Tricks",punkte:10,auftrag:"Welcher Trick ist gemeint?",
      fragen:[{hinweise:["Ich beginne oft mit „Du bist …“.","Danach klingt die KI wie ein Profi.","Zum Beispiel wie eine Ärztin."],richtig:"Rolle",falsch:["Format","Länge"]},
        {hinweise:["Ich zeige der KI, was ich meine.","Ich beginne mit „So ähnlich wie …“.","Dann trifft sie den Stil."],richtig:"Beispiel",falsch:["Ton","Zielgruppe"]},
        {hinweise:["Ich mache Antworten übersichtlich.","Zum Beispiel als Liste.","Oder als Tabelle."],richtig:"Format",falsch:["Rolle","Beispiel"]}],
      merke:"Mit diesen Tricks schreibst du Prompts wie ein Profi."})]});

/* ===== Station 28: Prompt-Handwerk 2 – im Gespräch mit der KI ===== */
station({id:"prompt2",nr:28,ico:"💬",titel:"Prompt-Handwerk 2",kapitel:"ki",entwurf:true,
  kurz:"Mit der KI ein Gespräch führen: nachbessern, sich fragen lassen, Schritt für Schritt lernen, ehrliche Kritik verlangen",
  klp:"KI: Ergebnisse von KI-Systemen schrittweise verbessern und kritisch reflektieren; KI als Lernwerkzeug verantwortungsvoll einsetzen",
  schritte:[
    kiGespraech({titel:"Nachbessern statt neu anfangen",punkte:15,auftrag:"Die erste Antwort ist selten perfekt. Wähl die beste nächste Nachricht!",
      start:{du:"Schreib mir was über Haie für mein Referat.",ki:"Haie (Selachii) sind eine Teilgruppe der Knorpelfische mit über 500 Arten. Ihre Stammesgeschichte reicht etwa 400 Millionen Jahre zurück. Die Osmoregulation erfolgt über … <i>(noch 3 Seiten)</i>"},
      runden:[{frage:"Viel zu lang und zu schwer. Was schreibst du?",optionen:[["Kürzer bitte, und so, dass es ein 13-Jähriger versteht.",true],["Nochmal!",false,"Haie sind Knorpelfische mit über 500 Arten, deren Stammesgeschichte … <i>(wieder 3 Seiten)</i>","„Nochmal“ sagt der KI nicht, was anders werden soll."],["Das ist doof.",false,"Das tut mir leid! Was genau soll ich ändern?","Die KI weiß nicht, was dich stört. Sag genau, was anders sein soll."]],
          ki:"Klar! Haie gibt es seit 400 Millionen Jahren, länger als Bäume. Es gibt über 500 Arten. Die meisten sind für Menschen ungefährlich."},
        {frage:"Gut! Fürs Plakat brauchst du Stichpunkte.",optionen:[["Mach daraus 4 Stichpunkte für mein Plakat.",true],["Schreib alles neu, aber anders.",false,"Okay, hier ein ganz neuer Text über Wale …","„Anders“ ist zu ungenau. Jetzt hat sie sogar das Thema gewechselt!"],["Plakat",false,"Möchtest du ein Plakat kaufen oder gestalten?","Ein Wort allein ist kein Auftrag."]],
          ki:"<ul><li>seit 400 Millionen Jahren auf der Erde</li><li>über 500 Arten</li><li>Skelett aus Knorpel</li><li>meist ungefährlich für Menschen</li></ul>"},
        {frage:"Was ist Knorpel? Du weißt es nicht.",optionen:[["Was bedeutet Knorpel? Erklär es mit einem Beispiel.",true],["Lösch das einfach.",false,"Erledigt, Knorpel ist weg.","Was du nicht verstehst: nachfragen, nicht wegwerfen. Beim Referat musst du es erklären können."],["Egal, passt schon.",false,"Super, viel Erfolg!","Was du präsentierst, musst du verstehen."]],
          ki:"Knorpel ist biegsam, aber fest. Fass mal deine Nasenspitze oder dein Ohr an: Das ist Knorpel! Das Hai-Skelett besteht ganz daraus."}],
      merke:"Die erste Antwort ist ein Entwurf. <b>Sag genau, was anders werden soll</b>, Runde für Runde."}),
    kiWisch({titel:"Hilft diese Nachricht?",punkte:10,leiste:"Gute Nachricht an die KI?",links:[ICO_NEIN,"hilft nicht"],rechts:[I7_ICONS.haken,"hilft"],
      auftrag:"Die KI hat geantwortet. Hilft diese nächste Nachricht weiter?",
      karten:[["„Mach es halb so lang.“",true,"Klar und genau."],["„Nee.“",false,"Was soll die KI damit anfangen?"],["„Erklär den zweiten Absatz einfacher.“",true,"Sagt genau, welche Stelle."],
        ["„Nochmal!!!“",false,"Was soll anders werden?"],["„Gib mir ein Beispiel aus dem Fußball.“",true,"Ein Beispiel aus deiner Welt macht es verständlich."],["„Du bist schlecht.“",false,"Schimpfen verbessert keine Antwort."]],
      merke:"Gute Rückmeldungen an die KI sind <b>genau</b>: welche Stelle, was anders, wie."}),
    kiGespraech({titel:"Lass dich fragen",punkte:15,auftrag:"Die KI kennt deinen Papa nicht. Bring sie dazu, die richtigen Fragen zu stellen!",
      start:{du:"Was soll ich meinem Papa zum Geburtstag schenken?",ki:"Wie wäre es mit einer Krawatte, Socken oder einem Gutschein?"},
      runden:[{frage:"Langweilig. Was hilft?",optionen:[["Stell mir erst 3 Fragen über meinen Papa, bevor du Ideen gibst.",true],["Nenn mir 100 Geschenke.",false,"1. Krawatte 2. Socken 3. Tasse … <i>(noch 97)</i>","Mehr Ideen sind nicht bessere Ideen. Die KI weiß immer noch nichts über deinen Papa."],["Was schenkst du deinem Papa?",false,"Ich bin eine KI und habe keinen Papa.","Die KI hat kein eigenes Leben. Sie kennt nur, was du ihr sagst."]],
          ki:"Gute Idee! 1. Was macht dein Papa gern? 2. Wie viel Geld willst du ausgeben? 3. Lieber etwas zum Anfassen oder ein Erlebnis?"},
        {frage:"Jetzt antwortest du der KI.",optionen:[["Er grillt gern und mag Fußball. Ich habe 15 €. Gern etwas Selbstgemachtes.",true],["Weiß nicht.",false,"Dann kann ich nur raten: Socken?","Ohne Infos kann die KI nur raten."],["Er heißt Max Mustermann und wohnt in der Gartenstraße 5.",false,"Danke! Und was mag er gern?","Name und Adresse braucht die KI nicht. Persönliche Daten gehören nicht in den Chat."]],
          ki:"Dann misch ihm ein eigenes Grill-Gewürz: Paprika, Salz und Kräuter in ein schönes Glas, Etikett in den Farben seines Lieblingsvereins. Kostet etwa 8 €."}],
      merke:"Trick: <b>„Stell mir erst Fragen.“</b> So holt sich die KI die Infos, die sie braucht. Aber persönliche Daten bleiben draußen."}),
    kiGespraech({titel:"Schritt für Schritt",punkte:15,auftrag:"Die KI soll dir beim Lernen helfen, nicht für dich lernen. Führ das Gespräch!",
      start:{du:"Was ist 3/4 + 1/8?",ki:"7/8."},
      runden:[{frage:"Stimmt, aber du verstehst es nicht. Was schreibst du?",optionen:[["Erklär es mir Schritt für Schritt, ich will es selbst können.",true],["Danke, ich schreib's ab.",false,"Gern geschehen!","Dann kannst du es in der Arbeit nicht."],["Bist du sicher?",false,"Ja, 7/8.","Das hilft dir nicht beim Verstehen."]],
          ki:"1. Gleicher Nenner: 3/4 ist dasselbe wie 6/8.<br>2. Jetzt addieren: 6/8 + 1/8 = 7/8.<br>3. Fertig!"},
        {frage:"Jetzt willst du üben.",optionen:[["Gib mir eine ähnliche Aufgabe, aber noch nicht die Lösung.",true],["Mach mir 20 Aufgaben mit Lösungen.",false,"1. 1/2 + 1/4 = 3/4 … <i>(alle mit Lösung)</i>","Mit der Lösung daneben schaust du nur ab."],["Okay, das reicht.",false,"Viel Erfolg!","Einmal sehen ist nicht können."]],
          ki:"Probier mal: 1/2 + 1/6 = ? Tipp: Welcher Nenner passt zu beiden?"},
        {frage:"Du rechnest und bekommst 2/8.",optionen:[["Ich habe 2/8. Stimmt das? Wenn nicht, gib mir einen Tipp.",true],["Sag einfach die Lösung.",false,"2/3.","Jetzt hast du die Lösung, aber nicht den Weg."],["Ich hasse Mathe.",false,"Das verstehe ich. Mathe kann anstrengend sein!","Trösten ist nett, aber du kommst nicht weiter."]],
          ki:"Fast! Du hast oben und unten einfach addiert. Mach erst den Nenner gleich: 1/2 = 3/6. Dann 3/6 + 1/6 = 4/6 = 2/3."}],
      merke:"Lass dir den <b>Weg</b> erklären, nicht nur die Lösung. Dann übst du selbst, und die KI gibt Tipps."}),
    memoryPaare({titel:"Gesprächs-Tricks",punkte:10,auftrag:"Finde die Paare: Trick und Beispiel.",
      paare:[["Nachbessern","„Mach es halb so lang.“","Antwort verbessern"],["Fragen lassen","„Stell mir erst 3 Fragen.“","KI holt sich Infos"],["Schritt für Schritt","„Erklär mir den Weg.“","Verstehen statt abschreiben"],
        ["Abfragen lassen","„Frag mich ab, ein Wort nach dem anderen.“","Lernen mit KI"],["Ehrliche Kritik","„Sei streng: Was ist schlecht?“","KI schmeichelt sonst"],["Nachfragen","„Was bedeutet …?“","Nichts übernehmen, was du nicht verstehst"]],
      merke:"Mit der KI redet man wie mit einer Nachhilfe: <b>fragen, nachbessern, üben</b>."}),
    kiGespraech({titel:"Die KI als Vokabel-Trainer",punkte:15,auftrag:"Morgen ist der Englisch-Test. Mach die KI zu deinem Trainer!",
      start:{du:"Hilf mir, für den Englisch-Test zu lernen.",ki:"Gerne! Hier sind alle 40 Vokabeln mit Übersetzung: team – Mannschaft, referee – Schiedsrichter, … <i>(lange Liste)</i>"},
      runden:[{frage:"Nur lesen bringt wenig. Was ist schlauer?",optionen:[["Frag mich ab: immer ein Wort, und warte auf meine Antwort.",true],["Schreib sie in Schönschrift.",false,"<b>Vokabeln</b> in Schönschrift: …","Schön aussehen hilft nicht beim Merken."],["Lern du sie für mich.",false,"Ich kann sie schon. Aber im Test sitzt du, nicht ich.","Die KI kann nicht für dich lernen."]],
          ki:"Los geht's! Wort 1: <b>Mannschaft</b> auf Englisch?"},
        {frage:"Du weißt es. Du antwortest:",optionen:[["team",true],["Sag es mir lieber gleich.",false,"Team.","Erst selbst versuchen, das trainiert dein Gedächtnis."],["Nächstes.",false,"Okay. Wort 2: Schiedsrichter?","Erst raten, dann nachsehen. Auch ein Fehler hilft beim Merken."]],
          ki:"Richtig! Wort 2: <b>Schiedsrichter</b>?"},
        {frage:"Das Wort weißt du nicht. Was schreibst du?",optionen:[["Weiß ich nicht. Gib mir eine Eselsbrücke.",true],["Dann hör auf.",false,"Okay, Training beendet.","Gerade die schweren Wörter musst du üben."],["Sag dem Lehrer nichts, ja?",false,"Ich erzähle niemandem etwas. Aber so lernst du das Wort nicht.","Ehrlich lernen bringt mehr."]],
          ki:"<b>referee</b>: Denk an „Ref“: Der Ref ruft „Stopp!“. Ich frag dich am Ende noch einmal danach."}],
      merke:"Die stärkste Lern-Hilfe: <b>„Frag mich ab.“</b> Selbst antworten trainiert dein Gedächtnis."}),
    kiWisch({titel:"Darf das in den Chat?",punkte:10,leiste:"Darf das rein?",links:[ICO_SCHLOSS,"bleibt privat"],rechts:[I7_ICONS.haken,"darf rein"],
      auftrag:"Was du der KI schreibst, wird gespeichert. Darf das in den Chat?",
      karten:[["Meine Lieblingsband",true,"Harmlos. Das verrät nicht, wer du bist."],["Meine Adresse",false,"Adressen bleiben privat."],["Ein Foto von meinem Ausweis",false,"Niemals! Damit kann jemand so tun, als wäre er du."],
        ["„Ich mag Hunde.“",true,"Kein Problem."],["Mein Passwort",false,"Passwörter gehören nirgendwohin, auch nicht in eine KI."],["Ein Geheimnis meines Freundes",false,"Das gehört deinem Freund, nicht der KI."],
        ["Eine Mathe-Aufgabe",true,"Genau dafür ist die KI gut."]],
      merke:"Chats mit KIs werden gespeichert. <b>Schreib nichts hinein, was du nicht auch auf ein Plakat schreiben würdest.</b>"}),
    blitz({titel:"Gesprächs-Check",punkte:10,auftrag:"Sechs schnelle Fragen zum Gespräch mit der KI.",fragen:[
      ["Die Antwort ist zu lang. Was schreibst du?",["„Mach es halb so lang.“","„Nochmal!“","„Nee.“"],0],
      ["Die KI kennt dich nicht. Was hilft?",["„Stell mir erst Fragen.“","„Rate einfach.“","„Nenn 100 Ideen.“"],0],
      ["Beim Lernen ist am besten …",["„Erklär mir den Weg.“","„Sag nur die Lösung.“","„Mach die Hausaufgabe.“"],0],
      ["Was darf in den Chat?",["eine Mathe-Aufgabe","deine Adresse","dein Passwort"],0],
      ["Was ist die stärkste Lern-Hilfe?",["„Frag mich ab.“","„Schreib es schön.“","„Lern du es.“"],0],
      ["Du verstehst ein Wort nicht. Was tust du?",["nachfragen","löschen","ignorieren"],0]],
      merke:"Merksatz: <b>Ein Gespräch, kein Befehl: nachfragen, nachbessern, nachprüfen.</b>"}),
    kiGespraech({titel:"Profi: Die KI schmeichelt",punkte:15,auftrag:"Profi: Dein Referat hat Fehler. Bring die KI dazu, ehrlich zu sein!",
      start:{du:"Mein Referat ist super, oder? (Es hat 3 Rechtschreibfehler und keine Quellen.)",ki:"Wow, dein Referat ist großartig! Toll gemacht!"},
      runden:[{frage:"Die KI lobt nur. Was schreibst du?",optionen:[["Sei bitte ehrlich und streng: Was ist an meinem Referat schlecht?",true],["Danke, dann gebe ich es so ab.",false,"Viel Erfolg!","Die KI hat nur geschmeichelt. Die Fehler sind noch drin."],["Wirklich super?",false,"Ja, wirklich super!","Viele KIs sagen gern, was du hören willst."]],
          ki:"Ehrlich gesagt: Es gibt 3 Rechtschreibfehler, und es fehlen Quellen. Woher hast du die Zahlen?"},
        {frage:"Und jetzt?",optionen:[["Zeig mir die Fehler, ich verbessere sie selbst. Und wie gebe ich Quellen an?",true],["Verbessere alles und denk dir Quellen aus.",false,"Erledigt! Quellen: Meyer 2019, Tierlexikon Seite 45 …","Vorsicht: Die KI hat die Quellen gerade erfunden!"],["Egal, Herr Gündoğdu merkt das eh nicht.",false,"Hm, okay.","Doch, das merkt er. Und du lernst nichts."]],
          ki:"Fehler 1: „Hai-Fische“ schreibt man „Haifische“. Quellen: Schreib auf, wo du die Info gefunden hast, also Buch und Seite oder die Internet-Adresse."}],
      merke:"<b>Boah:</b> Viele KIs sind Schmeichler und sagen, was du hören willst. Bitte ausdrücklich um <b>ehrliche Kritik</b>."}),
    blitzQuiz({titel:"Profi: Was schreibst du?",punkte:10,auftrag:"Welche Nachricht hilft in dieser Lage?",
      fragen:[{hinweise:["Die KI hat dir ein Gedicht geschrieben.","Es reimt sich nicht.","Du willst Reime."],richtig:"„Bitte mit Reimen.“",falsch:["„Nochmal.“","„Schlecht.“"]},
        {hinweise:["Die KI erklärt Photosynthese.","Du verstehst nur Bahnhof.","Was hilft?"],richtig:"„Erklär es mit einem Beispiel aus dem Alltag.“",falsch:["„Mach es länger.“","„Auf Englisch bitte.“"]},
        {hinweise:["Die KI sagt, dein Text ist perfekt.","Du bist unsicher.","Was hilft?"],richtig:"„Sei streng: Was kann besser werden?“",falsch:["„Danke!“","„Echt?“"]}],
      merke:"Profis steuern das Gespräch: genau sagen, was fehlt."})]});
}
