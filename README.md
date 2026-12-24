# Ursacor

Diederik zijn speeltuin voor projectjes en testjes. Een gebreide lappendeken met een gele beer.

- `teksten.js` en `lappen.js`: begininhoud, geldt tot er iets in de editor bewaard is
- `bron.js`: haalt de inhoud uit de database
- `admin/`: de webeditor
- `beheer.js`: navigatiebalk als je bent ingelogd als beheerder
- `project/`: de pagina van een project
- `firestore.rules`: wie wat mag lezen en schrijven (plakken in de Firebase-console na een wijziging)
- `brei.js`: kleuren, letters, beer en patronen
- `trui.js`: slepen, breien en tekenen op het scherm

Lokaal bekijken: `python3 -m http.server` en open http://localhost:8000

De editor lokaal testen zonder de echte database: zet in de browserconsole `localStorage['ursacor-modus']='lokaal'`.
