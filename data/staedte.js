/* Stadtporträts (stadt.html), von Hand geschrieben. Echte Stadtdaten mit Quellen unten, Elias' Leben nach Notizen, Dossier und Privatleben.
   punkt: Meter östlich und nördlich der Stadtmitte im Modell (buehne/stadt/<ort>.json). bild: Matrix aus buehne/stadt.py. ungefaehr: Lage ist nicht bekannt. */
window.FM_STAEDTE={
  rostock:{
    name:'Rostock',land:'Mecklenburg-Vorpommern, Deutschland',einleitung:'Hier arbeitet Elias seit dem 25. November 2027. Tippe auf die Orte.',
    /* aus <ziel>.json von buehne/rostock.py, Blick karte */
    bild:[[0.0222222233, 0.0, 18.15555573], [0.0, 0.0272274184, 5.1732192], [0.0, 0.0072457677, 66.38015747]],
    orte:[
      {name:'Ostseestadion',haupt:true,punkt:[-1687,-449],zeile:'Arbeitsplatz im Hansaviertel',text:['29.000 Menschen passen hinein, 9.000 von ihnen stehen. Alle Plätze sind überdacht.','Die Trainingsplätze liegen auf demselben Gelände. Dauerkarten für diese Saison haben 14.595 Fans.'],link:['saison.html','Zur Saison']},
      {name:'Das Hotel',ungefaehr:true,punkt:[1400,430],zeile:'Lage ungefähr, der Name steht nirgends',text:['Elias und Nele wohnen in der ersten Zeit im Hotel am Stadthafen. Bis zum Ostseestadion sind es gut drei Kilometer Luftlinie.'],link:['hotel.html','Zimmer ansehen']},
      {name:'Altstadt',punkt:[1289,-28],zeile:'Neuer Markt und Marienkirche',text:['Zwischen Kröpeliner Tor und Neuem Markt liegt die Mitte der Stadt. An der Marienkirche wurde vom Ende des 13. bis in die Mitte des 15. Jahrhunderts gebaut. In ihr steht eine astronomische Uhr.']},
      {name:'Petrikirche',punkt:[1731,199],zeile:'117 Meter hoch',text:['Sie ist die älteste der Rostocker Stadtkirchen und die höchste. 1942 verlor sie bei einem Luftangriff ihren Turmhelm.']},
      {name:'Stadthafen',punkt:[960,360],zeile:'Am Südufer der Warnow',text:['Im Mittelalter führten mehr Stadttore zum Hafen als ins Land hinaus. Große Schiffe legen heute flussabwärts an.']},
      {name:'Hauptbahnhof',punkt:[661,-1206],zeile:'Eröffnet 1886',text:['Hier fahren auch die S-Bahnen nach Warnemünde. Bis ins Stadtzentrum läuft man etwa eine Viertelstunde.']},
      {name:'Nach Warnemünde',ecke:[37.5,6],zeile:'Flussabwärts, außerhalb des Modells',text:['Dort mündet die Warnow in die Ostsee. Der Sandstrand ist bis zu 150 Meter breit. Seit 1323 gehört Warnemünde zu Rostock.']}
    ],
    zahlen:[['204.929','Einwohner Ende 2025'],['1218','bekommt Rostock das Stadtrecht'],['1419','wird die Universität gegründet'],['18,5 km','Küste an der Ostsee']],
    aufbau:{titel:'Eine Stadt am Fluss und am Meer',text:[
      'Rostock zieht sich an beiden Ufern der Warnow entlang bis zur Ostsee. Die Innenstadt liegt links des Flusses, rund 16 Kilometer sind es von einem Ende der Stadt zum anderen.',
      'Als Hansestadt lebte Rostock vom Handel über die Ostsee. Später kamen Werften und Flugzeugbau dazu, 1960 war der Überseehafen fertig.',
      'Im April 1942 trafen Bomben in vier Nächten auch die Innenstadt. 1988 wohnten hier rund 254.000 Menschen, nach der Wende zogen viele weg. Seit 2007 sind es wieder mehr als 200.000.',
      'Der F. C. Hansa besteht seit Dezember 1965. 1991 gewann er die letzte Meisterschaft im Osten und den Pokal dazu. 2027 kam er als Meister der 3. Liga in die 2. Bundesliga zurück.']},
    teile:['Warnemünde','Lichtenhagen','Lütten Klein','Evershagen','Reutershagen','Hansaviertel','Gartenstadt','Kröpeliner-Tor-Vorstadt','Stadtmitte','Südstadt','Biestow','Brinckmansdorf','Dierkow','Toitenwinkel','Gehlsdorf'],
    leben:{titel:'Erst mal zwei Koffer',text:[
      'Am Abend des 25. November unterschreibt Elias in Lohne seinen Vertrag. Später klingelt Nele an seiner Tür, und er fragt sie, ob sie mitkommt.',
      'Danach schauen sich die beiden Wohnungen an. Bei der dritten zeigt Nele auf eine Stelle am Küchenfenster. Da passt der Tisch hin.'],
      links:[['notizen.html#notiz-2027-11-25','Ab sofort'],['hotel.html','Das Hotelzimmer']]},
    quellen:[['Rostock bei Wikipedia','https://de.wikipedia.org/wiki/Rostock'],['Ostseestadion bei Wikipedia','https://de.wikipedia.org/wiki/Ostseestadion'],['Warnemünde bei Wikipedia','https://de.wikipedia.org/wiki/Warnem%C3%BCnde'],['Petrikirche bei Wikipedia','https://de.wikipedia.org/wiki/Petrikirche_(Rostock)'],['Marienkirche bei Wikipedia','https://de.wikipedia.org/wiki/Marienkirche_(Rostock)'],['Hauptbahnhof bei Wikipedia','https://de.wikipedia.org/wiki/Rostock_Hauptbahnhof'],['F. C. Hansa bei Wikipedia','https://de.wikipedia.org/wiki/Hansa_Rostock']]
  },
  lohne:{
    name:'Lohne',land:'Niedersachsen, Deutschland',einleitung:'Hier arbeitete und wohnte Elias von August 2026 bis November 2027. Tippe auf die Orte.',
    bild:[[0.0388888836,0,16.3333302],[0,0.0497321272,20.8874798],[0,0.006946584,78.7509003]],
    orte:[
      {name:'Heinz-Dettmer-Stadion',haupt:true,punkt:[477,-1245],zeile:'Sein erstes Stadion als Cheftrainer',text:['Am südlichen Stadtrand an der Steinfelder Straße liegen Stadion und Trainingsplätze nebeneinander. Rund 6.000 Menschen passen hinein.','Bis zur Kirche in der Stadtmitte sind es 1,3 Kilometer Luftlinie. Zu Fuß sind das gut zwanzig Minuten.'],link:['trophaeen.html','Zum Trophäenschrank']},
      {name:'Elias’ Wohnung',ungefaehr:true,punkt:[-60,250],zeile:'Lage ungefähr, die Adresse steht nirgends',text:['Zwei Zimmer in Zentrumsnähe, 52 Quadratmeter und ein Balkon, für 680 Euro warm. Nele wohnte im selben Haus eine Etage tiefer. Vierzehn Stufen waren es bis zu ihrer Tür.'],link:['wohnung.html','Wohnung ansehen']},
      {name:'Alter Markt und St. Gertrud',punkt:[40,0],zeile:'Stadtmitte',text:['Donnerstags und samstags ist auf dem Alten Markt Wochenmarkt. Der Brunnen dort heißt „EGOLOHNE 88“. Gleich daneben steht die Pfarrkirche St. Gertrud.']},
      {name:'Bahnhof',punkt:[-467,-8],zeile:'RB 58',text:['Jede Stunde fährt ein Zug nach Osnabrück und einer nach Bremen. Für Elias war das praktisch, denn ein eigenes Auto hatte er nicht.']},
      {name:'Industrie Museum',punkt:[-420,40],zeile:'Direkt am Bahnhof',text:['Schreibfedern aus Gänsekielen, Pinsel und Korken: Damit begann im 19. Jahrhundert die Lohner Industrie. Aus der Korkenherstellung wurde später die Kunststoffindustrie.']},
      {name:'Lohneum',punkt:[-208,626],zeile:'Kultur und Sport',text:['Das Kultur- und Sportzentrum an der Vechtaer Straße gibt es seit 2018.']},
      {name:'Burg Hopen',punkt:[-551,-909],zeile:'Wasserburg im Wald',text:['Südlich der Bahnhofsgegend beginnt der Hopener Wald. Darin liegt eine alte Wasserburg.']}
    ],
    zahlen:[['rund 28.000','Einwohner'],['90 km²','Fläche, viel davon Felder, Wald und Moor'],['980','zum ersten Mal erwähnt, damals als „Laon“'],['1907','wird das Zentrum zur Stadt erhoben']],
    aufbau:{titel:'Eine kleine Stadt mit viel Industrie',text:[
      'Lohne ist die zweitgrößte Stadt im Landkreis Vechta, zwischen Oldenburg im Norden und Osnabrück im Süden. Die Bahnstrecke teilt den Ort: Östlich der Gleise liegt die Mitte mit Markt, Kirche und Rathaus, darum herum stehen vor allem Einfamilienhäuser.',
      'Im Osten beginnt das Große Moor, im Süden steigen die ersten Ausläufer der Dammer Berge an. Die Autobahn A 1 läuft im Westen vorbei.',
      '„Stadt der Spezialindustrien“ nennt sich Lohne gern. Heute prägen vor allem Kunststoffbetriebe die Wirtschaft, dazu kommen Maschinenbau, Verpackungen und Landwirtschaft.',
      '1933 lebten hier 7.611 Menschen, 1950 schon 11.993 und 1990 gut 20.000.']},
    teile:['Zentrum','Brettberg','Brockdorf','Hamberg','Hopen','Krimpenfort','Kroge-Ehrendorf','Lerchental','Lohnerwiesen','Märschendorf','Meyerfelde','Moorkamp','Mühlenkamp','Nordlohne','Rießel','Schellohne','Südlohne','Voßberg','Vulhop','Wichel','Zerhusen'],
    leben:{titel:'Beim Bäcker kannte man ihn',text:[
      'Fünf Wochen nach seinem ersten Spiel stand Elias sonntagmorgens in der Schlange, als ihn zum ersten Mal jemand als Trainer erkannte. Ein älterer Herr bezahlte ihm die Brötchen.',
      'Vor der Tür wartete Nele mit zwei Bechern Kaffee. Im Treppenhaus hatten sie sich da schon dreimal gegrüßt.'],
      links:[['notizen.html#notiz-2026-09-20','Die gehen auf mich'],['notizen.html#notiz-2026-10-04','Die blaue Tasse'],['notizen.html#notiz-2026-11-15','Das Foto']]},
    quellen:[['Lohne (Oldenburg) bei Wikipedia','https://de.wikipedia.org/wiki/Lohne_(Oldenburg)'],['TuS Blau-Weiß Lohne bei Wikipedia','https://de.wikipedia.org/wiki/Blau-Wei%C3%9F_Lohne'],['Einwohnerzahl Ende 2023','https://onlinestreet.de/orte/lohne-oldenburg']]
  },
  rotterdam:{
    name:'Rotterdam',land:'Südholland, Niederlande',einleitung:'Hier ist Elias geboren, und hier leben seine Eltern. Tippe auf die Orte.',
    bild:[[0.0388888836,0,25.2777748],[0,0.0471504974,7.07255697],[0,0.007313537,129.430359]],
    orte:[
      {name:'Het Kasteel',haupt:true,punkt:[-1815,661],zeile:'Stadion von Sparta, Stadtviertel Spangen',text:['Mit 15 kam Elias in die Jugend von Sparta, mit 18 trainierte er bei den Profis mit. Später übernahm er hier seine ersten Trainingsgruppen.','Das Stadion steht seit 1916 mitten im Wohnviertel und ist das älteste der Niederlande. Seinen Namen hat es von den zwei Türmen der alten Tribüne. 11.026 Zuschauer passen hinein.'],link:['trainer.html','Zum Trainerdossier']},
      {name:'Am Wasser',ungefaehr:true,punkt:[-350,-1500],zeile:'Nieuwe Maas, der Kai ist nicht genannt',text:['Im Mai 2027 fuhr Elias mit Nele auf dem Fahrrad an den Hafen. Unterwegs hielt er an drei Fußballplätzen. Am Kai fotografierte Nele einen älteren Mann, während Elias mit einem alten Mitspieler telefonierte.'],link:['notizen.html#notiz-2027-05-27','Das zweite Fahrrad']},
      {name:'Centraal',punkt:[640,1200],zeile:'Hauptbahnhof',text:['Von hier fahren die Züge in Richtung Utrecht, wo Neles Schwester wohnt.']},
      {name:'Delfshaven',punkt:[-845,-1002],zeile:'Alter Hafen',text:['Delfshaven war einmal der Hafen der Stadt Delft. Heute heißt der ganze Bezirk so, zu dem auch Spangen gehört.']},
      {name:'Euromast',punkt:[440,-910],zeile:'186 Meter hoch',text:['Der Aussichtsturm wurde 1960 gebaut und 1970 aufgestockt. Er steht am Park an der Maas.']},
      {name:'Erasmusbrug',punkt:[1833,-467],zeile:'Seit 1996',text:['Die Brücke verbindet die Innenstadt mit dem Süden. Drüben stehen auf altem Hafengelände die neuen Hochhäuser.']},
      {name:'Markthal',punkt:[1847,712],zeile:'Seit 2014',text:['Eine Markthalle in der Innenstadt, deren Dach zugleich ein Wohnhaus ist.']}
    ],
    zahlen:[['674.485','Einwohner am 1. Januar 2026'],['304 km²','Fläche mit Hafen und Wasser'],['1340','bekommt Rotterdam die Stadtrechte'],['Platz 2','unter den Städten der Niederlande, nach Amsterdam']],
    aufbau:{titel:'Eine Stadt am Fluss',text:[
      'Die Nieuwe Maas teilt Rotterdam in Nord und Süd. Das Zentrum liegt am Nordufer. Den Süden prägen der Hafen und die Viertel, die einmal für die Hafenarbeiter gebaut wurden.',
      'Am 14. Mai 1940 zerstörte ein deutscher Luftangriff fast die ganze Innenstadt. Deshalb stehen dort heute so viele moderne Bauten und Hochhäuser.',
      'Der größte Teil der Stadt liegt tiefer als der Meeresspiegel. Deiche und Pumpen halten ihn trocken. Der Hafen ist der größte Europas und zieht sich bis zur Nordsee.',
      'Spangen liegt im Westen und hat etwa 9.500 Einwohner. Zwischen den Wohnblocks steht das Stadion, in dem Elias Profi werden wollte.']},
    teile:['Centrum','Charlois','Delfshaven','Feijenoord','Hillegersberg-Schiebroek','Hoek van Holland','Hoogvliet','IJsselmonde','Kralingen-Crooswijk','Noord','Overschie','Pernis','Prins Alexander'],
    leben:{titel:'Seinetwegen blieb die Familie',text:[
      'Als Kind zog Elias mit seinen Eltern von Land zu Land. In den Ferien versuchte er immer, noch einen Tag in Rotterdam herauszuhandeln. Mit 15 bekam er eine Mannschaft, und die Familie blieb.',
      'Vor der Garage der Eltern stehen seit dem Frühjahr 2027 zwei Fahrräder. Das zweite ist für Nele.'],
      links:[['notizen.html#notiz-2026-12-13','Die Rückfahrkarte'],['notizen.html#notiz-2027-05-27','Das zweite Fahrrad']]},
    quellen:[['Rotterdam bei Wikipedia','https://de.wikipedia.org/wiki/Rotterdam'],['Spangen bei Wikipedia','https://nl.wikipedia.org/wiki/Spangen_(Rotterdam)'],['Het Kasteel bei Wikipedia','https://de.wikipedia.org/wiki/Sparta-Stadion_Het_Kasteel'],['Fläche im Behördenregister','https://organisaties.overheid.nl/38936/Gemeente_Rotterdam/']]
  }
};
