/* Nur dokumentierte Ereignisse und Bestände eintragen. Das Budget ist ein Plan. */
window.FM_PRIVAT = {
  wohnorte: [{
    ab:'2026-08', ort:'Lohne (Oldenburg)', land:'Deutschland', waehrung:'EUR',
    kalt:500, warm:680, kaution:1500, flaeche:52, zimmer:2,
    art:'Mietwohnung in Zentrumsnähe', mobil:'Kein eigenes Auto', seite:'wohnung.html',
    text:[
      'Zum ersten Mal richtet Elias in Deutschland einen eigenen Haushalt ein. Im hellen Wohnzimmer fällt das Licht vom Balkon auf den Holzboden. Am Schreibtisch hält er Spielszenen an, spult zurück und zeichnet Laufwege nach. Die akustische Gitarre lehnt am Bücherregal. Für die Kunstdrucke sucht er noch den richtigen Platz.',
      'Geboren ist er in Rotterdam. Die humanitäre Arbeit seiner Eltern führte ihn schon als Kind von Land zu Land. In Europas alten Städten kann er Stunden damit verbringen, Fassaden zu studieren und sich auf dem Weg zu einem Konzert in den Gassen zu verlieren.',
      'Für den ersten Cheftrainerposten ist er nun in eine niedersächsische Kleinstadt gezogen. Wie kurz hier die Wege sind, muss er erst lernen. Vom Zentrum geht es zu Fuß zurück in die Wohnung, wo er in der Einbauküche Kaffee kocht. Bis zum Training bleibt noch Zeit für ein paar Akkorde auf dem Balkon.'
    ]
  },{
    ab:'2027-11', ort:'Rostock', land:'Deutschland', waehrung:'EUR', zimmer:1,
    art:'Hotelzimmer am Stadthafen', mobil:'Kein eigenes Auto', seite:'hotel.html', rundgang:'Rundgang durch das Hotelzimmer',
    text:[
      'Die erste Zeit in Rostock wohnen Elias und Nele im Hotel am Stadthafen. Zum ersten Mal teilen sie sich ein Zimmer.',
      'Wohnungen haben sie sich schon am Abend der Unterschrift angeschaut. Bei der dritten fand Nele am Küchenfenster den Platz für ihren Tisch.',
      "Samstag, 4. Dezember 2027 · Neles Besichtigungsplan",
      "Auf der Rückseite eines Hotelbriefbogens hat Nele vier Wohnungen aufgeschrieben. Elias hat bei jedem Termin ein Fragezeichen ergänzt. Die beiden wollen die Zeiten am Montag anfragen. Bis 2.500 € warm würden sie gehen, wenn jeder ein eigenes Arbeitszimmer bekommt.",
      "Montag, 6. Dezember, 16.30 Uhr · Lübecker Straße 4",
      "3 Zimmer, 85 m², 1.235 € warm. Nele will sich die Dachschrägen ansehen. Passt ihr großer Bildschirm ans Fenster, und wo schaut Elias abends die Spiele, wenn sie noch Fotos bearbeitet?",
      "Dienstag, 7. Dezember, 15 Uhr · Hans-Sachs-Allee 1a",
      "4 Zimmer, 106 m², rund 1.424 € warm. Elias möchte vom Stadion aus zu Fuß kommen und die Zeit stoppen. Nele hat neben den Preis geschrieben, dass sie für die Differenz zum Warnowufer jeden Monat 653 € zurücklegen könnten.",
      "Mittwoch, 8. Dezember, 10 Uhr · Am Bagehl 1",
      "4 Zimmer, 87 m², 1.920 € warm. Nele würde die Altstadtwohnung zuerst allein anschauen, solange Elias beim Training ist. Die Küche ist schon drin. Sie will klären, ob sie den Schlüssel vor Weihnachten bekommen könnten und was die beiden Stellplätze kosten. Ein Auto haben sie bislang gar nicht.",
      "Samstag, 11. Dezember, 13 Uhr · Warnowufer 24",
      "4 Zimmer, 125,5 m², 2.077 € laut Exposé. Für die Wohnung am Wasser wollen sie sich nach dem Spiel bei St. Pauli gemeinsam Zeit nehmen. Nele möchte bei Tageslicht sehen, wie gut man von draußen ins Wohnzimmer schauen kann. Elias will wissen, ob sie noch eine Küche kaufen müssten.",
      "Am 12. Dezember wollen sie bei einem langen Frühstück entscheiden, wo sie sich bewerben. Wenn die Schlüssel rechtzeitig da sind, könnten die Möbel nach dem Spiel in Kaiserslautern am 18. Dezember aus Lohne kommen. Sonst bleibt ihnen der Januar.",
      "Ganz unten hat Elias „Zollstock kaufen“ dazugeschrieben. Nele hat den Stift noch einmal genommen. „Und wer misst in Lohne den Tisch aus?“",
      "Donnerstag, 16. Dezember 2027 · Am Bagehl 1",
      "Es ist die Altstadtwohnung geworden. Nele hat sie zuerst allein gesehen, beim zweiten Termin war Elias mit dem neuen Zollstock dabei. Jeder bekommt ein eigenes Arbeitszimmer, und die Küche ist schon drin. Am Donnerstag haben beide den Mietvertrag unterschrieben.",
      "Am Dienstag, dem 21. Dezember, gibt es die Schlüssel, einen Tag später kommen die Möbel aus Lohne. Der Küchentisch ist acht Zentimeter zu lang für den Platz, den Nele ausgesucht hatte. Er wird quer stehen."
    ]
  }],
  budgets:[{
    ab:'2026-08', wohnung:'2026-08', waehrung:'EUR', netto:1950,
    annahmen:'Steuerklasse 1, kinderlos, gesetzlich krankenversichert. Keine Kirchensteuer angenommen.',
    kosten:[
      ['Strom',45],['Internet und Mobilfunk',45],['Lebensmittel',300],
      ['Versicherungen und Rundfunk',35],['Mobilität',100],['Kleidung',60],
      ['Restaurants und Cafés',120],['Kultur und Freizeit',80],
      ['Reisen und Heimatbesuche',100],['Sonstiges',65]
    ]
  },{
    ab:'2027-01', wohnung:'2026-08', waehrung:'EUR', netto:2010,
    annahmen:'Nach der Vertragsverlängerung auf 675 € pro Woche. Steuerklasse 1, kinderlos, gesetzlich krankenversichert, keine Kirchensteuer.',
    kosten:[
      ['Strom',45],['Internet und Mobilfunk',45],['Lebensmittel',310],
      ['Versicherungen und Rundfunk',35],['Mobilität',100],['Kleidung',60],
      ['Restaurants und Cafés',150],['Kultur und Freizeit',80],
      ['Reisen und Heimatbesuche',120],['Sonstiges',65]
    ]
  }],
  // Die erste Bilanz entsteht aus den Umzugsbuchungen. Weitere Stände sind vollständige Momentaufnahmen.
  start:{
    wohnung:'2026-08', erspart:8000, jobsuche:1250, moebel:1500, umzug:350,
    wertpapiere:0, immobilien:0, schulden:0,
    hinweis:'Nach dem Umzug, vor dem ersten Gehalt'
  },
  staende:[
    {
      ab:'2026-09-30', waehrung:'EUR', bank:3750, kaution:1500, wertpapiere:0, immobilien:0, schulden:0, betrag:350,
      hinweis:'Erste Gehälter; Nachkäufe für Küche und B-Lizenz'
    },
    {
      ab:'2026-12-31', waehrung:'EUR', bank:4330, kaution:1500, wertpapiere:0, immobilien:0, schulden:0, betrag:580,
      hinweis:'Jahresabschluss nach Weihnachten in Rotterdam, Eichenrahmen und Winterkleidung'
    },
    {
      ab:'2027-02-28', waehrung:'EUR', bank:4810, kaution:1500, wertpapiere:0, immobilien:0, schulden:0, betrag:480,
      hinweis:'Neues Gehalt seit Januar; Valentinstag mit Nele und A-Lizenz-Unterlagen'
    },
    {
      ab:'2027-04-30', waehrung:'EUR', bank:4160, kaution:1500, wertpapiere:1000, immobilien:0, schulden:0, betrag:-650,
      hinweis:'Erste 1.000 € im Welt-ETF; Elternbesuch, Meisterschaftsrunde und neues Hemd'
    },
    {
      ab:'2027-05-31', waehrung:'EUR', bank:4050, kaution:1500, wertpapiere:1150, immobilien:0, schulden:0, betrag:-110,
      hinweis:'150 € ETF-Sparplan; 25. Geburtstag und Kurzurlaub mit Nele in Rotterdam'
    },
    {
      ab:'2027-06-20', waehrung:'EUR', bank:4090, kaution:1500, wertpapiere:1320, immobilien:0, schulden:0, betrag:40,
      hinweis:'Rücklagen vor der Regionalliga; 150 € ETF-Sparplan und Kursplus (+20 €)'
    }
  ],
  orientierung:'heterosexuell',
  begegnungen:[{
    ab:'2026-11-01', id:'nele-winter', name:'Nele Winter', titel:'Nachbarin und Sprachpartnerin',
    bio:'Jahrgang 2002 · Lohne · Selbstständige Fotografin',
    text:[
      'Auf Hochzeiten mag Nele am liebsten die paar Sekunden nach dem Gruppenfoto. Alle schauen wieder zu den Menschen neben sich, jemand lockert die Krawatte, die erste Reihe bricht in Gelächter aus. Dann drückt sie noch einmal ab.',
      'Mit 24 baut sie sich in Lohne ein eigenes Geschäft auf. Sie fotografiert Hochzeiten, Familien und kleinere Veranstaltungen. Irgendwann möchte sie mit Dokumentar- und Reisefotografie ihren Lebensunterhalt verdienen und eine eigene Serie ausstellen. Ihr ist wichtig, selbst entscheiden zu können, welche Aufträge sie annimmt und wohin sie dafür reist.',
      'Nele wohnt eine Etage unter Elias. Für den Besuch bei ihrer Schwester in Utrecht übt sie mit ihm Niederländisch, er mit ihr Deutsch. Dass er ihr beim zweiten Treffen schon die blaue Tasse hingestellt hat, ist ihr aufgefallen. Sie findet ihn attraktiv. Besonders gern mag sie den Moment, in dem er mitten in einer Erklärung den Faden verliert, weil sie ihn zum Lachen gebracht hat. Sie möchte ihn auch außerhalb ihrer Donnerstage kennenlernen.'
    ]
  }],
  beziehungen:[{
    id:'nele-winter', name:'Nele Winter', von:'2027-02-14', status:'In einer Beziehung',
    titel:'Erst eine Treppe tiefer, jetzt ein Zimmer',
    bio:'Jahrgang 2002 · Selbstständige Fotografin',
    text:[
      'Aus den gemeinsamen Donnerstagen mit blauer Tasse, Karteikarten und Sprachaustausch wurde im Februar mehr. Nach dem 1:0 gegen Hildesheim am Valentinstag gingen die beiden zusammen essen – seitdem gehören die vierzehn Stufen zwischen ihren Wohnungen zum Alltag.',
      'Nele fotografiert Hochzeiten, Familien und kleine Veranstaltungen und arbeitet parallel an eigenen Dokumentar- und Porträtserien. Mit Elias teilt sie den Blick für leise Momente und die Lust auf andere Städte. Im Mai waren beide gemeinsam bei seinen Eltern in Rotterdam; im Sommer prüft sie ein Studio in Utrecht, in das sie sich tageweise einmieten kann.',
      'Im November 2027 fragt Elias sie, ob sie mit ihm nach Rostock zieht. Nele sagt Ja. Dort möchte sie sich in Ruhe eine Arbeit suchen, die ihr gefällt.'
    ]
  },{
    name:'Julia de Jong', von:'2019', bis:'2024', titel:'Die erste große Liebe',
    bio:'Geboren 2002 in Rotterdam · Medizinstudentin',
    text:'Julia war da, als Elias sich das Knie verletzte. Sie erlebte die langen Monate der Reha mit und den Tag, an dem er seine Spielerkarriere aufgab. Erst im Studium merkten die beiden, wie unterschiedlich sie sich die Zeit danach vorstellten. Julia sah ihre Zukunft in Rotterdam. Elias wollte wissen, wie weit ihn der Trainerberuf in andere Länder führen würde.',
    zitat:'„Ich glaube, du würdest es mir irgendwann übel nehmen, wenn du meinetwegen hierbleibst. Und ich würde es dir irgendwann übel nehmen, wenn ich deinetwegen alles zurücklasse.“',
    danach:'Sie trennten sich im Guten. Gelegentlich schreiben sie einander noch.'
  }],
  portraet:[
    ['Ein stiller Ehrgeiz','Elias hört lange zu. Oft merkt er schon am ersten Satz, wenn sein Gegenüber etwas bedrückt. Dann stellt er eine vorsichtige Frage, manchmal nimmt ein trockener Witz dem Gespräch die Schwere. Sein Charme liegt in dieser Aufmerksamkeit. Nur wenn jemand seine Ideen lobt, verrät ihn ein kleines Lächeln. Er möchte schon, dass man sich an ihn erinnert.'],
    ['Mit offenen Augen','Auf Reisen nimmt er gern den Umweg durch eine historische Altstadt. Er liest über die Architektur, besucht eine Ausstellung und fragt im Café, wo man abends gut regional essen kann. Für einen richtig guten Kaffee läuft er weit. Für einen Wanderweg mit Aussicht steht er sogar früh auf.'],
    ['Was er mitnehmen würde','Auf seiner akustischen Gitarre versucht er, den Rhythmus einer Bossa Nova zu treffen. Beim Lesen hört er Klassik, und in einer fremden Stadt sucht er als Erstes nach einem kleinen Jazzclub.'],
    ['Ein Traum zu zweit','In Liebesdingen ist Elias ein hoffnungsloser Romantiker. Er träumt von einer Partnerin, die eigene Pläne für ihr Leben und ihren Beruf hat und mit der er die Welt entdecken kann. Besonders schön fände er es, wenn die nächste Reise einmal zu einem Ort führt, an dem sie etwas vorhat.']
  ],
  ereignisse:[
    ['2002','Geburt in Rotterdam'],['2017','Rückkehr nach Rotterdam und Eintritt bei Sparta'],
    ['2019','Beginn der Beziehung mit Julia de Jong'],['2020','Schwere Knieverletzung'],
    ['2022','Ende der Spielerkarriere und Studienbeginn'],['2024','Trennung von Julia'],
    ['2026-06','Studienabschluss','Sommer 2026'],['2026-08','Umzug nach Lohne'],
    ['2026-09-20','Beim Bäcker lernt Elias seine Nachbarin Nele kennen. Sie verabreden sich zum Deutsch- und Niederländischüben.'],
    ['2026-10-04','Nach zwei Sprachabenden mit Nele schreibt Elias über die blaue Tasse und über eine Einladung nach Bremen, die er sich noch nicht auszusprechen traut.'],
    ['2026-11-15','Beim Fan-Tag gegen Heeslingen sehen Elias’ Eltern ihn erstmals als Cheftrainer. Sie lernen Nele kennen. Sie fotografiert die beiden hinter Elias an der Seitenlinie und druckt ihm das Bild aus.'],
    ['2026-12-10','Nele zeigt Elias ihre Bilder aus Utrecht und fragt, ob sie für ihre neue Fotoserie auch in seiner Küche fotografieren darf.'],
    ['2026-12-13','Zum Beginn der Winterpause plant Elias Weihnachten in Rotterdam. Neles Foto vom Fan-Tag steht jetzt gerahmt auf seinem Schreibtisch.'],
    ['2027-01-03','Nach der Vertragsverlängerung bis Juni 2028 läuft Elias aus Gewohnheit eine Treppe zu weit. Nele fotografiert ihn im hellen Treppenhaus.'],
    ['2027-02-14','Nach dem 1:0 gegen Hildesheim gehen Elias und Nele am Valentinstag gemeinsam essen – aus Nachbarn wird ein Paar.'],
    ['2027-04-25','Trotz des 2:3 gegen Hemmingen wird Lohne Meister. Elias’ Eltern sitzen abends mit Nele in seiner Küche; seine Mutter macht das gemeinsame Foto.'],
    ['2027-05-04','Elias wird 25 Jahre alt.'],
    ['2027-05-27','Gemeinsamer Kurzurlaub mit Nele bei seinen Eltern in Rotterdam, Fahrradtour zum Hafen und erste Porträts für Neles neue Serie.'],
    ['2027-06-20','Blau-Weiß Lohne beschließt den Profibetrieb für die Regionalliga. Elias lehnt eine vorzeitige Vertragsverlängerung ab, und Nele erzählt ihm von ihren Studio-Plänen in Utrecht.'],
    ['2027-11-25','Elias unterschreibt bei Hansa Rostock. Am selben Abend fragt er Nele, ob sie mitkommt. Die beiden schauen sich zusammen Wohnungen an.'],
    ['2027-12-04','Nele und Elias suchen vier Wohnungen in Rostock aus. Für die kommende Woche planen sie Besichtigungen. Am liebsten würden sie Weihnachten schon am eigenen Tisch feiern.'],
    ['2027-12-16','Elias und Nele unterschreiben den Mietvertrag für die Altstadtwohnung Am Bagehl 1. Die Schlüssel bekommen sie am 21. Dezember.'],
    ['2027-12-22','Umzug von Lohne nach Rostock. Elias und Nele tragen den Küchentisch zu zweit in die Wohnung Am Bagehl.'],
    ['2027-12-24','Heiligabend in Rostock mit Elias’ Eltern. Nele bekommt eine Fahrkarte nach Utrecht, Elias ihr Foto vom alten Paar am Hafen.'],
    ['2027-12-31','Hansa ist im Trainingslager in Ankara, Nele ist mitgekommen. Um Mitternacht stehen die beiden auf dem Hoteldach.']
  ]
};
