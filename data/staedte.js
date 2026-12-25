/* Stadtporträts (stadt.html), von Hand geschrieben. Echte Stadtdaten mit Quellen unten, Elias' Leben nach Notizen, Dossier und Privatleben.
   punkt: Meter östlich und nördlich der Stadtmitte im Modell (buehne/stadt/<ort>.json). bild: Matrix aus buehne/stadt.py. ungefaehr: Lage ist nicht bekannt. */
window.FM_STAEDTE={
  lohne:{
    name:'Lohne',land:'Niedersachsen, Deutschland',einleitung:'Hier arbeitet und wohnt Elias seit August 2026. Tippe auf die Orte.',
    bild:[[0.0388888836,0,16.3333302],[0,0.0497321272,20.8874798],[0,0.006946584,78.7509003]],
    orte:[
      {name:'Heinz-Dettmer-Stadion',haupt:true,punkt:[477,-1245],zeile:'Arbeitsplatz',text:['Am südlichen Stadtrand an der Steinfelder Straße liegen Stadion und Trainingsplätze nebeneinander. Rund 6.000 Menschen passen hinein.','Bis zur Kirche in der Stadtmitte sind es 1,3 Kilometer Luftlinie. Zu Fuß sind das gut zwanzig Minuten.'],link:['trophaeen.html','Zum Trophäenschrank']},
      {name:'Elias’ Wohnung',ungefaehr:true,punkt:[-60,250],zeile:'Lage ungefähr, die Adresse steht nirgends',text:['Zwei Zimmer in Zentrumsnähe, 52 Quadratmeter und ein Balkon, für 680 Euro warm. Nele wohnt im selben Haus eine Etage tiefer. Vierzehn Stufen sind es bis zu ihrer Tür.'],link:['privatleben.html','Zum Privatleben']},
      {name:'Alter Markt und St. Gertrud',punkt:[40,0],zeile:'Stadtmitte',text:['Donnerstags und samstags ist auf dem Alten Markt Wochenmarkt. Der Brunnen dort heißt „EGOLOHNE 88“. Gleich daneben steht die Pfarrkirche St. Gertrud.']},
      {name:'Bahnhof',punkt:[-467,-8],zeile:'RB 58',text:['Jede Stunde fährt ein Zug nach Osnabrück und einer nach Bremen. Für Elias ist das praktisch, denn ein eigenes Auto hat er nicht.']},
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
    leben:{titel:'Beim Bäcker kennt man ihn',text:[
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
