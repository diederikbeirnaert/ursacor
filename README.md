# Ursacor

Diederik zijn speeltuin voor projectjes en testjes. Een gebreide lappendeken met een gele beer.

- `teksten.js` en `lappen.js`: begininhoud, geldt tot er iets in de editor bewaard is
- `bron.js`: haalt de inhoud uit de database
- `admin/`: de webeditor
- `beheer.js`: navigatiebalk als je bent ingelogd als beheerder
- `project/`: de pagina van een project
- `spel.js` en `spel.css`: spelletjes in een lap (Snake) met puntentelling
- `snake/`: Snake op een eigen pagina, met de scorelijst
- `deel.jpg`, `sitemap.xml` en `robots.txt`: voor zoekmachines en gedeelde links; nieuwe vaste pagina's horen ook in de sitemap
- `firestore.rules`: wie wat mag lezen en schrijven (plakken in de Firebase-console na een wijziging)
- `brei.js`: kleuren, letters, beer en patronen
- `trui.js`: slepen, breien en tekenen op het scherm

Lokaal bekijken: `python3 -m http.server` en open http://localhost:8000

De editor lokaal testen zonder de echte database: zet in de browserconsole `localStorage['ursacor-modus']='lokaal'`.

Voor het publiceren: draai `./versie.sh`, zodat bezoekers meteen de nieuwe bestanden krijgen.
