/* WP7 Block B „KI-Führerschein“ · Stationen 24 und 25 (gebaut 20.12.2026, Entwurf).
   24 „Was ist eigentlich KI?“: KI im Alltag finden, Regel vs. gelernt, Text-KI rät Wort für Wort, Halluzinieren (Boah-Moment).
   25 „Wie lernt eine KI?“: Entscheidungsbaum (Kernlehrplan), Trainingsdaten, schlechte Beispiele = schlechte KI (Schnee-Falle, Boah-Moment).
   Spiele in 00-ki2.js. entwurf:true = Kinder sehen sie noch nicht. */
{
const ICO_REGEL=`<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2.5" fill="#fff" stroke="#1f2340" stroke-width="2"/><path d="M8 8h8M8 12h8M8 16h5" stroke="#6b6f88" stroke-width="2" stroke-linecap="round"/></svg>`;
const ICO_GELERNT=`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#bfeee5" stroke="#1f2340" stroke-width="2"/><path d="M8 13c1-4 7-4 8 0M9 9h.01M15 9h.01" stroke="#1f2340" stroke-width="2" stroke-linecap="round"/><path d="M12 3v-1M20 7l1-1M4 7L3 6" stroke="#19b48f" stroke-width="2" stroke-linecap="round"/></svg>`;
const ICO_NEIN=`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#ffe1dc" stroke="#1f2340" stroke-width="2"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="#c23b2e" stroke-width="2.4" stroke-linecap="round"/></svg>`;
const ICO_MENSCH=`<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" fill="#ffd9b8" stroke="#1f2340" stroke-width="2"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7" fill="#2f6fd6" stroke="#1f2340" stroke-width="2"/></svg>`;
const ICO_KI=`<svg viewBox="0 0 40 40"><rect x="7" y="11" width="26" height="21" rx="8" fill="#eef2fb" stroke="#1f2340" stroke-width="2.4"/><circle cx="15.5" cy="21" r="3" fill="#2f6fd6"/><circle cx="24.5" cy="21" r="3" fill="#2f6fd6"/><path d="M20 11V6" stroke="#1f2340" stroke-width="2.4"/><circle cx="20" cy="5" r="2.4" fill="#f2643b"/></svg>`;
const ICO_FRAGE=`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#fff1c4" stroke="#1f2340" stroke-width="2"/><path d="M9.5 9.5a2.6 2.6 0 1 1 3.6 2.4c-.8.4-1.1 1-1.1 1.9M12 17h.01" stroke="#1f2340" stroke-width="2.2" stroke-linecap="round"/></svg>`;

station({id:"kistart",nr:24,ico:"🤖",titel:"Was ist eigentlich KI?",kapitel:"ki",entwurf:true,
  kurz:"Wo steckt KI, was unterscheidet sie von einem normalen Programm, und warum rät eine Text-KI nur?",
  klp:"KI: Anwendungen der KI im Alltag erkennen und beschreiben; KI-Systeme von regelbasierten Programmen unterscheiden; Grenzen von KI (Halluzination) benennen",
  schritte:[
    kiSafari({titel:"KI-Safari auf dem Handy",punkte:10,auftrag:"KI versteckt sich überall. Finde die 6 Apps, in denen KI steckt!",
      merke:"<b>KI</b> (Künstliche Intelligenz) steckt schon in deinem Handy: Gesicht entsperren, Videos vorschlagen, Fotos suchen, übersetzen."}),
    kiWisch({titel:"Regel oder gelernt?",punkte:10,leiste:"Regel oder KI?",links:[ICO_REGEL,"feste Regel"],rechts:[ICO_GELERNT,"gelernt (KI)"],
      auftrag:"Folgt das Gerät einer festen Regel, oder hat es aus Beispielen gelernt? Wisch nach links oder rechts.",
      karten:[["Die Ampel wird alle 40 Sekunden grün.",false,"Eine feste Regel, die ein Mensch programmiert hat."],
        ["Das Handy erkennt dein Gesicht, auch mit Mütze.",true,"Dafür hat es an vielen Gesichtern gelernt."],
        ["Der Taschenrechner rechnet 7 mal 8.",false,"Rechnen folgt festen Regeln. 7 mal 8 ist immer 56."],
        ["Die Video-App weiß, was dich fesselt.",true,"Sie hat aus deinem Verhalten gelernt."],
        ["Die Mikrowelle stoppt nach 2 Minuten.",false,"Du stellst 2 Minuten ein, sie zählt runter. Eine Regel."],
        ["Der Übersetzer übersetzt einen Satz ins Türkische.",true,"Er hat an Millionen Texten gelernt."],
        ["Der Spam-Filter erkennt eine Betrugs-Mail.",true,"Er hat an Millionen Mails gelernt, wie Betrug aussieht."],
        ["Der Wecker klingelt um 7 Uhr.",false,"Feste Regel: Du hast 7 Uhr eingestellt."]],
      merke:"Ein normales Programm folgt <b>festen Regeln</b>, die ein Mensch geschrieben hat. Eine KI hat aus <b>Beispielen gelernt</b>."}),
    wortOrakel({titel:"Das Wort-Orakel",punkte:10,auftrag:"Eine Text-KI schreibt immer nur das nächste Wort. Rate, welches sie wählt!",
      runden:[{start:"Ich putze mir die",wahl:[["Zähne",81],["Schuhe",9],["Hände",7],["Fenster",3]]},
        {start:"Im Winter fällt oft",wahl:[["Schnee",74],["Regen",15],["Laub",8],["Käse",3]]},
        {start:"Alles Gute zum",wahl:[["Geburtstag",88],["Abschied",6],["Glück",4],["Fußball",2]]},
        {start:"Nach der Schule gehe ich nach",wahl:[["Hause",85],["draußen",7],["Paris",6],["Mathe",2]]},
        {start:"Elefanten haben einen langen",wahl:[["Rüssel",83],["Schwanz",8],["Hals",6],["Tag",3]]}],
      merke:"Eine Text-KI wie ChatGPT schreibt <b>Wort für Wort</b>. Sie nimmt jedes Mal das Wort, das in ihren Trainings-Texten am häufigsten danach kam."}),
    wortOrakel({titel:"Die KI rät auch, wenn sie nichts weiß",punkte:10,auftrag:"Jetzt wird es spannend. Rate wieder das nächste Wort!",
      runden:[{start:"Die Hauptstadt von Frankreich ist",wahl:[["Paris",96],["Lyon",2],["schön",1],["groß",1]],boah:"Hier ist sich die KI sicher: Das stand in Millionen Texten."},
        {start:"Herr Gündoğdus Lieblingsessen ist",wahl:[["Pizza",31],["Döner",28],["Lasagne",24],["Sushi",17]],egal:true,boah:"Die KI kennt Herrn Gündoğdu gar nicht. <b>Sie rät trotzdem</b>, und es klingt ganz sicher."},
        {start:"Das Ergebnis deiner Mathe-Aufgabe 3 ist",wahl:[["42",35],["12",30],["7",20],["100",15]],egal:true,boah:"Die KI hat deine Hausaufgabe nie gesehen. Sie nimmt eine Zahl, die gut klingt. Das nennt man <b>Halluzinieren</b>."}],
      merke:"<b>Boah:</b> Eine KI sagt nie „Ich weiß es nicht“, wenn sie nur rät. Sie erfindet dann etwas, das gut klingt. Das heißt <b>Halluzinieren</b>."}),
    kiWisch({titel:"Wissen oder raten?",punkte:10,leiste:"Weiß die KI das?",links:[ICO_FRAGE,"geraten"],rechts:[I7_ICONS.haken,"kann sie wissen"],
      auftrag:"Kann die KI das wirklich wissen, oder rät sie nur? Wisch die Karte.",
      karten:[["Der Eiffelturm steht in Paris.",true,"Das steht in Millionen Texten. Das weiß sie."],
        ["Dein Sitznachbar heißt Jonas.",false,"Die KI kennt deine Klasse nicht. Geraten!"],
        ["Ein Jahr hat 12 Monate.",true,"Steht überall. Das kann sie wissen."],
        ["In deiner Klassenarbeit bekommst du eine 2.",false,"Woher denn? Das ist reine Fantasie."],
        ["Wasser kocht bei 100 Grad.",true,"Allgemeinwissen aus sehr vielen Texten."],
        ["Was gestern auf eurem Schulhof passiert ist.",false,"Davon stand nirgends etwas. Sie würde es erfinden."]],
      merke:"Bei Dingen, die nirgends stehen, <b>erfindet</b> die KI eine Antwort. Darum gilt: Was die KI sagt, immer selbst prüfen."}),
    memoryPaare({titel:"KI-Wörter",punkte:10,auftrag:"Finde die Paare: Wort und Bedeutung.",
      paare:[["KI","Künstliche Intelligenz","Programme, die aus Beispielen lernen"],["Trainingsdaten","Beispiele zum Lernen","Fotos, Texte, Lieder …"],
        ["Muster","was sich oft wiederholt","Daran erkennt die KI Dinge wieder"],["Chatbot","KI zum Schreiben","z. B. ChatGPT oder Claude"],
        ["Halluzinieren","sicher klingen, aber falsch","Die KI erfindet etwas"],["Programm","Befehle mit festen Regeln","z. B. Taschenrechner"]],
      merke:"KI erkennt <b>Muster</b> in ihren <b>Trainingsdaten</b>. So „lernt“ sie."}),
    kiWisch({titel:"Kann KI das?",punkte:10,leiste:"Kann KI das?",links:[ICO_NEIN,"kann KI nicht"],rechts:[I7_ICONS.haken,"kann KI"],
      auftrag:"Kann eine KI das, oder nicht? Wisch die Karte zur richtigen Seite.",
      karten:[["Ein Gedicht über Pizza schreiben",true,"Texte schreiben kann eine Text-KI sehr gut."],
        ["Wirklich traurig oder glücklich sein",false,"Eine KI fühlt nichts. Sie schreibt nur Wörter über Gefühle."],
        ["Auf einem Foto einen Hund erkennen",true,"Bilder-KIs haben an Millionen Fotos gelernt."],
        ["Sicher wissen, ob ihre Antwort stimmt",false,"Sie rät das wahrscheinlichste Wort. Ob es stimmt, prüfst du."],
        ["Einen Text ins Arabische übersetzen",true,"Übersetzen kann KI sehr gut."],
        ["Für deine Hausaufgabe geradestehen",false,"Wer abgibt, ist verantwortlich. Das bist du, nicht die KI."],
        ["Ein Lied mit Gesang erfinden",true,"Musik-KIs wie Suno können das."],
        ["Dein echter bester Freund sein",false,"Eine KI ist immer nett, aber sie kennt dich nicht und ist kein Mensch."]],
      merke:"KI kann viel <b>machen</b>, aber sie <b>fühlt</b> nichts, <b>weiß</b> nicht, ob sie recht hat, und trägt keine Verantwortung."}),
    kiWisch({titel:"Mensch oder KI?",punkte:10,leiste:"Wer hat das geschrieben?",links:[ICO_MENSCH,"Mensch"],rechts:[ICO_KI,"KI"],
      auftrag:"Wer hat diese Nachricht geschrieben: ein Mensch oder eine KI?",
      karten:[["bin gleich da, bus kam nich. sry",false,"Kleine Fehler, Abkürzungen, Eile: typisch Mensch."],
        ["Gerne! Hier sind 5 Tipps für einen gelungenen Geburtstag: 1. Planung 2. Gäste 3. Essen …",true,"„Gerne!“ und eine ordentliche Liste: typisch Text-KI."],
        ["hast du mathe? ich check aufgabe 3 nich",false,"Umgangssprache und eine echte Frage: Mensch."],
        ["Das ist eine großartige Frage! Lass uns das Schritt für Schritt anschauen.",true,"Erst die Frage loben, dann „Schritt für Schritt“: KIs schreiben oft so."],
        ["Opa hat gestern beim Uno geschummelt, ich schwöre",false,"Eine echte Erinnerung aus dem Leben: Mensch."],
        ["Als KI habe ich keine eigene Meinung, aber hier sind einige Gesichtspunkte.",true,"So beschreibt sich eine KI oft selbst."]],
      merke:"KI-Texte klingen oft glatt, höflich und ordentlich. Aber Vorsicht: <b>Ganz sicher erkennen kann man es nie.</b>"}),
    blitzQuiz({titel:"Was steckt dahinter?",punkte:10,auftrag:"Lies die Hinweise. Was ist gemeint?",
      fragen:[{hinweise:["Ich habe mir sehr viele Gesichter angesehen.","Ich erkenne dich auch mit Mütze.","Ich entsperre dein Handy."],richtig:"Gesichts-Erkennung",falsch:["Taschenrechner","Wecker"]},
        {hinweise:["Ich folge einer festen Regel.","Ich lerne nie etwas dazu.","Ich schalte jeden Abend um 18 Uhr das Licht an."],richtig:"Zeitschaltuhr",falsch:["Sprach-Assistent","Spam-Filter"]},
        {hinweise:["Ich habe sehr viele Texte gelesen.","Ich rate immer das nächste Wort.","Man kann mit mir chatten."],richtig:"Chatbot",falsch:["Stoppuhr","Taschenlampe"]}],
      merke:"Frag dich immer: <b>Feste Regel oder gelernt?</b> Gelernt heißt KI."}),
    blitz({titel:"KI-Check",punkte:10,auftrag:"Sechs schnelle Fragen zu KI.",fragen:[
      ["Wofür steht KI?",["Künstliche Intelligenz","Kluge Idee","Kein Internet"],0],
      ["Woraus lernt eine KI?",["aus Beispielen","aus Strom","von allein"],0],
      ["Was ist KEINE KI?",["Taschenrechner","Gesichts-Erkennung","Übersetzer"],0],
      ["Wie schreibt eine Text-KI?",["Wort für Wort","alles auf einmal","sie kopiert Google"],0],
      ["Die KI erfindet etwas, das gut klingt. Das heißt …",["Halluzinieren","Programmieren","Streamen"],0],
      ["Was musst du mit KI-Antworten tun?",["selbst prüfen","immer glauben","auswendig lernen"],0]],
      merke:"Merksatz: <b>KI erkennt Muster und rät. Sie weiß nichts und fühlt nichts.</b>"}),
    wortOrakel({titel:"Profi: Das schwere Orakel",punkte:10,auftrag:"Profi-Runde: Hier ist es nicht so leicht. Welches Wort wählt die KI?",
      runden:[{start:"Wenn es regnet, nehme ich einen",wahl:[["Schirm",79],["Bus",12],["Freund",7],["Keks",2]]},
        {start:"Ich habe heute keine Lust auf",wahl:[["Schule",44],["Hausaufgaben",31],["Mathe",21],["Pizza",4]]},
        {start:"Der Ball ist",wahl:[["rund",46],["weg",23],["im",19],["lecker",12]],boah:"Knapp! Hier gibt es viele gute Wörter. Darum klingt eine KI manchmal jedes Mal etwas anders."},
        {start:"Mein Handy ist schon wieder",wahl:[["leer",58],["kaputt",24],["weg",15],["grün",3]]}],
      merke:"Wenn viele Wörter passen, würfelt die KI ein bisschen. Darum bekommst du auf dieselbe Frage nicht immer dieselbe Antwort."}),
    blitzQuiz({titel:"Profi: Wie alt ist KI?",punkte:10,auftrag:"KI ist älter, als du denkst. Welches Jahr ist gemeint?",
      fragen:[{hinweise:["Das Wort „Künstliche Intelligenz“ wurde erfunden.","Computer waren so groß wie ein Zimmer.","Es war bei einem Treffen von Forschern in den USA."],richtig:"1956",falsch:["1999","2022"]},
        {hinweise:["Ein Computer namens Deep Blue spielte Schach.","Sein Gegner war Weltmeister Garri Kasparow.","Der Computer gewann."],richtig:"1997",falsch:["1956","2022"]},
        {hinweise:["ChatGPT kam heraus.","Nach 5 Tagen hatte es 1 Million Nutzer.","Plötzlich redete die ganze Welt über KI."],richtig:"2022",falsch:["1997","2010"]}],
      merke:"Die Idee KI gibt es seit fast 70 Jahren. Neu ist, dass sie jetzt in jedem Handy steckt."}),
    kiSafari({titel:"Profi: Schnell-Safari",punkte:10,auftrag:"Profi: Noch einmal, aber ohne einen einzigen Fehltipp!",
      merke:"Profis wissen: Nicht alles, was schlau wirkt, ist KI. Ein Wecker ist einfach pünktlich."})]});

/* ===== Station 25: Wie lernt eine KI? ===== */
const MO={
  drago:{name:"Drago",m:{k:"#e0457b",f:1,h:1,z:1}},flatter:{name:"Flatter",m:{k:"#7fd3f0",f:1,e:1,p:1}},
  zack:{name:"Zack",m:{k:"#f2643b",z:1,p:1}},knuddel:{name:"Knuddel",m:{k:"#19b48f",h:1}},
  glupsch:{name:"Glupsch",m:{k:"#ffd23f",e:1}},horni:{name:"Horni",m:{k:"#7a5af5",f:1,h:1}},
  beiss:{name:"Beiß",m:{k:"#8a8f9c",z:1,e:1,h:1}}};
const ZOO={t:"Hat es Flügel?",f:"f",ja:{t:"Hat es Hörner?",f:"h",ja:{blatt:"Drachen-Turm",farbe:"#e0457b"},nein:{blatt:"Vogel-Haus",farbe:"#3aa7d8"}},
  nein:{t:"Hat es spitze Zähne?",f:"z",ja:{blatt:"Raubtier-Höhle",farbe:"#c23b2e"},nein:{blatt:"Streichel-Wiese",farbe:"#19b48f"}}};
const MAIL=(von,betreff,farbe)=>`<span class="kbm-mail" style="--mf:${farbe}"><small>Von: ${von}</small><b>${betreff}</b></span>`;
const MAILMINI=f=>`<svg class="kmo mini" viewBox="0 0 32 32"><rect x="4" y="8" width="24" height="17" rx="3" fill="${f}" stroke="#1f2340" stroke-width="2"/><path d="M5 10l11 8 11-8" fill="none" stroke="#1f2340" stroke-width="2"/></svg>`;
const SPAM={t:"Kennst du den Absender?",f:"bek",ja:{t:"Will sie Geld oder ein Passwort?",f:"geld",ja:{blatt:"Vorsicht! Nachfragen",farbe:"#e8a21a"},nein:{blatt:"Posteingang",farbe:"#19b48f"}},
  nein:{t:"Will sie Geld oder ein Passwort?",f:"geld",ja:{blatt:"Spam-Ordner",farbe:"#c23b2e"},nein:{blatt:"Erst prüfen",farbe:"#7a5af5"}}};
const mail=(von,betreff,bek,geld,farbe,warum)=>({name:betreff,m:{bek,geld},bild:MAIL(von,betreff,farbe),mini:MAILMINI(farbe),warum});
const T_KL=[["pfl","Pflanzen","#19b48f"],["fle","Fleisch","#c23b2e"]];
const T_BSP=[{m:{k:"#7a5af5",h:1,z:1},ist:"fle"},{m:{k:"#3aa7d8",f:1,z:1,e:1},ist:"fle",start:"pfl"},{m:{k:"#f2643b",z:1,p:1},ist:"fle"},{m:{k:"#e0457b",f:1,h:1,z:1,p:1},ist:"fle"},
  {m:{k:"#ffd23f",h:1},ist:"pfl"},{m:{k:"#19b48f",f:1,e:1},ist:"pfl"},{m:{k:"#e8a21a",p:1},ist:"pfl",start:"fle"},{m:{k:"#8a8f9c",f:1,h:1,p:1},ist:"pfl"}];
const T_TEST=[{m:{k:"#e0457b",f:1,z:1,e:1,p:1},ist:"fle"},{m:{k:"#7fd3f0",e:1,p:1},ist:"pfl"},{m:{k:"#19b48f",h:1,z:1,e:1},ist:"fle"},{m:{k:"#f2643b",f:1,h:1,e:1,p:1},ist:"pfl"}];
/* Profi: gleiche Monster, Regel „nur ein Auge = Nacht-Monster“ (Zähne und Auge getauscht), andere Karten falsch beschriftet */
const tausch=m=>({...m,z:m.e,e:m.z});
const N_KL=[["tag","Tag-Monster","#e8a21a"],["nacht","Nacht-Monster","#2f3a7a"]];
const N_BSP=T_BSP.map((b,i)=>({m:tausch(b.m),ist:b.ist==="fle"?"nacht":"tag",start:i===0?"tag":i===7?"nacht":undefined}));
const N_TEST=T_TEST.map(t=>({m:tausch(t.m),ist:t.ist==="fle"?"nacht":"tag"}));
station({id:"kilernen",nr:25,ico:"🌳",titel:"Wie lernt eine KI?",kapitel:"ki",entwurf:true,
  kurz:"Entscheidungsbäume bauen, eine KI mit Beispielen trainieren und erleben, wie schlechte Beispiele eine KI dumm machen",
  klp:"KI: Entscheidungsbäume als einfaches Modell des maschinellen Lernens nutzen und selbst erstellen; Bedeutung von Trainingsdaten erläutern; Verzerrungen durch einseitige Daten erkennen",
  schritte:[
    entscheidBaum({titel:"Der Zoo-Roboter",punkte:15,baum:ZOO,dinge:[MO.drago,MO.flatter,MO.zack,MO.knuddel,MO.horni],
      auftrag:"Der Zoo-Roboter sortiert Monster mit Ja-Nein-Fragen. Beantworte die Fragen für jedes Monster!",
      merke:"Ein <b>Entscheidungsbaum</b> stellt Ja-Nein-Fragen, eine nach der anderen. Am Ende steht die Antwort. So entscheiden viele Computer."}),
    entscheidBaum({titel:"Der Spam-Filter",punkte:10,baum:SPAM,leiste:"Spam-Filter · Entscheidungsbaum",fertigText:"Alle Nachrichten sind sortiert!",
      auftrag:"Auch ein Spam-Filter fragt Ja oder Nein. Schick jede Nachricht durch den Baum!",
      dinge:[mail("Oma","Fotos vom Wochenende",1,0,"#19b48f",{bek:"Die Mail ist von Oma. Kennst du sie?",geld:"Oma schickt nur Fotos. Will sie Geld?"}),
        mail("Gewinn-Team","Du hast ein Handy gewonnen! Zahl nur 2 € Versand",0,1,"#c23b2e",{bek:"Kennst du ein „Gewinn-Team“?",geld:"Lies genau: „Zahl nur 2 €“."}),
        mail("Trainer Ali","Training fällt aus",1,0,"#2f6fd6",{bek:"Deinen Trainer kennst du.",geld:"Will der Trainer Geld oder ein Passwort?"}),
        mail("Spiele-Support","Bestätige dein Passwort, sonst wird dein Konto gelöscht",0,1,"#e8a21a",{bek:"Kennst du diesen Absender wirklich?",geld:"Hier will jemand dein Passwort."}),
        mail("Tante Rana","Kannst du mir schnell 50 € leihen? Neue Nummer!",1,1,"#7a5af5",{bek:"Tante Rana kennst du.",geld:"Lies genau: „50 € leihen“."}),
        mail("Schülerzeitung","Neue Ausgabe ist da",0,0,"#e0457b",{bek:"Kennst du den Absender persönlich?",geld:"Will die Schülerzeitung Geld oder ein Passwort?"})],
      merke:"Echte Spam-Filter fragen viel mehr als zwei Fragen. Aber das Prinzip ist gleich: <b>Frage für Frage zur Entscheidung.</b>"}),
    kiWisch({titel:"Gute Frage für den Baum?",punkte:10,leiste:"Baum-Fragen prüfen",links:[ICO_NEIN,"schlechte Frage"],rechts:[I7_ICONS.haken,"gute Frage"],
      auftrag:"Kann der Roboter die Frage mit Ja oder Nein beantworten, nur durch Hinschauen?",
      karten:[["Hat es Flügel?",true,"Sieht man sofort, Antwort Ja oder Nein."],["Ist es nett?",false,"Das sieht man nicht. Der Roboter kann das nicht prüfen."],
        ["Wie heißt es?",false,"Darauf kann man nicht mit Ja oder Nein antworten."],["Hat es nur ein Auge?",true,"Klar zu sehen: Ja oder Nein."],
        ["Mag es Pizza?",false,"Das sieht man nicht von außen."],["Hat es spitze Zähne?",true,"Hinschauen genügt."]],
      merke:"Gute Fragen im Entscheidungsbaum sind <b>eindeutig</b>: Ja oder Nein, und man kann es <b>sehen oder messen</b>."}),
    baumWerkstatt({titel:"Bau deinen eigenen Baum",punkte:20,dinge:[MO.horni,MO.flatter,MO.beiss,MO.zack],
      fragen:[{t:"Hat es Flügel?",f:"f"},{t:"Hat es Hörner?",f:"h"},{t:"Hat es spitze Zähne?",f:"z"},{t:"Hat es nur ein Auge?",f:"e"},{t:"Hat es Punkte?",f:"p"}],
      auftrag:"Setz drei Fragen in den Baum. Jedes Monster soll in einem eigenen Gehege landen. Dann: Testen!",
      merke:"Du hast gerade einen Entscheidungsbaum <b>programmiert</b>. Die richtigen Fragen an der richtigen Stelle trennen alles sauber."}),
    kiTraining({titel:"Die Futter-KI",punkte:15,klassen:T_KL,beispiele:T_BSP,tests:T_TEST,regel:"Im Zoo gilt: Monster mit <b>spitzen Zähnen</b> fressen Fleisch.",
      auftrag:"Trainier die KI mit den Karten. Irrt sie sich beim Test? Dann ist eine Karte falsch beschriftet.",
      merke:"Eine KI lernt nur aus ihren <b>Trainingsdaten</b>. Ist ein Beispiel falsch beschriftet, lernt sie etwas Falsches."}),
    schneeFalle({titel:"Die Schnee-Falle",punkte:15,auftrag:"Trainier eine Bilder-KI, die Wölfe und Hunde unterscheiden soll. Dann teste sie!",
      merke:"<b>Boah:</b> Das ist Forschern wirklich passiert! Die KI hatte gelernt: Schnee bedeutet Wolf. <b>Eine KI ist nur so gut wie ihre Beispiele.</b>"}),
    memoryPaare({titel:"Lern-Wörter",punkte:10,auftrag:"Finde die Paare: Wort und Bedeutung.",
      paare:[["Entscheidungsbaum","Ja-Nein-Fragen hintereinander","wie beim Zoo-Roboter"],["Merkmal","etwas, das man prüfen kann","z. B. Flügel, Hörner"],
        ["Trainingsdaten","Beispiele, aus denen die KI lernt","die Trainings-Karten"],["Testen","mit neuen Beispielen prüfen","Monster, die die KI nie sah"],
        ["Beschriftung","die richtige Antwort am Beispiel","„frisst Fleisch“"],["Verzerrung","einseitige Beispiele, falsches Lernen","Wolf = Schnee"]],
      merke:"So lernt eine KI: <b>Beispiele sammeln, beschriften, trainieren, testen, verbessern.</b>"}),
    blitzQuiz({titel:"Was lernt die KI?",punkte:10,auftrag:"Lies die Geschichte. Was passiert mit der KI?",
      fragen:[{hinweise:["Eine KI soll Äpfel erkennen.","Sie hat nur rote Äpfel gesehen.","Jetzt kommt ein grüner Apfel."],richtig:"Sie erkennt ihn nicht",falsch:["Sie erkennt ihn sicher","Sie färbt ihn rot"]},
        {hinweise:["Eine Gesichts-KI hat fast nur Erwachsene gesehen.","Jetzt soll sie Kinder erkennen.","Was passiert?"],richtig:"Sie macht mehr Fehler",falsch:["Sie ist bei Kindern besser","Nichts, KI ist immer fair"]},
        {hinweise:["Eine Musik-KI hat nur Schlager gehört.","Du willst einen Rap.","Was kommt heraus?"],richtig:"Es klingt nach Schlager",falsch:["Ein perfekter Rap","Gar nichts"]}],
      merke:"Einseitige Beispiele machen eine KI <b>einseitig</b>. Darum brauchen gute KIs viele verschiedene Beispiele."}),
    blitz({titel:"Lern-Check",punkte:10,auftrag:"Sechs schnelle Fragen: Wie lernt eine KI?",fragen:[
      ["Welche Fragen stellt ein Entscheidungsbaum?",["Ja-Nein-Fragen","Rätselfragen","gar keine"],0],
      ["Woraus lernt eine KI?",["aus Trainingsdaten","aus dem Stromnetz","aus Träumen"],0],
      ["Ein Beispiel ist falsch beschriftet. Was passiert?",["Die KI lernt etwas Falsches","Die KI merkt es sofort","Nichts"],0],
      ["Warum hielt die KI den Hund für einen Wolf?",["wegen des Schnees","wegen der Farbe","Zufall"],0],
      ["Wie prüft man, ob eine KI gut gelernt hat?",["mit neuen Beispielen testen","sie fragen, ob sie gut ist","gar nicht"],0],
      ["Was macht eine KI besser?",["viele verschiedene Beispiele","mehr Strom","ein größerer Bildschirm"],0]],
      merke:"Merksatz: <b>Eine KI ist nur so gut wie ihre Beispiele.</b>"}),
    baumWerkstatt({titel:"Profi: Schwerer Baum",punkte:20,dinge:[MO.drago,MO.horni,MO.beiss,MO.flatter],
      fragen:[{t:"Hat es Flügel?",f:"f"},{t:"Hat es Hörner?",f:"h"},{t:"Hat es spitze Zähne?",f:"z"},{t:"Hat es nur ein Auge?",f:"e"},{t:"Hat es Punkte?",f:"p"}],
      auftrag:"Profi: Diese vier sehen sich ähnlicher. Finde drei Fragen, die alle trennen!",
      merke:"Je ähnlicher die Dinge, desto klüger müssen die Fragen sein. KI-Forscher suchen genau solche trennenden Merkmale."}),
    kiTraining({titel:"Profi: Die Nacht-KI",punkte:15,klassen:N_KL,beispiele:N_BSP,tests:N_TEST,regel:"Neue Regel: Monster mit <b>nur einem Auge</b> sind Nacht-Monster.",
      auftrag:"Profi: Neue Regel, neue Fehler in den Karten. Trainier die KI, bis jeder Test stimmt.",
      merke:"Profis prüfen ihre Trainingsdaten, bevor sie trainieren. Fehler in den Daten werden sonst zu Fehlern der KI."}),
    entscheidBaum({titel:"Profi: Zoo mit Gästen",punkte:10,baum:ZOO,dinge:[MO.beiss,MO.glupsch,MO.horni,MO.drago,MO.zack,MO.flatter],
      auftrag:"Profi: Neue Monster sind angekommen. Bring sie fehlerfrei durch den Baum!",
      merke:"Ein Entscheidungsbaum funktioniert auch für Monster, die er noch nie gesehen hat. Das macht ihn nützlich."})]});
}
