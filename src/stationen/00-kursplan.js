/* Kursplan Klasse 7 bis 10 (Talib 19.12.2026: „8, 9 und 10 als leere Dinger hinzufügen, Stationen titelmäßig, damit ich weiß, was auf mich zukommt“).
   Nur in der Lehrer-Vorschau sichtbar (Startseite unter #v). gebaut:true = Station gibt es schon in der App.
   Quelle: Kompass „WP Informatik 7 bis 10“ und Jahresplan bis Sommer 2027. Titel sind Arbeitstitel und dürfen sich ändern. */
const KURSPLAN=[
  {jahr:"7",zeit:"2. Halbjahr 2026/27",motto:"Entdecken",farbe:"#2f9bd6",bloecke:[
    {titel:"Web-Abschluss",wann:"Januar",gebaut:true,st:["Weltraum-Agentur","Selbst coden","Prompt-Werkstatt","Präsentation"]},
    {titel:"KI-Führerschein",wann:"Februar bis März · KA 3",st:["Was ist eigentlich KI?","Wie lernt eine KI?","Die KI-Landkarte","Prompt-Handwerk 1","Prompt-Handwerk 2","Stimmt das?","Echt oder KI?","Mein KI-Konto","KI als Lern-Turbo","Das KI-Studio mit Budget","Wiederholung KA 3"]},
    {titel:"Programmieren mit KI",wann:"April bis Mai",st:["Knöpfe, die etwas tun","Die Gedächtnis-Kiste (Variablen)","Die Weiche (Wenn-dann)","Immer wieder (Schleifen)","Mein Quiz","Mein Mini-Spiel","KI-Code prüfen","Bug-Jagd mit KI"]},
    {titel:"Geheimnisse und Daten",wann:"Juni · KA 4",st:["Geheimschrift knacken","Passwörter sterben aus","Meine Datenspuren","Mias Kanal (Sicher im Netz)","Der Klassenchat"]},
    {titel:"Abschluss-Projekt",wann:"Juli",st:["Planen","Bauen mit KI","Testen","Vorstellen"]}]},
  {jahr:"8",zeit:"2027/28",motto:"Gestalten",farbe:"#19b48f",bloecke:[
    {titel:"Automaten",st:["Die Ampel","Der Getränkeautomat","Spielfigur mit Zuständen"]},
    {titel:"Daten und Tabellen",st:["Sortieren und Filtern","Diagramme, die etwas zeigen","KI wertet Daten aus"]},
    {titel:"Programmieren 2",st:["Funktionen","Mein eigenes Spiel","Code-Review mit KI"]},
    {titel:"KI in Beruf und Gesellschaft",st:["Berufe mit KI","Wem gehört ein KI-Bild?","Was hört Alexa mit?","Hacker: gut und böse"]},
    {titel:"Sicher im Netz 2",st:["Fremde hinter Followerzahlen","Digital-Dolmetscher: Handy für Geschwister"]},
    {titel:"Eigene Web-App",st:["Idee und Plan","Bauen","Vorstellen"]}]},
  {jahr:"9",zeit:"2028/29",motto:"Tiefer verstehen",farbe:"#7a5af5",bloecke:[
    {titel:"Netze und Internet",st:["Die Reise eines Datenpakets","Router und Adressen","Wie groß ist das Internet?"]},
    {titel:"Sicherheit und Verschlüsselung",st:["Öffentlicher und geheimer Schlüssel","Das Hacker-Labor"]},
    {titel:"Wie KI wirklich lernt",st:["Ein Netz aus Neuronen","Trainingsdaten und Vorurteile","Fakt oder Mythos?"]},
    {titel:"Sensoren und Roboter",st:["Zukunft auf Rädern und Flügeln","Chips im Gehirn, Prothesen"]},
    {titel:"Programmieren 3",st:["Testen wie Profis","Größeres Projekt"]},
    {titel:"Daten mit Sprengkraft",st:["Große Leaks","Genannt heißt nicht schuldig"]}]},
  {jahr:"10",zeit:"2029/30",motto:"Verantworten",farbe:"#f2643b",bloecke:[
    {titel:"Datenbanken",st:["Tabellen, die sich kennen","Fragen an eine Datenbank"]},
    {titel:"Logische Schaltungen",st:["Und, Oder, Nicht","Ein Rechenwerk bauen"]},
    {titel:"KI-Agenten",st:["KI, die selbst handelt","Bewerben mit und gegen KI","KI und Demokratie","Cyberkrieg"]},
    {titel:"Abschluss",st:["Großes Abschluss-Projekt","Die Zeitkapsel öffnet sich"]}]}];
function kursplanKarte(){queueMicrotask(kursplanBinden);
  const zahl=j=>j.bloecke.reduce((a,b)=>a+b.st.length,0);
  return`<section class="sn-weg kpl"><div class="sn-weg-kopf"><h2 class="sn-kopf"><span class="sn-kopf-ic weg">${W_IC.pfad}</span>Der ganze Kurs bis Klasse 10</h2><span class="kpl-hinw">nur für dich sichtbar · grau = kommt noch</span></div>
    <div class="kpl-reiter" role="tablist">${KURSPLAN.map((j,k)=>`<button role="tab" class="kpl-r${k===0?" an":""}" data-kpl="${k}" style="--kf:${j.farbe}"><b>Klasse ${j.jahr}</b><small>${j.motto}</small></button>`).join("")}</div>
    <div class="kpl-buehne" id="kplb"></div></section>`}
function kursplanBinden(){const B=$("#kplb");if(!B)return;
  const zeig=k=>{const j=KURSPLAN[k];
    B.innerHTML=`<div class="kpl-jahr" style="--kf:${j.farbe}"><p class="kpl-zeit">Klasse ${j.jahr} · ${j.zeit} · ${j.bloecke.reduce((a,b)=>a+b.st.length,0)} Stationen geplant</p>
      <div class="kpl-bloecke">${j.bloecke.map((b,i)=>`<div class="kpl-block${b.gebaut?" gebaut":""}" style="--v:${i*70}ms"><div class="kpl-bk"><b>${esc(b.titel)}</b>${b.wann?`<small>${esc(b.wann)}</small>`:""}</div>
        <ol>${b.st.map(t=>`<li>${esc(t)}</li>`).join("")}</ol>${b.gebaut?`<span class="kpl-fertig">schon in der App</span>`:""}</div>`).join("")}</div></div>`};
  document.querySelectorAll(".kpl-r").forEach(b=>b.onclick=()=>{document.querySelectorAll(".kpl-r").forEach(x=>{x.classList.toggle("an",x===b)});zeig(+b.dataset.kpl)});
  zeig(0)}
