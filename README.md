# Informatik 7 (WP-Informatik Jahrgang 7)

Stationen-App für den WP-Kurs 7, gebaut aus Informatik 5 (gleiche Technik: Tier-Anmeldung, Supabase, Lehrer-Ansicht, Noten).

- Kinder: `…/info7/` · Lehrkraft: `…/info7/lehrer.html` · Vorschau aller Stationen: `#v`
- Bauen: `python3 build.py` (erzeugt index.html und lehrer.html aus `src/`)
- Code-Labor (Editor + Live-Browser, Bug-Jagd, Blitzrunde): `src/stationen/00-labor.js`, `src/labor.css`
- Eine Station pro Stunde (Mi + Do laut Stundenplan), Start: Station 17 am 09.12.2026 (`ST_START` in `src/app.js`)
- Lokal (nicht auf github.io) läuft alles im Vorschau-Modus im Browser, ohne Datenbank.
