# WP-Informatik 7 – Farben und Gestaltung

Gilt für alle Stationen von WP7 (Laptop-Szene, Labore, Spiele). Die Palette steht an einer Stelle: ganz oben in `src/stationen.css` als `--i7-…`-Variablen. Wer eine Farbe ändert, ändert sie dort, und sie ändert sich überall.

## Jede Farbe hat eine Aufgabe

| Rolle | Farbe | Variable | Wofür – und wofür nicht |
|---|---|---|---|
| Tinte | #1f2340 | `--i7-tinte` | Text, Umrisse, dunkle Flächen. Nie reines Schwarz. |
| Grau | #6b6880 / #9a98b0 | `--i7-grau`, `--i7-grau2` | Nebentexte, Hinweise, Zeilennummern. |
| Linie | #d5d9e6 | `--i7-linie` | Ränder von Karten und Browser-Fenstern. |
| Koralle | #f2643b | `--i7-koralle` | **Nur Handlung**: „Weiter“, wichtige Knöpfe, Laser. Nicht für Hervorhebung im Text. |
| Sonne | #ffd23f | `--i7-sonne` | **Auftrag und Fokus**: Auftragsleiste, „Hier schreiben“, Textmarker unter wichtigen Wörtern. |
| Minze | #19b48f | `--i7-minze` | **Richtig**: Häkchen, „Geschafft“, gelöste Schritte. |
| Rot | #ff5a4f | `--i7-rot` | **Falsch**: Fehler, Käfer, falsche Karte. Nur für Rückmeldung. |
| Lila | #7a5af5 | `--i7-lila` | **Wissen**: Wort-Karten, Profi-Zone, Prompt-Duell. |
| Blau | #2f6fd6 | `--i7-blau` | Links in den Mini-Websites, Himmel, Information. |
| Code-Nacht | #1b1e33 | `--i7-code` | Hintergrund aller Code-Fenster. Darauf die hellen Code-Farben (`…-code`). |

Zu jeder Hauptfarbe gibt es `-hell` (Fläche, z. B. Hintergrund einer Rückmeldung) und `-dunkel` (Schatten, Text auf heller Fläche).

## Regeln

- Ein Bildschirm hat höchstens **eine** Koralle-Fläche, damit das Kind weiß, wo es weitergeht.
- Richtig ist immer Minze, falsch immer Rot – in jedem Spiel gleich. Keine zweiten Grüntöne oder Rottöne.
- Wichtige Wörter im Auftrag sind fett mit gelbem Textmarker, nicht farbig.
- Fachwörter haben eine lila gepunktete Unterstreichung und eine lila Wort-Karte.
- Code steht immer auf Code-Nacht, in denselben Farben wie im Editor (Tags rosa, Attribute gelb, Werte grün).
- Bilder und Szenen (Wiesen, Sonne, Pflanzen, Raumschiff) dürfen eigene Farben haben. Die Palette gilt für alles, was etwas bedeutet.
- „Weiter“ bleibt immer sichtbar, auch auf Schul-PCs mit Firefox bei 1366×768 (sichtbare Höhe ca. 657 px).

## Überarbeitung 04.12.2026

- 454 verschiedene Farbtöne in den WP7-Dateien auf 326 reduziert; die meisten übrigen gehören zu Bildern und Szenen.
- Fünf verschiedene Rottöne für „falsch“ und vier Grüntöne für „richtig“ auf je einen vereinheitlicht.
- 914 Farbstellen im CSS hängen jetzt an der Palette statt an festen Werten.
- Fette Wörter im Auftrag: vorher Koralle (sah aus wie ein Knopf), jetzt Tinte mit gelbem Textmarker.
- Überschrift der Wort-Karte war manchmal orange, jetzt immer lila.
- Aufgabenfeld passt sich der Bildschirmhöhe besser an, „Weiter“ klebt am unteren Rand.
