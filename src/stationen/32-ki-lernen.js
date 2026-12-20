/* WP7 Block B „KI-Führerschein“ · Station 32 „KI als Lern-Turbo“ (gebaut 20.12.2026, Entwurf).
   Lebens-Missionen: Fachwörter für die Arbeit, ein paar Sätze Russisch, Ideen-Sturm fürs Referat. Fair oder geschummelt?
   Boah: Die Lern-Woche – wer die KI alles machen lässt, spart Zeit und schreibt trotzdem eine 5. Merksatz: Die KI denkt mit, du entscheidest. */
{
const liste=a=>`<ul class="kpm-liste">${a.map(x=>`<li>${x}</li>`).join("")}</ul>`;
const FACHWOERTER={text:"Donnerstag ist Bio-Arbeit mit 20 Fachwörtern.",
  ziel:[["karten","Lernkarten aus deinen Wörtern"],["abfragen","die KI fragt dich ab"],["erst","erst Frage, dann Lösung"],["selbst","du lernst selbst"]],
  bausteine:[{t:"Mach Lernkarten aus meinen 20 Bio-Wörtern.",art:"Ziel + Material",macht:"karten"},{t:"Frag mich danach ab.",art:"Abfragen",macht:"abfragen"},
    {t:"Lösung erst nach meiner Antwort.",art:"Format",macht:"erst"},{t:"Falsche Wörter fragst du später nochmal.",art:"Wiederholen",macht:"selbst"},
    {t:"Lern du die Wörter für mich.",schlecht:"Die KI sitzt nicht mit in der Arbeit."},{t:"Schreib mir einen Spickzettel.",schlecht:"Spicken ist Betrug, und gelernt hast du nichts."}],
  antwort:(e,b)=>{if(b.some(x=>/Spickzettel/.test(x.t)))return"<p>Einen Spickzettel schreibe ich dir nicht. Ich kann dir aber beim Lernen helfen!</p>";
    if(b.some(x=>/für mich/.test(x.t)))return"<p>Ich kann nicht für dich lernen. In der Arbeit bist nur du. Soll ich dich abfragen?</p>";
    if(!e.has("karten"))return"<p>Gern! Welche Wörter sollen es sein?</p>";
    const K=[["Fotosynthese","Pflanzen machen aus Licht, Wasser und CO₂ Zucker."],["Zelle","kleinster Baustein eines Lebewesens"],["Chlorophyll","grüner Farbstoff in Blättern"]];
    let h=liste(K.map(([w,l])=>e.has("erst")?`<b>${w}</b>: <span class="kpm-verdeckt">Lösung kommt nach deiner Antwort</span>`:`<b>${w}</b>: ${l}`))+`<p class="kpm-mehr">… und 17 weitere Karten</p>`;
    if(e.has("abfragen"))h+=`<p>Los geht's: Was bedeutet <b>Fotosynthese</b>?</p>`;if(e.has("selbst"))h+=`<p class="kpm-mehr">Falsche Wörter kommen später nochmal dran.</p>`;return h}};
const FOLIEN32={einstieg:[
  {typ:"titel",titel:"KI als Lern-Turbo",unter:"Station 32",bild:"roboter",notiz:"Heute geht es darum, wie man mit KI besser lernt und nicht nur schneller fertig wird."},
  {titel:"Zwei Wege",punkte:["Die KI macht die Hausaufgabe für dich.","Die KI trainiert dich wie ein Trainer."],bild:"plan",notiz:"Frage an die Klasse: Was ist besser für die Arbeit? Abstimmen lassen, Ergebnis merken."},
  {titel:"Wusstet ihr?",boah:"In der Klassenarbeit sitzt keine KI neben dir. Was du nicht im Kopf hast, fehlt dir dann.",bild:"lupe",notiz:"Heute probiert ihr eine ganze Woche aus und seht, welche Note am Ende rauskommt."},
  {titel:"So läuft die Stunde",punkte:["Fachwörter lernen mit KI","Ein paar Sätze Russisch","Die Lern-Woche","Fair oder geschummelt?"],bild:"plan",notiz:"Wer hängt, drückt „Ich hänge“."},
  {typ:"los",titel:"Los geht's!",unter:"App öffnen · Station 32",bild:"rakete"}],
 abschluss:[
  {titel:"Zeigt her!",punkte:["Welche Note hattet ihr nach der Lern-Woche?","Welcher Lern-Trick hilft euch selbst?"],bild:"zeigen",notiz:"Abstimmung von vorhin wiederholen: Hat sich die Meinung geändert?"},
  {typ:"merke",titel:"Merksatz",boah:"Die KI denkt mit, du entscheidest. Lass dich trainieren, nicht ersetzen.",bild:"merke"},
  {titel:"Nächstes Mal",punkte:["Das KI-Studio mit Budget","Ihr plant ein Projekt mit Credits"],bild:"roboter"}]};

station({id:"kiturbo",nr:32,ico:"🚀",titel:"KI als Lern-Turbo",kapitel:"ki",entwurf:true,folien:FOLIEN32,
  kurz:"Mit KI lernen statt sie für sich lernen zu lassen: abfragen lassen, erklären lassen, Ideen sammeln, fair bleiben",
  klp:"Informatik, Mensch und Gesellschaft: KI-Werkzeuge zielgerichtet und verantwortungsvoll für das eigene Lernen nutzen; Grenzen und Folgen der Nutzung reflektieren",
  schritte:[
    blitz({titel:"Lern-Aufwärmen",punkte:10,auftrag:"Fünf schnelle Fragen. Weißt du noch?",fragen:[
      ["Was ist die stärkste Lern-Hilfe mit KI?",["„Frag mich ab.“","„Mach es für mich.“","„Schreib es schön.“"],0],
      ["Die KI erfindet manchmal etwas. Das heißt …",["Halluzinieren","Streamen","Speichern"],0],
      ["Die KI lobt nur. Was schreibst du?",["„Sei ehrlich und streng.“","„Danke!“","„Nochmal loben.“"],0],
      ["Was ist ein Prompt?",["dein Auftrag an die KI","ein Spiel","ein Virus"],0],
      ["Gehört dein Passwort in den Chat?",["nein, nie","ja, wenn sie fragt","nur am Wochenende"],0]],
      merke:"Heute wird die KI dein Trainer. Nicht dein Ersatz."}),
    memoryPaare({titel:"Lern-Tricks mit KI",punkte:10,auftrag:"Finde zu jedem Lern-Trick den passenden Satz.",
      paare:[["Abfragen","„Frag mich ab, Lösung erst danach.“","Selbst antworten trainiert"],["Einfach erklären","„Erklär es, als wäre ich 10.“","Schwieriges wird leicht"],["Eselsbrücke","„Gib mir einen Merksatz.“","Hilft beim Erinnern"],
        ["Lernplan","„Plan mir 5 Tage bis zur Arbeit.“","Jeden Tag ein Stück"],["Fehler verstehen","„Warum war meine Antwort falsch?“","Aus Fehlern lernen"],["Beispiel","„Zeig mir ein Beispiel aus dem Alltag.“","Macht es greifbar"]],
      merke:"Gute Lern-Tricks lassen <b>dich</b> denken: abfragen, erklären, Eselsbrücken, Lernplan."}),
    promptMischpult({titel:"20 Fachwörter bis Donnerstag",punkte:15,mission:FACHWOERTER,auftrag:"Bau einen Prompt, damit die KI dich für die Bio-Arbeit trainiert.",
      merke:"Die KI soll dich <b>abfragen</b>, nicht für dich lernen. Lösung erst nach deiner Antwort."}),
    lernWoche({titel:"Die Lern-Woche",punkte:15,arbeit:"Mathe-Arbeit",auftrag:"Freitag ist Mathe-Arbeit. Entscheide jeden Abend, wie du die KI nutzt.",
      tage:[{tag:"Montag",aufgabe:"Hausaufgabe: 6 Bruch-Aufgaben.",optionen:[["Ich rechne selbst und lasse die KI nur meine Fehler erklären.",25,0,"Selbst gerechnet: Das bleibt im Kopf."],["Ich lasse die KI alle 6 lösen und schreibe ab.",0,30,"30 Minuten gespart, aber nichts gelernt."]]},
        {tag:"Dienstag",aufgabe:"Du verstehst Kürzen nicht.",optionen:[["„Erklär mir Kürzen mit Pizza-Stücken.“",20,0,"Ein Alltags-Beispiel: Jetzt hast du es verstanden."],["Ist egal, die KI kann das ja.",0,15,"In der Arbeit fehlt dir das dann."]]},
        {tag:"Mittwoch",aufgabe:"Noch zwei Tage. Wie übst du?",optionen:[["„Mach mir 5 Übungsaufgaben und frag mich ab.“",25,0,"Training wie im Sport: genau richtig."],["Ich schau YouTube und lerne gar nicht.",0,40,"Entspannt, aber der Kopf bleibt leer."]]},
        {tag:"Donnerstag",aufgabe:"Letzter Tag vor der Arbeit.",optionen:[["„Mach einen Probetest mit 10 Aufgaben und sag mir, wo ich schwach bin.“",20,0,"Jetzt weißt du, was du noch üben musst."],["Ich lass mir einen Spickzettel schreiben.",0,20,"Spicken ist Betrug, und gelernt hast du nichts."]]}],
      merke:"<b>Boah:</b> Wer die KI alles machen lässt, spart Zeit und schreibt trotzdem eine schlechte Note. <b>Lass dich trainieren, nicht ersetzen.</b>"}),
    kiGespraech({titel:"Mission: Russisch",punkte:15,auftrag:"Du willst jemanden mit ein paar Sätzen Russisch überraschen. Führ das Gespräch mit der KI.",
      start:{du:"Ich will Russisch lernen.",ki:"Gern! Russisch ist eine große Sprache. Was genau willst du können?"},
      runden:[{frage:"Was schreibst du?",optionen:[["Ich will mich in 3 Sätzen vorstellen. Bring sie mir bei, mit Aussprache.",true],["Alles.",false,"Russisch hat ein eigenes Alphabet und sechs Fälle. Wo willst du anfangen?","Zu groß. Sag genau, was du brauchst."],["Übersetz mir einfach einen Liebesbrief.",false,"Das kann ich machen, aber dann kannst du ihn nicht selbst sagen.","Du willst ja selbst sprechen können."]],
          ki:"Super Ziel! Satz 1: <b>Привет!</b> (sprich: <i>Priwjet</i>) heißt „Hallo“. Satz 2: <b>Меня зовут …</b> (<i>Menja sawut …</i>) heißt „Ich heiße …“."},
        {frage:"Und jetzt?",optionen:[["Frag mich ab: Wie sage ich „Ich heiße“?",true],["Okay, das reicht.",false,"Viel Erfolg!","Ohne Üben hast du es morgen vergessen."],["Schreib es mir lieber in Lautschrift auf einen Zettel.",false,"Gern. Aber vom Ablesen lernst du es nicht.","Lass dich abfragen, dann bleibt es hängen."]],
          ki:"Gern! Wie sagst du „Ich heiße …“ auf Russisch?"},
        {frage:"Du antwortest:",optionen:[["Menja sawut …",true],["Priwjet.",false,"Fast! „Priwjet“ heißt „Hallo“. „Ich heiße“ war der zweite Satz.","Kein Problem, ein Fehler hilft beim Merken."],["Sag du es.",false,"Menja sawut. Versuch es gleich nochmal selbst!","Erst selbst versuchen."]],
          ki:"Richtig! Morgen frag ich dich nochmal. <b>Gut gemacht</b>, so lernst du in einer Woche deine 3 Sätze."}],
      merke:"Kleines Ziel, abfragen lassen, wiederholen: So wird die KI dein Sprach-Trainer."}),
    kiWisch({titel:"Fair oder geschummelt?",punkte:10,leiste:"Fair?",links:[I7_ICONS.nein,"geschummelt"],rechts:[I7_ICONS.haken,"fair"],
      auftrag:"Ist das fair, oder ist das geschummelt? Wisch nach links oder rechts.",
      karten:[["Die KI erklärt mir eine Aufgabe, die ich nicht verstehe.",true,"Fair: Du lernst etwas."],["Die KI schreibt meinen Aufsatz, ich gebe ihn als meinen ab.",false,"Geschummelt: Es ist nicht deine Arbeit."],
        ["Die KI fragt mich Vokabeln ab.",true,"Fair und sehr wirksam."],["Ich lasse die KI im Test heimlich am Handy rechnen.",false,"Das ist Betrug."],
        ["Die KI gibt mir 10 Ideen, ich wähle eine und schreibe selbst.",true,"Fair: Die Ideen sind ein Anfang, die Arbeit machst du."],["Ich kopiere die KI-Antwort ins Referat, ohne es zu sagen.",false,"Wer KI nutzt, sagt es. Sonst ist es geschummelt."],
        ["Ich sage Herrn Gündoğdu, wofür ich die KI benutzt habe.",true,"Ehrlich und fair."]],
      merke:"Fair ist: Die KI hilft dir beim Lernen. Geschummelt ist: Die KI macht deine Arbeit, und du tust so, als wärst du es."}),
    kiGespraech({titel:"Ideen-Sturm fürs Referat",punkte:15,auftrag:"Du brauchst ein Referats-Thema über Tiere. Nutze die KI für Ideen, aber entscheide selbst.",
      start:{du:"Ich brauche ein Thema für ein Referat über Tiere.",ki:"Gern! Hier sind 5 Ideen: Haie, Bienen, Oktopusse, Wölfe, Pinguine."},
      runden:[{frage:"Was schreibst du?",optionen:[["Welches davon hat die überraschendsten Fakten für Klasse 7?",true],["Nimm du eins und schreib das Referat.",false,"Okay, hier ist dein Referat über Bienen …","Dann ist es nicht dein Referat."],["Mir egal.",false,"Dann nimm Haie.","Du sollst entscheiden, nicht die KI."]],
          ki:"Oktopusse: Sie haben drei Herzen, blaues Blut, und jeder Arm kann ein bisschen selbst denken."},
        {frage:"Das klingt gut! Und jetzt?",optionen:[["Ich nehme Oktopusse. Hilf mir, eine Gliederung mit 4 Teilen zu planen. Schreiben tue ich selbst.",true],["Super, schreib alles, ich lese es vor.",false,"Hier sind 3 Seiten …","Vorlesen ist kein Referat. Und Herr Gündoğdu merkt den Unterschied."]],
          ki:"Gute Wahl! Gliederung: 1. Wie sieht ein Oktopus aus? 2. Drei Herzen und blaues Blut 3. Schlaue Arme 4. Tarnung. Tipp: Prüf jeden Fakt in einem Lexikon nach."}],
      merke:"Beim Ideen-Sturm liefert die KI viele Ideen. <b>Du wählst aus</b>, planst und schreibst selbst."}),
    blitz({titel:"Lern-Turbo-Check",punkte:10,auftrag:"Sechs schnelle Fragen zum Lernen mit KI.",fragen:[
      ["Was hilft in der Klassenarbeit?",["was in deinem Kopf ist","die KI am Handy","ein Spickzettel"],0],
      ["Die KI soll Vokabeln abfragen. Wann kommt die Lösung?",["nach deiner Antwort","sofort","nie"],0],
      ["Du verstehst etwas nicht. Was schreibst du?",["„Erklär es mit einem Beispiel.“","„Lös es für mich.“","„Egal.“"],0],
      ["Was ist fair?",["KI erklärt, du schreibst selbst","KI schreibt, du gibst ab","KI im Test fragen"],0],
      ["Beim Ideen-Sturm entscheidet …",["du","die KI","der Zufall"],0],
      ["Was bringt ein Lernplan?",["jeden Tag ein Stück","alles am letzten Abend","nichts"],0]],
      merke:"Merksatz: <b>Die KI denkt mit, du entscheidest. Lass dich trainieren, nicht ersetzen.</b>"}),
    lernWoche({titel:"Profi: Vokabel-Woche",punkte:15,arbeit:"Englisch-Test",ziel:60,auftrag:"Profi: Freitag ist Englisch-Test, 30 Vokabeln. Jetzt sind die Fallen gemeiner.",
      tage:[{tag:"Montag",aufgabe:"Die KI bietet an: „Soll ich dir alle 30 Vokabeln mit Übersetzung auflisten?“",optionen:[["Ja, und dann frag mich 10 davon ab.",20,0,"Liste plus Abfragen: so lernst du."],["Ja, ich lese sie einmal durch, das reicht.",5,15,"Einmal lesen bleibt kaum hängen."]]},
        {tag:"Dienstag",aufgabe:"Du kannst 6 Wörter einfach nicht behalten.",optionen:[["„Gib mir für diese 6 Wörter lustige Eselsbrücken.“",20,0,"Eselsbrücken helfen bei schweren Wörtern."],["„Schreib mir die 6 auf, ich nehme sie mit in den Test.“",0,10,"Das ist ein Spickzettel. Betrug."]]},
        {tag:"Mittwoch",aufgabe:"Die KI schreibt: „Du kannst schon alles perfekt!“ Du bist unsicher.",optionen:[["„Sei streng: Frag mich alle 30 durcheinander ab.“",20,0,"Ehrlich prüfen statt Lob glauben."],["„Danke, dann höre ich auf.“",0,30,"Die KI hat nur geschmeichelt."]]},
        {tag:"Donnerstag",aufgabe:"Letzter Abend. Was tust du?",optionen:[["„Wiederhole nur die Wörter, die ich falsch hatte.“",20,0,"Gezielt wiederholen: sehr wirksam."],["Bis Mitternacht zocken, morgen wird schon.",0,60,"Ohne Schlaf und Üben wird der Test schwer."]]}],
      merke:"Profis lernen <b>gezielt</b>: Eselsbrücken für schwere Wörter, streng abfragen lassen, Fehler wiederholen."}),
    kiGespraech({titel:"Profi: Der Lernplan",punkte:15,auftrag:"Profi: In 5 Tagen ist Erdkunde-Arbeit. Lass dir von der KI einen Plan machen, der zu dir passt.",
      start:{du:"Mach mir einen Lernplan für die Erdkunde-Arbeit.",ki:"Gern! Wie viele Tage hast du, und was kommt dran?"},
      runden:[{frage:"Was antwortest du?",optionen:[["5 Tage. Thema: Kontinente und Ozeane. Ich habe jeden Tag 20 Minuten.",true],["Mach einfach irgendwas.",false,"Okay: Tag 1 bis 30: Lernen.","Ohne Infos kann die KI keinen passenden Plan machen."],["Alles über die Welt.",false,"Das dauert ein paar Jahre.","Sag genau, was in der Arbeit drankommt."]],
          ki:"Plan: Tag 1 Kontinente, Tag 2 Ozeane, Tag 3 Karte beschriften, Tag 4 Probetest, Tag 5 Fehler wiederholen. Je 20 Minuten."},
        {frage:"Der Plan ist gut. Wie stellst du sicher, dass du ihn machst?",optionen:[["Frag mich jeden Tag zu Beginn ab, was ich am Vortag gelernt habe.",true],["Ich schau ihn mir am Freitag mal an.",false,"Am Freitag ist die Arbeit …","Ein Plan hilft nur, wenn du ihn jeden Tag machst."],["Du lernst für mich, okay?",false,"Das kann ich nicht. In der Arbeit bist nur du.","Die KI ist dein Trainer, nicht dein Ersatz."]],
          ki:"Abgemacht! Morgen fange ich mit 3 Fragen zu den Kontinenten an. Du schaffst das!"}],
      merke:"Ein guter Lernplan: <b>Zeit, Thema, jeden Tag ein Stück</b>, und die KI fragt dich ab."})]});
}
