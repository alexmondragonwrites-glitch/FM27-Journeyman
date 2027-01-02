/* Kaikante: das erfundene Netzwerk rund um Hansa Rostock (kurve.html). Beiträge und Fans sind Simulation, die Fakten darin stammen aus dem Spiel.
   Beitrag: id (eindeutig), konto, zeit (ISO), text, herzen; wahlweise antwort (id), minute + stand (müssen zum Spiel des Tages passen),
   bild [Datei, Beschreibung], link [Ziel, Text], best:true (höchstens zwei je Tag, stehen auch auf Startseite und Spielbericht).
   Uhrzeiten während eines Spiels sind aus Anstoß und Spielminute geschätzt.
   Regeln: echte Spieler und Funktionäre schreiben nichts und werden nicht zitiert. Fans wissen nur, was man von der Tribüne oder aus der Zeitung weiß.
   Nele schreibt selten, kein Fußball und nichts über Elias. */
window.FM_KURVE={
  konten:{
    hansa:{name:'Hansa Rostock',kurz:'HR',art:'verein',info:'Meldungen rund um die Mannschaft'},
    hafenblatt:{name:'Rostocker Hafenblatt',kurz:'Hb',art:'zeitung',info:'Die Sportseite, morgens um sieben'},
    heike:{name:'Heike, Block 9',kurz:'H9',farbe:'#a91823',info:'Dauerkarte seit 1991, Thermoskanne immer dabei',haltung:'Freut sich über jeden, der sich Mühe gibt. Neuen Trainern gibt sie Zeit.'},
    zahlenmatrose:{name:'Zahlenmatrose',kurz:'Zm',farbe:'#1f6f78',info:'Zählt Schüsse, Ecken und Punkte',haltung:'Sachlich, trocken, Elias gegenüber neugierig.'},
    ole:{name:'Ole aus Hamburg',kurz:'Ol',farbe:'#5b4a8a',info:'Rostocker in Altona, fährt zu fast jedem Auswärtsspiel',haltung:'Zieht Kuddel gern auf. Wartet bei Elias erst mal ab.'},
    mattes:{name:'Mattes & Frieda',kurz:'MF',farbe:'#a35a12',info:'Vater und Tochter, Stehplatz',haltung:'Mattes schreibt auf, was Frieda (9) zum Fußball sagt.'},
    kuddel:{name:'Kuddel Kante',kurz:'KK',farbe:'#46535f',info:'War schon 1995 dagegen',haltung:'Hielt Elias anfangs für zu jung. Seit dem Sieg in Magdeburg (18.01.2028) vertraut er ihm. „Verlängert bis Köln“ war die letzte Bewährungsfrist. Lob kommt trocken und oft durch die Hintertür. Bei der nächsten Niederlage darf er über einen Wechsel meckern und trotzdem den Trainer verteidigen. Ole hat die alten Sprüche als Screenshots parat, falls Kuddel behauptet, er sei schon immer dafür gewesen.'},
    wiebke:{name:'Wiebke aus Lohne',kurz:'Wi',farbe:'#1f55a5',info:'Blau-Weiß seit der F-Jugend, guckt jetzt auch 2. Bundesliga',haltung:'Trauert Elias nach und verteidigt ihn.'},
    nele:{name:'Nele Winter',kurz:'NW',farbe:'#2d6a4f',info:'Fotografin, neu in Rostock'}
  },
  tage:[
    {datum:'2027-11-25',titel:'Ein neuer Trainer',beitraege:[
      {id:'v1',konto:'hansa',zeit:'2027-11-25T22:05',herzen:2140,bild:['assets/bilder/elias-1122.webp','Porträt von Elias van der Meer'],text:'Elias van der Meer ist neuer Cheftrainer von Hansa Rostock. Der 25-Jährige kommt von Blau-Weiß Lohne und hat bis zum 30. Juni 2029 unterschrieben. Morgen Abend in Dresden steht er zum ersten Mal an unserer Seitenlinie.'},
      {id:'v2',konto:'ole',antwort:'v1',zeit:'2027-11-25T22:09',herzen:611,best:true,text:'25? Ich hab Jacken, die sind älter.'},
      {id:'v3',konto:'kuddel',antwort:'v1',zeit:'2027-11-25T22:14',herzen:388,text:'Wir sind Siebzehnter und holen einen aus der Regionalliga Nord. Ich geh schlafen.'},
      {id:'v4',konto:'wiebke',antwort:'v1',zeit:'2027-11-25T22:21',herzen:905,best:true,text:'Ich bin aus Lohne und hab heute Abend schlechte Laune. Meister im ersten Jahr, 32 Siege in 46 Spielen. Passt gut auf ihn auf.'},
      {id:'v5',konto:'zahlenmatrose',zeit:'2027-11-25T22:34',herzen:274,text:'Kurz nachgerechnet, Lohne unter van der Meer: 2,26 Punkte pro Spiel, 88:33 Tore. Wir haben 10 Punkte aus 13 Spielen. Die Ligen lassen sich schwer vergleichen, die Richtung gefällt mir.'},
      {id:'v6',konto:'kuddel',antwort:'v5',zeit:'2027-11-25T22:37',herzen:142,text:'Rechne mal aus, wie viele davon gegen Schalke waren.'},
      {id:'v7',konto:'zahlenmatrose',antwort:'v5',zeit:'2027-11-25T22:38',herzen:530,text:'Null. Ich dachte, du schläfst.'},
      {id:'v8',konto:'heike',zeit:'2027-11-25T22:52',herzen:467,text:'Alles Gute für Robin Peter. Und dem Neuen auch. Ich hab hier schon viele Trainer kommen sehen, für einen mehr ist in Block 9 noch Platz im Herzen.'},
      {id:'v9',konto:'mattes',zeit:'2027-11-26T07:20',herzen:733,text:'Frieda hat beim Frühstück gefragt, ob der neue Trainer noch bei seinen Eltern wohnt.'}
    ]},
    {datum:'2027-11-26',titel:'Freitagabend in Dresden',beitraege:[
      {id:'d1',konto:'hansa',zeit:'2027-11-26T17:30',herzen:812,text:'So fangen wir in Dresden an: Unbehaun – Coelho, Carstens, Wallner, Abu Taha – Dirkner, Pérez, Dietze – Lambourde, Otto, Kelati. Anstoß ist um 18:30 Uhr.'},
      {id:'d2',konto:'ole',zeit:'2027-11-26T17:52',herzen:96,text:'Seit Mittag im Zug. In Dresden nieselt es. Die Schlange vor der Bratwurst ist länger als die vorm Einlass.'},
      {id:'d3',konto:'hansa',zeit:'2027-11-26T18:47',herzen:3120,minute:'18.',stand:'0:1',bild:['assets/bilder/presse/2027-11-26.webp','Nachgestellte Szene: Benno Dietze trifft zum 0:1'],text:'Tor für Hansa! Jonas Dirkner legt auf, Benno Dietze trifft volley.'},
      {id:'d4',konto:'heike',antwort:'d3',zeit:'2027-11-26T18:49',herzen:688,best:true,text:'Benno! Seit 2009 im Verein und dann so ein Ding. Ich hab den ganzen Tee verschüttet.'},
      {id:'d5',konto:'kuddel',zeit:'2027-11-26T19:16',herzen:201,text:'Wallner, Coelho, Abu Taha. Drei Gelbe in vier Minuten. Pfeif bitte jemand zur Halbzeit.'},
      {id:'d6',konto:'hansa',zeit:'2027-11-26T20:10',herzen:340,minute:'82.',stand:'0:1',text:'Gelb-Rot für Mohannad Abu Taha nach einem Handspiel. Wir spielen zu zehnt weiter.'},
      {id:'d7',konto:'mattes',antwort:'d6',zeit:'2027-11-26T20:12',herzen:415,text:'Frieda guckt nur noch durch die Finger. Ich auch.'},
      {id:'d8',konto:'hansa',zeit:'2027-11-26T20:22',herzen:5260,minute:'90.+3',stand:'0:2',text:'Schluss in Dresden, Hansa gewinnt! In der Nachspielzeit trifft Julian Guttau nach Vorlage von Peter Kiedl, beide kamen von der Bank. 31.859 Zuschauer waren im Stadion. Vorerst sind wir Fünfzehnter.'},
      {id:'d9',konto:'ole',antwort:'d8',zeit:'2027-11-26T20:31',herzen:522,text:'Nass bis auf die Socken und heiser. Zweiter Sieg hintereinander, ich hab extra nachgeguckt.'},
      {id:'d10',konto:'zahlenmatrose',zeit:'2027-11-26T20:48',herzen:399,text:'Elf Schüsse aufs Tor von Unbehaun, elfmal gehalten. Dresden kam auf 18 Versuche, eine Großchance war keiner davon. Wir hatten zwei.'},
      {id:'d11',konto:'kuddel',zeit:'2027-11-26T21:05',herzen:846,best:true,text:'Gut, gewonnen. Gegen den Letzten. Zu zehnt. Mit einem Trainer seit gestern. Ich sag erst mal gar nichts.'},
      {id:'d12',konto:'ole',antwort:'d11',zeit:'2027-11-26T21:07',herzen:1190,text:'Das waren fünf Sätze, Kuddel.'}
    ]},
    {datum:'2027-11-27',titel:'Der Tag danach',beitraege:[
      {id:'n1',konto:'hafenblatt',zeit:'2027-11-27T07:00',herzen:158,text:'Hansa gewinnt in Dresden und klettert auf Platz 15. Der Bericht zum ersten Spiel unter Elias van der Meer.',link:['spielberichte.html#presse-2027-11-26','Zur Ausgabe']},
      {id:'n2',konto:'hansa',zeit:'2027-11-27T11:00',herzen:290,text:'Gegen Heidenheim fehlen Mohannad Abu Taha nach Gelb-Rot und Lukas Wallner nach seiner fünften Gelben Karte. Anstoß im Ostseestadion ist am Samstag, dem 4. Dezember, um 13 Uhr.'},
      {id:'n3',konto:'heike',antwort:'n2',zeit:'2027-11-27T11:18',herzen:233,text:'Bin um zwölf da. Mit neuem Tee.'},
      {id:'n4',konto:'nele',zeit:'2027-11-27T19:40',herzen:41,bild:['assets/bilder/hafen/kai-2000.webp','3D-Bild: Segelschiff mit Lichterkette am Stadthafen, dahinter beleuchtete Häuser'],text:'Erster Abend am Stadthafen. Das Schiff hat mehr Lampen an als unsere ganze Straße in Lohne.'}
    ]},
    {datum:'2027-12-04',titel:'Regen im Ostseestadion',beitraege:[
      {id:'h1',konto:'hansa',zeit:'2027-12-04T12:00',herzen:940,text:'So starten wir gegen Heidenheim: Unbehaun – Coelho, Carstens, Gürleyen, Bohnert – Dirkner, Pérez, Dietze – Lambourde, Otto, Kelati. Um 13 Uhr geht es los.'},
      {id:'h2',konto:'heike',zeit:'2027-12-04T12:04',herzen:318,text:'Wie versprochen um zwölf da. Der Tee ist heiß, der Rest von mir ist nass.'},
      {id:'h3',konto:'hansa',zeit:'2027-12-04T13:14',herzen:85,minute:'13.',stand:'0:1',text:'Heidenheim führt. Der Schuss von Jan Schöppner wird abgefälscht und geht ins Tor.'},
      {id:'h4',konto:'kuddel',antwort:'h3',zeit:'2027-12-04T13:16',herzen:264,text:'Da ist es wieder, mein Hansa. Hatte schon Angst, ich erkenn euch nicht mehr.'},
      {id:'h5',konto:'zahlenmatrose',zeit:'2027-12-04T13:50',herzen:131,text:'Halbzeit. Viel Ball für uns, kein Tor. Ich zähle Ecken, um warm zu bleiben.'},
      {id:'h6',konto:'hansa',zeit:'2027-12-04T14:14',herzen:3480,minute:'57.',stand:'1:1',text:'Ausgleich! Andu Kelati legt auf, David Otto macht ihn rein. Sein sechstes Ligator der Saison.'},
      {id:'h7',konto:'mattes',antwort:'h6',zeit:'2027-12-04T14:16',herzen:902,text:'Frieda sagt, Otto ist ein super Name, den kann man auch rückwärts brüllen. Haben wir ausprobiert.',best:true},
      {id:'h8',konto:'hansa',zeit:'2027-12-04T14:34',herzen:6710,minute:'77.',stand:'2:1',bild:['assets/bilder/presse/2027-12-04.webp','Nachgestellte Szene: Dani Pérez trifft zum 2:1'],text:'DANI PÉREZ! Aus 24 Metern, Innenpfosten, drin. Hansa führt!'},
      {id:'h9',konto:'heike',antwort:'h8',zeit:'2027-12-04T14:36',herzen:1105,text:'Hab einen wildfremden Mann umarmt. Er heißt Jürgen und kommt nächstes Mal wieder.'},
      {id:'h10',konto:'hansa',zeit:'2027-12-04T14:53',herzen:5890,text:'Schluss! 2:1 gegen Heidenheim, der dritte Ligasieg in Folge. Danke an 25.232 im Platzregen.'},
      {id:'h11',konto:'zahlenmatrose',zeit:'2027-12-04T15:20',herzen:447,text:'Zwölf Ecken, 66 Prozent Ballbesitz, nur vier Schüsse aufs Tor. Zwei davon waren drin. Unter van der Meer sind das sechs Punkte aus zwei Spielen.'},
      {id:'h12',konto:'kuddel',zeit:'2027-12-04T15:41',herzen:1530,best:true,text:'Der Junge kann bleiben. Bis Freitag.'}
    ]},
    {datum:'2027-12-06',titel:'Vor dem Spiel auf St. Pauli',beitraege:[
      {id:'p1',konto:'hafenblatt',zeit:'2027-12-06T07:00',herzen:203,text:'Hansa dreht das Spiel gegen Heidenheim. Der Bericht zum ersten Heimsieg unter Elias van der Meer.',link:['spielberichte.html#presse-2027-12-04','Zur Ausgabe']},
      {id:'p2',konto:'hansa',zeit:'2027-12-06T11:00',herzen:520,text:'Weiter geht es am Freitag, dem 10. Dezember, um 18:30 Uhr beim FC St. Pauli. Lukas Wallner und Mohannad Abu Taha haben ihre Sperren abgesessen.'},
      {id:'p3',konto:'ole',antwort:'p2',zeit:'2027-12-06T11:12',herzen:688,text:'Auswärtsspiel mit dem Fahrrad. Darauf warte ich, seit ich in Altona wohne.'},
      {id:'p4',konto:'wiebke',zeit:'2027-12-06T18:25',herzen:356,text:'Zwei Spiele, zwei Siege. Ich will ja nichts sagen. Doch, will ich: Hab ich euch gesagt.'}
    ]},
    {datum:'2027-12-10',titel:'Abends am Millerntor',beitraege:[
      {id:'m1',konto:'hansa',zeit:'2027-12-10T17:30',herzen:870,text:'Unsere Elf am Millerntor: Unbehaun – Coelho, Carstens, Gürleyen, Abu Taha – Dirkner, Pérez, Dietze – Dajaku, Otto, Kelati. Anstoß ist um 18:30 Uhr.'},
      {id:'m2',konto:'ole',zeit:'2027-12-10T17:42',herzen:734,text:'Elf Minuten mit dem Rad. So kurz war noch keine Auswärtsfahrt. Der Sattel ist nass, der Rest inzwischen auch.'},
      {id:'m3',konto:'heike',antwort:'m2',zeit:'2027-12-10T17:49',herzen:241,text:'Tüte über den Sattel, Ole. Ich gucke heute vom Sofa, der Tee ist trotzdem in der Kanne.'},
      {id:'m4',konto:'zahlenmatrose',zeit:'2027-12-10T19:21',herzen:118,text:'0:0 zur Pause. Auf St. Pauli wäre ich mit dem Ergebnis auch um halb neun einverstanden.'},
      {id:'m5',konto:'hansa',zeit:'2027-12-10T19:39',herzen:96,minute:'51.',stand:'1:0',text:'St. Pauli geht in Führung. Waniss Taïbi trifft aus kurzer Entfernung.'},
      {id:'m6',konto:'hansa',zeit:'2027-12-10T20:00',herzen:4210,minute:'70.',stand:'1:1',bild:['assets/bilder/presse/2027-12-10.webp','Nachgestellte Szene: Dani Pérez trifft zum 1:1'],text:'Der Videobeweis ist durch, das Tor zählt! Mathis Lambourde legt auf, Dani Pérez trifft zum Ausgleich.'},
      {id:'m7',konto:'mattes',antwort:'m6',zeit:'2027-12-10T20:02',herzen:958,best:true,text:'Frieda hat zweimal gejubelt und findet, dann müsste es auch zweimal zählen.'},
      {id:'m8',konto:'hansa',zeit:'2027-12-10T20:06',herzen:74,minute:'77.',stand:'2:1',text:'Joel Chima Fujita trifft aus 24 Metern. St. Pauli führt wieder.'},
      {id:'m9',konto:'hansa',zeit:'2027-12-10T20:24',herzen:612,text:'Schluss in Hamburg. Wir verlieren mit 1:2. Danke an alle, die mitgefahren sind.'},
      {id:'m10',konto:'kuddel',antwort:'m9',zeit:'2027-12-10T20:27',herzen:1184,best:true,text:'Freitag hab ich gesagt. Na gut. Bis Kaiserslautern.'},
      {id:'m11',konto:'heike',zeit:'2027-12-10T20:35',herzen:823,text:'Der Unbehaun hat uns in Dresden elf Dinger rausgeholt. Einen darf er haben.'},
      {id:'m12',konto:'ole',zeit:'2027-12-10T20:58',herzen:679,text:'Montag im Büro sitze ich zwischen zwei St. Paulianern. Ich nehme Homeoffice.'},
      {id:'m13',konto:'zahlenmatrose',zeit:'2027-12-10T21:15',herzen:402,text:'9:15 Schüsse, aber die einzige Großchance des Spiels hatten wir. Sechs Punkte aus drei Spielen unter van der Meer. Vorher waren es zehn aus dreizehn.'}
    ]},
    {datum:'2027-12-11',titel:'Der Morgen danach',beitraege:[
      {id:'q1',konto:'hafenblatt',zeit:'2027-12-11T07:00',herzen:187,text:'Hansa verliert spät auf St. Pauli. Der Bericht zum 1:2 am Millerntor.',link:['spielberichte.html#presse-2027-12-10','Zur Ausgabe']},
      {id:'q2',konto:'wiebke',zeit:'2027-12-11T09:40',herzen:377,text:'In Lohne hat er auch mal verloren. Danach hab ich meistens Kuchen gebacken. Sagt Bescheid, falls Rostock eine Postadresse hat.'},
      {id:'q3',konto:'heike',antwort:'q2',zeit:'2027-12-11T09:52',herzen:516,text:'Block 9. Tee ist da.'},
      {id:'q4',konto:'hansa',zeit:'2027-12-11T11:00',herzen:433,text:'Das letzte Ligaspiel des Jahres: am Samstag, dem 18. Dezember, um 13 Uhr beim 1. FC Kaiserslautern.'}
    ]},
    {datum:'2027-12-18',titel:'Ein Punkt vom Betzenberg',beitraege:[
      {id:'b1',konto:'hansa',zeit:'2027-12-18T12:00',herzen:790,text:'Das letzte Ligaspiel des Jahres, unsere Elf: Unbehaun – Coelho, Carstens, Wallner, Abu Taha – Dirkner, Pérez, Kopacz – Guttau, Otto, Kelati. Mathis Lambourde fehlt verletzt.'},
      {id:'b2',konto:'ole',zeit:'2027-12-18T12:21',herzen:512,text:'Um vier aufgestanden, sechs Stunden Zug, dann diesen Berg hoch. Letzte Woche waren es elf Minuten mit dem Rad.'},
      {id:'b3',konto:'kuddel',zeit:'2027-12-18T12:48',herzen:433,text:'So. Kaiserslautern. Ich hab gesagt, bis dahin warte ich. Ich hab extra Suppe gekocht, die hält zwei Tage. Schlechte Laune auch.'},
      {id:'b4',konto:'hansa',zeit:'2027-12-18T13:50',herzen:344,text:'Pause am Betzenberg, 0:0.'},
      {id:'b5',konto:'mattes',zeit:'2027-12-18T14:27',herzen:617,text:'Frieda zählt mit, wie oft die flanken. Bei 20 brauchte sie die Finger von Oma.'},
      {id:'b6',konto:'heike',zeit:'2027-12-18T14:41',herzen:286,text:'Der Tee ist kalt, ich hab ihn vergessen. Das passiert mir sonst nie.'},
      {id:'b7',konto:'hansa',zeit:'2027-12-18T14:55',herzen:3920,bild:['assets/bilder/presse/2027-12-18.webp','Bildmontage: Luca Unbehaun im Flutlicht'],text:'Abpfiff! 0:0 in Kaiserslautern. Luca Unbehaun hält die Null, wir nehmen einen Punkt mit nach Hause.'},
      {id:'b8',konto:'heike',antwort:'b7',zeit:'2027-12-18T14:58',herzen:871,text:'Letzte Woche hab ich gesagt, einen darf er haben. Heute wollte er keinen.',best:true},
      {id:'b9',konto:'zahlenmatrose',zeit:'2027-12-18T15:22',herzen:560,text:'38 Flanken von Kaiserslautern, vier kamen an. Sieben Punkte aus vier Spielen unter van der Meer. Cottbus und Wiesbaden kriegen uns dieses Jahr nicht mehr, das habe ich dreimal nachgerechnet.'},
      {id:'b10',konto:'kuddel',zeit:'2027-12-18T15:47',herzen:1622,best:true,text:'Gut. Dann verlängere ich bis Duisburg.'},
      {id:'b11',konto:'ole',antwort:'b10',zeit:'2027-12-18T15:53',herzen:744,text:'Kuddel, der Junge hat Vertrag bis 2029.'}
    ]},
    {datum:'2027-12-20',titel:'Winterpause',beitraege:[
      {id:'w1',konto:'hafenblatt',zeit:'2027-12-20T07:00',herzen:211,text:'Hansa holt einen Punkt in Kaiserslautern und überwintert über dem Abstiegsstrich.',link:['spielberichte.html#presse-2027-12-18','Zur Ausgabe']},
      {id:'w2',konto:'wiebke',zeit:'2027-12-20T10:15',herzen:402,text:'Der Kuchen für Block 9 ist unterwegs. Apfel mit Streuseln. Bitte aufrecht lagern.'},
      {id:'w3',konto:'heike',antwort:'w2',zeit:'2027-12-20T10:31',herzen:588,text:'Bis zum nächsten Heimspiel hält der bei mir keine zwei Tage. Schick zur Sicherheit das Rezept mit.'},
      {id:'w4',konto:'hansa',zeit:'2027-12-20T12:00',herzen:905,text:'Das Ligajahr ist vorbei. Danke für jede Fahrt, jeden Schal und jeden Regenschirm. Weiter geht es am 15. Januar um 20:30 Uhr beim MSV Duisburg.'},
      {id:'w5',konto:'nele',zeit:'2027-12-20T18:40',herzen:96,text:'Karton 14 von „Das sind höchstens zehn“. Die Kamera bleibt bis zuletzt draußen, das Licht im leeren Treppenhaus ist zu schön.'}
    ]},
    {datum:'2027-12-26',titel:'Besuch aus Holland',beitraege:[
      {id:'k1',konto:'hansa',zeit:'2027-12-26T11:00',herzen:7240,text:'Patrick Kluivert ist neuer Scout bei Hansa Rostock. Er kommt von De Graafschap und unterschreibt bis 2030. Herzlich willkommen an der Ostsee!'},
      {id:'k2',konto:'kuddel',antwort:'k1',zeit:'2027-12-26T11:04',herzen:2210,best:true,text:'Der Kluivert? Oder ein Kluivert?'},
      {id:'k3',konto:'ole',antwort:'k1',zeit:'2027-12-26T11:06',herzen:1370,text:'DER, Kuddel. Champions-League-Finale 1995. Das war das Jahr, in dem du mit dem Meckern angefangen hast.'},
      {id:'k4',konto:'kuddel',antwort:'k1',zeit:'2027-12-26T11:19',herzen:1645,text:'Ich hab das Finale gesehen. Bei meinem Bruder, auf einem Fernseher mit Zimmerantenne. Ich sag heute mal nichts.'},
      {id:'k5',konto:'mattes',zeit:'2027-12-26T12:30',herzen:890,text:'Frieda wollte wissen, was ein Scout macht. Ich hab gesagt, der fährt durch die Gegend und guckt sich Fußball an. Jetzt weiß sie, was sie werden will.'},
      {id:'k6',konto:'zahlenmatrose',zeit:'2027-12-26T13:10',herzen:634,text:'79 Länderspiele, 40 Tore. Hansa hat in dieser Saison bisher 18. Er darf gern in dieser Richtung suchen.'},
      {id:'k7',konto:'heike',zeit:'2027-12-26T16:45',herzen:1020,best:true,text:'Zweiter Weihnachtstag, die Gans ist weg, und wir haben einen Kluivert. Ich mach mir noch einen Tee.'}
    ]},
    {datum:'2027-12-27',titel:'Nachlese',beitraege:[
      {id:'l1',konto:'hafenblatt',zeit:'2027-12-27T07:00',herzen:398,text:'Patrick Kluivert wird Scout bei Hansa. Woher er kommt und was der Wechsel kostet.',link:['spielberichte.html#presse-2027-12-26','Zur Ausgabe']},
      {id:'l2',konto:'wiebke',zeit:'2027-12-27T10:20',herzen:455,text:'Kaum einen Monat in Rostock, und schon ruft er bei Kluivert an. Bei uns hat er noch selbst die Hütchen getragen.'}
    ]},
    {datum:'2028-01-01',titel:'Einer aus Lohne',beitraege:[
      {id:'x1',konto:'hansa',zeit:'2028-01-01T12:00',herzen:5310,text:'Frohes neues Jahr! Und gleich ein Neuer: Jakob Völkerding, 20, Stürmer, kommt von Blau-Weiß Lohne. Vertrag bis 2030. Moin, Jakob!'},
      {id:'x2',konto:'wiebke',antwort:'x1',zeit:'2028-01-01T12:03',herzen:2480,best:true,text:'Ich hatte mir für 2028 genau eine Sache gewünscht. Das Jahr ist zwölf Stunden alt.'},
      {id:'x3',konto:'kuddel',antwort:'x1',zeit:'2028-01-01T12:09',herzen:1190,text:'20 Jahre, Regionalliga, eins vierundsiebzig. Köpft der auch?'},
      {id:'x4',konto:'wiebke',antwort:'x1',zeit:'2028-01-01T12:11',herzen:1725,text:'Selten, Kuddel. Spielt ihm den Ball flach, dann läuft das. Und er heißt Völki.'},
      {id:'x5',konto:'zahlenmatrose',zeit:'2028-01-01T13:20',herzen:702,text:'Oberliga: 29 Tore in 26 Spielen. Regionalliga: zwölf in 20. Zweite Liga: Ich lege schon mal eine Spalte an.'},
      {id:'x6',konto:'mattes',zeit:'2028-01-01T14:05',herzen:1340,best:true,text:'Frieda hat gefragt, ob der Neue schon einen Freund in Rostock hat. Ich hab gesagt, den Trainer. Sie meint, das zählt.'},
      {id:'x7',konto:'ole',zeit:'2028-01-01T15:30',herzen:560,text:'Erst Kluivert, jetzt Völki. Der eine sucht Stürmer, der andere ist schon einer. Läuft.'},
      {id:'x8',konto:'heike',zeit:'2028-01-01T17:10',herzen:875,text:'Wiebke, wir passen auf ihn auf. In Block 9 ist noch ein Platz, wenn du mal gucken willst. Tee bring ich mit.'},
      {id:'x9',konto:'wiebke',antwort:'x8',zeit:'2028-01-01T17:26',herzen:1410,text:'Ich hab schon nach Zügen geguckt.'}
    ]},
    {datum:'2028-01-03',titel:'Nachlese',beitraege:[
      {id:'y1',konto:'hafenblatt',zeit:'2028-01-03T07:00',herzen:377,text:'Völkerding folgt van der Meer nach Rostock. Was Hansa für den Stürmer bezahlt und was er mitbringt.',link:['spielberichte.html#presse-2028-01-01','Zur Ausgabe']}
    ]},
    {datum:'2028-01-15',titel:'Völki in Duisburg',beitraege:[
      {id:'z1',konto:'hansa',zeit:'2028-01-15T19:30',herzen:1080,text:'Es geht wieder los! Unsere Elf in Duisburg: Unbehaun – Coelho, Carstens, Wallner, Abu Taha – Dirkner, Pérez, Dietze – Guttau, Otto, Kelati. Jakob Völkerding und Niklas Agathon sitzen auf der Bank.'},
      {id:'z2',konto:'wiebke',zeit:'2028-01-15T19:48',herzen:930,text:'Lohne–Duisburg sind gut zwei Stunden mit dem Auto. Ich stehe im Gästeblock und kenne keinen. Neben mir isst einer Frikadellen aus einer Brotdose.'},
      {id:'z3',konto:'ole',antwort:'z2',zeit:'2028-01-15T19:51',herzen:1320,text:'Das bin ich. Willst du eine?'},
      {id:'z4',konto:'hansa',zeit:'2028-01-15T20:38',herzen:3650,minute:'7.',stand:'0:1',text:'Elfmeter für Hansa, David Otto läuft an und trifft. Früher geht es kaum!'},
      {id:'z5',konto:'heike',zeit:'2028-01-15T21:22',herzen:540,text:'Halbzeit, wir führen, der Tee ist noch heiß. So kann das Jahr bleiben.'},
      {id:'z6',konto:'hansa',zeit:'2028-01-15T21:44',herzen:1890,text:'55. Minute: Jakob Völkerding kommt für Julian Guttau. Sein erstes Pflichtspiel für Hansa.'},
      {id:'z7',konto:'hansa',zeit:'2028-01-15T22:01',herzen:8420,minute:'71.',stand:'0:2',text:'JAKOB VÖLKERDING! Luca Bazzoli legt auf, der Neue trifft. Eine Viertelstunde hat er dafür gebraucht.'},
      {id:'z8',konto:'ole',antwort:'z7',zeit:'2028-01-15T22:03',herzen:2140,text:'Wiebke hat mir auf den Schal geweint und meine letzte Frikadelle zertreten. Alles verziehen.'},
      {id:'z9',konto:'hansa',zeit:'2028-01-15T22:22',herzen:9760,minute:'90.+1',stand:'0:3',bild:['assets/bilder/presse/2028-01-15.webp','Nachgestellte Szene: Jakob Völkerding trifft zum 0:3'],text:'NOCH MAL VÖLKERDING! Wieder Bazzoli, wieder drin. 3:0 in Duisburg!'},
      {id:'z10',konto:'kuddel',zeit:'2028-01-15T22:31',herzen:3980,best:true,text:'Ich hatte gefragt, ob er köpft. Ich ziehe die Frage zurück.'},
      {id:'z11',konto:'wiebke',antwort:'z10',zeit:'2028-01-15T22:36',herzen:2870,text:'Flach, Kuddel. Hab ich doch gesagt.'},
      {id:'z12',konto:'mattes',zeit:'2028-01-15T22:40',herzen:2650,best:true,text:'Frieda durfte ausnahmsweise bis zum Ende aufbleiben. Als der Agathon reinkam, hat sie gerechnet: Der ist nur sieben Jahre älter als sie. Sie will morgen mit dem Training anfangen.'},
      {id:'z13',konto:'zahlenmatrose',zeit:'2028-01-15T22:58',herzen:1210,text:'Sechs Schüsse, drei aufs Tor, drei Tore. Zehn Punkte aus fünf Spielen unter van der Meer, vorher waren es zehn aus dreizehn. In der Spalte Völkerding, 2. Liga, steht jetzt eine Zwei.'}
    ]},
    {datum:'2028-01-17',titel:'Zwischen zwei Auswärtsspielen',beitraege:[
      {id:'za1',konto:'hafenblatt',zeit:'2028-01-17T07:00',herzen:512,text:'Völkerding trifft doppelt, Bazzoli legt zweimal auf. Der Bericht zum 3:0 in Duisburg.',link:['spielberichte.html#presse-2028-01-15','Zur Ausgabe']},
      {id:'za2',konto:'heike',zeit:'2028-01-17T09:15',herzen:1040,text:'Kann bitte mal einer was über Luca Bazzoli schreiben? Kommt rein, legt zwei Tore auf, fertig. So möchte ich auch mal einkaufen gehen.'},
      {id:'za3',konto:'hansa',zeit:'2028-01-17T11:00',herzen:760,text:'Viel Pause gibt es nicht: Morgen um 18:30 Uhr spielen wir beim 1. FC Magdeburg.'},
      {id:'za4',konto:'kuddel',antwort:'za3',zeit:'2028-01-17T11:12',herzen:1330,text:'Dienstagabend, Januar, Magdeburg. Ich hol die langen Unterhosen raus. Vertrauen verlängert um drei Tage.'}
    ]},
    {datum:'2028-01-18',titel:'Dienstagabend in Magdeburg',beitraege:[
      {id:'ab1',konto:'hansa',zeit:'2028-01-18T17:30',herzen:870,text:'Dieselbe Elf wie am Samstag: Unbehaun – Coelho, Carstens, Wallner, Abu Taha – Dirkner, Pérez, Dietze – Guttau, Otto, Kelati. Anstoß in Magdeburg ist um 18:30 Uhr.'},
      {id:'ab2',konto:'ole',zeit:'2028-01-18T17:58',herzen:690,text:'Gleitzeit bis zum Anschlag ausgereizt. Es weht hier so, dass mein Bier Wellen schlägt.'},
      {id:'ab3',konto:'kuddel',zeit:'2028-01-18T18:21',herzen:905,text:'Lange Unterhose sitzt. Ich gucke von zu Hause, aber man weiß ja nie.'},
      {id:'ab4',konto:'hansa',zeit:'2028-01-18T19:33',herzen:1240,text:'Drei Wechsel zur Pause: Florian Bohnert, Leon Dajaku und Jakob Völkerding sind im Spiel. Noch steht es 0:0.'},
      {id:'ab5',konto:'hansa',zeit:'2028-01-18T19:36',herzen:7930,minute:'47.',stand:'0:1',text:'Zwei Minuten! Leon Dajaku legt auf, Jakob Völkerding macht das 1:0.'},
      {id:'ab6',konto:'wiebke',antwort:'ab5',zeit:'2028-01-18T19:37',herzen:2310,text:'Ich war noch in der Küche. ICH WAR NOCH IN DER KÜCHE.'},
      {id:'ab7',konto:'hansa',zeit:'2028-01-18T20:02',herzen:140,minute:'73.',stand:'1:1',text:'Ausgleich für Magdeburg. Taichi Hara trifft nach Vorlage von Emmanuel Iyoha.'},
      {id:'ab8',konto:'hansa',zeit:'2028-01-18T20:06',herzen:8650,minute:'76.',stand:'1:2',bild:['assets/bilder/presse/2028-01-18.webp','Nachgestellte Szene: Dani Pérez trifft vom Elfmeterpunkt zum 1:2'],text:'Elfmeter für Hansa, und Dani Pérez bleibt ganz ruhig. Wir führen wieder!'},
      {id:'ab9',konto:'heike',antwort:'ab8',zeit:'2028-01-18T20:08',herzen:1480,text:'Ich hab mich umgedreht und nur auf die Nachbarn gehört. Die haben gejubelt, also war er drin.'},
      {id:'ab10',konto:'hansa',zeit:'2028-01-18T20:27',herzen:9120,text:'Schluss in Magdeburg! 2:1, zwei Auswärtssiege in vier Tagen. Vorerst sind wir Elfter.'},
      {id:'ab11',konto:'kuddel',zeit:'2028-01-18T20:34',herzen:4420,best:true,text:'Elfter. Ich hab extra noch mal die Brille geputzt. Verlängert bis Köln.'},
      {id:'ab12',konto:'mattes',zeit:'2028-01-18T20:41',herzen:2980,best:true,text:'Frieda musste zur Halbzeit ins Bett. Morgen früh muss ich ihr erklären, dass Völki genau dann getroffen hat, als ich ihr die Zahnbürste gegeben habe.'},
      {id:'ab13',konto:'zahlenmatrose',zeit:'2028-01-18T21:02',herzen:1370,text:'13 Punkte aus sechs Spielen unter van der Meer, vorher zehn aus 13. Sieben Punkte vor Cottbus. Spalte Völkerding: zweimal eingewechselt, drei Tore. Ich muss die Spalte breiter machen.'}
    ]},
    {datum:'2028-01-19',titel:'Endlich wieder zu Hause',beitraege:[
      {id:'ac1',konto:'hafenblatt',zeit:'2028-01-19T07:00',herzen:534,text:'Drei Wechsel zur Pause, drei Punkte in Magdeburg. Der Bericht zum 2:1.',link:['spielberichte.html#presse-2028-01-18','Zur Ausgabe']},
      {id:'ac2',konto:'hansa',zeit:'2028-01-19T11:00',herzen:1180,text:'Am Samstag spielen wir zum ersten Mal in diesem Jahr im Ostseestadion. Um 13 Uhr kommt der 1. FC Köln.'},
      {id:'ac3',konto:'wiebke',antwort:'ac2',zeit:'2028-01-19T11:08',herzen:1690,text:'Zug ist gebucht, der Kuchen kommt diesmal persönlich mit. Heike, steht das mit Block 9 noch?'},
      {id:'ac4',konto:'heike',antwort:'ac2',zeit:'2028-01-19T11:15',herzen:2050,text:'Seit Neujahr. Ich hab eine zweite Thermoskanne gekauft.'}
    ]},
    {datum:'2028-01-22',titel:'Block 9 ist komplett',beitraege:[
      {id:'ad1',konto:'heike',zeit:'2028-01-22T11:52',herzen:2140,text:'Wiebke ist da. Sie hat den Kuchen im Zug auf dem Schoß gehalten, die ganze Strecke. Ich hab ihr sofort Tee gegeben.'},
      {id:'ad2',konto:'hansa',zeit:'2028-01-22T12:00',herzen:910,text:'Drei Neue in der Startelf gegen Köln: Gürleyen, Bazzoli und Dajaku beginnen. Unbehaun – Coelho, Gürleyen, Wallner, Abu Taha – Dirkner, Bazzoli, Pérez – Dajaku, Otto, Kelati.'},
      {id:'ad3',konto:'mattes',zeit:'2028-01-22T12:41',herzen:1760,text:'Frieda hat ihr Schild dabei: „Völki, ich war Zähne putzen.“ Er wird es hoffentlich verstehen.'},
      {id:'ad4',konto:'hansa',zeit:'2028-01-22T14:04',herzen:4380,text:'Weiter geht es, noch steht es 0:0. Jakob Völkerding kommt für Leon Dajaku. Es ist sein erster Einsatz im Ostseestadion.'},
      {id:'ad5',konto:'wiebke',antwort:'ad4',zeit:'2028-01-22T14:06',herzen:2690,text:'Hier spielt Völki, und in Lohne haben sie gerade angepfiffen. Ich hab ein Auge auf dem Rasen und eins auf dem Handy.'},
      {id:'ad6',konto:'ole',zeit:'2028-01-22T14:29',herzen:1120,text:'Die nächste Ecke. Ich glaub, wir dürfen die Fahne da vorne nach dem Spiel mit nach Hause nehmen.'},
      {id:'ad7',konto:'hansa',zeit:'2028-01-22T14:54',herzen:3270,bild:['assets/bilder/presse/2028-01-22.webp','Ahmet Gürleyen im Hansa-Trikot, nachgestellt'],text:'Schluss, 0:0 gegen den 1. FC Köln. Elf Ecken, sechzehn Schüsse und hinten steht die Null.'},
      {id:'ad8',konto:'kuddel',zeit:'2028-01-22T15:02',herzen:3940,best:true,text:'Früher hätten wir so ein Spiel in der 88. noch verloren. Die Frist war bis Köln. Ich hab den Zettel weggeschmissen.'},
      {id:'ad9',konto:'ole',antwort:'ad8',zeit:'2028-01-22T15:05',herzen:2870,text:'Ich hab ein Foto von dem Zettel, Kuddel.'},
      {id:'ad10',konto:'mattes',zeit:'2028-01-22T15:20',herzen:3310,best:true,text:'Frieda findet, dass 0:0 zu Hause auch zählt, weil Völki direkt vor uns eine Ecke lang gestanden hat. Das Schild kommt übers Bett.'},
      {id:'ad12',konto:'wiebke',zeit:'2028-01-22T15:53',herzen:3480,text:'1:0! Lohne schlägt den HSV II und ist Dritter, einen Punkt hinter der Spitze. Wir sitzen noch bei Heike am Küchentisch, und ich hab so laut geschrien, dass der Nachbar geklopft hat.'},
      {id:'ad13',konto:'heike',antwort:'ad12',zeit:'2028-01-22T15:56',herzen:2260,text:'Der Nachbar hat jetzt auch ein Stück Kuchen.'},
      {id:'ad11',konto:'zahlenmatrose',zeit:'2028-01-22T16:10',herzen:1040,text:'16 zu 6 Schüsse, aber acht davon geblockt. 27 Flanken, drei kamen an. Köln hat fünf Mann hinten hingestellt, und wir haben den Ball meistens genau da reingespielt. 14 Punkte aus sieben Spielen seit dem Trainerwechsel.'}
    ]},
    {datum:'2028-01-24',titel:'Ein Blech bleibt da',beitraege:[
      {id:'ae1',konto:'hafenblatt',zeit:'2028-01-24T07:00',herzen:418,text:'Elf Ecken, sechzehn Schüsse, ein Punkt. Der Bericht zum 0:0 gegen Köln.',link:['spielberichte.html#presse-2028-01-22','Zur Ausgabe']},
      {id:'ae2',konto:'heike',zeit:'2028-01-24T09:12',herzen:1930,text:'Wiebkes Kuchenblech steht noch bei mir. Sie sagt, das ist Absicht, dann muss sie wiederkommen.'}
    ]},
    {datum:'2028-01-29',titel:'Lohne spielt schon samstags',beitraege:[
      {id:'af1',konto:'wiebke',zeit:'2028-01-29T15:58',herzen:640,text:'1:2 in Lübeck. Gut, dann muss morgen eben Rostock ran.'}
    ]},
    {datum:'2028-01-30',titel:'Bielefeld gibt es doch',beitraege:[
      {id:'ag1',konto:'ole',zeit:'2028-01-30T11:37',herzen:1980,text:'Bin in Bielefeld angekommen. Es gibt einen Bahnhof, eine Bratwurst und ein Stadion. Ich melde das weiter.'},
      {id:'ag2',konto:'hansa',zeit:'2028-01-30T12:30',herzen:890,text:'So starten wir in Bielefeld: Unbehaun – Coelho, Carstens, Wallner, Abu Taha – Dirkner, Dietze, Pérez – Lambourde, Otto, Kelati. Anstoß ist um 13:30 Uhr.'},
      {id:'ag3',konto:'hansa',zeit:'2028-01-30T13:49',herzen:5460,minute:'19.',stand:'0:1',text:'Benno Dietze! David Otto legt auf, und wir führen.'},
      {id:'ag4',konto:'hansa',zeit:'2028-01-30T14:00',herzen:7720,minute:'30.',stand:'0:2',bild:['assets/bilder/presse/2028-01-30.webp','Nachgestellte Szene: David Otto trifft zum 0:2'],text:'Jetzt macht er es selbst! Jonas Dirkner auf David Otto, 2:0.'},
      {id:'ag5',konto:'kuddel',antwort:'ag4',zeit:'2028-01-30T14:03',herzen:3150,text:'2:0 nach einer halben Stunde. Ich bin ganz ruhig. Meine Frau hat mir nur vorsichtshalber die Fernbedienung weggenommen.'},
      {id:'ag6',konto:'hansa',zeit:'2028-01-30T15:06',herzen:8240,minute:'76.',stand:'0:3',text:'Luca Bazzoli, seit zwölf Minuten im Spiel, macht das dritte. Wieder kommt der Pass von David Otto.'},
      {id:'ag7',konto:'heike',antwort:'ag6',zeit:'2028-01-30T15:08',herzen:2470,text:'Bazzoli! Ich hab es immer gesagt. Ich hab dem Hafenblatt sogar geschrieben, dass über ihn mal ein Artikel gehört.'},
      {id:'ag8',konto:'hansa',zeit:'2028-01-30T15:20',herzen:210,minute:'90.',stand:'1:3',text:'Lucas Hermes verkürzt für Bielefeld.'},
      {id:'ag9',konto:'hansa',zeit:'2028-01-30T15:25',herzen:9480,text:'Auswärtssieg! 3:1 bei Arminia Bielefeld, der dritte nacheinander in der Fremde. Wir sind Elfter.'},
      {id:'ag10',konto:'kuddel',zeit:'2028-01-30T15:33',herzen:4110,best:true,text:'Zu Hause 0:0 und auswärts drei Dinger. Vielleicht sollten wir das Ostseestadion einfach mal woanders hinstellen.'},
      {id:'ag11',konto:'mattes',zeit:'2028-01-30T15:41',herzen:2860,best:true,text:'Frieda will wissen, ob Otto jetzt auch ein Schild bekommt. Über dem Bett wird es langsam eng.'},
      {id:'ag12',konto:'zahlenmatrose',zeit:'2028-01-30T16:20',herzen:1590,text:'Zehn von 14 Schüssen aufs Tor, ich hab zweimal nachgezählt. 17 Punkte aus acht Spielen, elf Punkte vor Platz 16. Otto: acht Tore. Die Spalte Völkerding bleibt heute leer und bekommt Gesellschaft.'}
    ]},
    {datum:'2028-01-31',titel:'Montag im Büro',beitraege:[
      {id:'ah1',konto:'hafenblatt',zeit:'2028-01-31T07:00',herzen:587,text:'Otto an allen drei Toren beteiligt. Der Bericht zum 3:1 in Bielefeld.',link:['spielberichte.html#presse-2028-01-30','Zur Ausgabe']},
      {id:'ah2',konto:'ole',zeit:'2028-01-31T07:48',herzen:1720,text:'Wieder im Büro. Kollege fragt, wo ich gestern war. Ich sag Bielefeld. Er glaubt mir nicht.'}
    ]},
    {datum:'2028-02-01',titel:'Kurz bevor die Frist endet',beitraege:[
      {id:'ai1',konto:'kuddel',zeit:'2028-02-01T09:15',herzen:1260,text:'Die Wechselfrist ist fast rum. Ich sag euch, da kommt keiner mehr. Ich geh jetzt in den Garten und guck nicht aufs Handy.'},
      {id:'ai2',konto:'hansa',zeit:'2028-02-01T11:26',herzen:6840,bild:['assets/bilder/presse/2028-02-01.webp','Tobias Raschl im Hansa-Trikot, nachgestellt'],text:'Einen haben wir noch! Tobias Raschl, 27, Mittelfeld, kommt von Dynamo Dresden. Vertrag bis 2031. Moin, Tobias!'},
      {id:'ai3',konto:'ole',antwort:'ai2',zeit:'2028-02-01T11:28',herzen:2950,best:true,text:'Kuddel. Komm aus dem Garten.'},
      {id:'ai4',konto:'kuddel',antwort:'ai2',zeit:'2028-02-01T11:51',herzen:3620,best:true,text:'Es ist Februar, der Boden ist steinhart, und ich hab eine Harke in der Hand. Aus Dresden also. Kann er Ecken?'},
      {id:'ai5',konto:'zahlenmatrose',antwort:'ai2',zeit:'2028-02-01T12:08',herzen:1480,text:'Kann er, Kuddel. Und Freistöße auch. Gegen Köln hatten wir elf Ecken und kein Tor, ich hab das nicht vergessen.'},
      {id:'ai6',konto:'heike',zeit:'2028-02-01T13:20',herzen:1190,text:'Wieder einer, der den Wind hier nicht kennt. Kann ihm jemand sagen, dass er eine richtige Mütze braucht?'},
      {id:'ai7',konto:'mattes',zeit:'2028-02-01T16:04',herzen:1730,text:'Frieda hat gefragt, warum der Neue erst so spät kommt. Ich hab gesagt, das ist wie mit ihren Hausaufgaben.'}
    ]},
    {datum:'2028-02-02',titel:'Ein Neuer im Training',beitraege:[
      {id:'aj1',konto:'hafenblatt',zeit:'2028-02-02T07:00',herzen:463,text:'Hansa holt Tobias Raschl kurz vor Transferschluss. Was er kostet und was er mitbringt.',link:['spielberichte.html#presse-2028-02-01','Zur Ausgabe']}
    ]},
    {datum:'2028-02-05',titel:'Windig in Darmstadt',beitraege:[
      {id:'ak1',konto:'ole',zeit:'2028-02-05T10:52',herzen:1340,text:'Darmstadt. Es zieht so sehr, dass ich mich fast wie zu Hause fühle.'},
      {id:'ak2',konto:'hansa',zeit:'2028-02-05T12:00',herzen:1620,text:'Tobias Raschl beginnt! So spielen wir in Darmstadt: Unbehaun – Coelho, Carstens, Wallner, Abu Taha – Dirkner, Raschl, Pérez – Lambourde, Otto, Kelati. Anstoß ist um 13 Uhr.'},
      {id:'ak3',konto:'heike',antwort:'ak2',zeit:'2028-02-05T12:06',herzen:1410,text:'Dienstag unterschrieben, Samstag in der Startelf. Hat ihm inzwischen jemand eine Mütze besorgt?'},
      {id:'ak4',konto:'hansa',zeit:'2028-02-05T14:19',herzen:190,minute:'62.',stand:'1:0',text:'Rory Wilson bringt Darmstadt in Führung.'},
      {id:'ak5',konto:'kuddel',zeit:'2028-02-05T14:21',herzen:2240,text:'Da nimmt er den Neuen runter, und fünf Minuten später klingelt es. Den Wechsel hätte ich nicht gemacht.'},
      {id:'ak6',konto:'hansa',zeit:'2028-02-05T14:56',herzen:2310,bild:['assets/bilder/presse/2028-02-05.webp','Florian Carstens im Hansa-Trikot, nachgestellt'],text:'Schluss in Darmstadt, wir verlieren 0:1. Danke an alle, die mitgefahren sind. Freitag geht es zu Hause gegen Cottbus weiter.'},
      {id:'ak7',konto:'ole',antwort:'ak5',zeit:'2028-02-05T15:02',herzen:2680,text:'Kuddel, soll ich die alten Screenshots wieder rausholen? Da war der Trainer auch immer schuld.'},
      {id:'ak8',konto:'kuddel',antwort:'ak5',zeit:'2028-02-05T15:06',herzen:4380,best:true,text:'Ich hab über den Wechsel gemeckert. Über den Trainer meckert hier keiner, sonst kriegt er es mit mir zu tun.'},
      {id:'ak9',konto:'mattes',zeit:'2028-02-05T15:24',herzen:3050,best:true,text:'Frieda sagt, der Torwart von denen hätte ruhig mal einen durchlassen können, wir sind ja extra so weit gefahren. Wir saßen auf dem Sofa.'},
      {id:'ak10',konto:'wiebke',zeit:'2028-02-05T15:57',herzen:1520,text:'Lohne 0:2 gegen Phönix Lübeck, Rostock 0:1. Ich mache das Handy jetzt aus und backe was.'},
      {id:'ak11',konto:'heike',antwort:'ak10',zeit:'2028-02-05T16:01',herzen:1870,text:'Worauf denn? Dein Blech steht bei mir.'},
      {id:'ak12',konto:'zahlenmatrose',zeit:'2028-02-05T16:30',herzen:1180,text:'Sieben Schüsse aufs Tor auf beiden Seiten, eine Großchance im ganzen Spiel, und die war drin. Bei uns kam eine von 15 Flanken an. 17 Punkte aus neun Spielen unter van der Meer, zehn vor Platz 16.'}
    ]},
    {datum:'2028-02-07',titel:'Noch vier Tage bis Cottbus',beitraege:[
      {id:'al1',konto:'hafenblatt',zeit:'2028-02-07T07:00',herzen:392,text:'Darmstadt reicht ein Tor. Der Bericht zum 0:1 am Samstag.',link:['spielberichte.html#presse-2028-02-05','Zur Ausgabe']},
      {id:'al2',konto:'kuddel',zeit:'2028-02-07T08:10',herzen:1690,text:'Abu Taha gesperrt, und Freitag kommt Cottbus. Ich hab meiner Frau gesagt, ich bin ab Mittwoch nicht mehr ansprechbar. Sie hat gefragt, woran sie den Unterschied merkt.'}
    ]},
    {datum:'2028-02-11',titel:'Flutlicht gegen Cottbus',beitraege:[
      {id:'am1',konto:'heike',zeit:'2028-02-11T16:40',herzen:1560,text:'Zwei Thermoskannen heute, und eine Mütze in Blau-Weiß. Die gebe ich nachher am Spielereingang für den Raschl ab.'},
      {id:'am2',konto:'hansa',zeit:'2028-02-11T17:30',herzen:3980,text:'Jakob Völkerding beginnt! Unsere Elf gegen Cottbus: Unbehaun – Coelho, Gürleyen, Carstens, Wallner – Dirkner, Raschl, Pérez – Otto, Völkerding, Kelati. Anstoß ist um 18:30 Uhr.'},
      {id:'am3',konto:'wiebke',antwort:'am2',zeit:'2028-02-11T17:33',herzen:3240,text:'VÖLKI VON ANFANG AN! Und Lohne spielt heute auch noch, ab halb acht in Drochtersen. Ich hab Laptop, Tablet und Handy aufgebaut.'},
      {id:'am4',konto:'hansa',zeit:'2028-02-11T18:39',herzen:7150,minute:'9.',stand:'1:0',bild:['assets/bilder/presse/2028-02-11.webp','Nachgestellte Szene: Florian Carstens trifft zum 1:0'],text:'Florian Carstens! Tobias Raschl legt auf, und wir führen früh.'},
      {id:'am5',konto:'kuddel',antwort:'am4',zeit:'2028-02-11T18:42',herzen:3410,text:'Der Neue bereitet vor. Ich wollte den ja immer.'},
      {id:'am6',konto:'ole',antwort:'am4',zeit:'2028-02-11T18:43',herzen:3260,text:'Du wolltest in den Garten, Kuddel.'},
      {id:'am7',konto:'hansa',zeit:'2028-02-11T20:16',herzen:2740,text:'Niklas Agathon kommt für Jonas Dirkner. Unser 16-Jähriger darf bei den letzten Minuten mithelfen.'},
      {id:'am8',konto:'kuddel',zeit:'2028-02-11T20:22',herzen:2890,text:'Cottbus schießt jetzt aus allen Lagen. Ich stehe seit zehn Minuten hinter dem Sofa. Meine Frau sitzt davor und sagt mir, was passiert.'},
      {id:'am9',konto:'hansa',zeit:'2028-02-11T20:27',herzen:9120,text:'Heimsieg! 1:0 gegen Energie Cottbus, drei ganz wichtige Punkte. Danke für diesen Abend, Ostseestadion.'},
      {id:'am10',konto:'kuddel',antwort:'am9',zeit:'2028-02-11T20:31',herzen:4620,best:true,text:'Bin wieder vorne. 13 Punkte Abstand nach unten. Ich suche jetzt was Neues, worüber ich mir Sorgen machen kann.'},
      {id:'am11',konto:'mattes',zeit:'2028-02-11T20:48',herzen:3770,best:true,text:'Frieda ist auf meiner Schulter eingeschlafen, kurz nachdem Agathon reinkam. Vorher hat sie noch gesagt, ich soll ihn grüßen, falls er sich umdreht.'},
      {id:'am12',konto:'zahlenmatrose',zeit:'2028-02-11T21:15',herzen:1630,text:'Carstens’ Schuss stand bei 0,02 xG. Von fünfzig solchen geht einer rein, und wir hatten ihn nach neun Minuten. Dazu kamen sechs von 24 Flanken an, das ist für uns ein Festtag. 20 Punkte aus zehn Spielen unter van der Meer.'},
      {id:'am13',konto:'wiebke',zeit:'2028-02-11T21:26',herzen:2380,text:'0:2 in Drochtersen, die dritte Niederlage nacheinander. Lohne ist jetzt Sechster. Ich lasse nur das Tablet an, da läuft noch mal die Aufstellung mit Völki.'},
      {id:'am14',konto:'heike',antwort:'am13',zeit:'2028-02-11T21:34',herzen:1940,text:'Wiebke, komm zum nächsten Heimspiel hoch. Das Blech steht bereit, und neben mir ist Platz.'}
    ]},
    {datum:'2028-02-12',titel:'Der Morgen danach',beitraege:[
      {id:'an1',konto:'hafenblatt',zeit:'2028-02-12T07:00',herzen:644,text:'Carstens trifft nach neun Minuten. Der Bericht zum 1:0 gegen Cottbus.',link:['spielberichte.html#presse-2028-02-11','Zur Ausgabe']},
      {id:'an2',konto:'heike',zeit:'2028-02-12T09:05',herzen:2140,text:'Die Mütze hat der Ordner angenommen. Er hat versprochen, dass er sie weitergibt. Ich hab ihm vorsichtshalber auch ein Stück Kuchen gegeben.'}
    ]},
    {datum:'2028-02-16',titel:'Ein langer Mittwoch in Lohne',beitraege:[
      {id:'ao1',konto:'wiebke',zeit:'2028-02-16T22:31',herzen:1290,text:'Lohne 0:4 gegen Havelse. Ich war im Stadion, ich hab alles gesehen, ich möchte nicht darüber reden. Heike, steht das mit dem Heimspiel noch?'},
      {id:'ao2',konto:'heike',antwort:'ao1',zeit:'2028-02-16T22:38',herzen:2060,text:'Natürlich steht das. Freitag nächste Woche gegen Hertha, Block 9. Zieh dich warm an, um Kuchen kümmere ich mich.'}
    ]},
    {datum:'2028-02-19',titel:'Null zu null an der Bremer Brücke',beitraege:[
      {id:'ap1',konto:'ole',zeit:'2028-02-19T11:10',herzen:1420,text:'Osnabrück, und es weht kein Lüftchen. Mir fehlt was.'},
      {id:'ap2',konto:'hansa',zeit:'2028-02-19T12:00',herzen:1710,text:'Mohannad Abu Taha ist zurück! So spielen wir in Osnabrück: Unbehaun – Coelho, Wallner, Carstens, Abu Taha – Dirkner, Dietze, Raschl – Dajaku, Otto, Kelati. Anstoß ist um 13 Uhr.'},
      {id:'ap3',konto:'kuddel',zeit:'2028-02-19T13:34',herzen:2130,text:'Halbe Stunde rum, und ich hab den Ball fast nur vor unserem Tor gesehen. Meine Frau hat den Platz hinterm Sofa schon mal freigeräumt.'},
      {id:'ap4',konto:'hansa',zeit:'2028-02-19T14:03',herzen:2380,text:'Weiter geht es in Osnabrück. Dani Pérez und Jakob Völkerding sind neu dabei, Benno Dietze und Leon Dajaku bleiben in der Kabine.'},
      {id:'ap5',konto:'hansa',zeit:'2028-02-19T14:57',herzen:4260,bild:['assets/bilder/presse/2028-02-19.webp','Lukas Wallner im Hansa-Trikot, nachgestellt'],text:'0:0 in Osnabrück, wir nehmen einen Punkt mit nach Hause. Lukas Wallner ist Spieler des Spiels. Danke an alle im Gästeblock!'},
      {id:'ap6',konto:'kuddel',antwort:'ap5',zeit:'2028-02-19T15:01',herzen:3150,text:'Den nehm ich. Wallner hat ab der 15. mit Gelb gespielt, und ich hab bei jedem Zweikampf die Luft angehalten.'},
      {id:'ap7',konto:'ole',antwort:'ap5',zeit:'2028-02-19T15:08',herzen:2890,text:'Zweimal Pfosten oder Latte. Ich hab zweimal einen Fremden umarmt und mich zweimal entschuldigt. Er fährt jetzt bei uns im Bus mit.',best:true},
      {id:'ap8',konto:'mattes',zeit:'2028-02-19T15:22',herzen:3340,best:true,text:'Frieda wollte wissen, wer gewonnen hat. Ich hab gesagt, keiner. Sie fand, dann könnten sie ja noch weiterspielen, es ist erst drei.'},
      {id:'ap9',konto:'wiebke',zeit:'2028-02-19T15:58',herzen:2270,text:'LOHNE GEWINNT WIEDER! 2:0 gegen Kiel II, nach vier Niederlagen. Am Freitag fahre ich also mit guter Laune nach Rostock.'},
      {id:'ap10',konto:'zahlenmatrose',zeit:'2028-02-19T16:30',herzen:1390,text:'37 Flanken hat Osnabrück geschlagen, zwei kamen an. Bei uns war es eine von 16, da nehmen wir uns nichts. Nach xG steht es 1,22 zu 0,34, der Punkt ist also gut erarbeitet. Sechsmal zu null in elf Spielen unter van der Meer, zwölf Punkte vor Platz 16.'}
    ]},
    {datum:'2028-02-21',titel:'Hertha-Woche',beitraege:[
      {id:'aq1',konto:'hafenblatt',zeit:'2028-02-21T07:00',herzen:418,text:'Ein Punkt an der Bremer Brücke. Der Bericht zum 0:0 am Samstag.',link:['spielberichte.html#presse-2028-02-19','Zur Ausgabe']},
      {id:'aq2',konto:'kuddel',zeit:'2028-02-21T08:15',herzen:1740,text:'Coelho gesperrt, und am Freitag kommt der Dritte. Ich hab ja was Neues zum Sorgenmachen gesucht. Gefunden.'}
    ]},
    {datum:'2028-02-25',titel:'Flutlicht gegen Hertha',beitraege:[
      {id:'ar1',konto:'wiebke',zeit:'2028-02-25T16:52',herzen:2140,text:'Ich bin in Rostock. Heike hat mich am Bahnhof an der Mütze erkannt, und ich sie am Kuchen.'},
      {id:'ar2',konto:'hansa',zeit:'2028-02-25T17:30',herzen:2260,text:'Florian Bohnert verteidigt heute rechts. Unsere Elf gegen Hertha: Unbehaun – Bohnert, Wallner, Carstens, Abu Taha – Dirkner, Dietze, Pérez – Dajaku, Otto, Kelati. Anstoß ist um 18:30 Uhr.'},
      {id:'ar3',konto:'heike',zeit:'2028-02-25T18:12',herzen:2380,text:'Block 9, drei Grad, Nieselregen und Wind von vorn. Wiebke hat gefragt, ob das immer so ist. Ich hab ihr den zweiten Schal gegeben.'},
      {id:'ar4',konto:'hansa',zeit:'2028-02-25T19:32',herzen:4120,text:'Weiter geht es im Ostseestadion. Jakob Völkerding kommt für Leon Dajaku.'},
      {id:'ar5',konto:'hansa',zeit:'2028-02-25T19:43',herzen:170,minute:'57.',stand:'0:1',text:'Gustav Christensen bringt Hertha in Führung.'},
      {id:'ar6',konto:'hansa',zeit:'2028-02-25T19:54',herzen:1480,text:'Luca Bazzoli und David Kopacz sind jetzt auch dabei. Alle fünf Wechsel sind gemacht, noch gut 20 Minuten.'},
      {id:'ar7',konto:'kuddel',antwort:'ar6',zeit:'2028-02-25T19:56',herzen:2310,text:'Alle fünf, bei dem Wetter, mit noch 20 Minuten. Wenn sich jetzt einer verletzt, geh ich selber rein.'},
      {id:'ar8',konto:'hansa',zeit:'2028-02-25T20:03',herzen:9340,minute:'77.',stand:'1:1',text:'LUCA BAZZOLI! Raschl legt auf, Bazzoli nimmt ihn volley und haut ihn in den Winkel!'},
      {id:'ar9',konto:'heike',antwort:'ar8',zeit:'2028-02-25T20:05',herzen:5210,text:'BAZZOLI! Hafenblatt, ich hab immer noch keinen Artikel gelesen! Und der Raschl hat bestimmt die Mütze bekommen.'},
      {id:'ar10',konto:'hansa',zeit:'2028-02-25T20:12',herzen:13870,minute:'86.',stand:'2:1',bild:['assets/bilder/presse/2028-02-25.webp','Nachgestellte Szene: Julian Guttau trifft zum 2:1'],text:'JULIAN GUTTAU! Völkerding spielt ihn frei, und Guttau hebt den Ball über den Torwart. Wir haben das gedreht!'},
      {id:'ar11',konto:'wiebke',antwort:'ar10',zeit:'2028-02-25T20:14',herzen:7460,best:true,text:'VORLAGE VÖLKI UND ICH BIN DABEI! Heikes Thermoskanne liegt drei Reihen weiter unten. Ich ersetze sie.'},
      {id:'ar12',konto:'hansa',zeit:'2028-02-25T20:22',herzen:12640,text:'Heimsieg gegen Hertha! 2:1 nach Rückstand, beide Tore und beide Vorlagen von der Bank. Danke an 29.000 im Ostseestadion!'},
      {id:'ar13',konto:'kuddel',antwort:'ar12',zeit:'2028-02-25T20:27',herzen:6890,best:true,text:'Ich nehme alles zurück, was ich über die fünf Wechsel gesagt habe. Der Trainer darf ab sofort auch sechs machen.'},
      {id:'ar14',konto:'ole',zeit:'2028-02-25T20:49',herzen:2950,text:'34 Punkte. In Hamburg sitzt ein Berliner neben mir in der Kneipe und sagt nichts. Ich hab ihm ein Bier bestellt.'},
      {id:'ar15',konto:'mattes',zeit:'2028-02-25T21:04',herzen:4730,text:'Frieda ist heiser. Sie hat beim 2:1 eine fremde Frau umarmt, die geschrien hat, dass sie Völki schon aus Lohne kennt.'},
      {id:'ar16',konto:'zahlenmatrose',zeit:'2028-02-25T21:20',herzen:1980,text:'Hertha: 33 Flanken, fünf kamen an. Wir: 19 Flanken, keine kam an, und trotzdem zwei Tore. Ich streiche die Spalte vielleicht. 24 Punkte aus zwölf Spielen unter van der Meer, 15 vor Platz 16.'}
    ]},
    {datum:'2028-02-26',titel:'Wiebke fährt nach Hause',beitraege:[
      {id:'as1',konto:'hafenblatt',zeit:'2028-02-26T07:00',herzen:1120,text:'Hansas Bank dreht das Spiel gegen Hertha. Der Bericht zum 2:1 am Freitagabend.',link:['spielberichte.html#presse-2028-02-25','Zur Ausgabe']},
      {id:'as2',konto:'heike',zeit:'2028-02-26T09:20',herzen:3180,text:'Wiebke sitzt im Zug, mit ihrem Blech auf dem Schoß. Der Platz neben mir bleibt für sie frei, hab ich gesagt. Sie hat schon nach Karlsruhe gefragt.'},
      {id:'as3',konto:'wiebke',zeit:'2028-02-26T16:02',herzen:2070,text:'Kaum zu Hause, verliert Lohne 1:2 in Meppen und rutscht auf Platz acht. Ich stelle das Blech in den Schrank und denke an gestern Abend.'}
    ]},
    {datum:'2028-02-27',titel:'Der Blick auf die Tabelle',beitraege:[
      {id:'at1',konto:'zahlenmatrose',zeit:'2028-02-27T15:40',herzen:2240,text:'Spieltag 25 ist durch. Wir bleiben Neunter mit 34 Punkten. Dresden spielt 1:1 in Wiesbaden und ist 14 Punkte weg, Cottbus 17. Nach oben sind es fünf auf Bielefeld und acht auf St. Pauli. Neun Spiele noch.'},
      {id:'at2',konto:'kuddel',antwort:'at1',zeit:'2028-02-27T15:52',herzen:3460,best:true,text:'Du hast gerade „nach oben“ geschrieben. Ich musste mich kurz hinsetzen.'},
      {id:'at3',konto:'ole',zeit:'2028-02-27T16:20',herzen:1710,text:'Gladbach gewinnt 1:0 in Darmstadt und ist wieder allein Erster. Da fahren wir Samstag hin. Mein Zug geht um kurz nach fünf, morgens.'}
    ]},
    {datum:'2028-03-01',titel:'Der Trainer hat bestanden',beitraege:[
      {id:'au1',konto:'hansa',zeit:'2028-03-01T16:30',herzen:5240,text:'Glückwunsch, Trainer! Elias van der Meer hat die internationale B-Lizenz bestanden. Der Lehrgang für die A-Lizenz ist auch schon genehmigt.'},
      {id:'au2',konto:'kuddel',antwort:'au1',zeit:'2028-03-01T16:44',herzen:3120,best:true,text:'Der hat die ganze Zeit noch nebenbei gelernt? Ich schaff neben Hansa nicht mal die Steuererklärung.'},
      {id:'au3',konto:'heike',zeit:'2028-03-01T17:10',herzen:2460,text:'Bestanden! Jetzt soll er Samstag in Gladbach aber die Jacke zumachen. Wer lernt, wird schnell krank.'},
      {id:'au4',konto:'zahlenmatrose',zeit:'2028-03-01T18:05',herzen:2890,text:'Nachgerechnet, weil ihr alle fragt: Zehn Punkte sind es bis Platz drei, also zur Relegation. 14 sind es bis Platz 16. Die Bundesliga ist gerade näher als die 3. Liga.'},
      {id:'au5',konto:'kuddel',antwort:'au4',zeit:'2028-03-01T18:12',herzen:4980,best:true,text:'Das hast du jetzt öffentlich geschrieben. Ich war das nicht. Wenn es schiefgeht, steht da dein Name.'}
    ]}
  ]
};
