# Elias van der Meer · Trainerkarriere (FM27)

Statische Seite zur Journeyman-Karriere im Football Manager 27, Aufbau nach dem Finn Harps FM Wiki. `index.html` lässt sich per Doppelklick öffnen.

Online: https://alexmondragonwrites-glitch.github.io/FM27-Journeyman/ (GitHub Pages, Zweig `main`). Hochgeladen wird nur die Seite. `lore/`, `taktik/`, `monitor/` und `BRIEFING.md` bleiben lokal.

| Datei | Inhalt |
|---|---|
| `index.html` | Start: letztes Spiel mit Pressebild, nächstes Spiel und Bilanz, neuester Bericht, bester Torschütze, neueste Notiz, Weg der Karriere (`assets/startseite.js`, `assets/startseite.css`); im Sommer Countdown aus `assets/start.js` |
| `saison.html` | Saison nach Auswahl (`?saison=2026-27` für abgeschlossene): Verlauf, Tabelle, Torjäger, Vorlagen, alle Spiele, Spielplan, Kader |
| `spielberichte.html` | Spielberichte der Lokalpresse, der neueste offen |
| `notizen.html` | Elias’ Notizen, die neueste offen |
| `spiel.html` | jedes Spiel unter Elias als 3D-Szene, verlinkt aus den Spielberichten, `spiel.html?tag=2027-04-25`. Daten je Partie in `data/spiele/`, von `monitor/spielseite.py` geschrieben; eigene Überschriften und Sätze in `data/spiele/texte.js`. Quelle der Szene in `buehne/`, gebaut mit `node bauen.mjs` nach `assets/spiel.js` |
| `dossier.html` | die Mannschaft und ein Dossier je Spieler, `dossier.html?name=jakob-voelkerding`. Zahlen in `data/spieler/`, von `monitor/dossier.py` geschrieben; Texte von Hand in `data/spieler/texte.js`; Figuren aus Blender in `assets/bilder/spieler/` |
| `trainer.html` | Trainerdossier im Wortlaut |
| `karriere.html` | Stationen, Chronik, Titel, Träume, Bewerbungen, Lizenzen |
| `data/karriere.js` | **hier wird gepflegt**, was sich im Lauf der Karriere ändert |
| `lore/elias-van-der-meer.md` | Dossier des Spielers im Wortlaut, verbindlich |
| `data/spielstand.js` | schreibt der Monitor aus dem Spielstand, nicht von Hand ändern |
| `data/wohnung.js` | Rundgang durch Elias’ Wohnung (`wohnung.html`): Plätze, Woche, Jahr. Modell aus `buehne/wohnung.py` (lokal), Möbelmodelle Poly Haven (CC0) |
| `data/hotel.js` | Hotelzimmer in Rostock (`hotel.html`), gleicher Aufbau wie die Wohnung. Hotel, Lage und Einrichtung sind erfunden |
| `data/kurve.js` | Kaikante (`kurve.html`): erfundenes Netzwerk mit Vereinskonto, Stammfans und selten Nele, je Spieltag 8 bis 12 Beiträge. Aufbau und Regeln stehen oben in der Datei, `monitor/seite_pruefen.js` vergleicht Minuten und Spielstände mit dem Spiel |
| `lohne.html` | Archiv zu TuS Blau-Weiß Lohne, baut sich aus den vorhandenen Daten (`assets/lohne.js`). Welche Seiten dazugehören und Lohner Farben tragen, steht in `data/karriere.js` unter `archiv` der Station |
| `data/staedte.js` | Stadtporträts Rostock, Lohne und Rotterdam (`stadt.html`): Orte, Zahlen, Texte, Quellen. Modelle aus Daten von OpenStreetMap (© OpenStreetMap-Mitwirkende, ODbL) |
| `data/orte.js` | Orte für die Karte auf `karriere.html` (Stationen, Angebote, Auswärtsgegner); Kartengrundlage Natural Earth, gemeinfrei |
| `assets/zeitung.js` | Titelblatt und Archiv der Spielberichte, Texte aus `presse` in `karriere.js`, Bildzeilen aus `data/pressefotos.js` |
| `assets/suche.js` | Suche im Kopf aller Seiten, liest die vorhandenen Datendateien |
| `trophaeen.html` | Trophäenschrank (`vitrine` und `traeume` in `karriere.js`) und Rekordtafel |
| `data/rekorde.js` | Bestwerte der Pflichtspiele, schreibt `monitor/rekorde.py` |
| `data/saisons.js` | abgeschlossene Saisons, archiviert der Monitor beim Saisonwechsel |
| `data/spieler/kader.js` | schreibt `monitor/dossier.py`: Spieler ohne eigenen Text und Abgänge |
| `monitor/` | liest neben dem Spiel jeden neuen Spielstand, Start mit `monitor/START.bat` (Anleitung: `monitor/README.md`) |
| `taktik/` | Taktikblätter je Verein, aus den Attributen des Kaders abgeleitet |
| `BRIEFING.md` | Briefing des Monitors, freigegeben am 19.12.2026 |
| `assets/journeyman.css` | eigene Farben und Bausteine; die übrigen CSS-Dateien sind unverändert aus dem FM-Wiki |

## Einträge in `data/karriere.js`

```js
stationen:   {verein, land, liga, gehalt, von, bis, spiele, siege, remis, niederlagen, abschied,
              farben: {haupt, dunkel, tief, hell, licht}}   // ohne "bis" = laufende Station
bewerbungen: {datum, verein, land, liga, ergebnis}
titel:       {saison, name, verein}
lizenzen:    {name, erworben, hinweis}
traeume:     {text, status}                          // status "offen" oder "erreicht"
notizen:     {datum: '2026-09', datumText, ort, titel, text: [Absätze]}
presse:      {datum: '2026-07-14', erschienen, blatt, titel, unterzeile, text: [Absätze], daten}
chronik:     {datum: '2026-07-14', datumText, kategorie, titel, text, link}
```

Die Farben der laufenden Station färben Kopfzeile, Titelbereich und Akzente der ganzen Seite. Auf `haupt`, `dunkel` und `tief` steht weiße Schrift, helle Vereinsfarben also abdunkeln. `licht` ist der helle Ton für kleine Überschriften und die eigene Tabellenzeile.

Zu jedem Pflichtspiel ab dem 23. August 2026 gehört ein kurzer Bericht unter `presse`. Das Blatt ist erfunden und heißt in Lohne „Lohner Sportbote“, bei einem neuen Verein bekommt es einen neuen Namen. Im Text stehen nur belegte Spieldaten, keine erfundenen Zitate oder Szenen. Der Chronikeintrag des Spiels verlinkt mit `spielberichte.html#presse-<Datum>` darauf, eine Notiz mit `notizen.html#notiz-<Datum>`. Saisonseite und Startseite verlinken jedes Spiel von selbst, sobald ein Bericht mit demselben Datum vorliegt. Alte Verweise auf `karriere.html#presse-…`, `#notiz-…` und `#saison` leitet `assets/app.js` weiter.

Unter `notizen` erzählt Elias etwa einmal im Monat selbst. Spiele, Zahlen und Ereignisse müssen belegt sein, seine Gedanken folgen dem Dossier.

## Zwei Quellen

Der Monitor liefert Stand, bestätigte Stationen mit Bilanz, Titel und die laufende Saison. Was in `karriere.js` steht, hat Vorrang. Für einen Verein, den der Monitor schon führt, reicht dort eine Zeile mit demselben Vereinsnamen und den eigenen Angaben, etwa den Farben:

```js
stationen: [{verein: 'TuS Blau-Weiß Lohne', farben: {haupt: '…', dunkel: '…', tief: '…', hell: '…', licht: '…'}}]
```

Die Startseite entsteht ganz aus Spielstand, Berichten und Notizen, auch ohne Verein. Fehlt zum letzten Spiel das Pressebild oder der Bericht, zeigt sie Flutlicht und lässt den Knopf weg. Der Weg durch die Tabelle auf `saison.html` braucht `aktuell.verlauf` in `data/spielstand.js`, das der Monitor seit dem 22.12.2026 schreibt. Fehlt es, blendet die Seite die Kurve aus. Die Einleitung auf `trainer.html` und die Chronik ändern sich nicht von selbst, bei einem Wechsel von Hand anpassen.

Auf die Seite kommen nur Dossier, Angaben des Spielers und belegte Daten aus dem Spiel.

## Privatleben pflegen

Das Privatleben steht auf `privatleben.html`. Das Spieldatum und der Beginn jeder Station stammen aus dem Monitor. In `data/karriere.js` ergänzt `vertrag` die Station um Wochenbrutto, ISO-Währung und geplantes Vertragsende. Ein bestätigter Abschied beendet die Station. Das Gehalt erscheint dadurch auch auf der Karriereseite.

In `data/privatleben.js` neue Einträge anhängen und frühere Stände stehen lassen. Die Datumsfelder verwenden Jahr, Jahr-Monat oder Jahr-Monat-Tag mit führenden Nullen. Bei bekanntem Stichtag den Tag mit angeben. Monatsangaben gelten ab Monatsbeginn.

- Unter `wohnorte` beim Umzug einen Wohnort mit eindeutigem `ab` anlegen. Ein neuer Eintrag unter `budgets` verweist mit `wohnung` auf dieses Datum. Warmmiete kommt aus dem Wohnort. Beide verwenden dieselbe ISO-Währung. Netto und Kosten sind ein Plan für einen vollen Monat. Bei Gehaltswechsel oder Arbeitslosigkeit ein neues Budget eintragen.
- `start` beschreibt die einmaligen Umzugsbuchungen. Die Kaution bleibt gebunden. Unter `staende` für jeden belegten Monats- oder Jahresabschluss ein Objekt mit `ab`, `waehrung`, `bank`, `kaution`, `wertpapiere`, `immobilien`, `schulden` und `hinweis` eintragen. Alle Beträge als positive Bestände oder null Euro (Zahl 0) erfassen. Schulden werden abgezogen. Optional nennt `betrag` die vorzeichenbehaftete Kontobewegung. Bei Währungswechsel beginnt eine eigene Kurve ohne automatische Umrechnung.
- `beziehungen` enthält je Beziehung Beginn, optionales Ende, Texte und optional einen eigenen Status. Ohne laufende Beziehung erscheint Single. Die private Chronik steht unabhängig davon unter `ereignisse` als Liste aus Datum, Ereignis und optionalem Datumstext.
- Das letzte belegte Vermögen gilt bis zum nächsten Eintrag. Weder Rechnerzeit noch Monatsüberschuss erzeugen Buchungen. Alle Angaben sind öffentlich sichtbare Rollenspieldaten der fiktiven Figur.

## Was von selbst läuft

Der Monitor ruft nach jedem neuen Spielstand `monitor/ablauf.py` auf (von Hand: `SEITE_AUFFRISCHEN.bat`). Es schreibt 3D-Spielseiten, Dossiers und Rekorde neu, nur lokal.
Fehlen Text, Pressebild, Figur oder Ort, zeigt die Seite einen schlichten Ersatz. Von Hand kommen: Berichte, Notizen und Chronik (`data/karriere.js`), Überschriften zu Spielen (`data/spiele/texte.js`), Dossiertexte (`data/spieler/texte.js`), Orte neuer Gegner (`data/orte.js`), Pressebilder und Figuren (`buehne/`).

Vor jedem Hochladen: `SEITE_PRUEFEN.bat` (oder `node monitor/seite_pruefen.js`). Fehler müssen weg, die Liste „OFFEN“ nennt fehlende Handarbeit.
