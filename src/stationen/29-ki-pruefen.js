/* WP7 Block B „KI-Führerschein“ · Station 29 „Stimmt das?“ und 30 „Echt oder KI?“ (gebaut 20.12.2026, Entwurf).
   29: KI-Antworten nachprüfen, gute Quellen, Fakt oder Meinung, erfundene Quellen (Boah).
   30: KI-Bilder entlarven, Stimmen-Trick am Telefon mit Familien-Codewort (Boah), Deepfakes von Mitschülern: nicht teilen, melden.
   Keine echten Personen, keine echten Kinderfotos, alles gezeichnet. Spiele in 00-ki3.js. */
{
const ICO_NEIN=`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#ffe1dc" stroke="#1f2340" stroke-width="2"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="#c23b2e" stroke-width="2.4" stroke-linecap="round"/></svg>`;
const ICO_FAKT=`<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2.5" fill="#fff" stroke="#1f2340" stroke-width="2"/><path d="M8 12l3 3 5-6" fill="none" stroke="#19b48f" stroke-width="2.4" stroke-linecap="round"/></svg>`;
const ICO_MEINUNG=`<svg viewBox="0 0 24 24"><path d="M4 5h16v11H10l-5 4v-4H4z" fill="#fff1c4" stroke="#1f2340" stroke-width="2" stroke-linejoin="round"/><path d="M8 9h8M8 12h5" stroke="#e8a21a" stroke-width="2" stroke-linecap="round"/></svg>`;
const ICO_TEILEN=`<svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="3" fill="#bfeee5" stroke="#1f2340" stroke-width="2"/><circle cx="18" cy="6" r="3" fill="#bfeee5" stroke="#1f2340" stroke-width="2"/><circle cx="18" cy="18" r="3" fill="#bfeee5" stroke="#1f2340" stroke-width="2"/><path d="M8.7 10.7l6.6-3.4M8.7 13.3l6.6 3.4" stroke="#1f2340" stroke-width="2"/></svg>`;
/* Gezeichnete KI-Bilder mit eingebauten Fehlern (viewBox 400×250) */
const BILD_FEST=`<svg class="klu-svg" viewBox="0 0 400 250" aria-hidden="true">
  <rect width="400" height="250" fill="#cfe9ff"/><rect y="150" width="400" height="100" fill="#8fd18c"/>
  <rect x="0" y="20" width="400" height="140" fill="#f3e3c8"/><path d="M0 160h400" stroke="#c9b38f" stroke-width="3"/>
  <g stroke="#1f2340" stroke-width="2.5" fill="#bfe3ff"><rect x="300" y="35" width="80" height="60"/></g><path d="M340 35v60M300 65c15 6 25-8 40 4s25 0 40-4" stroke="#1f2340" stroke-width="2.5" fill="none"/>
  <circle cx="60" cy="55" r="24" fill="#fff" stroke="#1f2340" stroke-width="3"/><path d="M60 55V38M60 55l10 6" stroke="#1f2340" stroke-width="2.5" stroke-linecap="round"/><text x="60" y="44" font-size="7" text-anchor="middle" font-family="sans-serif" fill="#1f2340">13</text><text x="77" y="58" font-size="6" text-anchor="middle" font-family="sans-serif" fill="#1f2340">4</text><text x="43" y="58" font-size="6" text-anchor="middle" font-family="sans-serif" fill="#1f2340">17</text>
  <path d="M120 30h160" stroke="#e0457b" stroke-width="2"/><g fill="#ffd23f" stroke="#1f2340" stroke-width="1.2"><path d="M130 30l6 12 6-12z"/><path d="M160 30l6 12 6-12z"/><path d="M190 30l6 12 6-12z"/><path d="M220 30l6 12 6-12z"/><path d="M250 30l6 12 6-12z"/></g>
  <path d="M170 250c0-40 10-80 30-80s30 40 30 80z" fill="#2f6fd6" stroke="#1f2340" stroke-width="2.5"/>
  <circle cx="200" cy="138" r="24" fill="#ffd9b8" stroke="#1f2340" stroke-width="2.5"/><path d="M176 132c2-22 46-22 48 0-8-8-38-8-48 0z" fill="#3b2a1a"/>
  <circle cx="192" cy="138" r="2.5" fill="#1f2340"/><circle cx="208" cy="138" r="2.5" fill="#1f2340"/><path d="M192 150c5 4 11 4 16 0" fill="none" stroke="#1f2340" stroke-width="2" stroke-linecap="round"/>
  <path d="M178 185l-38-50" stroke="#ffd9b8" stroke-width="10" stroke-linecap="round"/><path d="M178 185l-38-50" stroke="#1f2340" stroke-width="1" stroke-opacity=".3"/>
  <g stroke="#1f2340" stroke-width="1.8" fill="#ffd9b8"><circle cx="137" cy="128" r="9"/><path d="M128 123l-6-10M132 120l-3-12M137 119l0-13M142 120l3-12M146 123l6-10M146 128l9-4" stroke-width="4.5" stroke="#ffd9b8"/><path d="M128 123l-6-10M132 120l-3-12M137 119l0-13M142 120l3-12M146 123l6-10M146 128l9-4" stroke-width="1" fill="none"/></g>
  <rect x="215" y="180" width="100" height="40" rx="4" fill="#fff" stroke="#1f2340" stroke-width="2.5"/><text x="265" y="206" font-size="15" font-weight="700" text-anchor="middle" font-family="sans-serif" fill="#e0457b">SOMRFSET</text>
  <path d="M222 182l-8 0" stroke="#ffd9b8" stroke-width="8" stroke-linecap="round"/>
  <g transform="translate(345 168)"><path d="M0 0h18v22a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4z" fill="#fff" stroke="#1f2340" stroke-width="2"/><path d="M18 5c8 0 8 12 0 12" fill="none" stroke="#1f2340" stroke-width="2"/><path d="M6-6c0-4 4-4 4-8M12-6c0-4 4-4 4-8" stroke="#9aa" stroke-width="1.5" fill="none"/></g>
  <ellipse cx="355" cy="242" rx="14" ry="3" fill="#000" opacity="0"/></svg>`;
const BILD_HUND=`<svg class="klu-svg" viewBox="0 0 400 250" aria-hidden="true">
  <rect width="400" height="250" fill="#ffe9c4"/><circle cx="70" cy="45" r="20" fill="#ffd23f"/><circle cx="330" cy="40" r="16" fill="#ffd23f"/>
  <rect y="175" width="400" height="75" fill="#9aa3b5"/><path d="M0 200h400" stroke="#fff" stroke-width="3" stroke-dasharray="20 14"/>
  <path d="M40 175V80" stroke="#55607a" stroke-width="6"/><path d="M40 80c0-20 30-20 30 0" fill="#55607a"/><circle cx="62" cy="86" r="6" fill="#fff6b0"/>
  <path d="M300 175v-60" stroke="#7a4b20" stroke-width="10"/><circle cx="300" cy="95" r="30" fill="#4fa64c"/><circle cx="282" cy="108" r="18" fill="#4fa64c"/><path d="M320 105c20-4 30 10 40 0" stroke="#55607a" stroke-width="6" fill="none"/>
  <rect x="350" y="98" width="40" height="40" rx="4" fill="#c23b2e" stroke="#1f2340" stroke-width="2"/><text x="370" y="123" font-size="11" font-weight="700" text-anchor="middle" font-family="sans-serif" fill="#fff">SOTP</text><path d="M370 138v37" stroke="#55607a" stroke-width="4"/>
  <rect x="150" y="185" width="110" height="10" rx="5" fill="#f2643b" stroke="#1f2340" stroke-width="2"/><circle cx="165" cy="200" r="6" fill="#1f2340"/><circle cx="245" cy="200" r="6" fill="#1f2340"/><circle cx="205" cy="222" r="6" fill="#1f2340"/>
  <ellipse cx="205" cy="160" rx="42" ry="20" fill="#b9773e" stroke="#1f2340" stroke-width="2.5"/>
  <g stroke="#1f2340" stroke-width="5" stroke-linecap="round"><path d="M175 172v12M190 175v10M205 176v9M220 175v10M235 172v12"/></g>
  <circle cx="250" cy="140" r="17" fill="#b9773e" stroke="#1f2340" stroke-width="2.5"/><path d="M240 128c-6 4-8 16-3 20" fill="#7a4b20"/><circle cx="256" cy="137" r="2.5" fill="#1f2340"/><circle cx="266" cy="144" r="3" fill="#1f2340"/>
  <path d="M163 155c-14-6-18-20-12-26" fill="none" stroke="#1f2340" stroke-width="5" stroke-linecap="round"/>
  <path d="M255 155c3 6 6 8 10 8" stroke="#e0457b" stroke-width="4" stroke-linecap="round"/></svg>`;

station({id:"stimmtdas",nr:29,ico:"🔎",titel:"Stimmt das?",kapitel:"ki",entwurf:true,
  kurz:"KI-Antworten nachprüfen: Fakten checken, gute Quellen erkennen, Fakt und Meinung trennen",
  klp:"Informatik, Mensch und Gesellschaft: Informationen aus digitalen Quellen auf Glaubwürdigkeit prüfen; KI: Ergebnisse von KI-Systemen kritisch bewerten",
  schritte:[
    halluJagd({titel:"Die Hai-Antwort",punkte:15,auftrag:"Die KI hat 4 Fakten genannt. Prüf jeden Satz mit einer Suche nach!",frage:"Erzähl mir 4 Fakten über Haie.",
      saetze:[["Haie gibt es seit über 400 Millionen Jahren.",true,"Wie alt sind Haie?","Die ältesten Hai-Fossilien sind etwa 450 Millionen Jahre alt. Haie gab es schon lange vor den Dinosauriern.","Naturkunde-Lexikon"],
        ["Der Weiße Hai ist der größte Fisch der Welt.",false,"größter Fisch der Welt","Der größte Fisch ist der Walhai. Er wird bis zu 18 Meter lang und frisst winzige Tiere aus dem Wasser.","Tier-Lexikon"],
        ["Haie haben ein Skelett aus Knorpel.",true,"Hai Skelett","Haie gehören zu den Knorpelfischen. Ihr Skelett hat keine echten Knochen.","Biologie-Schulbuch"],
        ["Haie müssen alle 10 Minuten auftauchen, um Luft zu holen.",false,"Atmen Haie Luft?","Haie atmen mit Kiemen unter Wasser. Zum Luftholen müssen sie nie auftauchen.","Tier-Lexikon"]],
      merke:"Die KI mischt Wahres und Falsches, und alles klingt gleich sicher. <b>Jeden wichtigen Satz nachprüfen.</b>"}),
    kiWisch({titel:"Gute Quelle?",punkte:10,leiste:"Kann ich der Quelle trauen?",links:[ICO_NEIN,"eher nicht"],rechts:[I7_ICONS.haken,"gute Quelle"],
      auftrag:"Kann man dieser Quelle trauen? Wisch nach links oder rechts.",
      karten:[["Ein Schulbuch",true,"Von Fachleuten geschrieben und geprüft."],["Ein anonymer Kommentar unter einem Video",false,"Wer hat das geschrieben? Niemand weiß es."],
        ["Die Internetseite eines Naturkunde-Museums",true,"Fachleute mit Namen stehen dahinter."],["Eine Werbung für Hai-Pillen",false,"Werbung will verkaufen, nicht informieren."],
        ["Ein Lexikon",true,"Geprüftes Wissen."],["„Hat mir einer im Klassenchat geschickt“",false,"Weitergeleitet heißt nicht geprüft."],
        ["Die Nachrichten im Fernsehen",true,"Journalisten prüfen ihre Informationen."]],
      merke:"Gute Quellen haben einen <b>Absender mit Namen</b>, der sich auskennt, und wollen nichts verkaufen."}),
    halluJagd({titel:"Die Erdkunde-Hausaufgabe",punkte:15,auftrag:"Für Erdkunde fragst du die KI nach dem Rhein. Prüf jeden Satz!",frage:"Erzähl mir etwas über den Rhein.",
      saetze:[["Der Rhein fließt durch Köln und Düsseldorf.",true,"Rhein Städte","Am Rhein liegen unter anderem Basel, Mainz, Köln, Düsseldorf und Duisburg.","Atlas"],
        ["Der Rhein mündet in die Ostsee.",false,"Wo mündet der Rhein?","Der Rhein mündet in den Niederlanden in die Nordsee.","Atlas"],
        ["Der Rhein entspringt in den Alpen.",true,"Rhein Quelle","Der Rhein entspringt in den Schweizer Alpen.","Atlas"],
        ["Der Rhein ist 5000 Kilometer lang.",false,"Länge Rhein","Der Rhein ist etwa 1230 Kilometer lang.","Lexikon"]],
      merke:"Für Hausaufgaben gilt: <b>Die KI ist ein Startpunkt, kein Beweis.</b> Prüf Zahlen und Namen immer im Buch oder Atlas."}),
    memoryPaare({titel:"Prüf-Wörter",punkte:10,auftrag:"Finde die Paare: Wort und Bedeutung.",
      paare:[["Quelle","woher eine Info kommt","Buch, Seite, Website"],["Faktencheck","eine Behauptung nachprüfen","Stimmt das wirklich?"],["Halluzinieren","die KI erfindet etwas","klingt sicher, ist falsch"],
        ["Gegenprobe","in einer zweiten Quelle nachsehen","Sagen beide dasselbe?"],["Fakt","kann man prüfen","„Der Rhein ist 1230 km lang.“"],["Meinung","was jemand denkt","„Der Rhein ist schön.“"]],
      merke:"Eine Quelle ist ein Anfang. <b>Zwei Quellen, die übereinstimmen</b>, sind schon viel besser."}),
    kiWisch({titel:"Fakt oder Meinung?",punkte:10,leiste:"Fakt oder Meinung?",links:[ICO_MEINUNG,"Meinung"],rechts:[ICO_FAKT,"Fakt"],
      auftrag:"Kann man es nachprüfen (Fakt) oder denkt das nur jemand (Meinung)?",
      karten:[["Wasser kocht bei 100 Grad.",true,"Kann man messen."],["Pizza ist das beste Essen der Welt.",false,"Das findet nicht jeder."],["Deutschland hat 16 Bundesländer.",true,"Kann man nachzählen."],
        ["Mathe ist langweilig.",false,"Für manche spannend, für andere nicht."],["Ein Jahr hat 365 Tage, ein Schaltjahr 366.",true,"Steht in jedem Kalender."],["Diese KI ist die klügste von allen.",false,"Das sagt vor allem die Werbung der Firma."]],
      merke:"Fakten kann man <b>prüfen</b>. Meinungen kann man <b>begründen</b>. Eine KI vermischt beides manchmal."}),
    blitzQuiz({titel:"Wie prüfe ich?",punkte:10,auftrag:"Was ist der beste nächste Schritt?",
      fragen:[{hinweise:["Die KI nennt eine Zahl.","Du brauchst sie fürs Referat.","Was tust du?"],richtig:"in einer zweiten Quelle nachsehen",falsch:["sofort übernehmen","die KI fragen, ob sie sicher ist"]},
        {hinweise:["Zwei Quellen sagen etwas anderes.","Eine ist ein Schulbuch.","Die andere ein anonymer Kommentar."],richtig:"dem Schulbuch eher trauen",falsch:["dem Kommentar trauen","beides mischen"]},
        {hinweise:["Die KI sagt: „Laut einer Studie …“","Sie nennt keinen Namen.","Was denkst du?"],richtig:"Vorsicht, vielleicht erfunden",falsch:["Studie heißt: stimmt","egal"]}],
      merke:"Prüf-Regel: <b>Wer sagt das? Woher weiß er es? Sagt das noch jemand?</b>"}),
    blitz({titel:"Prüf-Check",punkte:10,auftrag:"Sechs schnelle Fragen zum Nachprüfen.",fragen:[
      ["Die KI klingt sehr sicher. Heißt das, es stimmt?",["nein","ja","immer"],0],
      ["Was ist eine gute Quelle?",["ein Lexikon","ein anonymer Kommentar","eine Werbung"],0],
      ["„Pizza schmeckt am besten.“ ist …",["eine Meinung","ein Fakt","eine Quelle"],0],
      ["Was ist eine Gegenprobe?",["in einer zweiten Quelle nachsehen","die KI nochmal fragen","raten"],0],
      ["Wo mündet der Rhein?",["in die Nordsee","in die Ostsee","ins Mittelmeer"],0],
      ["Wer ist verantwortlich für deine Hausaufgabe?",["du","die KI","niemand"],0]],
      merke:"Merksatz: <b>Erst prüfen, dann glauben.</b>"}),
    halluJagd({titel:"Profi: Die erfundenen Quellen",punkte:15,auftrag:"Profi: Die KI nennt sogar Quellen. Aber gibt es die wirklich?",frage:"Was weiß man über Jugendliche und Handys? Mit Quellen bitte.",
      saetze:[["Laut JIM-Studie haben fast alle Jugendlichen in Deutschland ein eigenes Smartphone.",true,"JIM-Studie Smartphone","Die JIM-Studie fragt jedes Jahr 12- bis 19-Jährige. Über 90 Prozent haben ein eigenes Smartphone.","JIM-Studie (mpfs)"],
        ["Eine Studie der Universität Homberg von 2019 zeigt: Jugendliche schauen 19 Stunden am Tag aufs Handy.",false,"Universität Homberg Studie 2019","Keine Treffer. Eine Universität Homberg gibt es nicht. Und 19 Stunden am Tag wären fast ohne Schlaf.","Suchmaschine"],
        ["Das belegt das Buch „Handy-Kinder“ von Prof. Klaus Neumann (2021).",false,"Handy-Kinder Klaus Neumann 2021","Keine Treffer, auch nicht in der Bibliothek. Dieses Buch hat sich die KI ausgedacht.","Suchmaschine, Bibliothek"],
        ["Viele Handys zeigen an, wie lange man sie benutzt.",true,"Bildschirmzeit anzeigen","iPhones haben die Funktion „Bildschirmzeit“, Android-Handys „Digital Wellbeing“.","Hilfeseiten der Hersteller"]],
      merke:"<b>Boah:</b> Eine KI erfindet sogar <b>Quellen</b>, mit Namen, Titel und Jahr. Prüf, ob es sie wirklich gibt."}),
    blitzQuiz({titel:"Profi: Fake-Quelle erkennen",punkte:10,auftrag:"Welche Quelle ist am ehesten erfunden?",
      fragen:[{hinweise:["Die KI nennt drei Quellen.","Eine davon findet man nirgends.","Welche ist verdächtig?"],richtig:"„Studie, 2018“ ohne Namen",falsch:["Schulbuch mit Titel und Seite","Website eines Museums"]},
        {hinweise:["Eine Zahl klingt komisch.","Menschen schlafen 8 Stunden.","Die KI sagt: 20 Stunden Handy am Tag."],richtig:"unmöglich, also falsch",falsch:["stimmt bestimmt","normal"]},
        {hinweise:["Du suchst ein Buch, das die KI nennt.","Keine Suchmaschine kennt es.","Was folgt?"],richtig:"Die KI hat es erfunden.",falsch:["Das Buch ist geheim.","Die Suchmaschine ist kaputt."]}],
      merke:"Profis prüfen nicht nur Fakten, sondern auch die <b>Quellen</b> selbst."})]});

/* ===== Station 30: Echt oder KI? ===== */
station({id:"echtoderki",nr:30,ico:"🎭",titel:"Echt oder KI?",kapitel:"ki",entwurf:true,
  kurz:"KI-Bilder und nachgemachte Stimmen erkennen, sich mit einem Familien-Codewort schützen und richtig handeln",
  klp:"Informatik, Mensch und Gesellschaft: Manipulation digitaler Medien (Deepfakes) erkennen; Chancen und Risiken von KI für den Einzelnen und die Gesellschaft beurteilen",
  schritte:[
    bildLupe({titel:"Finde die KI-Fehler",punkte:15,bild:BILD_FEST,unter:"„Foto“ vom Sommerfest",auftrag:"Dieses Bild hat eine KI gemacht. Tipp auf die 5 Stellen, die nicht stimmen können!",
      fehler:[[137,118,26,"Die Hand hat sechs Finger."],[265,200,40,"Die Schrift auf dem Schild ist Kauderwelsch."],[60,55,26,"Die Uhr hat die Zahlen 13 und 17."],[355,182,22,"Die Tasse schwebt in der Luft."],[340,65,34,"Das Fenster ist verbogen und schmilzt."]],
      merke:"KI-Bilder verraten sich oft an <b>Händen, Schrift, Uhren</b> und Dingen, die <b>schweben</b> oder <b>verschmelzen</b>."}),
    kiWisch({titel:"Gute Spur?",punkte:10,leiste:"Woran erkennt man KI-Bilder?",links:[ICO_NEIN,"keine gute Spur"],rechts:[I7_ICONS.haken,"gute Spur"],
      auftrag:"Hilft dir dieser Hinweis, ein KI-Bild zu erkennen?",
      karten:[["Die Finger zählen",true,"KIs malen oft zu viele oder zu wenige Finger."],["Das Bild ist bunt",false,"Echte Fotos sind auch bunt."],["Schrift im Bild lesen",true,"Schrift ist oft Kauderwelsch."],
        ["Das Bild hat viele Likes",false,"Likes sagen nichts darüber, ob es echt ist."],["Nach dem Bild suchen (Rückwärtssuche)",true,"So findest du, woher es kommt."],["Die Person lächelt",false,"Lächeln können echte Menschen auch."]],
      merke:"Achtung: KI wird immer besser. <b>Fehler finden hilft, aber es ist keine Garantie.</b> Woher kommt das Bild?"}),
    anrufFalle({titel:"Mamas Stimme?",punkte:15,wer:"Mama",auftrag:"Dein Handy klingelt. Die Stimme klingt genau wie deine Mama. Was tust du?",
      schritte:[{sagt:"Schatz, ich bin's! Mein Handy ist kaputt, das ist eine neue Nummer. Kauf schnell zwei Gutscheinkarten für je 100 Euro und schick mir die Codes!",
          optionen:[["„Wie heißt unser Familien-Codewort?“",true,"Gute Idee: Das Codewort kennt nur deine echte Familie."],["Sofort zum Kiosk gehen und die Karten kaufen.",false,"Stopp! Gutscheinkarten-Codes am Telefon wollen fast nur Betrüger."],["„Okay, ich schick dir auch mein Passwort.“",false,"Passwörter gibt man nie weiter, auch nicht an Mama am Telefon."]]},
        {sagt:"Codewort? Ach, das hab ich vergessen! Beeil dich, es ist wirklich dringend!",
          optionen:[["Auflegen und Mama auf ihrer gespeicherten Nummer anrufen.",true,"Genau. Ruf immer selbst die Nummer an, die du kennst."],["Doch kaufen. Klingt ja wirklich wie Mama.",false,"Eine KI kann Stimmen nachmachen. Die Stimme ist kein Beweis."],["Mit dem eigenen Taschengeld überweisen.",false,"Kein Geld, bevor du sicher weißt, wer anruft."]]}],
      ende:"<b>Du rufst deine Mama auf ihrer echten Nummer an:</b><p>„Was? Ich sitze im Büro, ich habe dich nicht angerufen!“</p><p class='kan-boah'>Mit nur wenigen Sekunden Aufnahme, zum Beispiel aus einem Video im Netz, kann eine KI eine Stimme nachmachen.</p>",
      merke:"<b>Boah:</b> Eine KI kann Stimmen nachmachen. Darum: <b>Familien-Codewort</b> ausmachen und bei Geld-Anrufen <b>selbst zurückrufen</b>."}),
    memoryPaare({titel:"Echt-oder-KI-Wörter",punkte:10,auftrag:"Finde die Paare: Wort und Bedeutung.",
      paare:[["Deepfake","gefälschtes Video oder Bild mit KI","sieht echt aus"],["Stimmen-Klon","nachgemachte Stimme","klingt wie jemand, den du kennst"],["Codewort","geheimes Familien-Wort","Beweis am Telefon"],
        ["Rückwärtssuche","Bild im Netz suchen","Woher kommt es?"],["Rückruf","selbst die bekannte Nummer anrufen","statt der fremden"],["Manipulation","jemanden gezielt täuschen","damit er etwas tut"]],
      merke:"Gegen Deepfakes hilft: <b>zweifeln, nachprüfen, nicht weiterleiten</b>."}),
    bildLupe({titel:"Die Skater-Nachricht",punkte:15,bild:BILD_HUND,unter:"„Sensation: Hund fährt Skateboard!“",auftrag:"Dieses Bild geht gerade herum. Finde die 5 KI-Fehler!",
      fehler:[[205,180,38,"Der Hund hat fünf Beine."],[370,118,24,"Auf dem Schild steht „SOTP“ statt „STOP“."],[330,40,20,"Am Himmel sind zwei Sonnen."],[205,222,14,"Ein Rad hängt unter dem Brett in der Luft."],[340,105,24,"Der Laternenmast wächst in den Baum."]],
      merke:"Erst gucken, dann teilen. Wer ein Fake weiterleitet, hilft beim Täuschen, auch ohne es zu wollen."}),
    blitzQuiz({titel:"Was tust du?",punkte:10,auftrag:"Lies die Lage. Was ist richtig?",
      fragen:[{hinweise:["Im Klassenchat taucht ein Video auf.","Ein Mitschüler sagt darin peinliche Dinge.","Es ist ein Deepfake."],richtig:"nicht teilen, Erwachsenen Bescheid sagen",falsch:["weiterleiten, ist ja lustig","einen Kommentar dazuschreiben"]},
        {hinweise:["Jemand macht mit KI ein Bild von dir.","Es ist peinlich.","Es wird verschickt."],richtig:"Screenshot als Beweis, melden, Hilfe holen",falsch:["selbst ein Fake zurückschicken","nichts sagen und hoffen"]},
        {hinweise:["Ein Promi wirbt im Video für ein Gewinnspiel.","Man soll Bankdaten eingeben.","Der Mund bewegt sich komisch."],richtig:"Fake, keine Daten eingeben",falsch:["schnell mitmachen","Freunden schicken"]}],
      merke:"Deepfakes von Menschen ohne ihr Einverständnis sind <b>verboten</b> und verletzen. Nicht teilen, melden, Hilfe holen."}),
    kiWisch({titel:"Teilen oder nicht?",punkte:10,leiste:"Teilen oder nicht?",links:[ICO_NEIN,"nicht teilen"],rechts:[ICO_TEILEN,"teilen okay"],
      auftrag:"Würdest du das weiterleiten?",
      karten:[["Ein KI-Bild, das eine Lehrerin lächerlich macht",false,"Das verletzt einen echten Menschen. Nicht teilen."],["Dein selbst gemaltes KI-Bild von einem Drachen",true,"Dein eigenes Bild ohne echte Personen: kein Problem."],
        ["Ein Video „Promi verschenkt Handys“",false,"Fast sicher ein Fake. Nicht weiterleiten."],["Eine Warnung der Polizei vor Schockanrufen, von ihrer echten Seite",true,"Echte Warnung von einer echten Quelle."],
        ["Ein Foto von einem Mitschüler, mit KI verändert",false,"Ohne Erlaubnis nie. Das kann sogar strafbar sein."],["Ein Rezept für Pfannkuchen, das die KI geschrieben hat",true,"Harmlos."]],
      merke:"Vor dem Teilen fragen: <b>Ist das echt? Verletzt es jemanden?</b> Wenn du unsicher bist: nicht teilen."}),
    blitz({titel:"Echt-Check",punkte:10,auftrag:"Sechs schnelle Fragen zu Deepfakes.",fragen:[
      ["Was ist ein Deepfake?",["ein mit KI gefälschtes Bild oder Video","ein besonders tiefes Foto","ein Spiel"],0],
      ["Woran erkennt man KI-Bilder oft?",["Hände und Schrift","an der Farbe Blau","an vielen Likes"],0],
      ["Mama ruft von fremder Nummer an und will Gutscheinkarten. Was tust du?",["Codewort fragen und zurückrufen","sofort kaufen","Passwort nennen"],0],
      ["Ist die Stimme ein Beweis?",["nein, KI kann Stimmen nachmachen","ja, immer","nur abends"],0],
      ["Ein peinliches Fake-Video von einem Mitschüler. Was tust du?",["nicht teilen, Erwachsenen sagen","weiterleiten","liken"],0],
      ["Was hilft gegen Fakes?",["erst prüfen, dann teilen","schnell teilen","nichts"],0]],
      merke:"Merksatz: <b>Erst zweifeln, dann teilen. Bei Geld-Anrufen: Codewort und Rückruf.</b>"}),
    kiGespraech({titel:"Profi: Das Codewort ausmachen",punkte:15,leiste:"Chat mit Mama",auftrag:"Profi: Du willst mit deiner Familie ein Codewort ausmachen. Wie erklärst du es?",
      start:{du:"Mama, wir brauchen ein Familien-Codewort.",ki:"Ein was? Wozu das denn?"},
      runden:[{frage:"Mama versteht es nicht. Was schreibst du?",optionen:[["Betrüger können mit KI Stimmen nachmachen. Mit dem Codewort wissen wir am Telefon, dass wirklich wir es sind.",true],["Weil Herr Gündoğdu das sagt.",false,"Aha. Und warum?","Erklär den Grund, dann macht Mama mit."],["Ist halt so.",false,"Dann brauchen wir das nicht.","Ohne Grund überzeugt das niemanden."]],ki:"Oh, das wusste ich nicht! Gute Idee. Welches Wort nehmen wir?"},
        {frage:"Welches Codewort ist gut?",optionen:[["Ein Wort, das nirgends im Netz steht, z. B. „Kartoffelrakete“.",true],["Mein Name.",false,"Den kennt ja jeder.","Dein Name steht überall. Das errät jeder."],["Unser Hundename, der steht eh in meinem Profil.",false,"Hm, aber dann kann ihn jeder lesen.","Was in Profilen steht, kann ein Betrüger finden."]],ki:"„Kartoffelrakete“, gemerkt! Das sagen wir niemandem und schreiben es nirgends hin."}],
      merke:"Ein gutes Codewort steht <b>nirgends im Netz</b> und wird nur mündlich ausgemacht."}),
    blitzQuiz({titel:"Profi: Echt oder KI?",punkte:10,auftrag:"Welche Erklärung passt?",
      fragen:[{hinweise:["Ein Video zeigt einen Politiker.","Er sagt etwas Unglaubliches.","Keine Nachrichtenseite berichtet darüber."],richtig:"wahrscheinlich ein Deepfake",falsch:["sicher echt","egal"]},
        {hinweise:["Ein Bild wirkt perfekt.","Keine Fehler zu sehen.","Ist es deshalb echt?"],richtig:"nicht unbedingt, KI wird besser",falsch:["ja, ganz sicher","nur wenn es bunt ist"]},
        {hinweise:["Manche KI-Bilder haben ein unsichtbares Zeichen.","Es verrät, dass eine KI sie gemacht hat.","Wie heißt das?"],richtig:"Wasserzeichen",falsch:["Fingerabdruck","Stempel"]}],
      merke:"Je besser KI wird, desto wichtiger wird die Frage: <b>Woher kommt das, und wer sagt das noch?</b>"})]});
}
