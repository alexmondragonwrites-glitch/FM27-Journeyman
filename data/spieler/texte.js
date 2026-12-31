/* Von Hand geschrieben: Texte der Spieler-Dossiers. Belege: Spielberichte, Elias’ Notizen, Spielstand.
   Schlüssel = Kurzname der Datei in data/spieler/. Die Reihenfolge gilt auch für die Mannschaftsübersicht und das Blättern.
   Ein Text gehört zur Saison in jahr, ohne Angabe 2026/27. Die laufende Saison schreibt assets/dossier.js aus dem Spielstand.
   Eigenes zu weiteren Saisons kommt dazu: saisons:{'2027':{kopf,text,momente,zitat}}. */
window.FM_SPIELER_TEXTE={
  'marko-dedovic':{
    vorname:'Marko',nachname:'Dedović',rolle:'Torhüter',reihe:'Tor',
    zeile:'Die Nummer eins der Meistersaison. Ein gebrochenes Handgelenk hielt ihn drei Wochen draußen.',
    zahl:[25,'Ligaspiele 2026/27'],
    kopf:'Alle fünf gehalten',
    text:[
      'Marko Dedović spielt seit 2022 in Lohne und stand in 25 von 30 Ligaspielen im Tor. Gelernt hat er bei Preußen Münster und Werder Bremen.',
      'Am 7. Februar brach er sich in Meppen beim Fangen das Handgelenk. Lohne hatte schon fünfmal gewechselt, und Thorsten Tönnies zog die Handschuhe an. Drei Wochen später spielte er wieder. Am Fan-Tag gegen den LSK Hansa hielt er alle fünf Schüsse auf sein Tor und damit das 1:0.',
      'In der Statistik steht auch eine Vorlage. In Hildesheim kam sein Ball bei Jakob Völkerding an, und der traf per Volley.'
    ],
    staerken:['Zielstrebigkeit','Fangsicherheit','Reflexe'],
    worte:{
      Torwart:'Bälle, die er erreicht, hält er meistens fest. Auf der Linie reagiert er stark, bei hohen Flanken ist Jakob Sieve besser.',
      Technik:'Von den drei Torhütern passt er am genauesten.',
      Kopf:'Er will viel, geht mutig in die Zweikämpfe und trifft gute Entscheidungen. In allen drei Punkten führt er die Torhüter an.',
      Körper:'Für einen Torwart ist er schnell unterwegs. Kraft und Beweglichkeit sind seine schwächeren Seiten.'
    },
    momente:[
      ['2026-09-13','Vorlage vom Torwart','Hildesheims Schlussmann patzt, Völkerding trifft per Volley, und die Vorlage gehört Dedović.','spiel.html?tag=2026-09-13'],
      ['2026-11-01','Spieler des Spiels','Er hält den Sieg fest und wird dafür gewählt.','spielberichte.html#presse-2026-11-01'],
      ['2027-02-07','Bruch in Meppen','In der 85. Minute muss er vom Feld. Die letzten Minuten übernimmt Thorsten Tönnies.','spielberichte.html#presse-2027-02-07'],
      ['2027-03-28','Fünf Schüsse am Fan-Tag','Luke Bodnar trifft nach zwei Minuten, Dedović hält den Rest des Tages.','spielberichte.html#presse-2027-03-28']
    ]
  },
  'jakob-sieve':{
    vorname:'Jakob',nachname:'Sieve',rolle:'Torhüter',reihe:'Tor',
    zeile:'Drei Ligaspiele als Vertreter, dreimal zu null.',
    zahl:[3,'Ligaspiele ohne Gegentor'],
    kopf:'Der andere Jakob',
    text:[
      'Jakob Sieve ist in Lohne groß geworden und gehört seit 2019 zum Verein. In der Liga kam er immer dann ins Tor, wenn Marko Dedović ausfiel: im November gegen Drochtersen II, im Februar gegen Hildesheim und in Spelle. Ein Gegentor bekam er in keinem dieser Spiele.',
      'Im Pokal stand er zweimal im Tor. In Verden ging es ins Elfmeterschießen, Lohne kam weiter und Sieve wurde zum Spieler des Spiels gewählt. In Oldenburg war nach einem 3:4 Schluss.',
      'Nach dem Spiel gegen Hildesheim hätte Elias ihn am liebsten mit nach draußen genommen, damit er hört, wie die Leute über ihn reden.'
    ],
    staerken:['Sprunghöhe','Lufthoheit','Reflexe'],
    worte:{
      Torwart:'Hohe Bälle gehören ihm. Er kommt gern heraus und faustet lieber, als zu fangen. Im direkten Duell mit einem Stürmer ist er noch angreifbar.',
      Technik:'Mit dem Ball am Fuß hält er es einfach.',
      Kopf:'Er entscheidet ruhig und kann eine Abwehr führen. Die Zielstrebigkeit ist der niedrigste Wert der drei Torhüter.',
      Körper:'Von den drei Torhütern springt er am höchsten.'
    },
    momente:[
      ['2026-09-23','Elfmeterschießen in Verden','Sein erstes Pflichtspiel der Saison. Er wird zum Spieler des Spiels gewählt.','spiel.html?tag=2026-09-23'],
      ['2027-02-14','Zu null gegen den Zweiten','Hildesheim kommt nach Lohne. Danach sind es elf Punkte Vorsprung.','notizen.html#notiz-2027-02-14'],
      ['2027-02-21','Schnee in Spelle','Fünf Schüsse, fünf Paraden, und wieder ist er Spieler des Spiels.','spiel.html?tag=2027-02-21']
    ]
  },
  'daniel-flick':{
    vorname:'Daniel',nachname:'Flick',rolle:'Torhüter',reihe:'Tor',
    zeile:'Sechzehn Jahre alt, zwei Ligaspiele, dreizehn Schüsse aufs Tor. Keiner ging rein.',
    zahl:[16,'Jahre alt'],
    kopf:'Für seine Mutter',
    text:[
      'Im April bekam Lohne eine Jugendmannschaft, im Mai stand ihr Torwart schon bei der Ersten im Tor. Weil Marko Dedović verletzt war, spielte Daniel Flick am 9. Mai in Drochtersen zum ersten Mal in einem Pflichtspiel. Eine Minute vor Schluss, beim Stand von 5:0, brüllte er seine Vorderleute zurück auf ihre Positionen.',
      'Eine Woche später kamen in Heeslingen zehn Schüsse auf sein Tor. Im Bus fragte er Elias, ob er ein Foto von der Statistik haben kann. Er suchte den Ausschnitt so lange aus, bis die Zehn und die Null beide drauf waren.'
    ],
    staerken:['Reflexe','Sprunghöhe','Fangsicherheit'],
    worte:{
      Torwart:'Die besten Reflexe der drei Torhüter hat der Jüngste. Abwurf, Abschlag und das Duell eins gegen eins muss er noch lernen.',
      Technik:'Am Fuß hat er noch viel vor sich.',
      Kopf:'Er hat Ehrgeiz und trifft für sein Alter gute Entscheidungen. Nerven und Konzentration kommen mit den Spielen.',
      Körper:'Mit 1,94 Metern ist er der größte Torwart im Kader und springt dazu hoch.'
    },
    momente:[
      ['2027-04-04','Vertrag bis 2029','Lohne hat jetzt eine Jugendmannschaft, und ihr Torwart unterschreibt.','saison.html?saison=2026-27'],
      ['2027-05-09','Das erste Spiel','5:0 in Drochtersen. Man hört ihn über den ganzen Platz.','notizen.html#notiz-2027-05-09'],
      ['2027-05-16','Zehn aufs Tor','Heeslingen schießt, Flick hält. Das Foto von der Statistik geht ohne Text an seine Mutter.','notizen.html#notiz-2027-05-16']
    ],
    zitat:{text:['„Da steht doch gar nicht, dass du mitgespielt hast.“','„Meine Mutter weiß das.“'],quelle:'Elias’ Notiz von der Rückfahrt aus Heeslingen',link:'notizen.html#notiz-2027-05-16'}
  },
  'malte-wengerowski':{
    vorname:'Malte',nachname:'Wengerowski',rolle:'Rechtsverteidiger',reihe:'Abwehr',
    zeile:'Achtundzwanzig Ligaspiele, alle von Beginn an. Die rechte Seite gehört ihm.',
    zahl:[28,'Startelfeinsätze in der Liga'],
    kopf:'Die ganze Linie entlang',
    text:[
      'Wenn Malte Wengerowski fit war, stand er in der ersten Elf. Der Rechtsverteidiger kam 2021 nach Lohne, ausgebildet wurde er bei Borussia Dortmund.',
      'Am 1. November musste er nach einer Stunde verletzt raus, zwei Wochen später war er zurück. In Verden bereitete er im März das 2:1 vor, und beim Spiel in Lüneburg bekam er im Oktober die beste Note der Lohner.'
    ],
    staerken:['Aggressivität','Schnelligkeit','Ausdauer'],
    worte:{
      Technik:'Im Spiel mit dem Ball ist er solide. Flanken kommen ordentlich, der Abschluss ist kein Teil seines Spiels.',
      Kopf:'In die Zweikämpfe geht er so hart wie kaum ein anderer im Kader. Seit dem Herbst ist er etwas ruhiger und konzentrierter geworden.',
      Körper:'Er ist schnell, wendig und läuft die Seite auch in der Schlussphase noch hoch und runter.'
    },
    momente:[
      ['2026-10-18','Bester Lohner in Lüneburg','Zum Spieler des Spiels wird ein Lüneburger gewählt. Die beste Lohner Note bekommt Wengerowski.','spielberichte.html#presse-2026-10-18'],
      ['2026-11-22','Starke neunzig Minuten','Gegen Braunschweig II macht er hinten rechts über die ganze Spielzeit dicht.','spielberichte.html#presse-2026-11-22'],
      ['2027-03-14','Vorlage in Verden','Rilind Neziri trifft in der 87. Minute, Wengerowski hat aufgelegt.','spiel.html?tag=2027-03-14']
    ]
  },
  'drew-baiera':{
    jahr:'2027',
    vorname:'Drew',nachname:'Baiera',rolle:'Rechtsverteidiger',reihe:'Abwehr',
    zeile:'Kommt aus Louisville, arbeitet für zwei und wollte zuerst wissen, wo man sonntags frühstückt.',
    zahl:[16,'Teamwork'],
    kopf:'Ob sie auch neu ist',
    text:[
      'Drew Baiera ist zwanzig und stand zuletzt bei Louisville City unter Vertrag. Ausgebildet wurde er beim New York City FC. In Lohne trainierte er seit Anfang Mai mit, seit dem 1. Juli gilt sein Vertrag bis 2029.',
      'Als Nele die Neuen für die Vereinsseite fotografierte, fragte er sie, ob sie auch neu ist. Sie sagte, dass sie hier wohnt. Da wollte er wissen, wo es sonntags Frühstück gibt, und sie schrieb ihm ihren Bäcker auf.'
    ],
    staerken:['Teamwork','Einsatzfreude','Grundfitness'],
    worte:{
      Technik:'Er deckt stark und nimmt den Ball gut an. Nach vorn ist er mit Flanken und Pässen noch sparsam.',
      Kopf:'Mehr Einsatz und Teamwork bringt kein Lohner Feldspieler mit. Reden müssen erst einmal die anderen, Führung ist sein niedrigster Wert.',
      Körper:'Fit, schnell und mit dem ersten Schritt vorne. Seit dem Frühjahr hat er an Kraft und Balance zugelegt.'
    },
    momente:[
      ['2027-07-01','Acht Neue','Sein Vertrag gilt. Lohne stellt die Zugänge für die Regionalliga vor.','spielberichte.html#presse-2027-07-01'],
      ['2027-07-02','Ein Platz in der Reihe','Nele hat ihm den Bäcker aufgeschrieben, bei dem Elias sie kennengelernt hat.','notizen.html#notiz-2027-07-02']
    ]
  },
  'christian-dueker':{
    vorname:'Christian',nachname:'Düker',rolle:'Innenverteidiger',reihe:'Abwehr',
    zeile:'Der Mann, der hinten ordnet und den Neuen zeigt, wo alles ist.',
    zahl:[4,'Mal Spieler des Spiels'],
    kopf:'Er hat sie mitgenommen',
    text:[
      'Christian Düker kam im Sommer 2026 und verpasste danach kaum eine Minute. 29 Ligaspiele, 28 von Beginn an, vier Mal Spieler des Spiels. Öfter wurde in Lohne nur Jakob Völkerding gewählt. Im Januar verlängerte er bis 2029.',
      'Er ist 32 und einer der Älteren im Kader. Als Anfang Juli der erste Neue mit seiner Tasche vor dem Heizungsraum stand, nahm Düker ihn mit und die anderen gleich dazu. Bis dahin hatte das immer Thorsten Tönnies gemacht.'
    ],
    staerken:['Führungsqualitäten','Entscheidungen','Tackling'],
    worte:{
      Technik:'Im Tackling ist er stark, und für einen Innenverteidiger flankt er auffallend gut.',
      Kopf:'Hier liegt sein Spiel. Führung, Entscheidungen, Konzentration und Härte sind Bestwerte unter den Feldspielern.',
      Körper:'Mit 32 wird er langsamer, seit dem letzten Sommer hat er an Tempo verloren. Er gleicht das mit der richtigen Position zur richtigen Zeit aus.'
    },
    momente:[
      ['2026-12-06','Überzeugt in der Mitte','Er ordnet die Abwehr und wird zum Spieler des Spiels gewählt.','spielberichte.html#presse-2026-12-06'],
      ['2027-01-27','Verlängerung bis 2029','Gemeinsam mit Kai Westerhoff bleibt er in Lohne.','saison.html?saison=2026-27'],
      ['2027-02-07','Vorlage in Meppen','Gleich nach der Pause legt er Völkerding das 1:0 auf.','spiel.html?tag=2027-02-07'],
      ['2027-07-02','Die Tasche vor dem Heizungsraum','Boran-Firat Coskun ist neu und sucht den Weg. Düker nimmt ihn mit.','notizen.html#notiz-2027-07-02']
    ]
  },
  'nicolas-fenski':{
    vorname:'Nicolas',nachname:'Fenski',rolle:'Innenverteidiger',reihe:'Abwehr',
    zeile:'Der beste Manndecker im Kader. Einmal traf er auch selbst.',
    zahl:[14,'Deckung'],
    kopf:'Zum 2:1 nach vorn',
    text:[
      'Nicolas Fenski kam am 13. August 2026, zwei Tage bevor Elias sein erstes Spiel in Lohne hatte. Unter Elias war er in jedem der 29 Pflichtspiele dabei. Zur Pause oder kurz danach machte er oft Platz für Jonas Eilers, vor allem wenn er schon Gelb gesehen hatte.',
      'Sein einziges Saisontor half in Egestorf. Pedro Fonseca legte auf, Fenski brachte Lohne in Führung, und am Ende stand es 4:2.'
    ],
    staerken:['Deckung','Kopfball','Sprunghöhe'],
    worte:{
      Technik:'Decken, köpfen, grätschen: Bei allen dreien liegt er ganz vorn im Kader. Den Aufbau überlässt er anderen.',
      Kopf:'Er steht richtig und liest das Spiel ordentlich. Seit dem Sommer bringt er sich mehr ein.',
      Körper:'Mit 1,89 Metern gewinnt er in der Luft viel. Über neunzig Minuten geht ihm die Kraft aus, deshalb die vielen Wechsel.'
    },
    momente:[
      ['2026-12-13','Beste Ligapartie des Herbstes','In Vorsfelde bekommt er eine 7,6. Vorne trifft Völkerding dreimal.','spiel.html?tag=2026-12-13'],
      ['2027-04-11','Sein Tor in Egestorf','Der Innenverteidiger trifft in der 29. Minute zum 2:1.','spiel.html?tag=2027-04-11']
    ]
  },
  'jonas-eilers':{
    vorname:'Jonas',nachname:'Eilers',rolle:'Innenverteidiger',reihe:'Abwehr',
    zeile:'Kam meist von der Bank und machte am letzten Spieltag das 2:0.',
    zahl:[29,'Ligaspiele 2026/27'],
    kopf:'„Ja“, hat er gesagt',
    text:[
      'Jonas Eilers ist 21, wurde bei Werder Bremen ausgebildet und kam 2026 nach Lohne. In 29 Ligaspielen stand er neunmal in der ersten Elf. Sonst kam er von der Bank, oft schon zur Halbzeit für Nicolas Fenski.',
      'Zweimal wurde er als Einwechselspieler zum Spieler des Spiels gewählt. Beim zweiten Mal, in Heeslingen, hatte er auch noch sein erstes Tor geschossen. Im Bus erklärte ihm Völkerding, dass er selbst in der Mitte frei gewesen wäre. Eilers ließ ihn in Ruhe ausreden.'
    ],
    staerken:['Stellungsspiel','Balance','Kraft'],
    worte:{
      Technik:'In Deckung und Tackling hat er seit dem Sommer zugelegt. Mit dem Ball spielt er den einfachen Pass.',
      Kopf:'Er steht gut und arbeitet fleißig. Auch Übersicht und Entscheidungen wachsen langsam mit.',
      Körper:'Kein Lohner Feldspieler ist kräftiger oder steht stabiler im Zweikampf.'
    },
    momente:[
      ['2027-02-14','Von der Bank zum Besten','Er kommt gegen Hildesheim für den verwarnten Fenski und wird Spieler des Spiels.','spielberichte.html#presse-2027-02-14'],
      ['2027-05-16','Das erste Tor','71. Minute in Heeslingen, Vorlage Christian Düker.','spiel.html?tag=2027-05-16'],
      ['2027-05-16','Diskussion im Bus','War Jakob in der Mitte frei? Jonas hört sich alles an.','notizen.html#notiz-2027-05-16']
    ]
  },
  'andrew-johnson':{
    jahr:'2027',
    vorname:'Andrew',nachname:'Johnson',rolle:'Innenverteidiger',reihe:'Abwehr',
    zeile:'Neu für die Mitte der Abwehr, stark in der Luft und im Zweikampf.',
    zahl:[13,'Kopfball'],
    kopf:'Er hält das Trikot hoch',
    text:[
      'Andrew Johnson ist 23 und soll in der Regionalliga die Mitte der Abwehr verstärken. Er kann auch rechts hinten und vor der Abwehr spielen. Ende Mai kam er zum Probetraining, seit dem 1. Juli hat er einen Vertrag bis 2029.',
      'Auf einem Foto, das Nele am 1. Juli gemacht hat, hält er das Trikot von Baek Seung-Heon hoch, damit der sich seinen Namen auf dem Rücken ansehen kann.'
    ],
    staerken:['Antizipation','Tackling','Kopfball'],
    worte:{
      Technik:'Stark im Kopfball und im Tackling. Den Ball kann er ordentlich nach vorn spielen.',
      Kopf:'Er ahnt früh, was der Gegner vorhat, und geht entschlossen dazwischen. Auch eine Abwehr führen kann er.',
      Körper:'Schneller als die anderen Innenverteidiger, dazu 1,88 Meter groß und kräftig.'
    },
    momente:[
      ['2027-07-01','Acht Neue','Sein Vertrag gilt. Lohne stellt die Zugänge für die Regionalliga vor.','spielberichte.html#presse-2027-07-01'],
      ['2027-07-02','Ein Platz in der Reihe','Nele fotografiert weiter, als alle dachten, sie wären fertig. Andrew hält gerade ein Trikot hoch.','notizen.html#notiz-2027-07-02']
    ]
  },
  'luke-bodnar':{
    vorname:'Luke',nachname:'Bodnar',rolle:'Linksverteidiger',reihe:'Abwehr',
    zeile:'Rechtsfuß auf der linken Seite. Gegen den LSK Hansa reichte sein Tor zum Sieg.',
    zahl:[24,'Ligaspiele 2026/27'],
    kopf:'Nach zwei Minuten',
    text:[
      'Luke Bodnar kam am 19. August 2026 und wurde bei Perth Glory in Australien ausgebildet. Unter Elias verpasste er in der Liga zwei Spiele, beide Male war er gesperrt.',
      'Am Fan-Tag gegen den LSK Hansa traf er nach zwei Minuten. Es blieb das einzige Tor des Spiels. Vier Wochen später, am Tag der Meisterschaft, sah er gegen Hemmingen die Rote Karte und musste vor dem Abpfiff vom Feld. Zum 1. Juli verlängerte er bis 2029.'
    ],
    staerken:['Passen','Antritt','Einsatzfreude'],
    worte:{
      Technik:'Kein Feldspieler im Kader passt besser außer dem neuen Mikail Baytar, der gleichauf liegt. Dribblings und Abschlüsse sucht er selten.',
      Kopf:'Er arbeitet viel und für die anderen mit. Seine Härte kostet ihn auch Karten.',
      Körper:'Guter Antritt und viel Ausdauer, genau richtig für die Außenbahn.'
    },
    momente:[
      ['2026-12-13','Eingewechselt und aufgelegt','In Vorsfelde kommt er nach einer guten Stunde und bereitet Völkerdings drittes Tor vor.','spiel.html?tag=2026-12-13'],
      ['2027-03-28','Tor am Fan-Tag','Zweite Minute, Vorlage Pedro Fonseca. Es bleibt beim 1:0.','spiel.html?tag=2027-03-28'],
      ['2027-04-25','Rot am Meistertag','Gegen Hemmingen geht er vom Feld. Lohne verliert und ist trotzdem Meister.','spiel.html?tag=2027-04-25'],
      ['2027-07-01','Verlängert bis 2029','Er bleibt auch in der Regionalliga.','spielberichte.html#presse-2027-07-01']
    ]
  },
  'jakub-westendorf':{
    vorname:'Jakub',nachname:'Westendorf',rolle:'Defensives Mittelfeld',reihe:'Mittelfeld',
    zeile:'Der Zweikampf im Zentrum gehört ihm, auch mit 34 und 1,70 Metern.',
    zahl:[15,'Tackling'],
    kopf:'Als Erster zum Punkt',
    text:[
      'Jakub Westendorf spielt seit 2020 in Lohne. In der Meistersaison machte er 29 Ligaspiele und bereitete fünf Tore vor.',
      'Als es im Pokal in Verden ins Elfmeterschießen ging, trat er als erster Lohner an und verwandelte. Zwischen den Jahren verlängerte er bis 2028.'
    ],
    staerken:['Tackling','Stellungsspiel','Entscheidungen'],
    worte:{
      Technik:'Beim Tackling macht ihm im Kader keiner etwas vor. Danach spielt er den Ball sauber weiter.',
      Kopf:'Er weiß, wo er stehen muss, und trifft unter Druck gute Entscheidungen. Darauf baut sein ganzes Spiel.',
      Körper:'Fit ist er immer noch, schneller wird er nicht mehr. Kopfballduelle gewinnen andere.'
    },
    momente:[
      ['2026-09-20','Vorlage von der Bank','Gegen Spelle kommt er herein und bereitet ein Tor vor. Es wird seine beste Note der Saison.','spiel.html?tag=2026-09-20'],
      ['2026-09-23','Erster Schütze','Elfmeterschießen in Verden. Westendorf fängt an und trifft.','spiel.html?tag=2026-09-23'],
      ['2026-12-30','Vertrag bis 2028','Mit Völkerding, Bredol und Thoben verlängert er zwischen den Jahren.','saison.html?saison=2026-27']
    ]
  },
  'rilind-neziri':{
    vorname:'Rilind',nachname:'Neziri',rolle:'Defensives Mittelfeld',reihe:'Mittelfeld',
    zeile:'Hart im Zweikampf, fein am Ball. In der Meistersaison traf er dreimal.',
    zahl:[3,'Ligatore 2026/27'],
    kopf:'Zwei Gesichter',
    text:[
      'Rilind Neziri ist seit 2020 in Lohne. Im defensiven Mittelfeld räumt er auf, und zugleich hat kein Feldspieler im Kader die bessere Technik.',
      'Gegen Bersenbrück glich er im Januar in der 17. Minute aus, danach drehte Pedro Fonseca das Spiel. In Verden traf er im März in der 87. Minute zum 2:1, doch der Sieg hielt nur bis in die Nachspielzeit.'
    ],
    staerken:['Technik','Aggressivität','Zielstrebigkeit'],
    worte:{
      Technik:'Technik und Ballannahme sind Spitze im Kader. Flanken und Elfmeter überlässt er anderen.',
      Kopf:'Er geht hart in jeden Zweikampf und will viel. Fünf Gelbe Karten bis Ende April gehören dazu.',
      Körper:'Beweglich und schnell genug fürs Zentrum. Über neunzig Minuten lässt er etwas nach.'
    },
    momente:[
      ['2027-01-31','Ausgleich gegen Bersenbrück','In der 17. Minute trifft er zum 1:1. Lohne gewinnt 3:1.','spiel.html?tag=2027-01-31'],
      ['2027-03-14','87. Minute in Verden','Sein 2:1 sieht nach dem Siegtor aus. In der Nachspielzeit gleicht Verden aus.','spiel.html?tag=2027-03-14']
    ]
  },
  'nico-thoben':{
    vorname:'Nico',nachname:'Thoben',rolle:'Defensives Mittelfeld',reihe:'Mittelfeld',
    zeile:'Einer der Schnellsten im Kader. Oft kam er zur Pause und brachte frische Beine ins Mittelfeld.',
    zahl:[25,'Ligaspiele 2026/27'],
    kopf:'Bei Nico durchgelaufen',
    text:[
      'Nico Thoben spielt seit 2023 in Lohne. In 25 Ligaspielen stand er neunmal in der ersten Elf, sonst kam er von der Bank. Dass sich das lohnt, zeigte er früh: gegen Meppen II eingewechselt und getroffen, gegen Hildesheim eingewechselt und aufgelegt.',
      'Im Juni sah sich Elias mit Chefscout Thomas Kost Szenen aus dem Probetraining an und merkte dabei etwas über sich selbst. Einen Rückpass hätte er bei Nico einfach durchlaufen lassen. Jetzt möchte er ihn bei derselben Übung noch einmal sehen.'
    ],
    staerken:['Schnelligkeit','Ausdauer','Führungsqualitäten'],
    worte:{
      Technik:'Den ersten Kontakt beherrscht er wie kaum ein anderer im Kader. Er gewinnt Bälle und spielt sie einfach weiter.',
      Kopf:'Er kann eine Mannschaft führen und steht im Mittelfeld richtig. Bei der Zielstrebigkeit steht nur eine 5.',
      Körper:'Antritt, Tempo und Ausdauer sind Bestwerte unter den Feldspielern.'
    },
    momente:[
      ['2026-08-30','Eingewechselt, getroffen','Beim 5:2 gegen Meppen II treffen zwei Einwechselspieler. Einer ist Thoben.','spiel.html?tag=2026-08-30'],
      ['2027-05-09','Das 2:0 in Drochtersen','Zehnte Minute, Vorlage Jakob Völkerding.','spiel.html?tag=2027-05-09'],
      ['2027-06-13','Die acht Sekunden davor','Elias überlegt, ob er bei Nico genauso streng hinschaut wie bei den Probespielern.','notizen.html#notiz-2027-06-13']
    ]
  },
  'ilias-splinter':{
    vorname:'Ilias',nachname:'Splinter',rolle:'Zentrales Mittelfeld',reihe:'Mittelfeld',
    zeile:'Kam im Winter, traf im Schnee und wurde Transfer der Saison.',
    zahl:[5,'Ligatore in elf Spielen'],
    kopf:'Zwei Minuten und vierzehn Sekunden',
    text:[
      'Den Tipp bekam Elias von seinem alten Jugendtrainer bei Sparta Rotterdam. Ilias Splinter, ausgebildet bei AZ Alkmaar, schoss im Test gegen Garbsen das 1:0 und unterschrieb vier Tage später bis 2029.',
      'Sein erstes Ligator fiel im Schnee von Spelle und reichte zum Sieg. Lucas Reis hatte vorbereitet, und in Egestorf machten die beiden es noch einmal genauso. Am Meistertag traf er gegen Hemmingen doppelt.',
      'Als er zum Transfer der Saison gewählt wurde, schickte der Trainer aus Rotterdam eine Sprachnachricht. Er wollte wissen, ob Ilias immer noch so früh den Kopf dreht und ob er in Lohne jemanden hat, mit dem er abends mal etwas unternehmen kann. Die letzte Frage hat Ilias selbst beantwortet.'
    ],
    staerken:['Dribbling','Schnelligkeit','Entscheidungen'],
    worte:{
      Technik:'Am Ball ist er einer der Besten im Kader. Er dribbelt, nimmt den Ball sauber mit und findet den Pass.',
      Kopf:'Er sieht früh, was als Nächstes kommt, und entscheidet schnell. Konzentration über die ganze Spielzeit fällt ihm schwerer.',
      Körper:'Klein, schnell und sehr beweglich. Für lange Läufe fehlt ihm noch Ausdauer.'
    },
    momente:[
      ['2027-01-28','Vollzählig','Er unterschreibt, und Elias zählt einundzwanzig Spieler.','notizen.html#notiz-2027-01-28'],
      ['2027-02-21','Tor im Schnee','34. Minute in Spelle. Es bleibt das einzige Tor.','spiel.html?tag=2027-02-21'],
      ['2027-04-11','Wer hat wen zuerst gesehen?','Auf der Rückfahrt streiten Reis und Splinter über ihre zwei gemeinsamen Tore.','notizen.html#notiz-2027-04-11'],
      ['2027-04-25','Zwei Tore am Meistertag','Er trifft in der 6. und in der 28. Minute.','spiel.html?tag=2027-04-25'],
      ['2027-05-30','Transfer der Saison','Eine Sprachnachricht aus Rotterdam gehört dazu.','notizen.html#notiz-2027-05-preisverleihung','Mai 2027']
    ]
  },
  'ajlen-kameric':{
    vorname:'Ajlen',nachname:'Kameric',rolle:'Zentrales Mittelfeld',reihe:'Mittelfeld',
    zeile:'Mit sechzehn in der Liga eingewechselt, mit siebzehn im Pokal von Beginn an.',
    zahl:[17,'Jahre alt'],
    kopf:'Auf ihn freut sich der Trainer',
    text:[
      '„Ajlen ist 16 und war diese Woche einer der Besten im Training. Auf ihn freue ich mich.“ Das schrieb Elias im September 2026. Kurz davor hatte Kameric gegen Meppen II schon Einsatzzeit bekommen.',
      'Im Pokal durfte er zweimal von Beginn an spielen. Beim VfL Oldenburg bereitete er Völkerdings 1:1 vor und bekam mit Thorsten Tönnies die besten Noten der Lohner. Ausgebildet wurde er beim VfL Osnabrück.'
    ],
    staerken:['Tackling','Mut','Teamwork'],
    worte:{
      Technik:'Im Zweikampf ist er für sein Alter schon gut. Pässe und Technik sind ordentlich, alles andere hat Zeit.',
      Kopf:'Er traut sich etwas. Im Mut liegt kein Lohner Feldspieler vor ihm.',
      Körper:'Noch nichts ragt heraus, noch nichts fehlt ganz. Mit siebzehn ist das eine gute Grundlage.'
    },
    momente:[
      ['2026-08-30','Zum ersten Mal dabei','Beim 5:2 gegen Meppen II bekommt der Sechzehnjährige Einsatzzeit.','spiel.html?tag=2026-08-30'],
      ['2026-09-23','Von Beginn an','Im Pokal in Verden stehen er und Julian Klich in der ersten Elf.','spielberichte.html#presse-2026-09-23'],
      ['2026-10-28','Vorlage in Oldenburg','Er legt auf und gehört zu den Besten des Abends.','spiel.html?tag=2026-10-28']
    ],
    zitat:{text:['„Auf ihn freue ich mich.“'],quelle:'Elias’ Notiz aus dem September 2026',link:'notizen.html#notiz-2026-09'}
  },
  'dennis-luetke-frie':{
    jahr:'2027',
    vorname:'Dennis',nachname:'Lütke-Frie',rolle:'Defensives Mittelfeld',reihe:'Mittelfeld',
    zeile:'Neu im Zentrum: ehrgeizig, kopfballstark und mit einer guten ersten Berührung.',
    zahl:[18,'Zielstrebigkeit'],
    kopf:'Mit den Händen',
    text:[
      'Dennis Lütke-Frie ist 24, spielt auf der Sechs oder im Zentrum und wurde bei Borussia Dortmund ausgebildet. Im Januar spielte er schon einmal im Test gegen Garbsen mit. Seit dem 1. Juli gehört er zum Kader, sein Vertrag läuft bis 2029.',
      'Auf einem von Neles Fotos reden er und Jonah Wagner mit den Händen. Elias tippt darauf, dass es darum geht, wer von beiden stehen bleibt, wenn der andere nach vorne läuft.'
    ],
    staerken:['Zielstrebigkeit','Sprunghöhe','Kopfball'],
    worte:{
      Technik:'Im Kopfball ist er der Beste im Kader, und den Ball nimmt er stark an. Standards sind seine Sache nicht.',
      Kopf:'Er will nach oben und kann andere mitziehen. Die Übersicht ist seine schwächste Seite.',
      Körper:'Er springt höher als jeder andere Feldspieler und kommt schnell weg. Ausdauer und Kraft muss er sich noch holen.'
    },
    momente:[
      ['2027-07-01','Acht Neue','Sein Vertrag gilt. Lohne stellt die Zugänge für die Regionalliga vor.','spielberichte.html#presse-2027-07-01'],
      ['2027-07-02','Ein Platz in der Reihe','Dennis und Jonah reden mit den Händen. Nele mag dieses Bild lieber als die geraden.','notizen.html#notiz-2027-07-02']
    ]
  },
  'dani-perez':{
    jahr:'2027',
    vorname:'Dani',nachname:'Pérez',rolle:'Zentrales Mittelfeld',reihe:'Mittelfeld',
    zeile:'Der beste Techniker im Kader, mit viel Übersicht auf wenigen Quadratmetern.',
    zahl:[16,'Technik'],
    kopf:'Innenpfosten, Tor',
    text:[
      'Dani Pérez ist 22, wurde bei Real Betis ausgebildet und steht seit Juli 2026 bei Hansa Rostock unter Vertrag. Der läuft bis 2029. Im Mittelfeld ist er der Mann für den letzten Pass.',
      'Gegen Heidenheim traf er selbst: Sein Schlenzer aus 24 Metern sprang in der 77. Minute vom Innenpfosten zum 2:1 ins Tor. Es war sein erstes Ligator der Saison 2027/28, danach wurde er Spieler des Spiels. Sechs Tage später traf er bei St. Pauli zum 1:1.'
    ],
    staerken:['Technik','Passen','Übersicht'],
    worte:{
      Technik:'Technik, Passen, Dribbling und Ballannahme: Überall steht er im Kader ganz vorn.',
      Kopf:'Er sieht Lücken früh und bleibt ruhig am Ball.',
      Körper:'1,73 Meter groß und sehr wendig. In Kopfballduellen und beim Rempeln ist er unterlegen.'
    },
    momente:[
      ['2027-12-10','Ausgleich am Millerntor','Er trifft auf Vorlage von Mathis Lambourde, nach dem Videobeweis zählt das 1:1.','spiel.html?tag=2027-12-10'],
      ['2027-12-04','Schlenzer zum Sieg','Gegen Heidenheim trifft er aus 24 Metern zum 2:1.','spiel.html?tag=2027-12-04']
    ]
  },
  'david-otto':{
    jahr:'2027',
    vorname:'David',nachname:'Otto',rolle:'Stürmer',reihe:'Sturm',
    zeile:'Der Torjäger, der mitspielt und sich zwischen den Verteidigern Platz sucht.',
    zahl:[14,'Ohne Ball'],
    kopf:'Der beste Torschütze',
    text:[
      'David Otto ist 28, wurde in Hoffenheim ausgebildet und kam im Juli 2027 nach Rostock. In der Saison davor hatte er für Viktoria Köln in 38 Ligaspielen 13 Tore geschossen. Sein Vertrag läuft bis 2030.',
      'Bei Hansa stand er bisher in jedem Ligaspiel in der Startelf. Das 1:1 gegen Heidenheim war sein sechstes Ligator der Saison 2027/28, mehr hat im Kader keiner.'
    ],
    staerken:['Ohne Ball','Balance','Ballannahme'],
    worte:{
      Technik:'Er nimmt den Ball sauber an und schließt gut ab.',
      Kopf:'Seine Laufwege sind die Stärke. Er arbeitet für die Mannschaft mit.',
      Körper:'1,85 Meter groß und schwer vom Ball zu trennen. Gegen Ende eines Spiels lassen die Kräfte nach.'
    },
    momente:[
      ['2027-12-04','Der Ausgleich','Gegen Heidenheim trifft er in der 57. Minute auf Vorlage von Andu Kelati.','spiel.html?tag=2027-12-04']
    ]
  },
  'luca-unbehaun':{
    jahr:'2027',
    vorname:'Luca',nachname:'Unbehaun',rolle:'Torwart',reihe:'Tor',
    zeile:'Die Nummer eins im Tor, auch mit dem Ball am Fuß ein Gewinn.',
    zahl:[15,'Abwurf'],
    kopf:'Elf Schüsse, kein Tor',
    text:[
      'Luca Unbehaun ist 26, wurde bei Borussia Dortmund ausgebildet und spielt seit Juli 2026 für Hansa Rostock. In seiner ersten Saison stand er in 32 Ligaspielen im Tor, in dieser hat er bisher keine Minute verpasst. Sein Vertrag läuft bis 2030.',
      'Im ersten Spiel unter Elias brachte Dresden elf Schüsse auf sein Tor. Er hielt alle und wurde Spieler des Spiels. Auch beim 0:0 in Kaiserslautern vor der Winterpause blieb er ohne Gegentor.'
    ],
    staerken:['Abwurf','Strafraumbeherrschung','Kommunikation'],
    worte:{
      Technik:'Für einen Torwart spielt er gute Pässe. So kann Rostock den Angriff hinten beginnen.',
      Kopf:'Zielstrebig und mit gutem Blick dafür, was als Nächstes passiert.',
      Körper:'1,85 Meter groß, beweglich und sprungstark.',
      Torwart:'Er beherrscht den Strafraum und redet viel mit seiner Abwehr. Beim Fangen ist er weniger sicher.'
    },
    momente:[
      ['2027-12-18','Zu null in Kaiserslautern','Beim 0:0 ist er der beste Rostocker.','spiel.html?tag=2027-12-18'],
      ['2027-11-26','Elf Schüsse gehalten','Beim 2:0 in Dresden bleibt er ohne Gegentor und wird Spieler des Spiels.','spiel.html?tag=2027-11-26']
    ]
  },
  'benno-dietze':{
    jahr:'2027',
    vorname:'Benno',nachname:'Dietze',rolle:'Zentrales Mittelfeld',reihe:'Mittelfeld',
    zeile:'Seit 2009 im Verein, mit viel Übersicht und feinem Fuß.',
    zahl:[14,'Übersicht'],
    kopf:'Von klein auf bei Hansa',
    text:[
      'Benno Dietze ist 24 und seit 2009 bei Hansa Rostock, er kam als Kind in den Nachwuchs. Heute gehört er im Mittelfeld zur Stammelf. Sein Vertrag läuft bis 2031.',
      'Das erste Tor der Rostocker unter Elias gehört ihm: In Dresden traf er nach 18 Minuten volley zum 1:0. Es war sein erstes Ligator der Saison 2027/28.'
    ],
    staerken:['Übersicht','Flair','Ballannahme'],
    worte:{
      Technik:'Am Ball gehört er zu den Besten im Kader.',
      Kopf:'Er sieht Lücken früh und traut sich etwas zu. In Zweikämpfen hält er sich eher zurück.',
      Körper:'1,83 Meter groß, wendig und schnell im Antritt.'
    },
    momente:[
      ['2027-11-26','Das erste Tor unter Elias','In Dresden trifft er in der 18. Minute auf Vorlage von Jonas Dirkner.','spiel.html?tag=2027-11-26']
    ]
  },
  'tobias-raschl':{
    jahr:'2027',
    vorname:'Tobias',nachname:'Raschl',rolle:'Zentrales Mittelfeld',reihe:'Mittelfeld',
    zeile:'Kurz vor Transferschluss aus Dresden gekommen, mit feiner Technik und viel Ausdauer.',
    zahl:[15,'Technik'],
    kopf:'Der Letzte vor Transferschluss',
    text:[
      'Tobias Raschl kam am 1. Februar 2028 für 96.000 Euro von Dynamo Dresden. Er ist 27 und wurde bei Borussia Dortmund ausgebildet. In der 2. Bundesliga spielte er auch schon für Kaiserslautern und Preußen Münster. Sein Vertrag in Rostock läuft bis 2031.',
      'Elias kann ihn vor der Abwehr und auf beiden Plätzen davor einsetzen. In Dresden begann er in dieser Saison acht Ligaspiele, schoss ein Tor und bereitete eins vor.'
    ],
    staerken:['Ausdauer','Technik','Passen'],
    worte:{
      Technik:'Nur Dani Pérez ist im Mittelfeld technisch besser. Ecken, Freistöße und Elfmeter kann er alle treten.',
      Kopf:'Übersicht und Nervenstärke sind seine besten Seiten. Er spielt mit Ruhe und sucht den Mitspieler.',
      Körper:'Keiner im Kader hat mehr Ausdauer. Schnelligkeit und Kraft hat er weniger, im Zweikampf hilft ihm ein robuster Nebenmann.'
    },
    momente:[
      ['2028-02-01','Unterschrift kurz vor Schluss','Er wechselt vom Tabellensechzehnten zu Hansa.','spielberichte.html#presse-2028-02-01']
    ]
  },
  'julian-guttau':{
    jahr:'2027',
    vorname:'Julian',nachname:'Guttau',rolle:'Offensives Mittelfeld',reihe:'Mittelfeld',
    zeile:'Ein Linksfuß für die Schlussphase, stark bei Ecken und aus der Ferne.',
    zahl:[13,'Weitschüsse'],
    kopf:'Fünf Minuten in Dresden',
    text:[
      'Julian Guttau ist 28 und kam im Juli 2027 nach Rostock. Zuvor spielte er für Energie Cottbus, ausgebildet wurde er beim Halleschen FC. Sein Vertrag läuft bis 2029.',
      'Bisher kommt er von der Bank. In Dresden wurde er in der 88. Minute eingewechselt, fünf Minuten später traf er in Unterzahl zum 2:0. Es war sein erstes Tor für Hansa.'
    ],
    staerken:['Ecken','Weitschüsse','Antritt'],
    worte:{
      Technik:'Niemand im Kader schießt bessere Ecken, auch aus der Ferne ist er gefährlich.',
      Kopf:'Mit Übersicht und Ideen. Die Arbeit nach hinten liegt ihm weniger.',
      Körper:'Schnell auf den ersten Metern, in der Luft und im Zweikampf eher leicht.'
    },
    momente:[
      ['2027-11-26','Erstes Tor für Hansa','Fünf Minuten nach seiner Einwechslung trifft er in Dresden zum 2:0.','spiel.html?tag=2027-11-26']
    ]
  },
  'angel-chavez':{
    jahr:'2027',
    vorname:'Ángel',nachname:'Chávez',rolle:'Innenverteidiger',reihe:'Abwehr',
    zeile:'Neu in der Innenverteidigung, mit gutem Stellungsspiel und ruhigem Kopf.',
    zahl:[12,'Stellungsspiel'],
    akte:[['Im Kader seit','November 2027'],['Vertrag','bis 30. Juni 2029']],
    kopf:'Aus Mexiko nach Lohne',
    text:[
      'Ángel Chávez ist 22 und gehört seit November 2027 zum Kader. Ausgebildet wurde er beim mexikanischen Klub Necaxa, zuletzt stand er bei CD Tapatío unter Vertrag. In Lohne gilt sein Vertrag bis 2029.',
      'Er spielt in der Innenverteidigung. Auf seinen ersten Einsatz in der Regionalliga wartet er noch.'
    ],
    staerken:['Stellungsspiel','Deckung','Kopfball'],
    worte:{
      Technik:'Er deckt gut und ist in der Luft stark. Am Dribbling muss er noch arbeiten.',
      Kopf:'Er steht richtig, bleibt ruhig und hat für einen Verteidiger viel Übersicht.',
      Körper:'1,84 Meter groß. Antritt, Tempo und Ausdauer liegen unter dem Schnitt der Mannschaft.'
    },
    momente:[]
  },
  'jonah-wagner':{
    jahr:'2027',
    vorname:'Jonah',nachname:'Wagner',rolle:'Zentrales Mittelfeld',reihe:'Mittelfeld',
    zeile:'Neu im Zentrum, mit dem besten Blick für die Mitspieler im ganzen Kader.',
    zahl:[13,'Übersicht'],
    kopf:'Wer bleibt stehen?',
    text:[
      'Jonah Wagner kommt vom SV Westfalia Rhynern. Dort machte er in der vergangenen Saison 31 Spiele und drei Tore. Ausgebildet wurde er bei der Hammer SpVg und bei Borussia Dortmund.',
      'In Lohne kann er im Zentrum, auf der Sechs und weiter vorn spielen. Mit Dennis Lütke-Frie hat er am ersten Tag schon viel zu besprechen gehabt.'
    ],
    staerken:['Übersicht','Ballannahme','Einsatzfreude'],
    worte:{
      Technik:'Die Ballannahme ist stark. Beim Passspiel ist mehr drin, denn die Mitspieler sieht er ja.',
      Kopf:'Er sieht das Spiel, entscheidet gut und arbeitet viel. Hart geht er selten dazwischen.',
      Körper:'1,88 Meter, sprungstark und mit gutem Antritt.'
    },
    momente:[
      ['2027-07-01','Acht Neue','Sein Vertrag gilt. Lohne stellt die Zugänge für die Regionalliga vor.','spielberichte.html#presse-2027-07-01'],
      ['2027-07-02','Ein Platz in der Reihe','Wahrscheinlich geht es darum, wer hinten bleibt. Auf dem Foto sieht man nur die Hände.','notizen.html#notiz-2027-07-02']
    ]
  },
  'kai-westerhoff':{
    vorname:'Kai',nachname:'Westerhoff',rolle:'Linkes Mittelfeld',reihe:'Mittelfeld',
    zeile:'Seit 2010 im Verein. Beim ersten Spiel unter Elias schoss er die ersten beiden Tore.',
    zahl:[2010,'kam er in den Verein'],
    kopf:'Einer von hier',
    text:[
      'Kai Westerhoff ist in Lohne ausgebildet worden und seit 2010 im Verein. Als Elias im August 2026 sein erstes Pflichtspiel als Trainer hatte, traf Westerhoff in der 30. und in der 43. Minute und legte das dritte Tor auf. Es stand 3:0 in Lehndorf.',
      'In der Liga kamen sechs Tore und sieben Vorlagen dazu, vier Mal wurde er zum Spieler des Spiels gewählt. Sechs seiner sieben Vorlagen unter Elias landeten bei Jakob Völkerding. Im Januar verlängerte er bis 2029, dann ist er 35.'
    ],
    staerken:['Flair','Technik','Flanken'],
    worte:{
      Technik:'Feine Technik, gute Flanken und ein guter Abschluss. Damit ist er von links immer für beides gut, Tor oder Vorlage.',
      Kopf:'Er hat die meisten Ideen in der Mannschaft und arbeitet trotzdem nach hinten mit.',
      Körper:'Mit 33 ist er noch gut in Form und ausreichend schnell. Kraft ist wenig da.'
    },
    momente:[
      ['2026-08-15','Die ersten Tore unter Elias','Zweimal trifft er in Lehndorf selbst, einmal legt er auf. Note 9,6.','spiel.html?tag=2026-08-15'],
      ['2026-10-25','Führung gegen Egestorf','Kurz vor der Pause macht er das 1:0 und wird Spieler des Spiels.','spielberichte.html#presse-2026-10-25'],
      ['2027-01-27','Verlängert bis 2029','Der Spieler mit den meisten Vereinsjahren bleibt.','saison.html?saison=2026-27'],
      ['2027-05-09','Das 5:0 in Drochtersen','In der 89. Minute setzt er den Schlusspunkt.','spiel.html?tag=2027-05-09']
    ]
  },
  'leonard-bredol':{
    vorname:'Leonard',nachname:'Bredol',rolle:'Linkes Mittelfeld',reihe:'Mittelfeld',
    zeile:'Sechs Ligatore, alle bis Mitte November. Spielen kann er links fast überall.',
    zahl:[6,'Ligatore 2026/27'],
    kopf:'Ein heißer Herbst',
    text:[
      'Leonard Bredol kam 2021 nach Lohne und wurde beim SV Meppen ausgebildet. Gegen dessen zweite Mannschaft legte er im ersten Ligaheimspiel unter Elias das 1:0 auf und schoss das 3:1 selbst.',
      'Über das 5:2 redeten danach alle wegen Jakob Völkerding. Elias sah sich am nächsten Tag trotzdem zuerst an, wie Bredol sich bewegt hatte. Bis Mitte November hatte er sechs Ligatore, zwei davon in Hildesheim. Zwischen den Jahren verlängerte er bis 2029.'
    ],
    staerken:['Zielstrebigkeit','Beweglichkeit','Flanken'],
    worte:{
      Technik:'Er kann von allem etwas. Die Flanken stechen heraus, der Rest ist ordentlich und erlaubt es, ihn auf vielen Positionen einzusetzen.',
      Kopf:'Er will unbedingt, geht robust zu Werke und findet ohne Ball die richtigen Wege.',
      Körper:'Kein Feldspieler im Kader ist beweglicher. Tempo und Ausdauer passen dazu.'
    },
    momente:[
      ['2026-08-30','Tor und Vorlage gegen Meppen II','Elias schaut sich am Tag danach zuerst seine Laufwege an.','notizen.html#notiz-2026-09','August 2026'],
      ['2026-09-13','Zwei Tore in Hildesheim','Erst ein Strafstoß, zehn Minuten später noch eins aus dem Fünfmeterraum.','spiel.html?tag=2026-09-13'],
      ['2026-11-15','Das 1:0 am Fan-Tag','Völkerding legt auf, Bredol trifft. Elias’ Eltern sitzen auf der Tribüne.','notizen.html#notiz-2026-11-15']
    ]
  },
  'jakob-voelkerding':{
    vorname:'Jakob',nachname:'Völkerding',figur:'jakob-voelkerding-rostock',rolle:'Mittelstürmer',reihe:'Angriff',
    zeile:'29 Ligatore mit 19 Jahren, trotz zwei Monaten Pause. Für die dreißig fehlt ihm bis heute eins.',
    zahl:[29,'Ligatore 2026/27'],
    kopf:'Bis dreißig hat er mitgezählt',
    text:[
      'Als Elias im August 2026 nach Lohne kam, war Jakob Völkerding 18 und gerade sechs Wochen im Verein. Im ersten Spiel unter dem neuen Trainer traf er beim 3:0 in Lehndorf, im ersten Heimspiel zweimal in der ersten halben Stunde. Bis Ende September kamen so in vier Ligaspielen acht Tore zusammen.',
      'Zur Winterpause standen 24 Ligatore neben seinem Namen, die letzten drei aus Vorsfelde. Zwischen den Jahren verlängerte er bis 2029. Ende Februar riss im Training ein Muskelbündel im Bauch, und die Rechnung bis dreißig wurde schwierig. Er kam im April zurück, traf im Mai noch dreimal und landete bei 29.',
      'In der Mannschaft heißt er Völki.'
    ],
    staerken:['Zielstrebigkeit','Schnelligkeit','Abschluss'],
    worte:{
      Technik:'Im Abschluss gehört er zu den Besten im Kader, vor ihm liegen die Neuen Cannizzaro und Reis. Ballannahme und Technik liegen im Mittelfeld des Kaders, Zweikämpfe und Deckung überlässt er anderen. Beim Elfmeter steht eine 6, in der Liga hat er in dieser Saison trotzdem drei verwandelt.',
      Kopf:'An die 18 bei der Zielstrebigkeit kommt kein anderer Lohner Feldspieler vorbei. Er ahnt früh, wohin der Ball kommt, geht mutig in die Räume und probiert gern etwas aus. Bei Entscheidungen und Nervenstärke hat er mit 19 noch Luft.',
      'Körper':'Schnell, wendig und mit gutem Antritt. Für seine 1,74 Meter ist er kräftig, hohe Bälle sind trotzdem selten sein Weg zum Tor. Deshalb spielt Lohne flach auf ihn.'
    },
    momente:[
      ['2026-09-20','Die gehen auf mich','Beim Bäcker fragt ein älterer Herr Elias, ob Jakob heute wieder zwei macht. Er macht zwei.','notizen.html#notiz-2026-09-20'],
      ['2026-12-13','Dreimal in Vorsfelde','Tore in der 4., 6. und 71. Minute, Note 9,6. In der Liga bekam in dieser Saison kein Lohner eine bessere.','spiel.html?tag=2026-12-13'],
      ['2026-12-30','Unterschrift bis 2029','Der alte Vertrag lief nur bis zum Sommer. Zwischen Weihnachten und Neujahr verlängert er.','saison.html?saison=2026-27'],
      ['2027-02-27','Muskelbündelriss','Eine Drehung im Training, einen Tag vor Wilhelmshaven. Er soll sieben Wochen bis drei Monate fehlen.','spielberichte.html#presse-2027-02-27'],
      ['2027-04-25','Schuhe voll Wasser','Eine Minute vor Schluss kommt er gegen Hemmingen aufs Feld. Kurz darauf ist Lohne Meister.','notizen.html#notiz-2027-04-25'],
      ['2027-05-09','Zurück in der Startelf','Zwei Tore und eine Vorlage beim 5:0 in Drochtersen, alles vor der Pause.','spiel.html?tag=2027-05-09'],
      ['2027-05-30','Dreimal nach vorn','Spieler der Fans, Talent der Saison, Tor der Saison. Beim dritten Aufruf wartet er erst mal ab.','notizen.html#notiz-2027-05-preisverleihung','Mai 2027']
    ],
    zitat:{text:['„Fehlt dir noch was, Völki?“','„Ein Tor.“'],quelle:'Elias’ Notiz von der Preisverleihung',link:'notizen.html#notiz-2027-05-preisverleihung'},
    saisons:{'2027':{
      kopf:'Die Frage beim Bäcker',
      text:['Am Morgen des letzten Tests will ein Junge im Lohne-Trikot von Elias wissen, ob Jakob auch in der Regionalliga noch die Tore schießt. Jakob hat das bestimmt vor, sagt Elias. Eine Woche später steht es in Oldenburg nach elf Minuten 1:0, und Jakob hat getroffen.'],
      momente:[['2027-07-10','Beim Bäcker','Ein Junge fragt nach Jakobs Toren. Versprechen will Elias ihm nichts.','notizen.html#notiz-2027-07-10'],['2028-01-01','Wieder unter Elias','Für 83.000 Euro wechselt er nach Rostock, Vertrag bis 2030.','spielberichte.html#presse-2028-01-01'],['2028-01-05','Erst mal eine Null','Am ersten Abend in Rostock sitzt er mit Elias beim Italiener und fängt neu an zu zählen.','notizen.html#notiz-2028-01-05'],['2028-01-15','Zwei in Duisburg','In der 55. Minute kommt er zu seinem ersten Pflichtspiel für Hansa. Danach trifft er zweimal.','spiel.html?tag=2028-01-15'],['2028-01-18','Zwei Minuten','In Magdeburg kommt er zur Pause. In der 47. Minute steht es 1:0, das Tor ist von ihm.','spiel.html?tag=2028-01-18'],['2028-01-22','Zum ersten Mal im Ostseestadion','Gegen Köln kommt er zur Pause. Es bleibt beim 0:0.','spiel.html?tag=2028-01-22']]
    }}
  },
  'simone-cannizzaro':{
    jahr:'2027',
    vorname:'Simone',nachname:'Cannizzaro',rolle:'Mittelstürmer',reihe:'Angriff',
    zeile:'Achtzehn Jahre alt, aus Leverkusen, mit dem besten Abschluss im Kader.',
    zahl:[18,'Jahre alt'],
    kopf:'Auf der Fensterbank',
    text:[
      'Simone Cannizzaro kommt von Bayer 04 Leverkusen und trainierte schon seit Ende März in Lohne mit. Seit dem 1. Juli gehört er dazu, als einziger der acht Neuen mit einem Amateurvertrag.',
      'Präsident Michael Lehmann legte die Verträge auf seinem Tisch nebeneinander. Sie passten nicht ganz drauf, und Simones Vertrag kam auf die Fensterbank.'
    ],
    staerken:['Abschluss','Antizipation','Antritt'],
    worte:{
      Technik:'Vor dem Tor ist er stärker als jeder andere im Kader, auch als Völkerding. Technik und Kopfball sind schon gut.',
      Kopf:'Er ahnt, wohin der Ball fällt, und bewegt sich klug. Mut und Konzentration sind noch sehr niedrig.',
      Körper:'Schnell auf den ersten Metern. Kräftiger muss er noch werden, an Ausdauer hat er seit dem Frühjahr gewonnen.'
    },
    momente:[
      ['2027-04-14','Er kommt im Sommer','Nach dem Probetraining steht fest, dass er zum 1. Juli wechselt.','saison.html?saison=2026-27'],
      ['2027-07-01','Acht Neue','Sein Vertrag gilt. Lohne stellt die Zugänge für die Regionalliga vor.','spielberichte.html#presse-2027-07-01'],
      ['2027-07-02','Auf der Fensterbank','Acht Verträge passen nicht auf einen Tisch. Seiner liegt am Fenster.','notizen.html#notiz-2027-07-02']
    ]
  },
  'lucas-reis':{
    vorname:'Lucas',nachname:'Reis',rolle:'Flügel und Sturm',reihe:'Angriff',
    zeile:'Er wollte nur mit einem zweiten Brasilianer kommen. Seit Januar hat er vier Ligatore vorbereitet.',
    zahl:[4,'Ligavorlagen seit Januar'],
    kopf:'„Unser erstes, Elias“',
    text:[
      'Lucas Reis stellte eine Bedingung, bevor er nach Lohne kam: Ein weiterer Brasilianer sollte mitkommen. Den fand Elias in Pedro Fonseca, und Reis unterschrieb am 4. Januar bis 2029. Vorher spielte er in Portugal bei CD Santa Clara.',
      'Als Völkerding ausfiel, begann er gegen Wilhelmshaven im Sturm. Besser klappte es im Zusammenspiel mit Ilias Splinter. Zweimal legte Reis ihm auf, in Spelle und in Egestorf, zweimal traf Splinter.',
      'In Egestorf schoss er in der sechsten Minute der Nachspielzeit auch sein erstes Tor für Lohne. Auf der Rückfahrt wollte er auf Elias’ Laptop trotzdem lieber das andere noch einmal sehen, das mit Splinter.'
    ],
    staerken:['Elfmeter','Abschluss','Technik'],
    worte:{
      Technik:'Im Angriff kann er fast alles gut: dribbeln, flanken, abschließen. Vom Elfmeterpunkt ist nur Pedro Fonseca so sicher.',
      Kopf:'Er sieht seine Mitspieler und hat Ideen. Gegnerische Pässe ahnt er selten voraus.',
      Körper:'In keinem Punkt auffällig, in fast allen gut. In der Luft ist er schwächer.'
    },
    momente:[
      ['2027-01-28','Und die wissen, wo Lohne liegt?','Ein Telefonat vom Küchentisch in Rotterdam bringt ihn nach Lohne.','wintertelefonate.html'],
      ['2027-02-21','Vorlage in Spelle','Splinter trifft im Schnee, Reis hat vorbereitet.','spiel.html?tag=2027-02-21'],
      ['2027-04-11','Sein erstes Tor','96. Minute, Vorlage Thorsten Tönnies.','spiel.html?tag=2027-04-11'],
      ['2027-04-14','Drei Anrufe im Winter','Was die Winterzugänge verändert haben.','wintertransfers.html']
    ],
    zitat:{text:['„Das war doch dein erstes.“','„Unser erstes, Elias.“'],quelle:'Elias’ Notiz von der Rückfahrt aus Egestorf',link:'notizen.html#notiz-2027-04-11'}
  },
  'pedro-fonseca':{
    vorname:'Pedro',nachname:'Fonseca',rolle:'Flügelstürmer',reihe:'Angriff',
    zeile:'Kam bei seinem Ligadebüt von der Bank und schoss innerhalb von zwei Minuten beide Siegtore.',
    zahl:[8,'Torbeteiligungen in zehn Spielen'],
    kopf:'Wie oft spiele ich, wenn alle fit sind?',
    text:[
      'Pedro Fonseca stand schon in Elias’ Heft, als Lucas Reis einen zweiten Brasilianer zur Bedingung machte. Seit dem 9. Januar gehört er zur Mannschaft. Gegen Bersenbrück kam er nach einer Stunde für Völkerding und schoss in der 80. und 82. Minute beide Tore zum 3:1.',
      'In zehn Ligaspielen sammelte er drei Tore und fünf Vorlagen. Er legte für Luke Bodnar, Nicolas Fenski, Thorsten Tönnies und zweimal für Ilias Splinter auf. In Drochtersen verletzte er sich im Mai früh.',
      'Mit dreißig ist er der Erfahrene unter den Angreifern. Bis Anfang Juli plante Elias rechts außen fest mit ihm. Seit dem 9. Juli gibt es dort mit Oğuzcan Büyükarslan einen zweiten Mann.'
    ],
    staerken:['Elfmeter','Führungsqualitäten','Dribbling'],
    worte:{
      Technik:'Er schlägt die besten Ecken und Freistöße im Kader und ist vom Elfmeterpunkt sicher.',
      Kopf:'Er führt, bleibt ruhig und sieht den freien Mann.',
      Körper:'Gut in Form und ordentlich schnell. Kopfbälle sind mit 1,73 Metern selten sein Spiel.'
    },
    momente:[
      ['2027-01-31','Zwei Tore beim Debüt','Er kommt für Völkerding und dreht das Spiel gegen Bersenbrück.','spiel.html?tag=2027-01-31'],
      ['2027-03-14','Elfmeter in Verden','Kurz vor der Pause bringt er Lohne in Führung.','spiel.html?tag=2027-03-14'],
      ['2027-04-11','Zwei Vorlagen in Egestorf','Erst trifft Fenski, dann Tönnies.','spiel.html?tag=2027-04-11'],
      ['2027-07-02','Erst mal weiter rechts','Elias sagt Nele, was er macht, wenn Oğuzcan Büyükarslan absagt.','notizen.html#notiz-2027-07-02']
    ]
  },
  'julian-klich':{
    vorname:'Julian',nachname:'Klich',rolle:'Flügelstürmer',reihe:'Angriff',
    zeile:'Achtzehn Jahre, meistens Joker. Beide Ligatore schoss er nach einer Einwechslung.',
    zahl:[5,'Torbeteiligungen in der Liga'],
    kopf:'Von der Bank',
    text:[
      'Julian Klich ist seit 2025 im Verein. Eine Woche nach dem ersten Spiel unter Elias wurde er achtzehn. In zwanzig Ligaspielen stand er dreimal in der ersten Elf. In rund 720 Minuten kamen trotzdem zwei Tore und drei Vorlagen zusammen.',
      'Gegen Meppen II und gegen Spelle traf er als Einwechselspieler, in Wilhelmshaven und gegen Verden legte er auf. Den Sommer eröffnete er mit einem Tor im Test gegen Brakel.'
    ],
    staerken:['Ballannahme','Antritt','Zielstrebigkeit'],
    worte:{
      Technik:'Der erste Kontakt sitzt. Abschluss, Flanken und Passspiel brauchen noch viel Training.',
      Kopf:'Er will vorankommen und entscheidet für sein Alter gut. Seit dem vergangenen Sommer ist er in vielen Punkten einen Schritt weiter.',
      Körper:'Schnell und mit 1,85 Metern groß für einen Flügelspieler. Kraft fehlt ihm noch.'
    },
    momente:[
      ['2026-08-30','Das erste Tor','Gegen Meppen II kommt er herein und trifft.','spiel.html?tag=2026-08-30'],
      ['2026-09-20','Joker gegen Spelle','Eine knappe Viertelstunde nach seiner Einwechslung trifft er auf Vorlage von Nico Thoben.','spiel.html?tag=2026-09-20'],
      ['2026-09-27','Vorlage in Wilhelmshaven','Er kommt ins Spiel und bereitet Völkerdings zweites Tor vor.','spiel.html?tag=2026-09-27']
    ]
  },
  'mikail-baytar':{
    jahr:'2027',
    vorname:'Mikail',nachname:'Baytar',rolle:'Linksaußen',reihe:'Angriff',
    zeile:'1,94 Meter auf dem Flügel, mit den besten Flanken im Kader.',
    zahl:[194,'Zentimeter'],
    kopf:'Nele stieg auf die Bank',
    text:[
      'Mikail Baytar kommt vom SC Herford, wo er in der vergangenen Saison 29 Spiele machte. Ausgebildet wurde er bei Arminia Bielefeld. In Lohne soll er links vorne spielen, er kann auch weiter hinten auf der linken Seite aushelfen.',
      'Er ist der größte Feldspieler im Kader. Für sein Porträt musste Nele auf die Bank steigen.'
    ],
    staerken:['Flanken','Passen','Sprunghöhe'],
    worte:{
      Technik:'Seine Flanken sind die besten im Kader, und auch das Passspiel ist stark. Dribblings braucht er dafür selten.',
      Kopf:'Er geht robust in die Zweikämpfe, will viel und kann führen.',
      Körper:'Groß, sprungstark und trotzdem beweglich.'
    },
    momente:[
      ['2027-07-01','Acht Neue','Sein Vertrag gilt. Lohne stellt die Zugänge für die Regionalliga vor.','spielberichte.html#presse-2027-07-01'],
      ['2027-07-02','Das Porträt','„Bei Mikail musste ich auf die Bank steigen“, erzählt Nele am Abend.','notizen.html#notiz-2027-07-02']
    ],
    zitat:{text:['„Bei Mikail musste ich auf die Bank steigen.“'],quelle:'Nele über die Fotos der Neuen',link:'notizen.html#notiz-2027-07-02'}
  },
  'oguzcan-bueyuekarslan':{
    jahr:'2027',
    vorname:'Oğuzcan',nachname:'Büyükarslan',rolle:'Rechtsaußen',reihe:'Angriff',
    zeile:'Der Linksfuß für die rechte Seite. Drei andere Vereine bekamen eine Absage.',
    zahl:[14,'Beweglichkeit'],
    kopf:'Er hat überlegt',
    text:[
      'Oğuzcan Büyükarslan ist 23, Linksfuß und spielt rechts, zuletzt für Velbert 02. So einen Spieler hatte sich Elias im Juni auf den Zettel geschrieben. Am 3. Juli stand er im Test gegen Havelse als Probespieler in der Startelf und spielte eine Halbzeit.',
      'Mit dem Berater war sich Lohne Anfang Juli schon einig, Oğuzcan überlegte noch. Am 9. Juli unterschrieb er bis 2030. Dem FC Flénu, Racing Luxemburg und Mandel United sagte er ab. Eine Ablöse kostet er nicht.'
    ],
    staerken:['Teamwork','Beweglichkeit','Einsatzfreude'],
    worte:{
      Technik:'Flanken und Dribblings gehören zu den besseren im Kader, auch vom Elfmeterpunkt ist er brauchbar. Vor dem Tor fehlt noch etwas.',
      Kopf:'Er arbeitet viel für die Mannschaft und ahnt früh, wohin der Ball geht. Die Konzentration lässt manchmal nach.',
      Körper:'Sehr wendig und ordentlich schnell. Für neunzig Minuten braucht er noch Ausdauer.'
    },
    momente:[
      ['2027-07-02','Der neunte','Elias erzählt dem Präsidenten von ihm. Oğuzcan überlegt noch.','notizen.html#notiz-2027-07-02'],
      ['2027-07-09','Vertrag bis 2030','Er sagt drei Vereinen ab und unterschreibt in Lohne.','spielberichte.html#presse-2027-07-09']
    ]
  },
  'baek-seung-heon':{
    jahr:'2027',
    vorname:'Seung-Heon',nachname:'Baek',rolle:'Linksaußen',reihe:'Angriff',
    zeile:'Läuft klüger in die Räume als jeder andere im Kader. Im ersten Test legte er gleich ein Tor auf.',
    zahl:[14,'Ohne Ball'],
    kopf:'Sein Name auf dem Rücken',
    text:[
      'Baek Seung-Heon ist 22 und auf der linken Seite zu Hause. Noch bevor sein Vertrag am 1. Juli begann, bereitete er beim 4:0 im Test gegen Brakel ein Tor von Pedro Fonseca vor. Er hat bis 2029 unterschrieben.',
      'Baek ist sein Familienname, in der Mannschaft ist er Seung-Heon. Auf einem Foto vom ersten Tag hält Andrew Johnson ihm das Trikot hin, damit er seinen Namen auf dem Rücken lesen kann.'
    ],
    staerken:['Ohne Ball','Führungsqualitäten','Beweglichkeit'],
    worte:{
      Technik:'Er dribbelt und passt gut und schießt auch aus der Ferne ordentlich.',
      Kopf:'Seine Laufwege sind die besten im Kader. Er bleibt konzentriert und hat Mut, der eigene Ehrgeiz ist auffallend klein.',
      Körper:'Wendig und schnell auf den ersten Metern. Kopfbälle sind mit 1,72 Metern kein Thema.'
    },
    momente:[
      ['2027-06-27','Vorlage gegen Brakel','Im ersten Test des Sommers legt er ein Tor auf.','spiel.html?tag=2027-06-27'],
      ['2027-07-01','Acht Neue','Sein Vertrag gilt. Lohne stellt die Zugänge für die Regionalliga vor.','spielberichte.html#presse-2027-07-01'],
      ['2027-07-02','Ein Platz in der Reihe','Andrew hält ihm das Trikot hin, und Nele fotografiert weiter.','notizen.html#notiz-2027-07-02']
    ]
  },
  'boran-firat-coskun':{
    jahr:'2027',
    vorname:'Boran-Firat',nachname:'Coskun',rolle:'Rechtsaußen',reihe:'Angriff',
    zeile:'Neun Tore für Werders Dritte. In Lohne soll er rechts außen für Ideen sorgen.',
    zahl:[9,'Tore für Werder Bremen III'],
    kopf:'Vor dem Heizungsraum',
    text:[
      'Boran-Firat Coskun ist 19 und wechselt von Werder Bremen nach Lohne. In der vergangenen Saison machte er 28 Spiele und neun Tore für die dritte Mannschaft und zwei Spiele mit einem Tor für die zweite.',
      'An seinem ersten Tag stand er mit seiner Tasche vor dem Heizungsraum. Christian Düker nahm ihn mit und zeigte ihm alles.'
    ],
    staerken:['Flair','Beweglichkeit','Ballannahme'],
    worte:{
      Technik:'Er nimmt den Ball gut mit, passt und flankt sauber. Beim Abschluss ist noch Luft.',
      Kopf:'Er hat Ideen und entscheidet gut, wann er sie ausspielt. Konzentration und Arbeit nach hinten sind die Baustellen.',
      Körper:'Fit, schnell und wendig. In Zweikämpfen fehlt ihm noch Kraft.'
    },
    momente:[
      ['2027-07-01','Acht Neue','Sein Vertrag gilt. Lohne stellt die Zugänge für die Regionalliga vor.','spielberichte.html#presse-2027-07-01'],
      ['2027-07-02','Der erste Tag','Er steht mit seiner Tasche vor dem Heizungsraum, bis Christian Düker ihn mitnimmt.','notizen.html#notiz-2027-07-02']
    ]
  },
  'thorsten-toennies':{
    vorname:'Thorsten',nachname:'Tönnies',rolle:'Mittelfeld, Kapitän',reihe:'Abgänge',
    zeile:'Kapitän, bester Vorbereiter und für ein paar Minuten auch Torwart. Nach 443 Ligaspielen hörte er als Meister auf.',
    zahl:[443,'Ligaspiele in seiner Karriere'],
    kopf:'Die Handschuhe hängen daneben',
    akte:[['Im Verein','2021 bis 2027'],['Karriereende','29. Juni 2027']],
    text:[
      'Thorsten Tönnies kehrte 2021 nach Lohne zurück, nach Jahren in Rehden, Oldenburg und Jeddeloh. Alle vier Titel seiner Laufbahn holte er mit Blau-Weiß. In der letzten Saison war er als einziger Lohner in allen 30 Ligaspielen dabei und bereitete in Liga und Pokal neun Tore vor.',
      'Am 7. Februar kam er in Meppen zur Pause und schoss in der 79. Minute das 2:0. Sechs Minuten später brach sich Marko Dedović das Handgelenk. Gewechselt war schon fünfmal, also ging der Kapitän ins Tor. Er bekam keins.',
      'Als Elias im Juni seinen Nachfolger beschreiben wollte, sah er sich dieses Spiel noch einmal an. Vor der zweiten Halbzeit redet Tönnies an der Linie mit einem der Jungen. Elias rief ihn an, weil er wissen wollte, worum es ging. Der Junge hatte wissen wollen, wo er mit seiner Freundin essen gehen kann.'
    ],
    staerken:['Flanken','Passen','Teamwork'],
    worte:{
      Technik:'Die besten Flanken seiner Mannschaft, dazu genaue Pässe und sogar gute lange Einwürfe.',
      Kopf:'Er führte, blieb konzentriert und arbeitete für die anderen. Zuletzt war im Kader keiner stärker im Teamwork.',
      Körper:'Hier merkte man die 36 Jahre. Seit dem Sommer davor hatte er an Tempo und Ausdauer verloren.'
    },
    momente:[
      ['2026-08-30','Zwei Vorlagen gegen Meppen II','Beste Note seiner letzten Saison.','spiel.html?tag=2026-08-30'],
      ['2027-02-07','Tor und Tor','Erst trifft er, dann steht er drin.','spiel.html?tag=2027-02-07'],
      ['2027-04-11','Noch ein Treffer in Egestorf','Eingewechselt, 70. Minute, 3:1. Das 4:2 von Reis bereitet er auch noch vor.','spiel.html?tag=2027-04-11'],
      ['2027-06-17','Die rechte Seite','Elias sucht einen Nachfolger und findet eine Szene ohne Ball.','notizen.html#notiz-2027-06-17'],
      ['2027-06-29','Der Abschied','443 Spiele, 83 Tore, vier Titel und ein langes Gespräch.','toennies-abschied.html']
    ],
    zitat:{text:['„Ich bin halt der Älteste, also habe ich mir die Handschuhe geschnappt.“'],quelle:'Tönnies im Abschiedsinterview',link:'toennies-abschied.html'}
  },
  'louis-thoele':{
    vorname:'Louis',nachname:'Thöle',rolle:'Linksverteidiger',reihe:'Abgänge',
    zeile:'Ein Jahr in Lohne, zweiundzwanzig Ligaspiele und eine Meisterschaft.',
    zahl:[22,'Ligaspiele 2026/27'],
    kopf:'Im Wechsel mit Bodnar',
    akte:[['Im Verein','2026 bis 2027'],['Heute','Blau-Weiß Bornreihe']],
    text:[
      'Louis Thöle kam im Sommer 2026, ausgebildet wurde er beim SV Meppen. Links hinten teilte er sich die Arbeit mit Luke Bodnar. Oft ging der eine zur Pause raus und der andere rein, besonders wenn schon eine Gelbe Karte im Spiel war.',
      'Sein bestes Spiel machte er im September in Wilhelmshaven. Zum 1. Juli 2027 wechselte der Zwanzigjährige zu Blau-Weiß Bornreihe.'
    ],
    staerken:['Sprunghöhe','Zielstrebigkeit','Aggressivität'],
    worte:{
      Technik:'Gute Ballannahme, gutes Tackling und ordentliche Flanken. Nach vorn war er selten gefährlich.',
      Kopf:'Ehrgeizig und robust, und in seinen Entscheidungen wurde er über die Saison besser.',
      Körper:'Mit 1,89 Metern sprang er höher als alle anderen Feldspieler.'
    },
    momente:[
      ['2026-08-30','Vorlage gegen Meppen II','Gegen den Verein, der ihn ausgebildet hat, bereitet er ein Tor vor.','spiel.html?tag=2026-08-30'],
      ['2026-09-27','Sein bestes Spiel','In Wilhelmshaven bekommt er eine 7,9.','spiel.html?tag=2026-09-27'],
      ['2027-07-01','Wechsel nach Bornreihe','Nach einem Jahr geht es für ihn weiter.','spielberichte.html#presse-2027-07-01']
    ]
  },
  'samuel-dos-santos':{
    vorname:'Samuel',nachname:'dos Santos',rolle:'Linksaußen',reihe:'Abgänge',
    zeile:'Ein halbes Jahr ausgeliehen vom SC Verl. Drei Ligaspiele, drei Einwechslungen.',
    zahl:[54,'Ligaminuten'],
    kopf:'Geliehen bis Juni',
    akte:[['In Lohne','Januar bis Juni 2027'],['Heute','SC Verl']],
    text:[
      'Samuel dos Santos kam am 1. Januar 2027 vom SC Verl, damit Elias in der Rückrunde links vorne und im Sturm mehr Auswahl hat. Er war achtzehn, als er ankam.',
      'In der Liga wurde er dreimal eingewechselt, unter anderem beim Sieg gegen Hildesheim und im Schnee von Spelle. Ende Juni lief die Leihe aus, und er ging zurück nach Verl.'
    ],
    staerken:['Zielstrebigkeit','Schnelligkeit','Ohne Ball'],
    worte:{
      Technik:'Am Ball war noch alles im Werden, nichts fiel stark ab.',
      Kopf:'Er wollte viel, arbeitete mit und fand ohne Ball gute Wege.',
      Körper:'Schnell und beweglich, seine größte Stärke auf dem Platz.'
    },
    momente:[
      ['2027-01-01','Leihe vom SC Verl','Er kommt, Leo Wobbe geht.','saison.html?saison=2026-27'],
      ['2027-02-14','Eingewechselt gegen Hildesheim','Lohne gewinnt gegen den Zweiten.','spiel.html?tag=2027-02-14'],
      ['2027-02-21','Schnee in Spelle','Auch beim 1:0 ist er dabei.','spiel.html?tag=2027-02-21']
    ]
  },
  'leo-wobbe':{
    vorname:'Leo',nachname:'Wobbe',rolle:'Mittelstürmer',reihe:'Abgänge',
    zeile:'Ein halbes Jahr Mittelstürmer hinter Jakob Völkerding, seit Januar in Erndtebrück.',
    zahl:[6,'Ligaspiele 2026/27'],
    kopf:'Hinter Völkerding',
    akte:[['In Lohne bis','31. Dezember 2026'],['Danach','TuS Erndtebrück']],
    text:[
      'Leo Wobbe wurde beim VfL Osnabrück ausgebildet. In der Hinrunde kam er für Lohne in sechs Ligaspielen zum Einsatz und traf einmal, noch bevor Elias übernahm. Unter dem neuen Trainer wurde er zweimal eingewechselt, gegen Verden und in Vorsfelde.',
      'Zum 1. Januar 2027 wechselte er mit achtzehn zum TuS Erndtebrück.'
    ],
    staerken:['Abschluss','Dribbling','Ohne Ball'],
    worte:{
      Technik:'Im Abschluss und im Dribbling war er im damaligen Kader ganz vorn. Mit dem Rest seines Spiels stand er noch am Anfang.',
      Kopf:'Er lief klug in die Räume und wollte Tore. Mut und Konzentration fehlten noch.',
      Körper:'Auf den ersten Metern stark, über neunzig Minuten noch ohne Ausdauer.'
    },
    momente:[
      ['2026-12-13','Zum letzten Mal für Lohne','In Vorsfelde kommt er für den dreifachen Torschützen Völkerding.','spiel.html?tag=2026-12-13'],
      ['2027-01-01','Wechsel nach Erndtebrück','Dos Santos kommt, Wobbe geht.','saison.html?saison=2026-27']
    ]
  }
};
/* Name aus dem Spielstand → Adresse des Dossiers, sonst nichts */
window.FM_DOSSIER=name=>{
  const k=String(name).toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]+/g,'-');
  return window.FM_SPIELER_TEXTE[k]?`dossier.html?name=${k}`:'';
};
