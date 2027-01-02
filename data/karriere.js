/* Alles, was sich im Lauf der Karriere ändert. Aufbau der Einträge: README.md */
window.FM_KARRIERE={
  stand:'Sommer 2026',
  trainer:'Elias van der Meer',

  /* Trainerprofil, abgelesen im Spiel. Bei neuen Werten "stand" mitziehen. */
  profil:{
    stand:'Lizenz und Ansehen aus der Lehrgangsmeldung vom 1. März 2028. Übrige Angaben aus dem Trainereditor vor dem Spielstart.',
    angaben:{Geburtsdatum:'04.05.2002',Trainerlizenz:'Internationale B-Lizenz',Nationen:'Niederlande und Brasilien',Geburtsort:'Rotterdam',Lieblingsverein:'Sparta Rotterdam',Ansehen:'National',Sprachen:'Niederländisch, Portugiesisch und Englisch'},
    attribute:{
      Coaching:{Offensive:'Ungeeignet',Defensive:'Ungeeignet',Fitness:'Ungeeignet','Torhüter':'Ungeeignet',Taktik:'Ungeeignet',Techniken:'Ungeeignet',Ballbesitz:'Ungeeignet',Standardsituationen:'Ungeeignet',Nachwuchsarbeit:'Mäßig'},
      Mental:{'Anpassungsfähigkeit':'Mäßig','Autorität':'Ungeeignet',Zielstrebigkeit:'Ungeeignet','Führungsqualitäten':'Mäßig','Motivationsfähigkeit':'Mäßig'}
    },
    tendenzen:['Spielt offensiven Fußball','Entwickelt Nachwuchsspieler','Holt das Optimum aus Standardsituationen heraus','Geborener Führungsspieler','Allseits bekannter Erfolgstyp']
  },

  // Startseite im Sommer: Countdown, Zu- und Abgänge (assets/start.js). Gilt nur für die genannte Saison.
  sommer:{
    saison:'2027/28',ab:'01.06.2027',startort:'Oldenburg',
    text:'Acht sind seit dem 1. Juli da, sieben davon mit Vertrag bis 2029 und Simone Cannizzaro als Amateur. Am 9. Juli kam Oğuzcan Büyükarslan dazu, er hat bis 2030 unterschrieben.',
    zugaenge:[
      {name:'Andrew Johnson'},
      {name:'Drew Baiera',hinweis:'zuletzt Louisville City'},
      {name:'Dennis Lütke-Frie'},
      {name:'Jonah Wagner',hinweis:'vom SV Westfalia Rhynern'},
      {name:'Mikail Baytar',hinweis:'vom SC Herford'},
      {name:'Baek Seung-Heon'},
      {name:'Boran-Firat Coskun',hinweis:'von Werder Bremen'},
      {name:'Simone Cannizzaro',hinweis:'von Bayer 04 Leverkusen'},
      {name:'Oğuzcan Büyükarslan',hinweis:'zuletzt Velbert 02'}
    ],
    abgaenge:[
      {name:'Thorsten Tönnies',hinweis:'Karriereende nach 443 Ligaspielen'},
      {name:'Louis Thöle',hinweis:'zu Blau-Weiß Bornreihe'},
      {name:'Samuel dos Santos',hinweis:'Leihe vom SC Verl beendet'}
    ]
  },
  /* Spieler im Probetraining stehen im Spielstand im Kader und werden hier aus der Kaderanzeige herausgefiltert. Wer fest unterschreibt, muss aus der Liste. */
  probetraining:['Serhat Yüksel','Ignacio Cuffaro','Illia Vdovychenko','Serkan Temin','David Siebert','Ayukayoh Mengot','David Pabón','Johannes Kerlen','Diego Hübner','Mathéo Parmentier','Jelco Schamp','Anas Boukara','Julien-Noah Kracht','Liridon Krasniq','Pascal Moll','Maximilian Seemüller'],

  /* Eine Zeile je Verein. Ohne "bis" läuft die Station, dann gelten ihre Farben auf der ganzen Seite. */
  stationen:[
    /* Land, Liga, Zeitraum und Bilanz liefert der Monitor. Blau und Weiß nach dem Vereinsnamen, die Töne sind für diese Seite gewählt. */
    {verein:'TuS Blau-Weiß Lohne',vertrag:{ab:'2027-01-03',ende:'2028-06-30',woche:675,waehrung:'EUR',aufstieg:15,abstieg:35,vorher:{ende:'2027-06-30',woche:650}},
     farben:{haupt:'#1f55a5',dunkel:'#174485',tief:'#0c2650',hell:'#4a86d0',licht:'#b5d0f0'},
     /* Seiten, die zu dieser Zeit gehören. Sie behalten nach dem Abschied die Lohner Farben. */
     archiv:{name:'Lohner Archiv',seite:'lohne.html',ort:'lohne',seiten:['wohnung.html','rueckblick-2026-27.html','wintertelefonate.html','wintertransfers.html','toennies-abschied.html']}},
    /* Vertrag aus dem Angebot vom 25. November 2027. Blau, Weiß und Rot, die Töne sind für diese Seite gewählt. */
    {verein:'FC Hansa Rostock',vertrag:{ab:'2027-11-25',ende:'2029-06-30',woche:5000,waehrung:'EUR',aufstieg:15,abstieg:35},
     farben:{haupt:'#0b5aa6',dunkel:'#08427c',tief:'#05203f',hell:'#2f8fd8',licht:'#a9d6f7'}}
  ],

  /* Die fünf Vertragsangebote aus dem Spielstand vom 11. August 2026, in der Reihenfolge ihres Vertragsbeginns. */
  bewerbungen:[
    {datum:'November 2027',verein:'FC Hansa Rostock',land:'Deutschland',liga:'2. Bundesliga',ergebnis:'Vorstellungsgespräch, Angebot, angenommen'},
    {datum:'November 2027',verein:'GKS Tychy',land:'Polen',liga:'',ergebnis:'Einladung zum Vorstellungsgespräch'},
    {datum:'November 2027',verein:'TSV Hartberg',land:'Österreich',liga:'',ergebnis:'Einladung zum Vorstellungsgespräch'},
    {datum:'November 2027',verein:'SSV Ulm 1846',land:'Deutschland',liga:'Regionalliga Südwest',ergebnis:'Vorstellungsgespräch, Absage'},
    {datum:'August 2026',verein:'Lüneburger SK Hansa',land:'Deutschland',liga:'Niedersachsenliga',ergebnis:'Angebot, nicht angenommen'},
    {datum:'August 2026',verein:'TuS Blau-Weiß Lohne',land:'Deutschland',liga:'Niedersachsenliga',ergebnis:'Angebot, angenommen'},
    {datum:'August 2026',verein:'Club Deportes Copiapó',land:'Chile',liga:'First Division B',ergebnis:'Angebot, nicht angenommen'},
    {datum:'August 2026',verein:'Sant\'Elena Quartu',land:'Italien',liga:'Promozione Sardegna Grp. A',ergebnis:'Angebot, nicht angenommen'},
    {datum:'August 2026',verein:'Crosshaven',land:'Irland',liga:'Munster Senior League First Division',ergebnis:'Angebot, nicht angenommen'}
  ],

  titel:[
    /* imSpiel: So heißt derselbe Titel im Spielstand, damit er nur einmal zählt */
    {saison:'2026/27',name:'Meister der Oberliga Niedersachsen',imSpiel:'Niedersachsenliga',verein:'TuS Blau-Weiß Lohne'}
  ],

  lizenzen:[
    {name:'Nationale C-Lizenz',erworben:'vor dem Spielstart',hinweis:'Den Lehrgang zur nationalen B-Lizenz hat Lohnes Vorstand am 1. September 2026 genehmigt.'},
    {name:'Nationale B-Lizenz',erworben:'1. Januar 2027',hinweis:'Den Lehrgang zur nationalen A-Lizenz hat Elias am 2. Januar 2027 mit Zustimmung des Vorstands begonnen.'},
    {name:'Nationale A-Lizenz',erworben:'1. Mai 2027',hinweis:'Anfang Mai 2027 begann Elias mit Zustimmung des Vorstands den Lehrgang zur internationalen C-Lizenz.'},
    {name:'Internationale C-Lizenz',erworben:'29. August 2027',hinweis:'Kurz darauf hat Lohnes Vorstand den Lehrgang zur internationalen B-Lizenz genehmigt. In Rostock hat Elias weiter dafür gelernt.'},
    {name:'Internationale B-Lizenz',erworben:'1. März 2028',hinweis:'Noch am selben Tag hat Hansas Vorstand den Lehrgang zur internationalen A-Lizenz genehmigt.'}
  ],

  // Trophäenschrank (trophaeen.html). fach = Bild in assets/bilder/vitrine, gerechnet mit buehne/vitrine.py. Die leeren Fächer kommen aus traeume.
  vitrine:[
    {fach:'ball',alt:'Ein blau-weißer Ball auf einem schwarzen Sockel',titel:'Drei Tore in Vorsfelde',text:'Jakob Völkerding, 13. Dezember 2026',link:'spiel.html?tag=2026-12-13'},
    {fach:'schale',alt:'Die silberne Meisterschale mit der Aufschrift Lohne 2026/27',titel:'Meister der Oberliga Niedersachsen',text:'2026/27, mit 73 Punkten und zehn Punkten Vorsprung',link:'rueckblick-2026-27.html'},
    {fach:'lizenz',alt:'Gerahmte Urkunde der nationalen A-Lizenz',titel:'Nationale A-Lizenz',text:'Elias van der Meer, 1. Mai 2027',link:'karriere.html#lizenzen'}
  ],
  traeume:[
    {text:'Mit seiner eigenen Spielidee die Champions League gewinnen.',status:'offen'},
    {text:'Ein Talent entdecken und auf dem Weg zum Weltfußballer begleiten.',status:'offen'},
    {text:'In mehreren europäischen Ländern Meister werden.',status:'offen'}
  ],

  /* Elias erzählt selbst, etwa einmal im Monat. Ereignisse und Zahlen sind belegt, Gedanken nach dem Dossier erzählt. */
  notizen:[
    {
      "datum": "2028-03-01",
      "datumText": "1. März 2028, abends",
      "ort": "Rostock, Am Bagehl",
      "titel": "Fünf vor vier",
      "text": [
        "Nele hat beim Nachhausekommen noch in der Jacke nach meinem Handy gefragt. Sie wollte wieder die Uhrzeiten sehen.",
        "Um neun kam die Nachricht, dass ich die internationale B-Lizenz bestanden habe. Um 15.55 Uhr kam die nächste. Der Vorstand hat mir den Lehrgang für die A genehmigt.",
        "„Sechs Stunden und fünfundfünfzig Minuten“, hat sie gesagt. „Du wirst schneller.“",
        "„Drei Minuten.“",
        "„Du hast nachgerechnet.“",
        "Hatte ich. Im Auto, vor der Tür.",
        "Die B war der Lehrgang mit den zwei Küchen. Angefangen habe ich ihn in Lohne, da lagen die Karten zwischen dem Brotkorb und Neles Kontaktabzügen. Im Hotel am Stadthafen hab ich sie auf dem Bett sortiert, und hier am Tisch sind die letzten dazugekommen. Auf einer ist ein Kaffeefleck, von dem ich nicht mehr weiß, aus welcher Stadt er stammt.",
        "Um sieben hat Jakob geklingelt. Es ist ja Mittwoch. Er hatte Nudeln gekauft, für ungefähr neun Leute.",
        "„Trainer, haben Sie bestanden?“",
        "„Woher weißt du das denn?“",
        "„Ihre Frau hat mir geschrieben. Ich soll einen Nachtisch mitbringen.“",
        "Nele stand hinter mir und hat sich sehr für die Nudeln interessiert.",
        "„Sie hat Frau geschrieben?“, hab ich gefragt.",
        "„Nee, das war jetzt ich.“",
        "Beim Essen wollte er wissen, was man bei so einer Prüfung eigentlich machen muss. Ich hab ihm eine Karte hingelegt. Vorne drauf ist eine Übung, auf der Rückseite steht die Frage dazu: Wer sieht den freien Mann zuerst? Er hat sich die Zeichnung angeguckt und mit der Gabel auf einen Kreis am Rand gezeigt.",
        "„Der hier. Der steht doch richtig rum.“",
        "Auf meiner Karte stand ein anderer. Ich hab mir die Übung noch mal angesehen und Jakobs Kreis dazugeschrieben.",
        "„Krieg ich dafür auch eine Lizenz?“",
        "„Du hast schon eine. Für den roten Wagen.“",
        "Beim Nachtisch hat er das Handy neben den Teller gelegt. Darauf war die Tabelle.",
        "„Zehn Punkte bis Platz drei, Trainer. Und vierzehn nach unten.“",
        "„Jakob, wir sind Aufsteiger.“",
        "„Ich sag ja nur, was näher ist.“",
        "Ich hab ihm erklärt, dass wir noch neun Spiele haben und erst mal die Klasse halten wollen. Er hat genickt und mir den letzten Löffel Pudding überlassen. Die Zehn hatte ich am Sonntag auch schon ausgerechnet.",
        "Jetzt ist er weg, und Nele spült die große Schüssel. Der alte Ordner steht wieder im Regal. Der neue liegt vor mir und ist noch ganz steif. Ihren Zettel aus Lohne hab ich vorne abgeheftet, mit zwei Lochverstärkern.",
        "Am Samstag spielen wir in Gladbach. Die erste leere Karte nehme ich mit in den Bus."
      ]
    },
    {
      "datum": "2028-02-01",
      "datumText": "1. Februar 2028, abends",
      "ort": "Rostock, Am Bagehl",
      "titel": "David weiß es schon",
      "text": [
        "„Ich bin wahnsinnig stolz auf dich“, hat Nele heute beim Abendessen gesagt.",
        "„Hast du gesehen, wie David vor dem dritten Tor den Kopf hochnimmt?“",
        "Das war tatsächlich meine Antwort.",
        "Nele hat die Gabel hingelegt.",
        "„Elias, weiß David, dass du stolz auf ihn bist?“",
        "„Ja.“",
        "„Woher?“",
        "„Hab ich ihm gesagt.“",
        "„Und was hat er gesagt?“",
        "Ich musste kurz überlegen. Nach dem 3:1 in Bielefeld hatte ich David vor der Kabine erwischt. Ein Tor, zwei Vorlagen, die zweite von rechts, wo ich ihn zur Pause hingeschickt hatte. Ich hab ihm gesagt, wie stolz ich auf ihn bin, dass er da draußen noch mal so viel für uns macht.",
        "„Danke, Trainer.“",
        "Nele hat gewartet.",
        "„Ach so“, hab ich gesagt.",
        "Sie hat so gelacht, dass ich ihr ein Stück von meiner Serviette geben musste.",
        "Später hab ich den Ordner für die B-Lizenz aus dem Regal geholt. Vorne hängt noch der kleine Zettel, den sie mir in Lohne auf den Teller gelegt hat, als ich die C bestanden hatte. Die Löcher sind oben schon ausgerissen. Ich hab ihr den Ordner auf den Schoß gelegt.",
        "„Den hast du noch?“",
        "„Wenn ich den Ordner aufmache, lese ich den immer erst. Auch wenn ich nur schnell was abheften will.“",
        "Wir haben eine Weile die alten Übungen durchgeblättert. Bei einer steht am Rand in Rot „die Leibchen“. Das ist ihre Schrift.",
        "„Weißt du, was mir am Sonntag am besten gefallen hat?“, hat sie gefragt. „Als du angerufen hast. Ich hab abgenommen und du hast einfach ins Telefon gebrüllt, wie gut ihr seid. Ich musste dich erst mal leiser machen.“",
        "Ich kann mich daran erinnern, dass ich auf dem Parkplatz stand. Es war schon ziemlich leer.",
        "„In Lohne hast du mir nach einem Sieg manchmal bis zu meiner Haustür erklärt, was alles hätte schiefgehen können. Und dann bin ich extra noch mit hoch zu dir, weil ich dachte, irgendwann freut er sich doch bestimmt.“",
        "„Deswegen bist du immer noch mit hochgekommen?“",
        "„Ja, Elias. Ausschließlich deswegen.“",
        "Ich hab den Ordner vom Sofa genommen und mich neben sie gesetzt.",
        "„Kannst du mir das von vorhin noch mal sagen?“",
        "Diesmal hab ich mich bedankt."
      ]
    },
    {
      "datum": "2028-01-15",
      "datumText": "15. Januar 2028, kurz vor Mitternacht",
      "ort": "Duisburg, im Mannschaftsbus",
      "titel": "Ich hatte die Hand schon draußen",
      "text": [
        "Jakob stand eben neben meinem Sitz, das Handy am Ohr, und hat gesagt, seine Mutter möchte noch kurz mit jemandem sprechen.",
        "Ich hatte die Hand schon draußen.",
        "„Luca, kannst du mal nach vorne kommen?“",
        "Ich hab dann oben an der Lüftung gedreht. Jetzt zieht es hier.",
        "In der 55. Minute, als Jakob neben mir auf seine Einwechslung gewartet hat, hab ich ihm gesagt: „David geht nach rechts, du bleibst in der Mitte.“ Das hatte ich ihm auf dem Weg von der Bank bis zur Seitenlinie schon zweimal gesagt.",
        "„Trainer, ich weiß noch, wo das Tor steht.“",
        "Beim 2:0 hab ich so laut „Ja, Völki!“ gebrüllt, dass mir die Stimme weggebrochen ist. Beim zweiten hab ich auf Luca geachtet. Der hatte ihm beide aufgelegt. Diesmal ist er einfach stehen geblieben und hat die Arme ausgebreitet. Jakob musste den ganzen Weg zu ihm zurücklaufen.",
        "Vor zehn Tagen hat er mich beim Italiener gefragt, ob ich ihn geholt habe, weil er gut ist oder weil ich ihn mag.",
        "Was ich ihm an dem Abend verschwiegen habe, ist, wie froh ich war, als ich auf dem Parkplatz sein Gesicht hinter der Windschutzscheibe gesehen habe. Endlich einer, dem ich einen halben Satz sagen kann und der schon weiß, wie der Rest geht.",
        "Heute hab ich ihm dreimal erklärt, dass er in der Mitte bleiben soll.",
        "Luca hat sich zum Telefonieren auf die Stufe neben mich gesetzt. Er hat erst „Guten Abend, Frau Völkerding“ gesagt und dann eine Weile zugehört.",
        "„Ja, mach ich gern.“",
        "Wieder eine Pause.",
        "„Wenn er so läuft, kriegt er den immer.“",
        "Das hätte ich ihr auch sagen können. Ich hab mich gefreut, dass sie es von Luca gehört hat.",
        "Gerade kam Jakob noch mal nach vorne. Er hat im Vorbeigehen die Lüftung über meinem Sitz zugedreht.",
        "„Sie kriegen doch immer gleich einen steifen Hals.“"
      ]
    },
    {
      "datum": "2028-01-05",
      "datumText": "5. Januar 2028, nachts",
      "ort": "Rostock, Am Bagehl",
      "titel": "Es ist ja Mittwoch",
      "text": [
        "Um kurz nach zwei stand ein kleiner roter Wagen auf dem Parkplatz am Trainingsgelände, quer über zwei Plätze. Auf der Rückbank lagen eine Bettdecke, eine Stehlampe und drei Paar Fußballschuhe. Jakob saß noch drin und hat telefoniert. Als er mich gesehen hat, hat er zwei Finger ans Lenkrad gelegt und gehupt. Ich glaube, das zweite war ein Versehen.",
        "„Seit wann hast du denn einen Führerschein?“",
        "„Seit Oktober. Hab ich Ihnen das gar nicht erzählt, Trainer?“",
        "Hatte er nicht. Den Bremsweg bei fünfzig weiß ich trotzdem noch.",
        "Er ist mit zwei Pausen aus Lohne gekommen. In der ersten hat er seine Mutter angerufen und in der zweiten hat sie ihn angerufen. Auf dem Beifahrersitz lag eine Papiertüte vom Bäcker, die sollte er mir geben. Von dem Mann, der im Sommer nach Thorsten gefragt hat.",
        "„Er sagt, die sind von heute früh. Und Sie sollen auf mich aufpassen.“",
        "Ich habe ihm den Platz gezeigt, den Kraftraum und den Weg zur Kabine. Die Kabine kannte er schon, Jonas hatte ihn vorher einmal durchs ganze Haus geführt. Also hat Jakob mir den Rest gezeigt. Es gibt hier einen Trockenraum für Schuhe. Ich arbeite seit sechs Wochen in dem Haus und bin jeden Tag dran vorbeigelaufen.",
        "„Da kommt das Wasser von alleine raus“, hat er gesagt.",
        "Abends waren wir beim Italiener. Nele hatte einen in der Altstadt gefunden, mit vier Tischen. Sie wollte erst mitkommen. Dann hat sie auf den Kalender geguckt und gesagt, es ist ja Mittwoch.",
        "Ich hatte mir auf dem Rückflug aus Ankara aufgeschrieben, was ich ihm sagen will. Dass vor ihm ein paar Stürmer stehen, die das hier seit Jahren machen. Dass er am Anfang oft neben mir sitzen wird. Den Zettel hatte ich in der Jacke. Er hat mich bis zur Hälfte kommen lassen und mir dann das Brot hingeschoben.",
        "„Trainer, darf ich Sie auch was fragen?“",
        "„Klar.“",
        "„Haben Sie mich geholt, weil ich gut bin oder weil Sie mich mögen?“",
        "Ich habe ziemlich lange an dem Brot rumgemacht. Im letzten Februar habe ich beim Abtrocknen zu Nele gesagt, dass ich gern mal bei einem Verein wäre, der im Winter einen Stürmer holen kann. Da lag Jakob gerade mit seinem Bauchmuskel auf dem Sofa. Ich habe damals an einen gedacht, der so läuft wie er.",
        "„Ich habe mir deine Spiele vom Herbst noch mal angesehen“, habe ich gesagt. „Alle. Ich wollte rausfinden, ob ich dich auch holen würde, wenn wir nie zusammen essen gegangen wären.“",
        "„Und?“",
        "„Ja. Aber ich habe zwischendurch ganz schön oft gelacht.“",
        "Er hat genickt und seine Pizza von außen nach innen gegessen, wie immer. Danach wollte er wissen, wie viele Spiele noch kommen.",
        "„Siebzehn.“",
        "„Gut“, hat er gesagt und auf dem Handy etwas eingetippt. Ich habe gefragt, was er da aufschreibt.",
        "„Erst mal eine Null.“",
        "Auf dem Heimweg hat er mich mitgenommen. Es sind zu Fuß sechs Minuten, wir haben mit dem Auto elf gebraucht, weil in der Altstadt fast alles Einbahnstraße ist. Vor unserem Haus hat er beim Einparken das Radio ausgemacht, damit er besser sehen kann.",
        "Oben hatte Nele die Brötchen schon gefunden. Sie hat mir eins übrig gelassen.",
        "Um kurz vor elf kam eine Nachricht.",
        "„Darf man vor einer Bordsteinabsenkung parken?“",
        "Ich habe ihm geschrieben, dass man das nicht darf. Dann habe ich am Fenster nachgeguckt, ob er noch da steht.",
        "„Weiß ich, Trainer. Ich wollte nur sehen, ob Sie noch üben. Nächsten Mittwoch?“"
      ]
    },
    {
      "datum": "2028-01-01",
      "datumText": "1. Januar 2028, morgens",
      "ort": "Ankara, beim Frühstück",
      "titel": "Karton 14",
      "text": [
        "Die Liste vom Umzug ist mit nach Ankara gekommen, sie lag zwischen den Trainingsplänen. Vorne ist alles durchgestrichen bis auf „Lampe Flur“. Auf die Rückseite habe ich in den letzten Tagen immer mal etwas geschrieben, meistens beim Kaffee.",
        "Mittwoch, 22. Dezember. Der Tisch ist oben. Nele hatte die andere Seite. Papa stand unten im Treppenhaus und hat auf Niederländisch Anweisungen gegeben. Zweimal kurz pfeifen hieß anhalten. Nele hat das schneller verstanden als ich früher.",
        "Donnerstag. Wir haben sechs Teller und finden eine Gabel. Nele sagt, der Rest ist in Karton 14.",
        "Freitag, Heiligabend. Mama hat den Nachtisch in einer Kühltasche auf dem Schoß aus Rotterdam mitgebracht. Danach hat sie eine Hand vor unseren Ofen gehalten und genickt.",
        "Wir haben drei Stühle. Papa saß auf Karton 14 und hat gesagt, er sitzt gut. Der Karton hat bis zum Käse gehalten.",
        "Das Besteck war übrigens wirklich drin.",
        "Ich habe Nele eine Fahrkarte nach Utrecht geschenkt, für ein Wochenende im Januar. Ihre Schwester wusste schon Bescheid und hat das Studio für einen Tag gemietet. Nele hat das Datum gelesen und dann noch mal mich angeguckt.",
        "„Da spielst du doch.“",
        "„Ja. Du kannst den ganzen Samstag fotografieren.“",
        "Von ihr habe ich ein Bild bekommen. Der alte Mann vom Hafen, der seiner Frau die Kapuze festhält. Es hängt jetzt über dem Tisch, an dem Nagel, der schon in der Wand war. Papa hat eine Weile davorgestanden und nach einem Taschentuch gesucht. Er hatte zwei Päckchen dabei.",
        "Samstag. Wir sind zu viert am Wasser lang, bis Mama kalte Ohren hatte. Papa wollte das Stadion sehen. Es war zu. Er ist trotzdem einmal ganz drum herumgegangen, und ich bin mitgegangen.",
        "Mama hat an dem Abend ein Foto von uns dreien gemacht. Ihr Daumen ist diesmal rechts.",
        "Montag. Die beiden sind wieder gefahren. Am Donnerstag fliegen wir ins Trainingslager. Ich habe Nele den Plan gezeigt, sechs Tage Ankara, Silvester mittendrin. Sie hat ihn sich durchgelesen und dann ihren Laptop aufgeklappt.",
        "„Was machst du?“",
        "„Ich gucke, was ein Flug kostet.“",
        "Mittwoch. Ich wollte noch Oliebollen machen, wie Oma, weil es an Silvester ja keine geben würde. Mama hat mir das Rezept am Telefon durchgegeben und dreimal gesagt, dass das Fett heiß genug sein muss. Es war heiß genug. Der Rauchmelder im Flur hängt genau da, wo die Lampe hinsoll.",
        "Während ich auf dem Stuhl stand, hat es geklingelt. Es war die Frau von gegenüber, Frau Behrens, mit einem Besen. Sie hat mit dem Stiel einmal auf den Knopf gedrückt, und dann war Ruhe.",
        "„Machen Sie das öfter?“, hat sie mich gefragt.",
        "„Einmal im Jahr.“",
        "Sie ist auf drei Oliebollen geblieben. Dann hat sie die Gitarre im Wohnzimmer gesehen, und ich habe ihr das einzige Stück vorgespielt, das ich ganz kann. Sie hat bis zum Schluss zugehört, die Hände im Schoß.",
        "„Sie sind viel unterwegs, hat Ihre Freundin erzählt.“",
        "„Morgen fliegen wir in die Türkei.“",
        "Nele musste kurz in die Küche. Frau Behrens hat jetzt unseren Schlüssel und gießt die eine Pflanze, die wir haben.",
        "Donnerstag, Ankara. Vierzig Spieler, und am Gepäckband sehen alle Taschen gleich aus. Nele kam mit einem anderen Flug und war vor uns im Hotel. Sie saß in der Halle, die Kamera auf dem Schoß, und hatte schon Tee.",
        "Freitag, Silvester. Vormittags Training, nachmittags frei. Wir sind zur Burg hochgelaufen. Oben hängt Wäsche zwischen den Häusern, und die ganze Stadt liegt unten in der Senke. Ein Mann hat uns Tee aus seinem Laden gebracht und wollte wissen, woher wir kommen. Ich habe Rotterdam gesagt, Nele hat Rostock gesagt. Er hat zweimal genickt.",
        "Nach dem Essen mit der Mannschaft sind wir beide aufs Hoteldach. In meiner Jacke war eine Brotdose mit den letzten vier Oliebollen. Sie waren zwei Tage alt und ziemlich platt. Nele hat ihren trotzdem aufgegessen und meinen zweiten auch.",
        "Um Mitternacht gingen über der Stadt ein paar Raketen hoch, mal hier, mal da. Hinter uns standen zwei Kellner und haben sich umarmt. Nele hat sie fotografiert und ihnen das Bild gleich gezeigt. Ich habe ihr so lange die Handschuhe gehalten.",
        "„Hast du dir was gewünscht?“, hat sie gefragt.",
        "„Dass wir drinbleiben.“",
        "„In der Liga oder in der Wohnung?“",
        "Ich habe gesagt, dass ich darüber noch mal nachdenken muss. Sie hat meine Hand in ihre Jackentasche gesteckt.",
        "In Rotterdam ist es zwei Stunden früher. Also haben wir den Wecker gestellt und um zwei noch mal angestoßen, mit Wasser aus Zahnputzbechern. Papa hat das Telefon ans Fenster gehalten, damit wir das Feuerwerk hören. Mama wollte wissen, ob das Fett heiß genug war.",
        "Heute, Neujahr. Um elf ist Training. Ich sitze unten beim Frühstück, der Kaffee ist noch heiß. Frau Behrens hat Nele geschrieben, dass die Pflanze lebt.",
        "Mein Handy brummt. Zwei Fotos von gestern Nacht, beide mit mir und den Handschuhen.",
        "„Guck mal auf die Hände“, steht darunter. Auf dem zweiten habe ich nur noch einen."
      ]
    },
    {
      "datum": "2027-12-18",
      "datumText": "18. Dezember 2027, abends",
      "ort": "Im Bus, zwischen Kaiserslautern und Rostock",
      "titel": "Hundertvierzig",
      "text": [
        "„Hundertvierzig“, hat Nele geschrieben. Darunter war ein Foto von einem Zollstock auf unserem Küchentisch.",
        "Ich saß schon im Bus und habe auf meinem Zettel nachgesehen. Die Wand neben dem Küchenfenster in Rostock ist hundertzweiunddreißig breit. Ich hatte zweimal gemessen, weil der Zollstock neu war.",
        "„Bist du sicher?“",
        "Es kam ein zweites Foto. Diesmal lag ihr Daumen neben der Hundertvierzig.",
        "Wir haben die Wohnung. Am Bagehl, vier Zimmer, die Küche ist schon drin. Am Donnerstag haben wir unterschrieben, am Dienstag bekommen wir die Schlüssel. Ich habe es heute drei Leuten erzählt, und beim dritten habe ich es selbst geglaubt.",
        "Nele hat sie sich zuerst alleine angesehen. Als ich an dem Mittwoch vom Training kam, wollte ich wissen, wie die Heizung ist und was die Stellplätze kosten. Sie hat mir erzählt, dass die Frau von gegenüber ihr die Haustür aufgehalten und gefragt hat, ob wir ein Klavier mitbringen.",
        "„Und was hast du gesagt?“",
        "„Eine Gitarre. Sie hat gefragt, wie gut.“",
        "„Und?“",
        "„Ich hab gesagt, dass du viel unterwegs bist.“",
        "Beim Frühstück letzten Sonntag hatte ich eine Liste dabei. Von der Hans-Sachs-Allee kann ich zum Stadion laufen. Am Warnowufer sieht man vom Wohnzimmer aus aufs Wasser. Nele hat mir bis zum Ende zugehört und dabei ein Brötchen für mich geschmiert.",
        "„Wo hast du dir denn vorgestellt, wie du morgens deinen Kaffee trinkst?“",
        "Ich musste überlegen, ob das auf eine Liste gehört.",
        "„Am Bagehl. Am Küchenfenster.“",
        "„Da hab ich dich auch stehen sehen. Ich war in meinem Zimmer.“",
        "Ihr Zimmer geht zum Hof, meins liegt daneben und ist kleiner. Bei der zweiten Besichtigung hat sie beide Türen einmal auf- und wieder zugemacht.",
        "Heute haben wir in Kaiserslautern 0:0 gespielt. In der Schlussphase habe ich so oft auf die Uhr geguckt, dass unser Betreuer mir irgendwann die Restzeit angesagt hat. Nach dem Abpfiff bin ich zuerst zu Luca gelaufen. Als ich in der Kabine auf mein Handy geschaut habe, waren da eine Nachricht von Papa zum Spiel und vier von Nele zum Umzugswagen.",
        "Sie ist seit gestern in Lohne und packt. Am Mittwoch kommt der Wagen, Papa fährt aus Rotterdam rüber. Heiligabend wollen wir in Rostock am eigenen Tisch essen. Mama bringt den Nachtisch mit, weil sie unserem Ofen noch nicht traut.",
        "„Wie hast du den Tisch eigentlich damals hier hochgekriegt?“, hat Nele vorhin gefragt.",
        "„Alleine.“",
        "„Mit dem Ding? Durch das Treppenhaus?“",
        "„Ich kannte ja noch keinen.“",
        "Danach war eine Weile nichts. Der Bus stand an einer Raststätte, vorne hat jemand Kaffee verteilt.",
        "„Am Mittwoch nehme ich die andere Seite“, hat sie geschrieben. Und kurz darauf: „Wir stellen ihn quer.“",
        "Ich habe es mir auf dem Zettel aufgezeichnet. Quer passt er. Einer von uns sitzt dann mit dem Rücken zum Kühlschrank.",
        "„Du“, hat Nele geschrieben. „Du stehst sowieso immer auf.“"
      ]
    },
    {
      "datum": "2027-12-04",
      "datumText": "4. Dezember 2027, abends",
      "ort": "Rostock, Hotel am Stadthafen",
      "titel": "Ich geh mal eben runter",
      "text": [
        "„Ich geh mal eben runter zu mir“, hat Nele vorhin gesagt.",
        "Sie hatte schon den Laptop unterm Arm. Dann hat sie sich umgesehen und sich wieder aufs Bett gesetzt.",
        "In Lohne wusste ich, was das heißt. Sie wollte in Ruhe Bilder bearbeiten. Irgendwann kam von unten eine Nachricht mit zwei Fotos, auf denen ich beim besten Willen keinen Unterschied erkennen konnte. Wenn ich lange genug gewartet habe, kam noch eine hinterher. „Guck mal auf die Hände.“",
        "Ich hab ihr angeboten, unten in der Lobby zu fragen, ob sie da irgendwo arbeiten kann.",
        "„Elias, ich hätte gern mal eine Stunde das Zimmer für mich.“",
        "„Ach so.“",
        "Ich hab meine Schuhe wieder angezogen. Die waren vorne noch nass.",
        "Heute Nachmittag habe ich zum ersten Mal im Ostseestadion an der Seitenlinie gestanden. 25.232 Zuschauer. Papa hat mir nachher geschrieben, er hätte mich im Fernsehen ganz gut erkennen können. Ich sei der Einzige gewesen, der sich bei dem Regen dauernd die Haare aus der Stirn streicht.",
        "Als Dani den Ball in der 77. Minute an den Innenpfosten geschlenzt hat, bin ich ein paar Schritte in Richtung Eckfahne gelaufen. Wie weit, weiß ich erst, wenn ich mir morgen das Spiel noch mal ansehe. Ich hoffe, Papa hat das auch gesehen.",
        "In der Lobby hab ich ihn angerufen.",
        "Wir waren mit Heidenheim ziemlich schnell fertig. Er wollte wissen, wie es Nele in Rostock gefällt. Ich hab ihm erzählt, dass sie am Hafen dieses Segelschiff mit den vielen Lichtern fotografiert hat.",
        "„Ja, das Foto hat sie uns auch geschickt.“",
        "Viel mehr wusste ich gar nicht. Dabei könnte ich ihm für jeden Abend der letzten Woche sagen, was wir gegessen haben.",
        "Als ich wieder hochkam, saß Nele im Schneidersitz auf dem Bett. Neben ihr lag der zugeklappte Laptop.",
        "„Und, bist du fertig geworden?“",
        "„Ich hab mit meiner Schwester telefoniert und danach eine halbe Stunde hier gelegen.“",
        "Ich wollte schon fragen, warum sie mich dafür rausgeschickt hat. Dann ist mir eingefallen, wie gern ich morgens in Lohne mit meinem Kaffee am Küchenfenster gestanden habe. Manchmal war der längst kalt, bevor ich überhaupt einen Schluck getrunken hatte.",
        "Wir sind noch eine Runde am Wasser lang. Nele kennt hier schon einen Bäcker, bei dem man durch eine Scheibe in die Backstube gucken kann. Auf dem Rückweg hat sie mir gezeigt, wo ich morgens abbiegen muss.",
        "„Wie früh machen die denn auf?“",
        "„Um sieben. Warum?“",
        "„Ich geh morgen Brötchen holen.“",
        "„Gut. Dann kannst du dir ja ein bisschen Zeit lassen.“",
        "Gerade hat sie mir zwei Fotos geschickt. Sie liegt dreißig Zentimeter neben mir.",
        "Beim linken hält der alte Mann seiner Frau die Kapuze fest."
      ]
    },
    {
      "datum": "2027-11-25",
      "datumText": "25. November 2027, abends",
      "ort": "Lohne, am Küchentisch",
      "titel": "Ab sofort",
      "text": [
        "Ich hatte mir überlegt, wie ich Nele von Rostock erzähle. Dann habe ich sie gebeten, auf dem Tisch ein bisschen Platz für die Pfanne zu machen.",
        "Als ich aus der Küche kam, hatte sie die Blätter schon in der Hand. Oben auf der ersten Seite das Wappen von Hansa.",
        "„Darf ich?“",
        "Ich habe genickt und die Pfanne wieder mit in die Küche genommen. Den Untersetzer hatte ich vergessen.",
        "„Was heißt denn ab sofort?“",
        "Ich hatte damit gerechnet, dass sie mich nach den fünftausend Euro fragt. Ich hatte sogar ausgerechnet, was nach einem Abstieg noch übrig bleibt.",
        "„Dass sie mich jetzt haben wollen.“",
        "„Ich dachte, wir hätten bis Juni.“",
        "Sie hat die Seiten an der Tischkante gerade geklopft. Dann hat sie noch mal von vorne angefangen zu lesen. Ich habe mich ihr gegenüber hingesetzt.",
        "„Hast du schon unterschrieben?“",
        "„Nein.“",
        "„Willst du?“",
        "„Ja.“",
        "Das war das erste Mal heute, dass ich jemandem auf diese Frage eine so kurze Antwort gegeben habe.",
        "„Ich freu mich für dich, Elias. Wirklich. Aber kannst du mir mal eben eine Minute geben? Ich war gerade noch im Juni.“",
        "Wir haben gegessen. Irgendwann hat sie mir die knusprigen Kartoffeln vom Pfannenboden auf den Teller geschoben. Die kratzt sie sonst immer für sich raus.",
        "„Weißt du, was mir als Erstes eingefallen ist?“, hat sie gefragt. „Dass ich dir dann vorher schreiben muss, wenn ich dich sehen will.“",
        "Ich wollte ihr sagen, wie lange man mit dem Zug braucht. Zum Glück wusste ich es nicht.",
        "„Ich hab vorhin schon zweimal vor deiner Tür gestanden“, habe ich gesagt.",
        "„Warum hast du denn nicht geklingelt?“",
        "„Weil ich wusste, dass ich nach Rostock will. Und weil ich wissen wollte, ob du mich vermissen würdest. Beides auf einmal kam mir ziemlich unverschämt vor.“",
        "„Ein bisschen ist es das auch.“",
        "Sie hat mir die Gabel aus der Hand genommen und die letzte Kartoffel von meinem Teller gegessen.",
        "„Natürlich würde ich dich vermissen, du Idiot.“",
        "Nach dem Essen habe ich den Vertrag unterschrieben. Hansa Rostock, bis Juni 2029. Nele hat den Daumen auf die Ecke vom Papier gedrückt, weil die sich immer wieder hochgerollt hat.",
        "Dann ist sie rüber in ihre Wohnung gegangen.",
        "Ich war noch beim Abwasch, als es geklingelt hat. Sie hatte ihre Jacke an und die Hände in den Taschen.",
        "„Ich hab jetzt auch zweimal vor deiner Tür gestanden.“",
        "Ich hatte noch Schaum an den Händen. Ich weiß das so genau, weil ich ihn ihr hinterher vom Ärmel wischen musste.",
        "„Nele, ich möchte, dass du mitkommst. Ich hätte dich vorhin schon fragen sollen. Willst du mit mir nach Rostock ziehen?“",
        "„Ja.“",
        "Ich hab sie in den Arm genommen. Wir standen noch eine ganze Weile so im Treppenhaus. Zweimal ging das Licht aus.",
        "„Fünftausend die Woche, Elias. Weißt du, was das für mich heißt?“",
        "Ich hab vorsichtshalber den Mund gehalten.",
        "„Dass ich mir da in Ruhe eine Arbeit suchen kann, die mir gefällt. Das war eben drüben das Einzige, worüber ich noch nachdenken musste.“",
        "Wir haben uns danach Wohnungen angeschaut. Bei der dritten hat sie das Bild von der Küche großgezogen und mit dem Finger eine Stelle am Fenster angetippt.",
        "„Da passt unser Tisch hin.“",
        "Den Tisch habe ich damals alleine die Treppe hochgetragen. Ich hatte noch niemanden in Lohne, den ich hätte fragen können."
      ]
    },
    {
      "datum": "2027-10-20",
      "datumText": "20. Oktober 2027, morgens",
      "ort": "Lohne",
      "titel": "Fünftausendfünfhundertfünfzig",
      "text": [
        "„Ulm also“, hat Nele heute Morgen gesagt und mir ihr Handy über die Butterdose gereicht.",
        "Ich habe den Artikel zweimal gelesen. Beim ersten Mal wollte ich wissen, wie sie auf Ulm kommen. Beim zweiten Mal habe ich nur noch den Teil gelesen, in dem unser Vorstand sagt, dass er mich gerne behalten würde.",
        "„Und?“, hat Nele gefragt.",
        "„Ich hab mit niemandem in Ulm gesprochen. Die haben sich auch nicht bei mir gemeldet. Das ist ein Gerücht.“",
        "„Ich meinte, ob du mir mein Handy wiedergibst.“",
        "Ich habe ihr noch schnell den Absatz mit dem Vorstand vorgelesen. Sie kannte ihn schon.",
        "Später habe ich nachgesehen, wie viele Leute in das Donaustadion passen. 17.400. Darunter stand, dass sie 5.550 Dauerkarten verkauft haben. Ich habe versucht, mir vorzustellen, wie das ist, wenn so viele Menschen schon im Juli beschließen, bis Mai bei jedem Heimspiel dabei zu sein.",
        "Dann habe ich mir ausgerechnet, was ich mit einem Transferbudget von 541.000 Euro machen würde. Nach ungefähr zehn Minuten hatte ich in Gedanken schon einen Linksverteidiger gekauft.",
        "Das habe ich Nele dann doch lieber erzählt, bevor es morgen in der Zeitung steht.",
        "„Und was kostet der?“",
        "„Nichts. Sein Vertrag läuft im Sommer aus.“",
        "Jetzt liegt mein Zettel für Emden vor mir. Oben links steht Leonard, dreimal unterstrichen. Vor vier Wochen wusste ich kaum, wie ich ihn in die Elf kriegen sollte. Am Samstag hat er in Todesfelde alle drei Tore geschossen.",
        "Ich würde wirklich gern einmal so viel Geld ausgeben dürfen. Ich würde auch gern wissen, ob ich Leonard dann noch die Zeit gegeben hätte."
      ]
    },
    {
      "datum": "2027-10-02",
      "datumText": "2. Oktober 2027, auf der Rückfahrt",
      "ort": "Zwischen Flensburg und Lohne",
      "titel": "Wo soll ich denn hinlaufen?",
      "text": [
        "Simone hat im Bus zwei Finger auf die Rückenlehne vor uns gelegt. Das waren die beiden Innenverteidiger von Weiche. Mit dem Daumen war er selber dazwischen. Dann hat der Mann vor uns seinen Sitz nach hinten geklappt.",
        "Wir haben beide ziemlich lange gelacht. Dabei hatte ich ihn eigentlich um Entschuldigung bitten wollen.",
        "Ich habe ihn heute von Anfang an gebracht und zur Pause Jakob für ihn eingewechselt. Beim Rausgehen habe ich ihm gesagt, er müsse früher in den Strafraum laufen.",
        "„Wo soll ich denn hinlaufen?“",
        "Ich hatte das in der Kabine für eine freche Antwort gehalten. Im Bus hat er mir die Szene gezeigt. Er läuft an den ersten Pfosten, der Ball kommt nicht. Er löst sich wieder, schaut nach draußen, da holt unser Mann gerade zum Flanken aus. Auf dem Standbild sieht Simone aus, als hätte er sich den ganzen Nachmittag nicht bewegt.",
        "Zwanzig Flanken haben wir heute geschlagen. Keine einzige ist bei einem von uns angekommen. Nach der Pause hatte ich mit Jakob da vorne genau dasselbe Problem.",
        "Ich habe Simone gefragt, ob er die Szene am Montag den anderen zeigen mag. Er will, dass ich ein paar Sekunden früher anfange als eben.",
        "„Da siehst du mich nämlich schon das erste Mal loslaufen.“"
      ]
    },
    {
      "datum": "2027-09-25",
      "datumText": "25. September 2027, abends",
      "ort": "Lohne",
      "titel": "Dreizehn Namen",
      "text": [
        "Nele hat mir heute ein Foto von meiner eigenen Handschrift geschickt. Der Zettel von Montag mit den dreizehn Namen. Um Drew und Leonard hatte sie mit einem Kugelschreiber jeweils einen kleinen Kreis gemalt.",
        "„Die beiden hab ich inzwischen erkannt. Wer ist der zwischen Nico und Jakob?“",
        "Ich musste das Bild größer ziehen. Keine Ahnung.",
        "Drew hat Oğuzcan das erste Tor aufgelegt, Leonard das zweite für Seung-Heon. Zehn Spieltage hat es gedauert, bis ich Leonard von Anfang an gebracht habe. Heute war er der Beste auf dem Platz.",
        "Ich habe ihn hinterher gefragt, wann er Seung-Heon gesehen hat. Er hat es mir erklärt, und wir waren schon fast an der Kabine, als er noch sagte, dass er den Pass im Training jeden Donnerstag spielt.",
        "Das stimmt. Meistens trägt er dabei ein Leibchen und spielt gegen die Elf, die am Samstag anfangen soll.",
        "Ich habe Nele eben zurückgeschrieben. Das ist Nico. Der, den sie für Nico gehalten hat, ist Mikail. Ich sollte wirklich mal wieder in Druckbuchstaben schreiben."
      ]
    },
    {
      "datum": "2027-09-20",
      "datumText": "20. September 2027, abends",
      "ort": "Lohne",
      "titel": "Bis zum 19. November",
      "text": [
        "Drew hat mir heute nach dem Training geholfen, die Hütchen einzusammeln. Das macht er sonst nicht, also habe ich gewartet.",
        "„Zwei Spiele von Anfang an, Coach.“",
        "Er hat es ganz freundlich gesagt. Wir haben neun gespielt.",
        "Gegen Meppen hat er neunzig Minuten gemacht, weil Malte angeschlagen war. In Hannover war Malte wieder da und Drew saß auf der Bank. Für mich war das klar. Ihm habe ich es erst heute erklärt.",
        "Im August wollte Pedro nach seiner Auswechslung wissen, was er falsch gemacht hat. Drew wollte wissen, was er noch machen soll. Er arbeitet im Training für zwei. Malte spielt gut. Und rechts hinten brauche ich einen.",
        "Ich habe ihm versprochen, dass er mehr spielt. Er hat gefragt, bis wann. Jetzt steht der 19. November in meinem Kalender und in seinem auch.",
        "„Weiß Malte das schon?“, hat Jürgen beim Abschließen gefragt.",
        "„Morgen.“",
        "Danach habe ich mir von Thomas die Einsatzminuten geben lassen. Drew hat 211. Leonard hat 130 und kam jedes Mal von der Bank. Letzte Saison hat er sechs Ligatore für uns geschossen. Nach dem Spiel in Hannover war er ziemlich still.",
        "Bei Lucas steht eine Null. Im April wollte er auf der Rückfahrt aus Egestorf auf meinem Laptop noch mal sein erstes Tor für uns sehen.",
        "Letztes Jahr ist mit so etwas keiner zu mir gekommen. Ich habe mir darauf sogar ein bisschen was eingebildet.",
        "Nele hat vorhin gefragt, wer am Samstag gegen Schöningen spielt. Ich habe ihr meinen Zettel rübergeschoben. Sie hat kurz gezählt.",
        "„Das sind dreizehn.“"
      ]
    },
    {
      "datum": "2027-09-18",
      "datumText": "18. September 2027, nach dem Spiel",
      "ort": "Hannover",
      "titel": "Vier von vier",
      "text": [
        "Daniel hat nach dem Spiel gefragt, ob Marko schon geschrieben hat. Ich habe gesagt, er soll auf sein Handy schauen.",
        "„Meins ist leer.“",
        "Also saßen wir in Hannover auf einer Bank und haben auf meinem Handy gewartet, bis Marko aus drei kleinen Punkten endlich einen Satz gemacht hatte.",
        "Vier Schüsse aufs Tor, vier gehalten. Daniel ist sechzehn. In drei von seinen vier Ligaspielen für uns hat er kein Tor bekommen. Ich hatte mir vor dem Spiel extra vorgenommen, ihm beim Warmmachen ein bisschen Sicherheit zu geben. Nach fünf Minuten hat Samuel mich weggeschickt, weil ich ihm im Weg stand.",
        "Marko wollte wissen, ob Daniel am Ende noch seine Handschuhe aus dem oberen Fach geholt hat.",
        "„Die hab ich doch längst“, hat Daniel gesagt. Dann kam eine Sprachnachricht. Er hat sich mein Handy ans Ohr gehalten und sich beim Zuhören langsam nach vorne gebeugt, die Ellbogen auf den Knien.",
        "Auf dem Rückweg ist mir eingefallen, dass ich gar nicht weiß, was Marko ihm gesagt hat. Ich weiß nur, dass Daniel die Nachricht zweimal angehört hat."
      ]
    },
    {
      "datum": "2027-09-11",
      "datumText": "11. September 2027, spätabends",
      "ort": "Lohne",
      "titel": "Die erste Parade",
      "text": [
        "Ich wollte eben das 1:2 noch einmal sehen. Beim Zurückspulen bin ich an Markos erster Parade hängen geblieben.",
        "Ich weiß noch, dass ich da geklatscht habe. Bei der zweiten auch. Irgendwann habe ich nur noch gewartet, bis er wieder auf den Beinen war.",
        "Fünfzehn Bälle hat Meppen auf unser Tor gebracht. Dreizehn hat Marko gehalten. Und als Akono in der 89. trifft, ist mein erster Gedanke tatsächlich, dass Marko an den vielleicht auch noch drankommt.",
        "Das schreibe ich ungern hier rein.",
        "Kai hat heute sein erstes Regionalligator für uns geschossen. Wie er nach dem Pass von Ilias abgedreht ist, mit diesem breiten Grinsen. Ich hatte mich so darauf gefreut, mich später mit ihm darüber zu unterhalten.",
        "Es ist fast Mitternacht. Ich habe mit ihm heute nur über den Rückweg nach Ballverlust gesprochen.",
        "Ich habe mir sein Tor gerade noch mal angesehen und ihm den Ausschnitt geschickt. Die paar Sekunden nach dem Tor habe ich drangelassen."
      ]
    },
    {
      "datum": "2027-09-04",
      "datumText": "4. September 2027, auf der Rückfahrt",
      "ort": "Zwischen Kiel und Lohne",
      "titel": "Eine von neunundzwanzig",
      "text": [
        "Am Montag habe ich Christian und Jonas gefragt, was sie an unserem Defensivtraining stört. Jonas hat sich einen zweiten Ball geholt.",
        "Er hat mir den ersten in die Arme gedrückt und den zweiten nach draußen zu Christian gerollt. Ich stand mit meinem Ball da, Christian holte schon zum Flanken aus und Jonas rief mir zu, ich soll jetzt mal schnell gucken, wo mein Stürmer ist.",
        "Ich hatte keine Ahnung, wo mein Stürmer war.",
        "Wenn wir eine Flanke geklärt haben, pfeife ich oft ab. Dann erkläre ich etwas, alle laufen zurück und wir fangen von vorne an. Jonas wollte, dass wir die zweite Flanke gleich hinterherschlagen, wenn noch jeder irgendwo steht.",
        "Heute musste er zur Pause in Kiel für Christian rein. Ich habe ihm beim Rausgehen gesagt, dass er sich die Übung selber ausgesucht hat.",
        "Kiel hat neunundzwanzigmal geflankt. Eine kam an. Ich wäre gern so eitel, das auf unseren Donnerstag zu schieben.",
        "Jonah hat nach Nicos Vorlage sein erstes Tor für uns gemacht. Auf dem Weg zum Bus hat er mich gefragt, ob ich die Szene auf dem Handy habe. Ich hatte tatsächlich nur die eine Flanke gespeichert."
      ]
    },
    {
      "datum": "2027-08-29",
      "datumText": "29. August 2027, abends",
      "ort": "Lohne",
      "titel": "Sechs Stunden und achtundfünfzig Minuten",
      "text": [
        "Nele hat mich gebeten, die beiden Nachrichten von Nils noch mal aufzumachen. Sie wollte die Uhrzeiten wissen.",
        "Um neun kam die Bestätigung, dass ich die internationale C-Lizenz bestanden habe. Um 15.58 Uhr hat Nils geschrieben, dass der Vorstand mir den Lehrgang für die internationale B genehmigt hat.",
        "„Sechs Stunden und achtundfünfzig Minuten“, hat sie gesagt. „Und wie war dein Urlaub?“",
        "Ich habe so gelacht, dass ich mir Kaffee über die Hose geschüttet habe.",
        "Später habe ich ihr erzählt, wie viele von den Jungs mit unserem Training fürs taktische Defensivspiel unzufrieden sind. Es hat mich mehr getroffen, als ich vor Jürgen zugeben wollte. Ich hatte die Liste zweimal gelesen. Beim zweiten Mal habe ich nach den Namen gesucht, die fehlen.",
        "„Und was sagen sie, wenn du sie fragst, was ihnen fehlt?“",
        "Da musste ich ihr sagen, dass ich bisher nur mit Jürgen darüber gesprochen habe.",
        "Für morgen habe ich mir aufgeschrieben, dass ich nach dem Training mit Christian und Jonas zusammensitze. Die beiden spielen hinten und werden mir schon sagen können, wo wir uns die Zeit sparen und wofür wir sie besser nutzen könnten.",
        "Nele hat inzwischen den Tisch gedeckt. Auf meinem Teller lag ein kleiner Zettel.",
        "„Herzlichen Glückwunsch zur C, Elias. Ich bin stolz auf dich.“",
        "Den habe ich vorne in den Ordner für die B geheftet."
      ]
    },
    {
      "datum": "2027-08-28",
      "datumText": "28. August 2027, nach dem Spiel",
      "ort": "Heinz-Dettmer-Stadion, Lohne",
      "titel": "Diesmal die ganze Tabelle",
      "text": [
        "Mein Vater hat heute die ganze Tabelle bekommen. Alle Mannschaften, alle Spalten. Ich habe sie ihm von mir aus geschickt.",
        "Zur Halbzeit hätte ich gerne gewusst, was er zu dem Spiel sagt. Drochtersen hatte die besseren Chancen. Seung-Heon und Mikail hatten beide Gelb. Ich habe Luke und Leonard reingebracht und Jürgen gefragt, wie lange wir Rilind nach seiner Verletzung heute geben wollen.",
        "In der 55. kam Jonah für ihn. In der 60. legt er Jakob einen auf. Ich drehe mich zur Bank, weil ich wissen will, wer von den Jungs da so laut „Endlich!“ brüllt. Zwei Minuten später macht Jakob das zweite. Wieder Jonah.",
        "Als ich nach dem Spiel in die Kabine kam, saßen die beiden nebeneinander. Jakob hielt zwei Finger hoch.",
        "„Ich weiß, Völki. Sieben in sechs Spielen.“",
        "„Zwei Vorlagen, Trainer. Der hier.“",
        "Jonah hatte noch die Schienbeinschoner an. Ich habe mich kurz zu ihnen gesetzt.",
        "Marko hat jetzt in vier von sechs Spielen die Null gehalten. Vor einer Woche in Lübeck hatten wir zweimal Glück mit dem Aluminium. Heute haben wir dem Ersten der Regionalliga in der zweiten Hälfte das Spiel aus der Hand genommen.",
        "Papa hat gerade geantwortet.",
        "„Ich weiß. Ich hab sie schon.“"
      ]
    },
    {
      "datum": "2027-08-21",
      "datumText": "21. August 2027, auf der Rückfahrt",
      "ort": "Zwischen Lübeck und Lohne",
      "titel": "Das Geräusch",
      "text": [
        "Das Geräusch hört man auf unserer Aufnahme kaum. Ich habe im Bus extra die Kopfhörer aufgesetzt. Auf dem Platz war es beide Male so laut, dass ich zusammengezuckt bin.",
        "Ich habe Marko gefragt, ob er beim zweiten Mal wusste, dass der Ball ans Aluminium geht.",
        "„Elias, ich hatte von uns beiden die schlechtere Aussicht.“",
        "Er hat mir dann auf dem Bildschirm gezeigt, ab wann er den Ball überhaupt sehen konnte. Ich bin ein paar Sekunden zurückgegangen und habe versucht, aus seiner Höhe zwischen den Jungs durchzugucken. Das würde ich gern mal mit einer Kamera hinter seinem Tor aufnehmen.",
        "Vorne hat Rilind gleich im ersten Spiel zurück das 1:0 vorbereitet. Oğuzcan trifft jetzt auch, wenn er von Anfang an spielt. Und als Ilias in der 79. das zweite macht, fällt mir auf, dass ich heute noch kein einziges Mal gedacht habe, Jakob müsste uns hier einen reinmachen.",
        "Elf von unseren vierzehn Schüssen kamen aus der Distanz. Wenn ich am Montag nur die Abschlüsse zusammenschneide, sind wir mit der Besprechung schnell fertig. Ich will den Jungs zeigen, wann sie sich für den Schuss entschieden haben. Vielleicht sehen sie da einen Pass, den ich von draußen übersehen habe.",
        "Wir sind Zweiter. Nächsten Samstag kommt der Erste zu uns. Ich habe eben nachgeschaut, wie viele Karten ich für meine Eltern noch kriegen kann."
      ]
    },
    {
      "datum": "2027-08-07",
      "datumText": "7. August 2027, abends",
      "ort": "Lohne",
      "titel": "Der Platz neben mir",
      "text": [
        "Als Oğuzcan das zweite Tor geschossen hat, habe ich mich zu Pedro umgedreht. Ich wollte sehen, ob er sich freut. Da stand er schon vor mir und ich hatte seinen Ellenbogen am Kinn.",
        "Pedro hatte kurz vor der Pause Jakobs 1:0 vorbereitet. In der 56. habe ich ihn runtergenommen. Er hat sich neben mich gesetzt und gefragt, ob ich ihm sagen kann, was er falsch gemacht hat.",
        "„Ich will Oğuzcan zwanzig, dreißig Minuten auf rechts sehen.“",
        "„Ja, aber was habe ich falsch gemacht?“",
        "Manchmal vergesse ich, wie sich das anfühlt. Bei Sparta konnte mir ein Trainer zehnmal erzählen, was er mit dem anderen vorhatte. Ich wollte wissen, warum ich draußen war.",
        "Ich habe ihm gesagt, dass ich ihn gut fand. Nachher haben sie ihn zum Spieler des Spiels gewählt. Das hätte ich in der 56. natürlich gerne schon gewusst.",
        "Beim Abendessen hat Nele mit dem Daumen über die Stelle an meinem Kinn gestrichen. Ich habe ihr die Geschichte erzählt. Später hat sie gefragt, ob ich heute anders antworten würde, wenn der Verein noch mal wegen meines Vertrags anruft.",
        "„Ich würde immer noch sagen, dass es mir zu früh ist.“",
        "„Und die Sache mit dem Klassenerhalt?“",
        "Ich habe überlegt. Vor ein paar Wochen wusste ich wirklich nicht, ob wir das können. Heute haben wir neun Punkte aus vier Spielen. Und ich sitze hier und überlege, wie ich zwei gute Rechtsaußen in dieselbe Elf kriege.",
        "„Ich glaube langsam, wir können das.“",
        "„Das hast du im Juni noch anders gesagt.“",
        "„Ja.“",
        "Sie hat mir den letzten Rest Wein eingeschenkt. „Den Teil wollte ich hören.“"
      ]
    },
    {
      "datum": "2027-07-31",
      "datumText": "31. Juli 2027, auf der Rückfahrt",
      "ort": "Zwischen Hamburg und Lohne",
      "titel": "Was ich Kai gesagt habe",
      "text": [
        "Ich habe Kai in der Kabine gesagt, er soll sich wegen der Chance keinen Kopf machen. Seit wir im Bus sitzen, habe ich sie mir viermal angesehen.",
        "Beim vierten Mal hat Jürgen von der anderen Seite des Gangs gefragt, ob er diesmal drin war.",
        "Ich habe den Laptop rübergeschoben. Wir haben uns die letzten Minuten noch mal zusammen angesehen. Bis zur 84. führen wir durch Jakobs Tor. Dann kriegen wir zwei. Den Ausgleich schießt einer, der nach der Pause reingekommen ist. Beide Vorlagen kommen von Einwechselspielern.",
        "Jürgen wollte wissen, was ich nach dem Ausgleich von den Jungs wollte.",
        "Ich wusste sofort, was ich ihm antworten wollte. Dann habe ich versucht, mich daran zu erinnern, was ich tatsächlich reingerufen habe. Ich kriege es nicht mehr zusammen.",
        "Kai hat mir eben einen Kaffee mitgebracht. Er hat gefragt, ob ich ihm die Szene morgen schicken kann.",
        "Kai habe ich eben gefragt, ob er vorne bei uns einen Kaffee möchte. Er hat mir einen mitgebracht.",
        "„Aber bitte nur einmal, Trainer.“"
      ]
    },
    {
      "datum": "2027-07-23",
      "datumText": "23. Juli 2027, kurz vor Mitternacht",
      "ort": "Lohne",
      "titel": "Schick mir die Tabelle",
      "text": [
        "Mein Vater wollte, dass ich ihm die Tabelle schicke. Ich habe ihm erklärt, dass wir Freitagabend haben und die anderen noch spielen.",
        "„Ja, Elias. Deswegen hätte ich sie gerne heute.“",
        "Jetzt hat er sie. Lohne ganz oben.",
        "Vor sechs Tagen habe ich auf der Rückfahrt aus Oldenburg hier reingeschrieben, dass Seung-Heon noch Zeit braucht. Heute hat er dreizehn Minuten gebraucht. Den ersten legt er Jakob auf, den zweiten Ilias.",
        "Ich habe Jakob hinterher gefragt, welchen von den beiden Pässen er lieber noch mal bekommen würde. Er hat sich die Schuhe ausgezogen und eine ganze Weile überlegt.",
        "„Den von Seung-Heon. Dann kann Ilias mir den anderen immer noch geben.“",
        "Zu Hause habe ich das Bild von der Tabelle noch mal aufgemacht. Wenn ich mit zwei Fingern die erste Zeile großziehe, sieht man unten die fehlenden Spiele nicht mehr.",
        "Ich weiß jetzt, welches Bild mein Vater in der Familiengruppe verschickt hat."
      ]
    },
    {
  "datum": "2027-07-17",
  "datumText": "17. Juli 2027, auf der Rückfahrt",
  "ort": "Zwischen Oldenburg und Lohne",
  "titel": "Die ersten drei Punkte",
  "text": [
    "Thomas hat im Bus den Laptop aufgeklappt. Ich habe ihn gebeten, ihn noch fünf Minuten zuzulassen.",
    "Wir haben in Oldenburg 1:0 gewonnen. Malte hat in der elften Minute für Jakob aufgelegt. Danach waren noch neunundsiebzig Minuten zu spielen. Die kamen mir heute länger vor als sonst.",
    "Fünf von den Neuen standen in der Startelf. Andrew hat mir gut gefallen. Oğuzcan und Seung-Heon brauchen noch Zeit. Kai ist in der zweiten Halbzeit reingekommen und hat gleich dreimal abgeschlossen. Marko hat hinten alles gehalten, was aufs Tor kam.",
    "In den letzten Wochen habe ich ziemlich oft auf Vertragsentwürfe und Gehaltszahlen geschaut. Heute konnte ich endlich sehen, was aus all diesen Entscheidungen auf dem Platz geworden ist.",
    "Neun Spieler habe ich diesen Sommer mitverpflichtet. Das Tor haben zwei geschossen und vorbereitet, die schon vor einem Jahr hier waren.",
    "Ich musste an den Jungen beim Bäcker denken. Ich hoffe, er hat das Spiel gesehen.",
    "Thomas hat irgendwann gefragt, ob er den Laptop jetzt aufmachen darf. Ich habe gelacht. Oldenburg hatte vierzehn Abschlüsse, neun davon aus der Distanz. Wir hatten die besseren Chancen. Trotzdem hätte einer von ihren Schüssen gereicht, und wir würden jetzt über ganz andere Dinge reden.",
    "Ich habe Nele geschrieben, dass wir gewonnen haben. Jakob natürlich.",
    "Sie hat gefragt, wie es mir geht. Ich habe eine Weile gebraucht, bis ich geantwortet habe. Nicht weil ich es nicht wusste, sondern weil ich ihr diesmal nicht nur vom Fußball erzählen wollte.",
    "„Ich glaube, ich war die letzten Wochen nervöser, als ich mir eingestehen wollte.“",
    "Sie hat geschrieben, ich soll die Rückfahrt genießen. Das versuche ich gerade.",
    "Wir brauchen noch viele Punkte. Und über meinen Vertrag weiß ich heute nicht wesentlich mehr als gestern. Aber zum ersten Mal seit Wochen habe ich das Gefühl, dass ich nicht sofort die nächste Entscheidung treffen muss.",
    "Ich habe Nele gefragt, ob sie heute Abend schon etwas vorhat."
  ]
},
    {
  "datum": "2027-07-10",
  "datumText": "10. Juli 2027, morgens",
  "ort": "Lohne",
  "titel": "Beim Bäcker",
  "text": [
    "Beim Bäcker hat mich heute ein Mann gefragt, ob wir jetzt eigentlich jeden Morgen trainieren. Ich hatte ihn schon ein paarmal auf der Tribüne gesehen.",
    "„Das ist der Plan“, habe ich gesagt.",
    "„Und der Thorsten? Kommt der wenigstens noch gucken?“",
    "Das wusste ich nicht. Ich hoffe es.",
    "Hinter mir stand ein Junge mit einem Lohne-Trikot. Er wollte wissen, ob Jakob auch in der Regionalliga noch die Tore schießt. Ich habe ihm gesagt, dass Jakob das bestimmt vorhat. Versprechen wollte ich ihm nichts.",
    "Der Mann hat seine Brötchen genommen und gesagt: „Ihr müsst nicht gleich wieder aufsteigen. Bleibt erst mal drin.“",
    "Das war mir lieber als die Frage nach dem nächsten Aufstieg.",
    "Auf dem Rückweg habe ich Nele getroffen. Ich habe ihr von dem Jungen erzählt.",
    "„Und du?“, hat sie gefragt. „Hast du eigentlich schon ein Trikot von Lohne?“",
    "Ich habe eins im Schrank. Getragen habe ich es noch nie.",
    "Neun Neue haben wir diesen Sommer geholt. Für mich sind das neun Namen, neun Verträge und eine Menge Fragen darüber, wie wir spielen wollen. Für den Mann beim Bäcker fehlt erst einmal Thorsten.",
    "Ich glaube, ich muss den Neuen nicht nur erklären, wie wir Fußball spielen. Ich muss ihnen auch zeigen, für wen.",
    "Nächste Woche fahren wir nach Oldenburg. Heute geht es erst einmal nach Velbert. Ich habe die Brötchen nach oben gebracht."
  ]
},
    {
      datum:'2027-07-02',datumText:'2. Juli 2027, abends',ort:'Lohne',titel:'Ein Platz in der Reihe',
      text:[
        'Michael hat die acht Verträge heute nebeneinander auf seinen Tisch gelegt. Sie haben nicht ganz draufgepasst. Den von Simone hat er auf die Fensterbank gelegt.',
        'Er ist mit dem Finger die Geburtsdaten entlanggegangen.',
        '„Elias, von denen ist ja keiner älter als vierundzwanzig.“',
        '„Simone ist achtzehn.“',
        '„Und wer zeigt denen jetzt, wo alles ist? Das hat doch immer Thorsten gemacht.“',
        'Daran hatte ich selber erst gestern Vormittag gedacht, als Boran-Firat mit seiner Tasche vor dem Heizungsraum stand. Christian Düker hat ihn dann mitgenommen und die anderen gleich dazu.',
        'Michael gefällt, was wir da zusammengestellt haben. Er hat es zweimal gesagt. Beim zweiten Mal hatte er schon den Taschenrechner in der Hand.',
        'Dann habe ich ihm von dem neunten erzählt. Oğuzcan Büyükarslan, dreiundzwanzig, gerade auf Probe bei uns. Linksfuß, spielt rechts, schnell. Ziemlich genau so einen hatte ich im Juni für Thomas auf den Zettel geschrieben. Mit seinem Berater sind wir uns einig. Oğuzcan überlegt noch.',
        'Michael hat sich die Prämien durchgelesen. Alle.',
        '„Im Januar habe ich zu dir gesagt, du wärst ein knallharter Verhandlungspartner.“',
        '„Ja.“',
        '„Da kannte ich diesen Berater noch nicht.“',
        'An der Tür hat er mich gefragt, ob ich mir das mit meinem eigenen Vertrag noch mal überlegt hätte. Ich habe gesagt, dass ich erst mal spielen will. Er hat genickt und weitergerechnet.',
        'Nele hat die acht gestern fotografiert, für die Seite vom Verein. Heute Abend hat sie mir die Bilder gezeigt.',
        '„Bei Mikail musste ich auf die Bank steigen.“',
        'Er ist einen Meter vierundneunzig.',
        '„Und der hier hat mich gefragt, ob ich auch neu bin.“',
        'Das war Drew. Er stand vorher in Louisville unter Vertrag. Nele hat ihm gesagt, dass sie hier wohnt, und da wollte er wissen, wo man in Lohne sonntags frühstücken kann. Ich hätte ihm den Bäcker genannt, bei dem ich sie kennengelernt habe. Den hatte sie ihm auch schon aufgeschrieben.',
        'Auf fast allen Bildern stehen sie ganz gerade. Nele hat aber weiterfotografiert, als sie dachten, sie wären fertig. Da hält Andrew das Trikot von Seung-Heon hoch, damit der sich seinen Namen hinten drauf ansehen kann. Dennis und Jonah reden mit den Händen. Wahrscheinlich ging es darum, wer von beiden stehen bleibt, wenn der andere nach vorne läuft.',
        '„Die mag ich lieber“, hat sie gesagt. „Der Verein nimmt bestimmt die geraden.“',
        'Ich habe gefragt, ob ich die anderen haben kann. Dann habe ich ihr von Oğuzcan erzählt.',
        '„Steht das schon fest?“',
        '„Nein. Ich wollte es dir vorher sagen.“',
        'Sie hat den Laptop ein Stück zur Seite geschoben.',
        '„Und wenn er absagt?“',
        '„Dann spielt Pedro erst mal weiter rechts und ich schreibe Thomas einen neuen Zettel.“',
        '„Bist du aufgeregt?“',
        '„Ja. Morgen kommt Havelse. Da sehe ich die meisten zum ersten Mal zusammen auf dem Platz.“',
        'Sie kann morgen nicht dabei sein, sie fotografiert eine Taufe. Ich soll ihr schreiben, wie es ausgegangen ist. Und ob Oğuzcan sich gemeldet hat.',
        'In der Reihe mit den Porträts hat sie ihm schon mal einen Platz frei gelassen, zwischen Boran-Firat und Simone.'
      ]
    },
    {
      datum:'2027-06-bis-juni',sortDatum:'2027-06-20T23:59',datumText:'Juni 2027',ort:'Lohne',titel:'Bis Juni',
      text:[
        'Ich weiß jetzt, was Nele am 8. Juli 2028 macht. Sie fotografiert eine Hochzeit.',
        'Wir saßen bei ihr am Tisch. Sie hatte den Kalender auf dem Laptop offen und wollte wissen, ob ich ihr beim Aussuchen der Bilder für das Brautpaar helfen würde. Die beiden wollten vorher ein paar Porträts von ihr sehen.',
        'Ich habe gesagt, dass ich da vielleicht gar nicht mehr hier bin.',
        '„Heute Abend, Elias. Die Bilder aussuchen.“',
        'Es hätte bessere Gelegenheiten gegeben, ihr das mit dem Vertrag zu erzählen.',
        'Lohne hat mir angeboten, noch einmal zu verlängern. Ich habe vorerst abgelehnt. Mein Vertrag läuft bis zum 30. Juni 2028. Bis dahin spielen wir eine ganze Saison Regionalliga. Von der haben wir noch keine einzige Minute gespielt.',
        '„Mir ist das zu früh, Nele. Ich weiß doch noch gar nicht, ob wir mit der Mannschaft die Klasse halten können.“',
        'Thorsten hört auf. Rechts suche ich immer noch jemanden. Ein paar von den Neuen kenne ich bisher nur aus dem Probetraining. Und im Januar haben wir gegen Zwickau schon mal gesehen, wie schnell das eine Liga höher geht. Wir haben 0:2 verloren und waren damit gut bedient.',
        '„Wem traust du es denn nicht zu?“',
        'Ich bin die Mannschaft im Kopf einmal durchgegangen. Bei jedem Einzelnen fällt mir etwas ein, warum er es schaffen kann. Ob es für alle zusammen über 34 Spiele reicht, weiß ich erst, wenn wir sie spielen.',
        '„Bei mir weiß ich es auch noch nicht“, habe ich gesagt.',
        'Im April habe ich in der Kabine gestanden und den Jungs nach dem 2:3 gegen Hemmingen zur Meisterschaft gratuliert. Wir hatten zu zehnt innerhalb von zwanzig Minuten eine 2:0-Führung verspielt. Ich habe mir das Spiel im Urlaub noch mal angesehen. Beim Anschlusstreffer denke ich jedes Mal, jetzt musst du was ändern, Elias. Und dann sehe ich mich da an der Linie stehen.',
        'Was sage ich denen im November, wenn wir dreimal hintereinander so ein Spiel verlieren? Ich würde gerne wissen, ob ich dann immer noch die richtigen Worte finde. Und ob ich beim nächsten Mal rechtzeitig sehe, was wir auf dem Platz ändern müssen.',
        '„Haben sie dir denn wenigstens mehr Geld angeboten?“',
        '„Nein.“',
        'Im Januar hat Michael mich noch einen knallharten Verhandlungspartner genannt. Da waren es 25 Euro mehr die Woche. Jetzt sind wir Meister und aufgestiegen, der Verein stellt auf Profis um, und bei mir sollte alles bleiben, wie es ist. Mit Nils rechne ich gerade jeden Vertrag dreimal durch. Bei meinem hätte ich mir gewünscht, dass das auch mal einer macht.',
        '„Das ärgert dich.“',
        '„Schon. Aber auch mit mehr Geld wäre es mir zu früh. Ich will mit den Jungs erst mal die Klasse halten. Und wenn wir im Frühjahr hier sitzen und ich sage, ich würde das gerne noch ein Jahr mit ihnen machen, dann möchte ich, dass du weißt, warum.“',
        '„Hast du schon mit jemandem darüber gesprochen?“',
        '„Mit dir jetzt.“',
        '„Ich meine, bevor du abgesagt hast.“',
        'Ich habe ihr von einem Telefonat mit Papa erzählt. Er hatte mir geraten, mir ein paar Tage Zeit zu lassen.',
        '„Ach, dein Vater wusste es.“',
        'Sie hat den Laptop ein Stück zu sich gezogen. Auf dem Bildschirm waren zwölf kleine Bilder von einem Mann am Hafen in Rotterdam. Ich kannte bisher nur das eine, auf dem er seine Kappe noch aufhat.',
        '„Nele, ich dachte, solange ich selber noch so unsicher bin, muss ich dich doch nicht auch noch …“',
        '„Was? Mitreden lassen?“',
        'Ich weiß bis jetzt nicht, wie ich den Satz zu Ende bringen wollte.',
        '„Ich hätte dir wahrscheinlich sogar geraten, noch zu warten“, hat sie gesagt. „Aber ich hätte schon gerne mit dir darüber geredet, als du selber noch nicht wusstest, was du machst.“',
        'Im Januar bin ich mit der Nachricht von der Verlängerung eine Treppe zu weit gelaufen. Damals konnte ich es kaum erwarten, wieder runterzukommen und ihr davon zu erzählen.',
        'Diesmal hatte ich mir für den Weg nach unten schon Antworten auf sämtliche Fragen zurechtgelegt. Auf die mit Papa war ich nicht gekommen.',
        '„Es tut mir leid, Nele.“',
        '„Mir auch. Ich hatte mich heute auf dich gefreut.“',
        'Das hat ziemlich wehgetan.',
        'Ich habe gefragt, ob ich gehen soll. Sie hat eine Weile überlegt.',
        '„Ich will die Bilder heute noch abschicken. Wenn du bleibst, dann hilf mir bitte.“',
        'Wir haben uns alle zwölf in groß angesehen. Auf dem siebten setzt er gerade die Kappe ab. Seine Haare stehen auf einer Seite hoch und er guckt Nele an, als hätte sie ihm gerade etwas ziemlich Unverschämtes vorgeschlagen. Das haben wir genommen.',
        'Als die Mail raus war, habe ich sie gefragt, ob sie nächstes Jahr eigentlich mehr Hochzeiten fotografieren möchte.',
        '„Ja. Meine Schwester hat mir einen Link zu einem Studio geschickt. Da kann man sich tageweise einmieten. Ich überlege, ob ich das mal ausprobiere.“',
        '„Wo denn?“',
        '„In Utrecht.“',
        'Ich muss ziemlich blöd geguckt haben.',
        '„Wie oft wärst du dann da?“',
        '„Weiß ich noch nicht.“ Sie hat den Laptop wieder aufgeklappt und zwischen uns gestellt.',
        '„Willst du mal sehen?“'
      ]
    },
    {
      "datum": "2027-06-20",
      "datumText": "20. Juni 2027, abends",
      "titel": "Eine Treppe über dir",
      "ort": "Lohne",
      "text": [
        "Es sind vierzehn Stufen von meiner Wohnung bis zu Neles Tür. Ich habe sie heute gezählt, weil ich mir für jede Stufe ein Wort zurechtlegen wollte.",
        "„Ich kann jetzt hier in Lohne genau das machen, wofür ich eigentlich wegwollte.“",
        "Dreizehn. Auf der letzten habe ich geklingelt.",
        "„Wir werden Profis.“",
        "Das war dann der ganze Satz.",
        "Nele hatte einen dieser kleinen Gummibälle in der Hand, mit denen sie Staub aus der Kamera pustet. Sie hat mir damit einmal ins Gesicht gepustet.",
        "„Noch mal.“",
        "„Blau-Weiß Lohne wird ein Profiverein. Michael hat es mir heute gesagt. Wir können mehr Leute für den Trainerstab holen. Spieler und Mitarbeiter sollen nach und nach Vollzeitverträge bekommen.“",
        "„Das heißt, du kannst jetzt morgens mit den Jungs auf den Platz?“",
        "„Wenn wir das mit den Verträgen hinbekommen, ja.“",
        "„Hier?“",
        "„Hier.“",
        "„Eine Treppe über mir?“",
        "„Auf dem Platz wäre mir lieber.“",
        "Sie hat mich am Hemd in die Wohnung gezogen.",
        "Eine Stunde später saßen wir immer noch auf dem Teppich zwischen ihren Fotos. Ich hatte ihr inzwischen einen kompletten Mittwoch erklärt. Vormittags Training, nach dem Essen mit zwei, drei Spielern ihre Szenen vom Wochenende anschauen. Und wenn sich dabei etwas ergibt, gehen wir noch mal raus. Einfach so. Die Schuhe stehen ja noch da.",
        "„Und wenn einer seinen Beruf lieber behalten möchte?“",
        "Ich hatte heute schon mit Nils darüber gesprochen, wen wir uns leisten können. Auf dem Teppich ist mir zum ersten Mal der Gedanke gekommen, dass sich vielleicht einer von den Jungs uns nicht leisten kann. Seine Stelle aufgeben für einen Vertrag, der womöglich nur ein Jahr läuft.",
        "Ich habe mir vorgenommen, bei den Gesprächen erst mal zu fragen, wie ihr Mittwoch im Moment aussieht.",
        "Als ich gehen wollte, hat Nele gefragt, was ich vorhin auf der Treppe vor mich hin gemurmelt habe. Ich habe ihr den langen Satz gesagt.",
        "„Den hättest du ruhig nehmen können.“",
        "„Ich war mir bei wegwollte nicht sicher.“",
        "„Wegen der Grammatik?“",
        "„Nein.“",
        "Sie ist die vierzehn Stufen mit hochgekommen."
      ]
    },
    {
      "datum": "2027-06-17",
      "datumText": "17. Juni 2027",
      "titel": "Die rechte Seite",
      "ort": "Lohne",
      "text": [
        "Thomas hat mir den Zettel zurückgeschoben. Ich sollte bitte noch einmal lesen, was ich da für die rechte Seite aufgeschrieben hatte.",
        "Linksfuß. Kann außen bleiben und nach innen ziehen. Letzter Pass. Hilft zur Not links hinten aus. Erfahrung. Im besten Fall ablösefrei.",
        "„Torwart hast du vergessen.“",
        "Ich habe den Zettel umgedreht.",
        "Am 29. Juni hört Thorsten auf. Ich kann gut verstehen, dass er selber bestimmen möchte, wann Schluss ist. Ich hätte nur gern noch ein Jahr Zeit gehabt, um mich an den Gedanken zu gewöhnen.",
        "Ich habe mir nachmittags das Spiel in Meppen angesehen. Erst sein Tor, dann die Sache mit den Handschuhen. Danach bin ich ein ganzes Stück zurückgegangen. Kurz vor der zweiten Halbzeit steht er da an der Linie und redet mit einem von unseren Jungs. Ich weiß noch, dass ich damals dachte, jetzt gibt er dem auch noch die letzten Anweisungen mit.",
        "Ich habe Thorsten angerufen, weil ich wissen wollte, worum es ging.",
        "„Keine Ahnung, Elias. Zeig mal.“",
        "Ich habe ihm die Stelle geschickt.",
        "„Ach so. Der wollte wissen, wo er mit seiner Freundin essen gehen kann. Die hatte Geburtstag.“",
        "Er hat mir den Namen von dem Restaurant auch noch geschickt.",
        "Für Thomas habe ich jetzt zwei Zeilen. Wir brauchen rechts jemanden, der an seinem Mann vorbeikommt. Und der beim zweiten Mal auch dann noch den Weg nach hinten macht, wenn er vorne den Ball wieder nicht kriegt.",
        "Den Namen vom Restaurant habe ich gespeichert."
      ]
    },
    {
      "datum": "2027-06-13",
      "datumText": "13. Juni 2027",
      "titel": "Die acht Sekunden davor",
      "ort": "Lohne",
      "text": [
        "Thomas und ich haben heute früh eine halbe Stunde lang über einen Rückpass gesprochen.",
        "Wir hatten die Aufnahmen angehalten, kurz bevor der Ball beim Innenverteidiger ankommt. Ich fand, der Sechser hätte sich drehen können. Thomas meinte, wenn er sich dreht, verlieren wir den Ball zwanzig Meter vor dem eigenen Tor.",
        "„Spul mal acht Sekunden zurück.“",
        "Da war zu sehen, wie der zweite Stürmer ihm im Rücken folgt. Unser Sechser schaut einmal über die linke Schulter. Dann geht er dem Ball zwei Schritte entgegen und spielt ihn sofort zurück. Der Stürmer läuft mit. Hinter ihm kann sich jetzt der Achter den Ball abholen.",
        "Ich hatte auf meinem Blatt „spielt zu viel zurück“ stehen.",
        "Auf der Liste für das Probetraining stehen inzwischen elf neue Namen. Allein für die Mitte habe ich mir heute David Pabón, Jelco Schamp, Mathéo Parmentier und Serkan Temin vorgenommen. Johannes Kerlen steht zweimal auf meinem Zettel, einmal bei den Innenverteidigern und einmal davor.",
        "Im Winter habe ich mich bei meinen Anrufen noch damit behelfen können, zu sagen, dass wir manchmal kaum genug Leute für zwei Mannschaften im Training haben. Diesmal fragen mich die Spieler, wo genau ich sie sehe. Einer hat mich gefragt, wem er denn den Platz wegnehmen soll.",
        "Ich war kurz davor, ihm einen Namen zu sagen.",
        "Jetzt habe ich für die nächste Einheit zwei kleine Felder aufgemalt. Auf dem einen spielen wir uns unter Druck hinten raus. Auf dem anderen müssen wir nach einem Ballverlust das Zentrum zumachen. Nach zehn Minuten tauschen wir. Ich will wissen, wer sich wieder anbietet, wenn ihm gerade vor allen anderen der Ball versprungen ist.",
        "Und ich möchte noch mal sehen, was Nico Thoben bei derselben Übung macht. Bei Nico hätte ich den Rückpass vermutlich einfach durchlaufen lassen.",
        "Das ärgert mich an der Sache am meisten."
      ]
    },
    {
      "datum": "2027-05-27",
      "datumText": "27. Mai 2027",
      "titel": "Das zweite Fahrrad",
      "ort": "Rotterdam",
      "text": [
        "Der Sattel musste drei Zentimeter höher. Das wollte Mama schon im Februar wissen. Jetzt hat sie sich neben die Garage gestellt und so lange zugesehen, bis Nele ihr versichert hat, dass sie mit beiden Füßen wieder auf die Erde kommt.",
        "Wir wollten ans Wasser. Auf dem Weg habe ich bei einem Fußballplatz angehalten, weil ich da früher oft gespielt habe. Bei dem zweiten war es Zufall. Beim dritten hat Nele gefragt, ob der Hafen eigentlich noch in Betrieb ist.",
        "Ich hatte um elf einen alten Mitspieler von Sparta anrufen wollen. Er kennt ein paar Jungs, deren Verträge im Sommer auslaufen. Wir hatten schon zweimal aneinander vorbeitelefoniert. Um fünf nach elf saß ich mit Nele auf einer Bank und hatte ihn endlich dran.",
        "„Was suchst du denn?“",
        "„Einen, der auch dann noch den Ball haben will, wenn ihn zwei im Rücken anlaufen.“",
        "„So wie du?“",
        "„Einen, der ihn dann auch wieder abgibt.“",
        "Er musste so lachen, dass ich kurz wieder siebzehn war.",
        "Als ich aufgelegt habe, war Nele weg. Die Fahrräder standen noch da. Ein Stück weiter unten am Kai hat sie einen älteren Mann fotografiert. Er sah direkt in die Kamera. Ich bin sitzen geblieben.",
        "Im Frühjahr hat sie mir erzählt, wie schwer ihr das fällt. Eine fremde Person ansprechen, ihr sagen, wie sie sich hinstellen soll, und dann aushalten, dass die einen die ganze Zeit ansieht.",
        "Der Mann hat sich auf dem kleinen Bildschirm sein Bild zeigen lassen. Danach hat er seine Ķappe abgesetzt und sich noch mal hingestellt.",
        "Auf dem Rückweg ist Nele vorausgefahren. Sie kannte inzwischen eine Abkürzung.",
        "Wir sind an keinem einzigen Fußballplatz vorbeigekommen."
      ]
    },
    {
      "datum": "2027-05-regionalliga",
      "datumText": "Nach dem Saisonrückblick im Mai 2027",
      "titel": "Der erste Dienstag",
      "sortDatum": "2027-05-16T23:00",
      "ort": "Lohne",
      "text": [
        "Ich habe heute zum ersten Mal „Regionalliga“ auf einen Trainingsplan geschrieben. Oben rechts, wo ich sonst das Datum eintrage. Das Datum weiß ich noch nicht.",
        "Michael hat mir den Saisonrückblick geschickt. Bei der Gesamtbewertung steht eine Eins mit einem Plus dahinter. Er schreibt, dass ich für diesen Verein zweifellos der richtige Trainer bin.",
        "Ich habe „zweifellos“ nachgeschlagen. Ich wusste ungefähr, was es heißt. Ich wollte es genau wissen.",
        "Ein Stück weiter unten steht, was wir nächste Saison schaffen sollen.",
        "„Klassenerhalt in der Regionalliga.“",
        "Ich habe Jürgen angerufen und ihn gefragt, was er am ersten Dienstag machen würde, wenn wir alle wieder da sind.",
        "„Erst mal gucken, wer alles wieder da ist.“",
        "Das Gespräch hätte ich mir sparen können. Ich saß seit einer halben Stunde vor der Kaderliste. Neben jeden Namen hatte ich zwei Kästchen gemalt. Eines für „Traue ich ihm die Regionalliga zu?“ und eines für „Brauchen wir auf der Position noch jemanden?“",
        "Im August waren schon vier Ligaspiele vorbei, als ich hier ankam. Die Jungs hatten sich längst umgezogen, als Jürgen mit mir in die Kabine kam. Ich weiß noch, dass ich die ganze Zeit den Autoschlüssel in der Hand hatte und mich nicht getraut habe, ihn irgendwo hinzulegen.",
        "Damals hätte ich viel dafür gegeben, hinterher zu erfahren, wer von denen mir die Oberliga zutraut.",
        "Heute durfte ich die Kreuze machen.",
        "Ich habe Nele beim Abendessen von der Liste erzählt. Sie wollte wissen, was ich bei Daniel angekreuzt habe.",
        "„Der ist sechzehn.“",
        "„Das weiß ich. Was hast du angekreuzt?“",
        "„Noch gar nichts.“",
        "Ich weiß, dass zwei Spiele ohne Gegentor verdammt wenig sind, um zu entscheiden, ob einer in der Regionalliga ins Tor gehört. Ich weiß auch, wie ich geguckt hätte, wenn mir mit sechzehn einer nach zwei solchen Spielen gesagt hätte, ich soll jetzt erst mal wieder zu den anderen Kindern.",
        "Nach dem Essen habe ich mir einen Ball genommen und Nele in der Küche gezeigt, was ich am ersten Dienstag ausprobieren will. Zwei Stürmer laufen den Torwart an. Einer unserer Innenverteidiger macht die Seite auf. Der Sechser muss sich so spät wie möglich aus dem Rücken des zweiten Stürmers lösen.",
        "„Wer bin ich?“, hat Nele gefragt.",
        "„Du bist der zweite Stürmer.“",
        "„Und wer ist im Tor?“",
        "„Daniel. Pass auf, wenn du jetzt hier rübergehst, kann Daniel mit dem ersten Kontakt …“",
        "Sie hat mir den Ball unter dem Fuß weggezogen.",
        "„Dann weißt du ja wenigstens, wer am Dienstag dabei ist.“",
        "Auf dem Trainingsplan steht jetzt unter Regionalliga ein einziger Name. Ich möchte sehen, welchen Pass er spielt."
      ]
    },
    {
      "datum": "2027-05-preisverleihung",
      "datumText": "Preisverleihung im Mai 2027",
      "titel": "Ein Tor",
      "sortDatum": "2027-05-16T22:00",
      "ort": "Lohne",
      "text": [
        "Beim dritten Mal ist Jakob gar nicht mehr richtig aufgestanden. Er hat sich mit beiden Händen auf der Tischkante abgestützt und erst mal abgewartet, ob sie wirklich wieder seinen Namen sagen.",
        "Sie haben.",
        "Spieler der Fans. Talent der Saison. Und das Tor der Saison hat er auch noch geschossen. Ausgerechnet das in Heeslingen. Nummer neunundzwanzig.",
        "Ich habe ihm beim Tragen geholfen.",
        "„Fehlt dir noch was, Völki?“",
        "„Ein Tor.“",
        "Unterm Strich hat er zweiunddreißig gemacht. Ich habe versucht, ihm die drei im Pokal noch mal einzeln zu verkaufen. Keine Chance.",
        "Thorsten hat mit fünfunddreißig die meisten Tore vorbereitet. Neun Stück. Irgendwer wollte wissen, ob er nächstes Jahr die zehn schafft. Er hat gesagt, das hängt ganz davon ab, wie oft er wieder ins Tor muss.",
        "Als Ilias Splinter zum Transfer der Saison gewählt wurde, habe ich meinen alten Trainer bei Sparta angeschrieben. Von ihm hatte ich im Januar den Tipp bekommen. Damals habe ich ihm ein Foto von der Unterschrift geschickt und einen Daumen zurückbekommen.",
        "Diesmal habe ich gewartet, bis Ilias mit am Tisch saß. Ich wollte ihm zeigen, wie gesprächig die Leute in Rotterdam sind.",
        "Es kam eine Sprachnachricht. Zwei Minuten und vierzehn Sekunden.",
        "Wir haben sie uns draußen vor dem Stadion angehört. Er wollte wissen, ob Ilias immer noch so früh den Kopf dreht, bevor er den Ball bekommt. Ob er sich inzwischen auch mit rechts nach innen traut. Und ob er in Lohne jemanden hat, mit dem er abends mal was unternehmen kann.",
        "Bei der letzten Frage hat mir Ilias das Handy aus der Hand genommen und selber geantwortet.",
        "Ich stand daneben und habe gemerkt, dass ich die ersten beiden Fragen ziemlich ausführlich hätte beantworten können."
      ]
    },
    {
      "datum": "2027-05-16",
      "datumText": "16. Mai 2027",
      "titel": "Die Null mit nach Hause",
      "ort": "Auf der Rückfahrt aus Heeslingen",
      "text": [
        "Daniel hat mich im Bus gefragt, ob er ein Foto von der Statistik haben kann. Ich habe ihm die Seite auf dem Laptop aufgemacht, auf der sein Name steht. Er wollte die andere. Die mit den beiden Vereinswappen.",
        "„Da steht doch gar nicht, dass du mitgespielt hast.“",
        "„Meine Mutter weiß das.“",
        "Er hat mit zwei Fingern das Bild auf seinem Handy größer gezogen. Links unter Heeslingen stand bei „Schüsse aufs Tor“ eine Zehn. Oben neben dem Wappen eine Null. Er hat so lange am Ausschnitt herumgeschoben, bis beides drauf war.",
        "Letzte Woche in Drochtersen drei aufs Tor. Heute zehn. Zwei Spiele, kein Gegentor. Ich habe ihn gefragt, ob seine Mutter sich für die Zahlen interessiert.",
        "„Die hat vor dem Spiel gesagt, wenn ich heute einen reinlasse, ist das auch nicht schlimm.“",
        "Er hat ihr das Foto geschickt. Ohne Text.",
        "Vorne im Bus hat Jakob noch mit Jonas Eilers darüber diskutiert, ob er beim 2:0 in der Mitte frei gewesen wäre. Jonas hatte das Tor selber gemacht und war zum Spieler des Spiels gewählt worden. Er hat Jakob ganz in Ruhe ausreden lassen.",
        "„Ja“, hat er dann gesagt.",
        "Wir sind mit 73 Punkten Meister. Zehn vor dem Zweiten. Einer ärgert sich über das eine Tor, das ihm fehlt, und einer schickt seiner Mutter eine Null.",
        "Ich habe Daniel gebeten, mir das Bild auch zu schicken.",
        "„Für Ihre Mutter?“",
        "Es war das erste Mal seit Wochen, dass mich einer gesiezt hat. Ich war so verdutzt, dass ich Ja gesagt habe.",
        "Mama hat eben geantwortet. Sie möchte wissen, wie der Junge heißt, der bei uns im Tor stand."
      ]
    },
    {
      datum:'2027-05-09',datumText:'9. Mai 2027, abends',ort:'Lohne',titel:'Die zwei sind für mich',
      text:[
        'Völki hat heute auf dem Weg in die Kabine zwei Finger hochgehalten. Ich habe ihm beide Daumen gezeigt. Er ist extra noch mal umgedreht.',
        '„Nicht die zwei von heute, Trainer. Die zwei, die noch fehlen.“',
        'Als ob ich das nicht wüsste.',
        'In der zehnten Minute legt er Nico das 2:0 auf. Da habe ich mich das erste Mal hingesetzt. Bis dahin hatte ich bei jeder Drehung von Jakob die Hände in den Jackentaschen zu Fäusten geballt. Ich habe das erst gemerkt, als ich den Stift rausholen wollte.',
        'Beim ersten Tor von ihm bin ich aufgesprungen. Beim zweiten habe ich mich zu Jürgen umgedreht und wir haben beide angefangen zu lachen. Über zwei Monate warten wir drauf, dass der Junge wieder von Anfang an spielen kann, und dann macht er das alles noch vor der Pause.',
        'Eine Minute vor Schluss macht Kai das 5:0. Ich wollte gerade zu Jürgen sagen, dass jetzt wohl nichts mehr anbrennt. Da höre ich von hinten Daniel Flick über den ganzen Platz brüllen, die Jungs sollen gefälligst wieder auf ihre Positionen gehen.',
        'Vor fünf Wochen haben wir überhaupt erst eine Jugendmannschaft bekommen. Jetzt ist der Junge mit sechzehn bei uns, steht zum ersten Mal für uns in einem Pflichtspiel im Tor und scheucht ein paar gestandene Oberligameister aus der Jubeltraube.',
        'Drei Schüsse auf sein Tor. Alle drei gehalten.',
        'Ich bin nach dem Abpfiff zu ihm rüber und habe ihn gefragt, ob er eigentlich mitbekommen hat, wie hoch wir führen.',
        '„Ja, Trainer. Aber für mich stand’s noch null zu null.“',
        'Da musste ich an unser Gespräch vor dem Spiel denken. Ich hatte ihm gesagt, dass er ruhig laut werden darf, auch wenn die anderen alle älter sind.',
        '„Und, Daniel? Hören sie auf dich?“',
        '„Beim zweiten Mal schon.“',
        'Auf der Rückfahrt hat mir Nils erzählt, was Jakob nach dem Spiel über mich gesagt hat. Dass ich ihm während der Verletzung beigestanden hätte und dass er hofft, mir das Vertrauen mit weiteren guten Spielen zurückzahlen zu können.',
        'An dem Wort „zurückzahlen“ bin ich hängen geblieben.',
        'Ich habe ihm eine Nachricht geschrieben. Viel zu lang. Dann noch eine, die sich beim zweiten Lesen angehört hat, als würde ich ihm erklären, wie man sich richtig bedankt. Die habe ich auch gelöscht.',
        'Zu Hause habe ich Nele davon erzählt.',
        '„Was hast du denn gemacht in den zwei Monaten?“, hat sie gefragt.',
        '„Ich weiß nicht. Wir haben viel telefoniert. Ein paarmal zusammen gegessen.“',
        '„Wo?“',
        '„Meistens beim Italiener. Mittwochs, wenn er mit der Reha fertig war. Da hatten wir manchmal eine Stunde, bevor die anderen kamen.“',
        'Nele hat mich so komisch angesehen.',
        '„Was denn?“',
        '„Mittwochs, Elias.“',
        'Ich hatte ihr im Februar von diesem einen Mittwoch bei Sparta erzählt. Wie ich frisch geduscht vor der Kabine gewartet hatte und die Jungs ohne mich essen gegangen waren. Mir ist das in den ganzen Wochen mit Jakob kein einziges Mal eingefallen.',
        '„Habt ihr denn immer über Fußball geredet?“',
        '„Am Anfang schon. Dann hat er angefangen, mich mit den deutschen Führerscheinfragen auf seinem Handy zu prüfen.“',
        'Ich kenne jetzt den Bremsweg bei fünfzig. Jakob musste mir allerdings erst erklären, was eine Gefahrenbremsung ist.',
        'Vorhin habe ich ihm doch noch geschrieben.',
        '„Danke für das, was du heute gesagt hast. Hat mir viel bedeutet. Aber du schuldest mir keine zwei Tore in Heeslingen.“',
        '„Weiß ich doch, Trainer. Die zwei sind für mich.“',
        'Ein paar Minuten später kam noch eine Nachricht.',
        '„Mittwoch trotzdem?“'
      ]
    },
    {
      datum:'2027-fruehjahr',sortDatum:'2027-04-25T23:59',datumText:'Nach der Meisterschaft 2027',ort:'Lohne',titel:'15:57 Uhr. Schon wieder.',
      text:[
        'Ich habe vorhin nachgesehen, ob Nils mir im Januar wirklich um genau dieselbe Uhrzeit geschrieben hat. Hat er.',
        'Um neun kam die Nachricht, dass ich die nationale A-Lizenz bestanden habe. Um 15:57 Uhr hat mir Nils mitgeteilt, dass der Vorstand den Lehrgang für die internationale C-Lizenz genehmigt hat. Diesmal war ich ein bisschen schneller als im Januar. Ich hatte die Karteikarten schon um halb drei gekauft.',
        'Nele hat die Packung aus der Einkaufstüte gezogen, einmal umgedreht und wieder reingelegt.',
        '„Die waren im Angebot“, habe ich gesagt.',
        '„Ich hab überhaupt nichts gesagt.“',
        '„Ich weiß.“',
        'Sie hat mich geküsst und dann gefragt, ob sie eine haben kann.',
        'Wir saßen am Küchentisch. Ich hatte den ganzen Stapel vom letzten Lehrgang vor mir und wollte ihr die erste Karte vom Januar zeigen. Vorne stand in meiner schönsten Schrift „Was möchtest du bis zum Sommer besser können?“',
        'Nele hat sie umgedreht.',
        'Auf der Rückseite standen inzwischen elf Namen, sechs davon in so kleiner Schrift, dass ich selber ein bisschen Mühe hatte. Sie hat mich gefragt, ob ich ihr eine von den Antworten vorlesen kann.',
        '„Lieber nicht. Ich weiß nicht, ob die Jungs das möchten.“',
        '„Deine reicht mir.“',
        'Mein Name stand da gar nicht drauf.',
        'Ich habe ziemlich lange überlegt. Dann habe ich ihr erzählt, dass ich in letzter Zeit beim Training manchmal schon Luft hole, um quer über den Platz zu brüllen, wo einer hinspielen soll. Und während ich noch einatme, spielt der einen Ball, auf den ich im Leben nicht gekommen wäre.',
        '„Und was möchtest du jetzt besser können?“',
        '„Ein bisschen länger einatmen.“',
        'Sie hat es auf die neue Karte geschrieben. Ich wollte sie mir nehmen, aber sie war noch nicht fertig.',
        '„Donnerstagabend gehört trotzdem mir.“',
        '„Abgemacht.“',
        'Auf dem Heimweg vom Einkaufen hatte ich mir schon überlegt, wie ich ihr erklären würde, warum ich gleich wieder anfangen will. Dass ich irgendwann jeden Morgen auf einem Trainingsplatz stehen möchte. Wie viel mir das bedeuten würde, doch noch im Profifußball zu arbeiten.',
        'Als ich ihr das gesagt habe, hat sie mich gefragt, ob ich eigentlich weiß, was sie bis zum Sommer besser können möchte.',
        'Ich hatte keine Ahnung.',
        '„Leute fotografieren, die wissen, dass ich sie fotografiere. Sobald mich einer anguckt, sage ich immer, er soll einfach so weitermachen wie vorher.“',
        '„Und was machst du, wenn er das nicht kann?“',
        '„Bisher? Meistens warte ich, bis er wieder wegguckt.“',
        'Die neue Karte liegt jetzt vor mir. Auf der Rückseite steht in ihrer Schrift „Donnerstag, 19 Uhr. Porträt von Elias.“',
        'Darunter hat sie noch etwas ergänzt.',
        '„Du darfst mich anschauen.“'
      ]
    },
    {
      datum:'2027-04-25',datumText:'25. April 2027, abends',ort:'Lohne',titel:'Auf der anderen Seite der Linie',
      text:[
        'Papas gutes Jackett hängt über einem Stuhl in meiner Küche. Aus der einen Tasche habe ich vorhin ein halbes Päckchen Taschentücher geholt. Aus der anderen noch eins, glaube ich.',
        'Ich wollte das unbedingt aufschreiben, bevor ich ins Bett gehe. Wie das war in den ersten zehn Sekunden.',
        'Ich weiß es schon nicht mehr.',
        'Ich weiß noch, dass ich Jürgen erklären wollte, was wir nach der Roten Karte hätten ändern müssen. Er hat mich an beiden Oberarmen gepackt und mir aus ungefähr fünf Zentimetern Entfernung gesagt, dass wir Meister sind. Ich habe ihn gefragt, wie Hildesheim gespielt hat. Er hat mich geschüttelt und es einfach noch mal gesagt.',
        'Dann habe ich Jakob gesucht.',
        'Als ich ihn gefunden habe, stand er ein Stück außerhalb von dem ganzen Haufen und hat sich die Schuhe ausgezogen. Ich dachte sofort, ihm tut wieder was weh.',
        '„Was ist los?“',
        '„Die sind voll Wasser, Trainer.“',
        'Er hat einen umgedreht und wir haben beide zugesehen, wie das Wasser rauslief.',
        '„Vier fehlen mir noch.“',
        '„Was denn?“',
        '„Tore. Für die dreißig.“',
        '„Dann wirst du dich in den letzten beiden Spielen ein bisschen beeilen müssen.“',
        'Er hat mich mit einem Schuh in jeder Hand in den Arm genommen. Daher kommt übrigens der Dreck hinten auf dem hellblauen Hemd. Mama hat zweimal gefragt.',
        'Nele hat das Foto von Papa bekommen, das sie machen wollte. Sie hat mir vorhin die ganze Serie gezeigt. Auf den ersten Bildern schaut er immer noch zur Bank. Auf dem nächsten hat Mama ihn am Ärmel. Dann zeigt sie mit dem Finger ungefähr in meine Richtung.',
        'Und auf dem letzten hält er zwei Finger im Mund.',
        'Papa kann so pfeifen, dass ich ihn früher bei Sparta quer über drei Plätze gehört habe. Zweimal kurz. Das hieß, ich sollte mich jetzt wirklich umziehen gehen, weil er schon eine ganze Weile im Auto saß.',
        'Ich habe ihn heute im Stadion gehört. Und ich weiß wieder, was ich gemacht habe. Ich habe, ohne mich umzudrehen, eine Hand hochgehalten und ihm fünf Finger gezeigt.',
        'Noch fünf Minuten.',
        'Mit vierundzwanzig.',
        'Später saßen wir zu viert bei mir in der Küche. Papa in einem von meinen Pullovern, Mama neben Nele über der Kamera. Irgendwann wollte Mama wissen, wie man damit ein Foto macht. Nele hat angefangen, ihr die Knöpfe zu erklären.',
        '„Welcher davon ist für das Foto?“',
        'Nele hat ihn ihr gezeigt.',
        '„Gut. Dann setz dich jetzt mal zu meinem Sohn.“',
        'Auf dem Bild habe ich die Augen zu. Nele küsst mich auf die Wange und unten links ist ziemlich viel von Mamas Daumen.',
        'Als wir eben allein waren, hat Nele mich gefragt, welches von den Bildern sie mir morgen groß ausdrucken soll.',
        '„Das von deiner Mutter also“, hat sie gesagt. „Den Daumen kann ich wegschneiden.“',
        'Ich habe sie gebeten, ihn dranzulassen.'
      ]
    },
    {
      "datum": "2027-04-14",
      "datumText": "14. April 2027",
      "ort": "Lohne",
      "titel": "Fußballschuhe",
      "text": [
        "Papa hat mich heute gefragt, was er am fünfundzwanzigsten anziehen soll.",
        "Ich habe ihm gesagt, dass wir noch elf Tage Zeit haben und ich ihm am Freitag vorher den Wetterbericht schicke.",
        "„Elias, ich wollte wissen, ob ich mein gutes Jackett mitbringen soll.“",
        "Jetzt weiß ich wenigstens, von wem ich das habe. Ich hatte heute Morgen schon zwei Hemden auf dem Bett liegen.",
        "Nele hat sich für das hellblaue entschieden. Sie hat es an den Schrank gehängt und sich auf die Stelle gesetzt, wo vorher das weiße lag.",
        "„Hast du dir schon überlegt, was du machst, wenn ihr gewinnt?“",
        "„Ich glaube, ich suche erst mal Jakob.“",
        "„Und dann?“",
        "Ich habe ihr erzählt, dass ich als Junge ziemlich genau wusste, wie das gehen würde. Ich würde beim Abpfiff den Ball mitnehmen. Alle anderen würden zum Torwart rennen und ich würde schnell den Ball unter mein Trikot stecken. Sonst nimmt den am Ende noch der Schiedsrichter mit.",
        "„Und wo stehst du in dem Moment?“",
        "„Ungefähr am Mittelkreis.“",
        "„Das ist aber ein ganz schönes Stück von deiner Bank.“",
        "Da habe ich zum ersten Mal gemerkt, dass ich in der Vorstellung immer noch Fußballschuhe anhabe.",
        "Ich habe lange gedacht, wenn ich irgendwann wieder jeden Morgen zum Fußball fahren könnte, wäre mir ziemlich egal, auf welcher Seite der Linie ich stehe. Inzwischen weiß ich, dass ich morgens unglaublich gern Trainer bin. Für die ersten zehn Sekunden nach so einem Abpfiff hätte ich trotzdem gern beides.",
        "Nele hat eine Weile mit dem untersten Knopf von meinem Hemd gespielt.",
        "„Soll ich dir sagen, was ich mir für den Fall schon überlegt habe?“",
        "„Ja.“",
        "„Ich stelle mich mit der Kamera auf die andere Seite. Alle werden zum Ball gucken. Ich will ein Foto von deinem Vater, wenn er dich sucht.“",
        "Ich habe Papa vorhin noch mal angerufen. Er bringt das Jackett mit."
      ]
    },
    {
      "datum": "2027-04-11",
      "datumText": "11. April 2027",
      "ort": "Auf der Rückfahrt aus Egestorf",
      "titel": "Das erste Tor noch mal",
      "text": [
        "Lucas hat gerade gebeten, ob er auf meinem Laptop sein erstes Tor für Lohne sehen kann. Ich bin bis zur sechsten Minute der Nachspielzeit vorgegangen. Er hat sich das 4:2 zweimal angesehen und dann gesagt, er möchte jetzt bitte das erste Tor noch mal sehen.",
        "„Das war doch dein erstes.“",
        "„Unser erstes, Elias.“",
        "Ich bin zurück in die fünfzehnte Minute. Lucas legt auf, Ilias macht das 1:1. Auf dem Bildschirm sieht man am unteren Rand noch ein Stück von meiner Jacke. Ich zeige mit beiden Händen irgendwohin. Ich hoffe sehr, dass es ungefähr die Richtung ist, in die Lucas den Ball spielt.",
        "„Mach mal langsam.“",
        "An der Stelle, an der Ilias losläuft, hat Lucas mit dem Fingernagel auf den Bildschirm getippt.",
        "„Wie in Spelle.“",
        "Ich habe das Spiel aus Spelle aufgemacht. Pedro hing inzwischen über der Rückenlehne und Ilias saß auf der anderen Seite vom Gang. Wir haben die beiden Tore ein paarmal hintereinander laufen lassen. Dann haben sie angefangen, darüber zu streiten, wer von den beiden den anderen zuerst gesehen hat.",
        "Vor sechs Wochen habe ich mir nach Wilhelmshaven den ganzen Abend den Kopf darüber zerbrochen, wie ich Lucas beibringen soll, was Jakob macht. Ich hatte sogar schon die Szenen für ihn zusammengeschnitten.",
        "Heute hat mir Lucas gezeigt, was er mit Ilias macht.",
        "Die drei sind inzwischen wieder hinten. Ich habe eben den Ordner mit den Szenen für Lucas aufgemacht. Er heißt „Jakob“.",
        "Das ist mir beim Speichern tatsächlich nicht aufgefallen."
      ]
    },
    {
      datum:'2027-02-28-abends',datumText:'28. Februar 2027, abends',ort:'Lohne',titel:'Wie lange ist eigentlich irgendwann?',
      text:[
        'Auf dem Heimweg habe ich mir ausgemalt, wie schön es wäre, einmal im Leben drei richtig gute Mittelstürmer zu haben. Bis zur Haustür war ich bei zwei. Dem dritten hätte ich ja auch erklären müssen, warum er sonntags auf der Tribüne sitzt.',
        'Nele hat mir aufgemacht und mir ein Geschirrtuch in die Hand gedrückt. Sie hatte gekocht. Ich war mit Abtrocknen dran.',
        '„War’s schlimm?“',
        '„Sieben von zehn.“',
        '„So schlimm?“',
        '„Sieben von zehn Schüssen waren von außerhalb des Strafraums.“',
        '„Ach, Elias.“',
        'Ich hätte ihr gern erklärt, warum Lucas heute da vorne so allein war. Ich habe ihn selbst in die Mitte gestellt. Und dann habe ich von draußen immer wieder mit beiden Händen angezeigt, er soll sich den Ball weiter hinten holen. Wer ihn vorne kriegen sollte, wenn Lucas ihn hinten holt, habe ich ihm offenbar freigestellt.',
        'Marko verletzt. Jakob verletzt. Jakub gesperrt. Die drei Namen hatte ich nach dem Abpfiff sofort parat. Für die Frage, was ich in der halben Stunde vor der Pause eigentlich gemacht habe, musste ich mir erst das Spiel noch mal ansehen.',
        'Irgendwann beim Abtrocknen habe ich gesagt, dass ich gern mal bei einem Verein arbeiten würde, bei dem man im Winter einen Stürmer holen kann, bevor man dringend einen braucht.',
        'Nele hat das Wasser abgestellt.',
        '„Wie lange ist eigentlich irgendwann?“',
        '„Was?“',
        '„Du sagst immer, irgendwann willst du in Portugal arbeiten. Irgendwann in Brasilien. Ich hab mich gefragt, wie lange das von heute aus ist.“',
        '„Bis zum Sommer achtundzwanzig bin ich hier.“',
        '„Ich weiß, wie lange dein Vertrag läuft.“',
        'Sie hat mir den letzten Teller gegeben. Ich habe ihn abgetrocknet und wieder zu den nassen gestellt.',
        'Als Michael mir im Januar den Vertrag angeboten hat, habe ich auf dem Heimweg schon überlegt, gegen wen wir im Sommer testen könnten. Heute habe ich zum ersten Mal überlegt, ob ich hier auch noch unterschreiben würde, wenn wir aufsteigen und Nils mir dann sagt, für die Regionalliga haben wir ungefähr genauso viel Geld wie jetzt.',
        '„Ich weiß es nicht, Nele.“',
        '„Okay.“',
        '„Wie lange hast du denn gedacht?“',
        '„Bis vor zwei Wochen war mir das ziemlich egal.“',
        'Ich habe sie angesehen.',
        '„Also, ob du nach Portugal gehst oder nach Brasilien. Dass du hierbleibst, war mir schon ein bisschen länger wichtig.“',
        'Wir haben uns in ihrer Küche auf den Boden gesetzt, mit dem Rücken an die Schränke. Nach einer Weile hat sie mir erzählt, dass sie mit ihrer Schwester im Herbst ein paar Tage ans Meer fahren will. Die beiden wollten heute Morgen die Wohnung buchen.',
        '„Und dann habe ich bei der Suche drei Erwachsene eingegeben. Einfach so. Ich hab dich ja noch nicht mal gefragt.“',
        '„Wann im Herbst?“',
        '„Das ist jetzt wirklich das Erste, was du wissen willst?“',
        'Ich habe mein Handy aus der Tasche gezogen. Nele hat angefangen zu lachen. Sie dachte, ich wollte in den Spielplan schauen.',
        'Ich wollte ihr das Foto zeigen, das Mama mir heute Morgen geschickt hat. Es zeigt zwei Fahrräder vor der Garage in Rotterdam. Darunter steht auf Niederländisch eine Frage, die ich Nele dann übersetzt habe.',
        '„Wie groß ist sie eigentlich?“'
      ]
    },
    {
      datum:'2027-02-28',datumText:'28. Februar 2027',ort:'Lohne',titel:'Wie geht es dir, Jakob?',
      text:[
        'Gestern Abend habe ich bei Nele auf dem Sofa ausgerechnet, wie viele Spiele Jakob noch machen könnte, wenn es bei den sieben Wochen bleibt. Ich war gerade zum dritten Mal beim Spielplan, als sie mir über die Schulter geschaut hat.',
        '„Und wie geht’s ihm?“',
        '„Sieben Wochen, wenn wir Glück haben. Es können auch drei Monate werden.“',
        '„Das hast du mir unten an der Tür schon erzählt.“',
        'Ich habe das Handy auf den Tisch gelegt. Ich wusste es wirklich nicht.',
        'Nach dem Training hatte ich mit dem Physio gesprochen, mit Jürgen, mit Nils und zwischendurch auch mit Jakob. Ich hatte ihn gefragt, bei welcher Bewegung es passiert war und ob ihn jemand nach Hause fahren konnte.',
        'Nele hat ihre Füße unter meine Beine geschoben. Die waren eiskalt. Wir haben eine Weile so dagesessen, und dann habe ich ihr von einem Mittwoch bei Sparta erzählt.',
        'Mittwochs sind wir nach dem Training immer zusammen essen gegangen. In der Reha war ich meistens früher fertig als die anderen. Also habe ich geduscht und vor der Kabine gewartet. An dem Mittwoch kam einer nach dem anderen raus, jeder wollte wissen, wie lange es bei mir noch dauert. Ich habe bestimmt achtmal dieselbe Antwort gegeben.',
        'Und dann sind sie alle essen gegangen.',
        '„Bist du ihnen hinterher?“',
        '„Nein.“',
        '„Warum nicht?“',
        '„Ich wusste nicht, ob ich noch mitgemeint war.“',
        'Den Satz habe ich gestern zum ersten Mal laut gesagt. Nele hat meine Hand genommen. Irgendwann habe ich gemerkt, dass ich mit ihrem Daumen immer wieder dieselbe kleine Bewegung mache, als würde ich auf dem Handy durch den Spielplan blättern.',
        'Heute Morgen habe ich Jakob angerufen.',
        '„Wie geht es dir, Jakob?“',
        '„Der Spezialist hat gesagt …“',
        '„Ich weiß. Wie geht’s dir?“',
        '„Ach so.“',
        'Dann hat er erst mal ordentlich geflucht. Über diese blöde Drehung im Training. Über die vier Tore, die ihm noch bis dreißig fehlen. Und darüber, dass er ausgerechnet gegen Wilhelmshaven zuschauen muss. Im Hinspiel hat er denen beide Tore eingeschenkt.',
        'Ich hatte mir für den Fall, dass er Angst um seine Zukunft hat, gestern Abend allerhand zurechtgelegt. Jakob war vor allem stinksauer, weil er sich für heute einen dritten Treffer gegen Wilhelmshaven ausgerechnet hatte.',
        'Als wir schon fast fertig waren, hat er noch gefragt, ob er nachher zur Besprechung kommen kann.',
        '„Klar. Warum fragst du?“',
        '„Du hast gestern in die Gruppe geschrieben, alle, die heute spielen, sollen eine Viertelstunde früher da sein.“',
        'Ich habe nachgesehen. Genau so hatte ich es geschrieben.',
        '„Jakob?“',
        '„Ja?“',
        '„Wenn du magst, komm noch ein bisschen früher. Ich würde gerne wissen, wie du heute das dritte Tor gemacht hättest.“',
        'Vorhin hat er mir zwei Ausschnitte aus dem Hinspiel geschickt. Unter dem ersten steht, ich soll auf Pause drücken, sobald Kai den Kopf hebt.',
        'Ich habe jetzt dreimal zu spät auf Pause gedrückt. Ich gucke immer auf Jakob.'
      ]
    },
    {
      datum:'2027-02-14',datumText:'14. Februar 2027',ort:'Lohne',titel:'Bis zu deiner Tür',
      text:[
        'Ich habe Nele heute Abend gefragt, ob ich sie nach Hause bringen darf. Wir standen vor unserer Haustür.',
        '„Wie weit denn?“',
        '„Bis zu deiner Tür.“',
        'Sie hat mir den Schlüssel gegeben.',
        'Ein paar Stunden vorher saß ich noch in der Kabine und habe auf meinem Handy nachgesehen, ob es wirklich elf Punkte sind. Ich hatte die Tabelle schon auf dem Rechner offen. Völkerding macht sein 26. Tor und der andere Jakob steht zum zweiten Mal in dieser Saison im Tor und spielt zum zweiten Mal zu null. Ich hätte Sieve am liebsten mit nach draußen genommen, damit er hört, wie die Leute über ihn reden.',
        'Nele hat am Ausgang gewartet. Als ich bei ihr war, hat sie mir erst mal den Kragen hinten aus der Jacke gezogen. Dann wollte sie wissen, ob ich heute Abend mit ihr essen gehe.',
        '„Gerne. Soll ich was mitbringen?“',
        '„Elias, ich möchte mit dir ausgehen.“',
        '„Ach so.“',
        '„Es ist Valentinstag.“',
        '„Ja. Ich weiß.“',
        'Ich wusste es seit ungefähr einer Sekunde.',
        'Beim Essen hat sie mir erzählt, dass sie heute in der zweiten Halbzeit zum ersten Mal in ihrem Leben bei einem Fußballspiel auf die Uhr geschaut und sich gewünscht hat, dass es endlich vorbei ist.',
        '„Wenn die noch eins machen, frage ich dich heute nicht mehr. Das hab ich mir fest vorgenommen.“',
        '„Und wenn ich dich gefragt hätte?“',
        'Sie hat ein Stück Brot durch die Soße gezogen und sich mit der Antwort ziemlich viel Zeit gelassen.',
        '„Elias, ich wohne seit Monaten eine Treppe unter dir. Ich glaube, ich kann inzwischen ganz gut einschätzen, wie schnell du bist.“',
        'Auf dem Rückweg hat sie ihre Hand in meine Manteltasche gesteckt. Meine war schon drin.',
        'Und dann standen wir vor ihrer Wohnung. Genau da, wo sie im Januar das Foto von mir gemacht hat, als ich ihr von der Verlängerung erzählt habe.',
        '„Darf ich dich küssen?“',
        '„Ja.“',
        'Mitten im Kuss ging das Licht im Treppenhaus aus. Ich habe hinter ihrem Rücken nach dem Schalter getastet und bei ihr geklingelt.',
        'Ich weiß jetzt, wie es sich anfühlt, wenn jemand beim Küssen anfängt zu lachen.',
        'Oben habe ich die Schuhe ausgezogen. Da hat es bei mir geklingelt.',
        '„Hast du was vergessen?“',
        '„Nein“, hat sie gesagt. „Ich wollte dich auch noch nach Hause bringen.“'
      ]
    },
    {
      "datum": "2027-01-27",
      "datumText": "27. Januar 2027",
      "ort": "Lohne",
      "titel": "Donnerstags um sieben",
      "text": [
        "Nele wollte wissen, was ich Lucas eigentlich geantwortet habe. Auf die Frage, was ich abends mache.",
        "Wir standen im Treppenhaus. Ich hatte noch die Jacke an und sie hielt mir meine blaue Tasse hin, die seit letztem Donnerstag bei ihr stand.",
        "„Ich hab ihm von dir erzählt.“",
        "„Ach.“",
        "Ich habe dann ziemlich schnell hinterhergeschoben, dass es um den Sprachunterricht ging. Sie hat so lange gewartet, bis ich mich selbst reden hörte.",
        "„Sprachunterricht, Elias?“",
        "Als ich hier ankam, habe ich donnerstags meistens schon um halb sieben am Tisch gesessen. Vokabelheft, zwei Stifte, Kaffee. Ich wollte auf keinen Fall, dass sie das Gefühl hat, ich würde ihre Zeit verschwenden.",
        "Letzte Woche haben wir uns eine Stunde lang Fotos von ihrer ersten eigenen Kamera angesehen. Mir fällt gerade auf, dass ich nicht mal weiß, wo das Heft ist.",
        "„Und was genau hast du ihm über mich erzählt?“",
        "„Dass ich nach unserem ersten Donnerstag auf dem Heimweg vom Training schon ausgerechnet habe, wie oft ich noch schlafen muss, bis wieder Donnerstag ist.“",
        "Das habe ich auf Niederländisch gesagt. Ein bisschen feige vielleicht.",
        "Sie hat mir die Tasse wieder aus der Hand genommen.",
        "„Tot morgen, Elias. Om zeven uur.“"
      ]
    },
    {
      datum:'2027-01-28',datumText:'28. Januar 2027',ort:'Lohne',titel:'Vollzählig',
      text:[
        'Ich habe vorhin „Jetzt sind wir vollzählig“ auf meinen Trainingsplan geschrieben. Dann habe ich es wieder durchgestrichen.',
        'Wir sind einundzwanzig. Zwei Torhüter, neunzehn Feldspieler. Wer mir im August gesagt hätte, dass ich im Januar darüber nachdenke, was ich bei einer Übung mit dem überzähligen Mann mache, dem hätte ich wahrscheinlich einen Kaffee ausgegeben.',
        'Gestern hat Ilias Splinter unterschrieben. Bis 2029. Im Test gegen Garbsen hätte ich ihn nach dem 1:0 fast auf Niederländisch angebrüllt. Wir haben beide in den Niederlanden Fußball gelernt, er bei AZ, ich bei Sparta. Und wenn ich von der Seitenlinie „Ilias!“ rufe, dreht sich Jürgen jetzt manchmal zu mir um.',
        'Ich freue mich auf die Arbeit mit ihm. Ich glaube, das darf ich auch an einem Tag schreiben, an dem ich immer wieder an Serhat Yüksel und Ignacio Cuffaro denken muss.',
        'Für die beiden geht es nach dem Probetraining bei uns nicht weiter.',
        'Bei Sparta konnte ich als Jugendspieler am Ende einer Einheit von der anderen Seite des Platzes erkennen, wen der Trainer noch sprechen wollte. Er nahm die Hand aus der Jackentasche und winkte mit zwei Fingern. Auf dem Weg zu ihm hat man im Kopf das ganze Training noch mal gespielt.',
        'Seit ich auf der anderen Seite stehe, gehe ich zu den Spielern hin. Die paar Meter kann ich ihnen abnehmen.',
        'Heute Abend habe ich Nele erzählt, dass der Kader für die Rückrunde steht. Sie hat gefragt, ob ich jetzt alle habe, die ich brauche.',
        '„Ja“, habe ich gesagt. Diesmal musste ich über das deutsche Wort ein bisschen länger nachdenken, obwohl ich es kannte.',
        'Am Sonntag kommt Bersenbrück. Gegen die haben wir im August mein erstes Ligaspiel gemacht. Damals haben sie viermal Pfosten oder Latte getroffen. Papa hat vorhin gefragt, ob die Tore in Lohne genauso breit sind wie dort.',
        'Die Übung für morgen steht übrigens. Neun gegen neun und ein freier Mann, der immer mit der Mannschaft spielt, die den Ball hat. Die beiden Torhüter sind auch dabei.',
        'Auf dem Trainingsplan steht jetzt oben einfach „21“.'
      ]
    },
    {
      datum:'2027-01-03',datumText:'3. Januar 2027',ort:'Lohne',titel:'Noch ein Jahr',
      text:[
        'Ich bin vorhin eine Treppe zu weit nach oben gelaufen. Aus Gewohnheit. Eigentlich wollte ich zuerst bei Nele klingeln.',
        'Michael Lehmann und ich haben uns heute geeinigt. Ich bleibe bis zum 30. Juni 2028 bei Blau-Weiß. Er hat mich einen knallharten Verhandlungspartner genannt. Ich bekomme jetzt 25 Euro mehr die Woche.',
        'Über die 15 Prozent mehr bei einem Aufstieg haben wir auch gesprochen. Da musste ich aufpassen, dass ich nicht schon wieder anfange, ihm die Tabelle zu erklären. Die kennt er.',
        'Auf dem Heimweg habe ich überlegt, seit wann ich eigentlich wusste, dass ich bleiben will. Im August hätte ich gesagt, ich brauche mindestens eine ganze Vorbereitung mit der Mannschaft. Die ersten vier Ligaspiele waren schon vorbei, als ich hier ankam. Einmal würde ich gern vom ersten Training im Sommer an dabei sein.',
        'Das stimmt immer noch.',
        'Ich bin also wieder eine Treppe runter.',
        '„Ich habe verlängert.“',
        '„Wie lange?“',
        '„Bis Juni achtundzwanzig.“',
        '„Dann lohnt es sich ja langsam, dir vernünftiges Deutsch beizubringen.“',
        '„Ich dachte, das machen wir schon?“',
        '„Ich wollte erst wissen, ob sich die Investition lohnt.“',
        'Sie hatte die Tür noch in der Hand. Dann hat sie mich gefragt, ob ich für einen Moment so stehen bleiben könnte. Hinter mir fiel das Licht durchs Treppenhausfenster. Sie hat ihre Kamera geholt.',
        'Ich wollte das Bild gleich sehen. Auf dem kleinen Bildschirm war vor allem zu erkennen, dass ich ziemlich breit gegrinst habe.',
        '„Das kannst du doch keinem zeigen.“',
        '„Hatte ich auch nicht vor.“',
        'Heute Abend hat sie es mir geschickt. Ich habe es an Mama weitergeleitet. Die hat sofort angerufen.',
        'Ich hatte ganz vergessen, ihr zu sagen, dass ich verlängert habe.'
      ]
    },
    {
      datum:'2027-01-02',datumText:'2. Januar 2027',ort:'Lohne',titel:'15:57 Uhr',
      text:[
        'Gestern habe ich mir nach dem Telefonat mit Mama vorgenommen, mich erst mal in Ruhe über die B-Lizenz zu freuen. Ich finde, bis heute um 15:57 Uhr ist mir das ganz gut gelungen.',
        'Da kam die Nachricht von Nils Schlüter. Der Vorstand hat zugestimmt. Ich habe mit dem Lehrgang für die nationale A-Lizenz angefangen.',
        'Im September, als ich wegen der B-Lizenz gefragt habe, war ich gerade zweieinhalb Wochen hier. Damals habe ich mir vorher aufgeschrieben, wie ich auf Deutsch erklären kann, warum sich das für den Verein lohnt. Den Zettel habe ich eben zwischen den Karteikarten wiedergefunden.',
        '„Ich möchte lernen, wie ich jedem Spieler helfen kann.“',
        'Ausgerechnet das Wort „jedem“ hatte ich damals zweimal unterstrichen.',
        'Ich habe versucht, mich an die letzten Einzelgespräche vor der Winterpause zu erinnern. Bei den meisten wusste ich noch ziemlich genau, was ich den Jungs gesagt hatte. Was sie mir geantwortet hatten, fiel mir schon schwerer.',
        'Auf die erste Karte für den neuen Lehrgang habe ich eine Frage geschrieben.',
        '„Was möchtest du bis zum Sommer besser können?“',
        'Die Rückseite lasse ich frei. Da kommt die Antwort drauf.'
      ]
    },
    {
      "datum": "2027-01-01",
      "datumText": "1. Januar 2027",
      "ort": "Lohne",
      "titel": "Die Karte mit dem Kaffeefleck",
      "text": [
        "Ich habe die nationale B-Lizenz bestanden. Nele hat gefragt, ob die Kaffeemühle jetzt auch eine bekommt.",
        "Ich hatte Nele ein Foto von der Karteikarte geschickt. Auf der einen Seite ist ein halbes Fußballfeld, auf der anderen steht in meiner schönsten Handschrift „Wo kann ich dich anspielen?“ Unten rechts ist ein brauner Halbkreis. Die Tasse muss damals noch nass gewesen sein.",
        "Im Oktober hatte ich für dieselbe Frage einen ganzen Satz über den Deckungsschatten gebraucht. Dann hat Nele den Zucker hinter der Mühle verschwinden lassen. Seitdem muss ich beim Training manchmal an meine Küche denken.",
        "In der Nachricht von Nils Schlüter stand auch, dass ich jetzt die nationale A-Lizenz machen kann. Ich hatte die Anfrage an den Vorstand im Kopf schon halb formuliert, da klingelte mein Telefon.",
        "„Und?“, fragte Mama. „Hast du dich gefreut?“",
        "Ich wollte ihr gerade erklären, wie das mit der nächsten Lizenz läuft. Dann ist mir aufgefallen, dass ich ihr noch gar nicht geantwortet hatte.",
        "„Ja, Mama. Sehr.“",
        "Wir haben noch eine Weile telefoniert. Danach habe ich die Karte aus dem Stapel gezogen und mit einem Magneten an den Kühlschrank gehängt. Als Nele später zum Kaffee kam, hat sie einen Stift genommen und unter meine Frage ihre Antwort geschrieben.",
        "„Donnerstags. Hier.“"
      ]
    },
    {
      "datum": "2026-12-13",
      "datumText": "13. Dezember 2026",
      "ort": "Lohne",
      "titel": "Die Rückfahrkarte",
      "text": [
        "Meine Mutter wollte wissen, wie lange ich über Weihnachten bleibe. Ich hatte die Rückfahrt schon rausgesucht. Die Hinfahrt noch nicht.",
        "„Das ist ja mal was Neues“, sagte sie.",
        "Früher habe ich in den Ferien immer versucht, noch einen Tag in Rotterdam rauszuhandeln. Einmal habe ich bei meinen Großeltern meinen Pass hinter die Heizung geschoben. Oma hat mir beim Suchen geholfen. Ich bin mir ziemlich sicher, dass sie wusste, wo er war.",
        "Heute wollte Mama vor allem wissen, ob sie für Heiligabend mit mir rechnen kann. Kann sie. Dann hat sie das Telefon an Papa weitergereicht.",
        "„Vier zu null“, sagte er. „Dreimal dieser Jakob. Wann darf eigentlich mal ein anderer?“",
        "Ich habe ihm erklärt, dass Kai auch getroffen hat. Das wusste er. Er wollte mich nur ein bisschen ärgern. Inzwischen kennt er die halbe Mannschaft.",
        "Jetzt ist es still hier. Bis zum nächsten Ligaspiel am 31. Januar sind es sieben Wochen. Auf dem Küchentisch liegen meine Karteikarten für die B-Lizenz. Ich habe sie eben in die Schublade gelegt. Für heute reicht es, dass ich weiß, wo sie sind.",
        "Das Foto vom Fan-Tag steht inzwischen in einem schlichten Eichenrahmen auf meinem Schreibtisch. Als ich es eingerahmt habe, habe ich auf die Rückseite mit Bleistift „Lohne, 15. November 2026“ geschrieben. Darunter „Foto von Nele Winter“. Das macht meine Oma mit allen Bildern. Sonst weiß hinterher keiner mehr, wer hinter der Kamera stand.",
        "Vorhin kam von unten eine Nachricht. „Diesen Donnerstag bei mir? Ich koche.“",
        "Ich habe „Gerne“ geschrieben. Dann wollte ich wissen, wann wir uns nach den Feiertagen zum nächsten Mal zum Kaffee treffen würden.",
        "Der erste Donnerstag nach Weihnachten ist Silvester."
      ]
    },
    {
      "datum": "2026-12-10",
      "datumText": "10. Dezember 2026",
      "ort": "Lohne",
      "titel": "Acht Minuten",
      "text": [
        "Nele hat heute meine Karteikarten für die B-Lizenz vom Tisch geräumt. Sie brauchte Platz für zwölf Fotos von ihrer Schwester.",
        "Auf dem ersten sitzt ihre Schwester in Utrecht am Küchenfenster. Eine Hand um die Kaffeetasse, die andere unter dem Kinn. Auf dem zweiten auch. Beim vierten habe ich angefangen, auf die Tasse zu achten.",
        "„Du sollst eins aussuchen“, sagte Nele.",
        "Ich habe das genommen, auf dem ihre Schwester lacht. Nele hat es sofort umgedreht. „Das nimmt jeder.“",
        "„Warum fragst du mich dann?“",
        "„Weil du bei einem Fußballspiel acht Minuten zurückspulst, wenn du wissen willst, warum einer plötzlich ganz allein vor dem Tor steht.“",
        "Also haben wir die Bilder noch mal der Reihe nach hingelegt. Auf dem Foto kurz vor dem Lachen schaut ihre Schwester direkt in die Kamera. Am unteren Bildrand sieht man gerade noch, wie sie eine zweite Tasse über den Tisch schiebt.",
        "„Die war für mich“, sagte Nele.",
        "Sie möchte eine kleine Serie über die Leute machen, bei denen sie morgens einfach in der Küche sitzen kann. Im Januar will sie damit anfangen. Ich habe gefragt, wie viele Küchen sie schon hat.",
        "„Mit deiner drei. Wenn ich darf.“",
        "Ich habe ihr einen Schlüssel angeboten. Ich weiß bis jetzt nicht, wie ich auf die Idee gekommen bin. Sie wohnt eine Treppe tiefer.",
        "„Klingeln reicht erst mal, Elias.“",
        "Etwas später, an der Wohnungstür, habe ich sie noch gefragt, ob das mit dem Bestellen in Utrecht geklappt hat.",
        "„Ja. Der Kellner hat die ganze Zeit Niederländisch mit mir gesprochen.“",
        "Darauf bin ich diese Woche ziemlich stolz."
      ]
    },
    {
      datum:'2026-11-15',datumText:'15. November 2026',ort:'Lohne',titel:'Das Foto',
      text:[
        'Heute vor genau drei Monaten habe ich hier unterschrieben. Heute waren meine Eltern zum ersten Mal bei einem Spiel, bei dem ich der Trainer war.',
        'Gestern Abend hat Papa sich noch die Tabelle erklären lassen. Heute hat er sich nach fünf Minuten über den Schiedsrichter beschwert. Er lernt schnell.',
        'Mama hat sich einen Schal von Blau-Weiß gekauft. Ihr sei kalt, hat sie gesagt. Sie hatte schon einen um.',
        'Ich hatte Nele erzählt, dass Fan-Tag ist. Ich dachte, vielleicht kommt sie zur zweiten Halbzeit. Als ich am Stadion ankam, hockte sie mit der Kamera schon an der Bande.',
        'Beim 1:0 von Leo habe ich kurz zur Tribüne geschaut. Papa hat mit beiden Händen einen Pass in die Luft gezeichnet. Ich hätte zu gern gehört, wie er Mama erklärt hat, was Jakob da gerade gemacht hat.',
        'Nach dem Abpfiff habe ich Nele meinen Eltern vorgestellt. „Du bist also die junge Frau, die ihm Deutsch beibringt“, sagte Mama auf Englisch. „Ich versuche es zumindest“, sagte Nele auf Niederländisch.',
        'Beim Essen kamen die beiden irgendwann auf die Geschichte mit dem Fußball und dem Aquarium in Mosambik. Die hatte ich in keiner der drei Sprachen erzählen wollen.',
        'Als meine Eltern schon wieder auf dem Weg nach Rotterdam waren, schickte Nele mir die Bilder. Erst Jakob nach seinem Tor. Dann die Jungs vor den Fans.',
        'Und dann kam noch eins.',
        'Ich stehe an der Seitenlinie, die Hände in den Manteltaschen. Hinter mir sitzen Mama und Papa. Keiner von beiden schaut auf den Ball.',
        'Vor vier Jahren saßen wir zu dritt in einem Behandlungszimmer. Ich weiß noch, dass ich mich bei ihnen entschuldigt habe. Sie waren meinetwegen in Rotterdam geblieben und jetzt würde ich es doch nicht zu den Profis schaffen.',
        'Ich hatte ganz vergessen, was Papa damals gesagt hat. Heute, als ich ihn da auf dem Foto neben Mama sitzen sah, fiel es mir wieder ein.',
        '„Elias, wir wollten dir doch bloß beim Spielen zusehen.“',
        'Ich habe Nele gefragt, ob sie mir das Bild ausdrucken kann.',
        '„Hab ich schon. Du brauchst nur noch einen Rahmen.“'
      ],
      fotos:[
        {nach:8,datei:'fantag-tor.webp',alt:'Jakob jubelt mit ausgebreiteten Armen vor dem Tor.',zeile:'65. Minute · Jakob Völkerding trifft zum 2:0.'},
        {nach:8,datei:'fantag-team.webp',alt:'Die Lohner Spieler applaudieren den Fans an der Bande.',zeile:'Nach dem Abpfiff · Ein Dank an die Tribüne.'},
        {nach:10,datei:'fantag-eltern.webp',alt:'Elias verfolgt das Spiel. Hinter ihm schauen seine Eltern lächelnd zu ihm hinüber.',zeile:'Für Elias · Das Bild für den Rahmen.'}
      ]
    },
    {
      datum:'2026-10-04',datumText:'4. Oktober 2026',ort:'Lohne',titel:'Die blaue Tasse',
      text:[
        'Ich habe zweimal abgespült.',
        'Beim ersten Mal bin ich nach zwölf Minuten ins Englische gerutscht. Diesen Donnerstag habe ich fast vierzig geschafft. Nele behauptet, ich hätte einfach weniger geredet.',
        'Vor unserem ersten Treffen habe ich mir zwei Tassen aus einer kleinen Töpferei gegönnt. Eine sandfarbene und eine dunkelblaue, bei der die Glasur am Henkel ein bisschen verlaufen ist. Eigentlich brauchte ich nur eine zweite Tasse. Dann habe ich noch eine Handmühle gekauft. Die hat ungefähr so viel gekostet wie vier Wochen Kaffee beim Bäcker. Das habe ich mir im Laden jedenfalls ausgerechnet. Die Bohnen habe ich dabei vergessen.',
        'Nele hat sich für die blaue entschieden. Diese Woche hatte ich sie ihr schon hingestellt.',
        'Wir wollten für Utrecht üben, wie sie im Café bestellt. Irgendwann fragte sie, was „gezellig“ genau heißt. Ich habe es auf Deutsch versucht, bis sie auf den Apfelkuchen gezeigt hat, auf die beiden Tassen und dann einmal mit dem Finger einen Kreis um uns beide gemacht hat. „So hier?“',
        'Ja. So hier.',
        'Für die nationale B-Lizenz sitze ich im Moment abends am selben Tisch. Auf die Vorderseite einer Karteikarte zeichne ich eine Übung. Auf die Rückseite kommt die Frage, die ich den Jungs auf dem Platz stellen will. Auf Deutsch. Das dauert meistens länger als die Zeichnung.',
        'Donnerstag habe ich Nele eine Karte vorgelesen. „Wie kannst du dich aus dem Deckungsschatten deines Gegenspielers lösen?“ Sie hat mich angesehen und gefragt, ob der Junge, dem ich das sagen will, auch gerade Deutsch lernt.',
        'Dann hat sie die Kaffeemühle zwischen uns gestellt und den Zucker dahintergeschoben. Ich musste mich zur Seite lehnen, um ihn zu sehen. Jetzt steht auf der Karte nur noch „Wo kann ich dich anspielen?“ Die Mühle hat sich also schon gelohnt.',
        'Heute haben wir Verden 2:1 geschlagen. Wir sind Tabellenführer. Ich wollte mir vor dem Schlafengehen noch einmal ansehen, warum wir nach dem Anschlusstreffer so viel Mühe hatten. Stattdessen habe ich die Zugverbindungen nach Bremen rausgesucht. Nächstes Wochenende haben wir spielfrei.',
        'Ich würde Nele gern fragen, ob sie mitkommt. Ich habe mir schon überlegt, wie ich ihr auf Deutsch erklären kann, was mich an der Bremer Altstadt interessiert.',
        'Den Satz kriege ich hin. Bei „Hast du Samstag schon was vor?“ hänge ich noch.'
      ]
    },
    {
      datum:'2026-09-20',datumText:'20. September 2026',ort:'Lohne',titel:'Die gehen auf mich',
      text:[
        'Heute Morgen hat mich beim Bäcker zum ersten Mal jemand als Trainer erkannt. Ein älterer Herr, der hinter mir in der Schlange stand. Er fragte, ob Jakob heute wieder zwei macht. Das habe ich verstanden. Ich habe gesagt, ich frage ihn gleich.',
        'Dann zeigte er auf meine Brötchen und sagte: „Die gehen auf mich.“',
        'Ich habe ihm die Tüte gegeben.',
        'Die Frau hinter der Theke musste sich kurz umdrehen. Der Mann hat mir die Tüte wieder in die Hand gedrückt und bezahlt. Da habe ich es dann auch verstanden.',
        'Draußen vor der Tür wartete eine Frau mit zwei Kaffeebechern. „Du wohnst doch über mir.“ Das war mir ein bisschen peinlich. Wir haben uns schon dreimal im Treppenhaus gegrüßt. Sie heißt Nele. Sie hat mir erklärt, was der Mann gesagt hat, und mich den Satz gleich noch mal sagen lassen. Dann hielt sie mir einen der beiden Becher hin. „Vorsicht“, habe ich gesagt. „Jetzt weiß ich, was das kostet.“',
        'Wir sind zusammen nach Hause gelaufen. Nele fährt im November zu ihrer Schwester nach Utrecht. Sie möchte einmal dort in einem Café etwas bestellen, ohne dass ihr sofort jemand auf Englisch antwortet. Ich weiß ziemlich genau, wie sie sich fühlt.',
        'Donnerstag trinken wir bei mir Kaffee. Die erste halbe Stunde reden wir Deutsch, die zweite Niederländisch. Wer ins Englische wechselt, spült ab.',
        'Jakob hat übrigens wirklich zwei gemacht. Ich hoffe, der Mann ist nächsten Sonntag wieder da.'
      ]
    },
    {
      datum:'2026-09',datumText:'Anfang September 2026',ort:'Lohne',titel:'Gut zwei Wochen',
      text:[
        'Ich bin jetzt gut zwei Wochen hier und kenne die Wege ungefähr, auf dem Platz wie in der Stadt. Drei Spiele, zwei Siege, ein Unentschieden. Das hätte ich am 15. August sofort genommen.',
        'Die ersten vier Ligaspiele gehören mir nicht. Neun Punkte hatte die Mannschaft schon, als ich unterschrieben habe. Jürgen ist 63 und hat mehr Fußball gesehen als ich. Ich frage ihn oft und merke mir, was er antwortet.',
        'Über das 5:2 reden alle wegen Jakob. Zu Recht, er trifft und trainiert auch so. Ich habe mir am nächsten Tag trotzdem zuerst angesehen, wie Leo Bredol sich bewegt hat. Ein Tor vorbereitet, eins selbst gemacht, und dazwischen viele Wege, die in keinem Bericht stehen.',
        'Unser Fußball ist noch ein anderer als der in meinem Kopf. Wir verteidigen im Block und kontern, weil das zu den Jungs passt. Kurz und geduldig hinten heraus, das kommt später. Im Training sehe ich, dass sie die Laufwege der anderen langsam erkennen. Beim Aufbau zögern sie noch, da mache ich die Übungen wieder einfacher.',
        'Ajlen ist 16 und war diese Woche einer der Besten im Training. Auf ihn freue ich mich.',
        'Nächste Woche bereiten wir Hildesheim vor. Und den Lehrgang für die B-Lizenz habe ich auch bekommen. Meine Mutter wird fragen, ob ich genug schlafe.'
      ]
    }
  ],

  /* Spielberichte eines erfundenen Lokalblatts. Nur belegte Spieldaten, keine erfundenen Zitate. "datum" ist der Spieltag. */
  presse:[
    {
      datum:'2028-02-25',erschienen:'Samstag, 26. Februar 2028',blatt:'Rostocker Hafenblatt',
      titel:'Hansas Bank dreht das Spiel gegen Hertha',
      unterzeile:'Bazzoli und Guttau treffen in der Schlussphase zum 2:1, auch die Vorlagen kommen von Einwechselspielern',
      text:[
        'ROSTOCK. Hansa Rostock hat am Freitagabend Hertha BSC nach Rückstand mit 2:1 geschlagen. 29.000 Zuschauer sahen bei Wind, Nieselregen und drei Grad im Ostseestadion, wie Luca Bazzoli und Julian Guttau das Spiel in den letzten 15 Minuten drehten. Hertha war als Tabellenvierter angereist und spielt um den Aufstieg.',
        'Elias van der Meer musste auf den gesperrten Diogo Coelho verzichten, Florian Bohnert verteidigte rechts. Dani Pérez begann für Tobias Raschl, der sich zu Wochenbeginn leicht verletzt hatte. Rostock bestimmte die erste Halbzeit, ging aber ohne Tor in die Pause. Dann kam Jakob Völkerding für Leon Dajaku.',
        'In der 57. Minute traf Gustav Christensen aus kurzer Entfernung volley zum 0:1. Die Vorlage gab Oluwajimi Adetokunbo-Adelenu, den Hertha sechs Minuten vorher eingewechselt hatte. Van der Meer hatte kurz davor Raschl gebracht, nun folgte Guttau. In der 68. Minute kamen auch Bazzoli und David Kopacz.',
        'Neun Minuten später schoss Bazzoli eine Vorlage von Raschl volley in den Winkel. In der 86. Minute spielte Völkerding den Ball zu Guttau, der ihn zum 2:1 über Torwart Marius Gersbeck hob. Raschl wurde zum Spieler des Spiels gewählt. Das Spiel kam ohne eine einzige Karte aus.',
        'Aus zwölf Ligaspielen unter van der Meer hat Rostock nun 24 Punkte geholt. Mit insgesamt 34 Punkten ist Hansa vorerst Neunter, 15 Punkte vor Dynamo Dresden auf Platz 16. Dresden hat ein Spiel weniger. Am Samstag, dem 4. März, spielt Rostock um 13 Uhr bei Tabellenführer Borussia Mönchengladbach. Coelho darf dann wieder mitspielen.'
      ],
      daten:'Tore: 0:1 Christensen (57., Vorlage Adetokunbo-Adelenu), 1:1 Bazzoli (77., Vorlage Raschl), 2:1 Guttau (86., Vorlage Völkerding). Schüsse: Rostock 11 (6 aufs Tor), Hertha 10 (7). xG: 1,36 zu 0,92. Großchancen: 1 zu 1. Ballbesitz: Rostock 57 Prozent, Hertha 43 Prozent. Ecken: 5 zu 9. Karten: keine. Zuschauer: 29.000.'
    },
    {
      datum:'2028-02-19',erschienen:'Montag, 21. Februar 2028',blatt:'Rostocker Hafenblatt',
      titel:'Ein Punkt an der Bremer Brücke',
      unterzeile:'Hansa spielt 0:0 beim VfL Osnabrück, Lukas Wallner wird Spieler des Spiels',
      text:[
        'OSNABRÜCK. Hansa Rostock hat am Samstag beim VfL Osnabrück 0:0 gespielt und einen Punkt mitgenommen. Die Gastgeber hatten die besseren Chancen, Rostock traf zweimal Pfosten oder Latte. Im elften Ligaspiel unter Elias van der Meer blieb die Mannschaft zum sechsten Mal ohne Gegentor.',
        'Van der Meer änderte seine Startelf gegenüber dem 1:0 gegen Cottbus auf drei Positionen. Mohannad Abu Taha kehrte nach seiner Gelbsperre zurück, dazu begannen Benno Dietze und Leon Dajaku. Ahmet Gürleyen, Dani Pérez und Jakob Völkerding rückten dafür aus der Elf.',
        'Osnabrück bestimmte die erste halbe Stunde und hatte die einzige Großchance der Partie. Stürmer Robin Meißner kam zu den besten Gelegenheiten, ein Tor gelang ihm nicht. Lukas Wallner spielte ab der 15. Minute mit einer Gelben Karte und verteidigte bis zum Schluss. Er wurde zum Spieler des Spiels gewählt.',
        'Zur Pause kamen Pérez und Völkerding, nach einer knappen Stunde auch Julian Guttau. Rostock hatte danach mehr vom Spiel und am Ende 63 Prozent Ballbesitz. Allein Abu Taha brachte 100 Pässe zum Mitspieler. Guttau gab drei Schüsse ab, so viele wie kein anderer Rostocker.',
        'Hansa ist mit 31 Punkten Neunter, einen Punkt vor Osnabrück. Auf Platz 16 steht Dynamo Dresden mit 19 Punkten. Am Freitag kommt um 18:30 Uhr der Tabellendritte Hertha BSC ins Ostseestadion. Diogo Coelho sah in der 75. Minute Gelb und ist für dieses Spiel gesperrt.'
      ],
      daten:'Tore: keine. Schüsse: Osnabrück 13 (4 aufs Tor), Rostock 8 (4). xG: 1,22 zu 0,34. Großchancen: 1 zu 0. Ballbesitz: Osnabrück 37 Prozent, Rostock 63 Prozent. Ecken: 7 zu 5. Gelb: Faber (9.), Wiemann (47.), Will (63.), Münst (89.), Jacobsen (90.) für Osnabrück, Wallner (15.), Dirkner (20.), Carstens (41.), Coelho (75.) für Rostock.'
    },
    {
      datum:'2028-02-11',erschienen:'Samstag, 12. Februar 2028',blatt:'Rostocker Hafenblatt',
      titel:'Carstens trifft nach neun Minuten',
      unterzeile:'Hansa schlägt Energie Cottbus 1:0 und hat jetzt 13 Punkte Vorsprung auf Platz 16',
      text:[
        'ROSTOCK. Hansa Rostock hat am Freitagabend im Ostseestadion gegen Energie Cottbus 1:0 gewonnen. Innenverteidiger Florian Carstens schoss in der 9. Minute das einzige Tor. Tobias Raschl bereitete es in seinem zweiten Spiel für Hansa vor.',
        'Elias van der Meer hatte seine Mannschaft auf zwei Positionen verändert. Für den gesperrten Mohannad Abu Taha verteidigte Lukas Wallner links, Ahmet Gürleyen rückte in die Innenverteidigung. Jakob Völkerding stand zum ersten Mal in der 2. Bundesliga in der Startelf. Er begann in der Spitze, David Otto auf dem rechten Flügel.',
        'Nach der Führung hatte Rostock lange mehr vom Spiel und kam auf 62 Prozent Ballbesitz. Zweimal traf die Mannschaft Pfosten oder Latte. Völkerding gab fünf Schüsse ab, so viele wie kein anderer Rostocker. In der 55. Minute nahm van der Meer die verwarnten Carstens und Wallner vom Platz, Franz Pfanne und Florian Bohnert kamen.',
        'In der Schlussphase drängte Cottbus auf den Ausgleich. Torwart Luca Unbehaun hielt die Führung fest, beide Mannschaften hatten am Ende 15 Schüsse und sechs davon aufs Tor. In der 83. Minute wechselte van der Meer den 16-jährigen Niklas Agathon ein, für ihn war es der zweite Einsatz in der 2. Bundesliga. Carstens wurde zum Spieler des Spiels gewählt.',
        'Mit 30 Punkten ist Hansa vorerst Neunter. Auf Platz 16 steht Dynamo Dresden mit 17 Punkten und einem Spiel weniger, Cottbus ist mit 16 Punkten Siebzehnter. Am Samstag, dem 19. Februar, spielt Rostock um 13 Uhr beim VfL Osnabrück. Bohnert fehlt dann wegen einer Gelbsperre.'
      ],
      daten:'Tor: 1:0 Carstens (9., Vorlage Raschl). Schüsse: Rostock 15 (6 aufs Tor), Cottbus 15 (6). xG: 1,07 zu 1,19. Großchancen: 2 zu 1. Ballbesitz: Rostock 62 Prozent, Cottbus 38 Prozent. Ecken: 8 zu 8. Gelb: Carstens (3.), Wallner (34.), Coelho (39.), Gürleyen (76.), Bohnert (82.), Völkerding (85.) für Rostock, Manu (2.), Plath (55.), Ogbemudia (90.) für Cottbus.'
    },
    {
      datum:'2028-02-05',erschienen:'Montag, 7. Februar 2028',blatt:'Rostocker Hafenblatt',
      titel:'Darmstadt reicht ein Tor',
      unterzeile:'Hansa verliert 0:1 beim Tabellenvierten, Tobias Raschl beginnt im ersten Spiel nach seinem Wechsel',
      text:[
        'DARMSTADT. Hansa Rostock hat am Samstag beim Tabellenvierten Darmstadt 98 mit 0:1 verloren. Rory Wilson schoss in der 62. Minute das einzige Tor. Zuvor hatte Rostock dreimal nacheinander auswärts gewonnen.',
        'Elias van der Meer änderte seine Startelf gegenüber dem 3:1 in Bielefeld auf einer Position. Tobias Raschl, erst am Dienstag aus Dresden gekommen, spielte für Benno Dietze im Mittelfeld. Die erste Halbzeit war ausgeglichen. Zur Pause kam Jakob Völkerding für Mathis Lambourde.',
        'In der 57. Minute wechselte van der Meer doppelt, Dietze und Julian Guttau ersetzten Raschl und Andu Kelati. Fünf Minuten später bereitete Noah Weißhaupt das 1:0 vor. Es war die einzige Großchance der Partie. Weißhaupt wurde zum Spieler des Spiels gewählt.',
        'Nach dem Rückstand spielte Rostock offensiver, in der 70. Minute kamen auch Luca Bazzoli und Leon Dajaku. Die Mannschaft brachte sieben ihrer elf Schüsse aufs Tor, genauso viele wie Darmstadt. Von 15 Flanken kam eine an. Bester Rostocker war Innenverteidiger Florian Carstens.',
        'Hansa bleibt mit 27 Punkten Elfter und hat zehn Punkte Vorsprung auf Dynamo Dresden auf Platz 16. Am Freitag kommt um 18:30 Uhr Energie Cottbus ins Ostseestadion, der Tabellensiebzehnte hat 16 Punkte. Mohannad Abu Taha ist nach seiner Gelben Karte aus Darmstadt für dieses Spiel gesperrt.'
      ],
      daten:'Tor: 1:0 Wilson (62., Vorlage Weißhaupt). Schüsse: Darmstadt 13 (7 aufs Tor), Rostock 11 (7). xG: 1,55 zu 1,00. Großchancen: 1 zu 0. Ballbesitz: Darmstadt 52 Prozent, Rostock 48 Prozent. Ecken: 11 zu 5. Gelb: Hawighorst (34.), Richter (54.), Nürnberger (59.), Sickinger (80.), Lührs (90.+5) für Darmstadt, Abu Taha (48.) für Rostock.'
    },
    {
      datum:'2028-02-01',erschienen:'Mittwoch, 2. Februar 2028',blatt:'Rostocker Hafenblatt',
      titel:'Hansa holt Tobias Raschl kurz vor Transferschluss',
      unterzeile:'Der Mittelfeldspieler kommt aus Dresden und unterschreibt bis 2031',
      text:[
        'ROSTOCK. Hansa Rostock hat kurz vor dem Ende der Wechselfrist noch einmal zugegriffen. Tobias Raschl kommt vom Ligakonkurrenten Dynamo Dresden. Der 27-Jährige kostet 96.000 Euro Ablöse und hat am Dienstag einen Vertrag bis zum 30. Juni 2031 unterschrieben. In Dresden wäre seiner im Sommer ausgelaufen.',
        'Raschl spielt im zentralen Mittelfeld, vor der Abwehr oder etwas weiter vorn. Ausgebildet wurde er bei Borussia Dortmund. Seine Stärken sind Technik, Passspiel und Ausdauer, dazu kann er Ecken und Freistöße treten.',
        'Die 2. Bundesliga kennt er gut. Vor seiner Zeit in Dresden spielte er für den 1. FC Kaiserslautern und Preußen Münster. In dieser Saison stand er achtmal in Dynamos Startelf und wurde einmal eingewechselt, dabei kam er auf ein Tor und eine Vorlage. Im Oktober fehlte er drei Wochen wegen einer Bänderzerrung im Knie.',
        'Trainer Elias van der Meer hat damit in einer Phase mit vielen Spielen eine Möglichkeit mehr für die Mitte. Dort begannen zuletzt Jonas Dirkner, Benno Dietze und Dani Pérez. Der Spanier ist bis zum Sommer aus Valladolid ausgeliehen.',
        'Raschl wechselt vom Sechzehnten zum Elften der Tabelle. Zum ersten Mal für Hansa spielen könnte er am Samstag um 13 Uhr bei Darmstadt 98. Sechs Tage später kommt Energie Cottbus ins Ostseestadion.'
      ],
      daten:'Position: Zentrales Mittelfeld. Alter: 27. Bisheriger Verein: Dynamo Dresden. Ablöse: 96.000 Euro. Vertrag: bis 30. Juni 2031.'
    },
    {
      datum:'2028-01-30',erschienen:'Montag, 31. Januar 2028',blatt:'Rostocker Hafenblatt',
      titel:'Otto an allen drei Toren beteiligt',
      unterzeile:'Hansa gewinnt 3:1 bei Arminia Bielefeld, es ist der dritte Auswärtssieg nacheinander',
      text:[
        'BIELEFELD. Hansa Rostock hat am Sonntag beim Tabellensechsten Arminia Bielefeld 3:1 gewonnen. David Otto schoss ein Tor und bereitete die beiden anderen vor. Er wurde zum Spieler des Spiels gewählt.',
        'Elias van der Meer stellte gegenüber dem 0:0 gegen Köln dreimal um. Florian Carstens, Benno Dietze und Mathis Lambourde rückten in die Startelf. Seine Mannschaft begann vorsichtig und wurde nach einer Viertelstunde offensiver. In der 19. Minute legte Otto auf Dietze ab, der zum 1:0 traf. Elf Minuten später schoss Otto nach Vorlage von Jonas Dirkner selbst das 2:0. Es war sein achtes Pflichtspieltor in dieser Saison.',
        'Zur Pause kamen Ahmet Gürleyen für den verwarnten Lukas Wallner und Jakob Völkerding für Lambourde. Otto spielte jetzt auf dem rechten Flügel. Bielefeld hatte nach dem Wechsel mehr vom Spiel und schlug insgesamt 32 Flanken, sechs davon kamen an.',
        'Das 3:0 machte ein Einwechselspieler: Luca Bazzoli war seit zwölf Minuten auf dem Platz, als er in der 76. Minute nach Ottos zweiter Vorlage traf. In der 90. Minute verkürzte Lucas Hermes für die Arminia.',
        'Rostock brachte zehn seiner 14 Schüsse aufs Tor. Mit 27 Punkten ist die Mannschaft jetzt Elfter. Dresden und Cottbus haben auf den Plätzen 16 und 17 jeweils 16 Punkte. Am Samstag um 13 Uhr spielt Hansa beim Tabellenvierten Darmstadt 98.'
      ],
      daten:'Tore: 0:1 Dietze (19., Vorlage Otto), 0:2 Otto (30., Vorlage Dirkner), 0:3 Bazzoli (76., Vorlage Otto), 1:3 Hermes (90.). Schüsse: Bielefeld 9 (5 aufs Tor), Rostock 14 (10). xG: 1,17 zu 1,22. Großchancen: 1 zu 2. Ballbesitz: Bielefeld 52 Prozent, Rostock 48 Prozent. Ecken: 7 zu 4. Gelb: Momuluh (37.), Kunze (58.), Jensen (81.), Felix (87.) für Bielefeld, Abu Taha (6.), Dirkner (27.), Wallner (44.) für Rostock.'
    },
    {
      datum:'2028-01-22',erschienen:'Montag, 24. Januar 2028',blatt:'Rostocker Hafenblatt',
      titel:'Elf Ecken, sechzehn Schüsse, ein Punkt',
      unterzeile:'Hansa bestimmt das Spiel gegen den 1. FC Köln und kommt über ein 0:0 nicht hinaus',
      text:[
        'ROSTOCK. Hansa Rostock und der 1. FC Köln haben sich am Samstagmittag 0:0 getrennt. Im ersten Heimspiel des Jahres hatte die Mannschaft von Elias van der Meer 61 Prozent Ballbesitz und gab sechzehn Schüsse ab. Köln kam auf sechs Schüsse.',
        'Vier Tage nach dem Sieg in Magdeburg veränderte van der Meer seine Startelf auf drei Positionen. Ahmet Gürleyen verteidigte für Florian Carstens, Luca Bazzoli begann im Mittelfeld für Benno Dietze, Leon Dajaku auf dem rechten Flügel für Julian Guttau.',
        'Die Kölner standen mit fünf Mann in der letzten Reihe. Acht Rostocker Schüsse wurden geblockt, von 27 Flanken kamen drei an. Fünf Bälle gingen aufs Tor, Marvin Schwäbe hielt sie alle. Die meisten Versuche hatten Dani Pérez und Andu Kelati mit je vier. Einmal traf Hansa Aluminium, einmal Köln.',
        'Zur Pause kam Jakob Völkerding zu seinem ersten Einsatz im Ostseestadion. In der 76. Minute stellte van der Meer offensiver um, das Tor fiel trotzdem nicht. Hinten ließ Rostock wenig zu. Gürleyen war der beste Mann seiner Mannschaft, Luca Unbehaun blieb zum vierten Mal im siebten Ligaspiel unter dem neuen Trainer ohne Gegentor.',
        'Hansa hat 24 Punkte und ist vorerst Dreizehnter. Der Vorsprung auf Cottbus beträgt acht Punkte, Energie hat ein Spiel weniger. Am Sonntag, dem 30. Januar, spielt Rostock um 13.30 Uhr bei Arminia Bielefeld.'
      ],
      daten:'Tore: keine. Schüsse: Rostock 16 (5 aufs Tor), Köln 6 (2). xG: 0,88 zu 0,22. Großchancen: 0 zu 0. Ballbesitz: Rostock 61 Prozent, Köln 39 Prozent. Ecken: 11 zu 2. Gelb: Gürleyen (61.), Pérez (77.), Wallner (89.), Bohnert (90.+5) für Rostock, Sebulonsen (86.), Skhiri (90.+2) für Köln.'
    },
    {
      datum:'2028-01-18',erschienen:'Mittwoch, 19. Januar 2028',blatt:'Rostocker Hafenblatt',
      titel:'Drei Wechsel zur Pause, drei Punkte in Magdeburg',
      unterzeile:'Völkerding trifft zwei Minuten nach seiner Einwechslung, Dani Pérez verwandelt den Elfmeter zum 2:1',
      text:[
        'MAGDEBURG. Hansa Rostock hat auch das zweite Auswärtsspiel innerhalb von vier Tagen gewonnen. Am Dienstagabend siegte die Mannschaft von Elias van der Meer beim 1. FC Magdeburg 2:1. Dani Pérez schoss in der 76. Minute das entscheidende Tor per Elfmeter, drei Minuten nach dem Ausgleich.',
        'Van der Meer begann mit derselben Elf wie am Samstag in Duisburg. Zur Pause stand es 0:0, und er wechselte gleich dreimal: Florian Bohnert, Leon Dajaku und Jakob Völkerding kamen für Mohannad Abu Taha, Andu Kelati und Julian Guttau. David Otto rückte wieder auf den rechten Flügel.',
        'Zwei Minuten später führte Rostock. Dajaku legte auf, Völkerding traf. Für den Stürmer war es das dritte Tor im zweiten Ligaspiel für Hansa, beide Male kam er von der Bank. Er wurde zum Spieler des Spiels gewählt.',
        'In der 73. Minute glich der eingewechselte Taichi Hara nach Vorlage von Emmanuel Iyoha aus. Kurz darauf bekam Hansa den Elfmeter, Pérez verwandelte. Danach stellte van der Meer auf eine vorsichtige Ausrichtung um. Eine Großchance hatte Magdeburg im ganzen Spiel nicht. Rostock brachte acht Schüsse aufs Tor, der Gastgeber drei.',
        'Mit 23 Punkten ist Hansa vorerst Elfter. Auf Cottbus, das 1:3 in Darmstadt verlor, sind es jetzt sieben Punkte Vorsprung. Am Samstag um 13 Uhr spielt Rostock wieder zu Hause. Der 1. FC Köln kommt, ebenfalls mit 23 Punkten.'
      ],
      daten:'Tore: 0:1 Völkerding (47., Vorlage Dajaku), 1:1 Hara (73., Vorlage Iyoha), 1:2 Pérez (76., Elfmeter). Schüsse: Magdeburg 9 (3 aufs Tor), Rostock 13 (8). xG: 0,68 zu 1,48. Großchancen: 0 zu 1. Ballbesitz: Magdeburg 51 Prozent, Rostock 49 Prozent. Ecken: 1 zu 8. Gelb: Nadjombe (30.), Jaeckel (41.), Reitz (59.), Müller (65.) für Magdeburg.'
    },
    {
      datum:'2028-01-15',erschienen:'Montag, 17. Januar 2028',blatt:'Rostocker Hafenblatt',
      titel:'Völkerding trifft doppelt, Hansa siegt 3:0 in Duisburg',
      unterzeile:'Der Neue aus Lohne wird nach der Pause eingewechselt, Luca Bazzoli bereitet beide Tore vor',
      text:[
        'DUISBURG. Hansa Rostock ist mit einem 3:0 beim MSV Duisburg ins neue Jahr gestartet. Jakob Völkerding, seit Neujahr im Verein, kam in der 55. Minute zu seinem ersten Pflichtspiel für Hansa und traf zweimal. Das erste Tor hatte David Otto per Elfmeter erzielt.',
        'Rostock brauchte sieben Minuten bis zur Führung. Danach ließ Trainer Elias van der Meer vorsichtig spielen. Die Mannschaft behielt trotzdem den Ball, 61 Prozent waren es am Ende. Duisburg kam auf neun Schüsse und neun Ecken, eine Großchance war nicht dabei.',
        'Mit Völkerding rückte Otto nach der Pause auf den rechten Flügel, Julian Guttau ging vom Feld. In der 66. Minute kamen Luca Bazzoli und Florian Bohnert für Benno Dietze und Diogo Coelho. Fünf Minuten später legte Bazzoli auf, und Völkerding schoss das 2:0. In der ersten Minute der Nachspielzeit bereitete Bazzoli auch das 3:0 durch Völkerding vor.',
        'Bazzoli spielte nur die letzten 25 Minuten und wurde zum Spieler des Spiels gewählt. In der 89. Minute wechselte van der Meer Niklas Agathon ein. Der Mittelfeldspieler aus dem eigenen Nachwuchs ist 16 Jahre alt, es war sein erster Einsatz in der 2. Bundesliga.',
        'Das Hinspiel im August hatte Hansa zu Hause 1:2 verloren. Mit 20 Punkten bleibt Rostock auf Platz 15, der Vorsprung auf Cottbus beträgt vier Punkte. Schon am Dienstag um 18.30 Uhr spielt Hansa beim 1. FC Magdeburg, am Samstag kommt der 1. FC Köln ins Ostseestadion.'
      ],
      daten:'Tore: 0:1 Otto (7., Elfmeter), 0:2 Völkerding (71., Vorlage Bazzoli), 0:3 Völkerding (90.+1, Vorlage Bazzoli). Schüsse: Duisburg 9 (3 aufs Tor), Rostock 6 (3). xG: 0,49 zu 2,42. Großchancen: 0 zu 3. Ballbesitz: Duisburg 39 Prozent, Rostock 61 Prozent. Ecken: 9 zu 2. Gelb: Fleckstein (25.), Bachmann (32.), Voet (69.) für Duisburg.'
    },
    {
      datum:'2028-01-01',erschienen:'Montag, 3. Januar 2028',blatt:'Rostocker Hafenblatt',
      titel:'Hansa holt Jakob Völkerding aus Lohne',
      unterzeile:'Der 20-jährige Stürmer folgt seinem früheren Trainer und unterschreibt bis 2030',
      text:[
        'ROSTOCK. Hansa Rostock hat den Stürmer Jakob Völkerding verpflichtet. Der 20-Jährige kommt von TuS Blau-Weiß Lohne aus der Regionalliga Nord und kostet 83.000 Euro Ablöse. Sein Vertrag gilt seit Neujahr und läuft bis zum 30. Juni 2030. Der Verein kann ihn um zwei Jahre verlängern.',
        'Trainer Elias van der Meer kennt ihn aus Lohne. Unter ihm wurde Völkerding in der vergangenen Saison mit 29 Ligatoren in 26 Spielen Meister der Oberliga Niedersachsen, trotz einer langen Pause wegen eines Muskelbündelrisses. Bei der Preisverleihung wählten ihn die Fans zu ihrem Spieler der Saison.',
        'Auch eine Liga höher traf er weiter. In 20 Spielen der laufenden Saison kam er für Lohne auf zwölf Tore. Ausgebildet wurde er beim VfL Osnabrück. Er ist 1,74 Meter groß, Rechtsfuß und spielt im Sturmzentrum.',
        'In Rostock soll er sich an die 2. Bundesliga gewöhnen. Mittelfeldspieler Jonas Dirkner hilft ihm beim Einleben. Die Mannschaft ist bis Dienstag im Trainingslager in Ankara. Am Samstag, 8. Januar, spielt Hansa bei Borussia Mönchengladbach II, eine Woche später geht es in Duisburg um Punkte.'
      ],
      daten:'Position: Mittelstürmer. Alter: 20. Bisheriger Verein: TuS Blau-Weiß Lohne. Ablöse: 83.000 Euro. Vertrag: bis 30. Juni 2030.'
    },
    {
      datum:'2027-12-26',erschienen:'Montag, 27. Dezember 2027',blatt:'Rostocker Hafenblatt',
      titel:'Patrick Kluivert wird Scout bei Hansa',
      unterzeile:'Der frühere niederländische Nationalstürmer kommt von De Graafschap und unterschreibt bis 2030',
      text:[
        'ROSTOCK. Hansa Rostock hat Patrick Kluivert als Scout verpflichtet. Der frühere Stürmer hat einen Vertrag bis Juni 2030 und soll für den Zweitligisten nach neuen Spielern suchen. Zuletzt leitete er die Jugendabteilung von De Graafschap in der zweiten niederländischen Liga.',
        'De Graafschap wollte ihn halten und machte ihm ein eigenes Angebot, Kluivert entschied sich für Rostock. Der Verein aus Doetinchem bekommt 55.000 Euro Entschädigung. Das Transferbudget für neue Spieler bleibt davon unberührt.',
        'Als Spieler gewann Kluivert 1995 mit Ajax Amsterdam die Champions League, im Finale gegen den AC Mailand schoss er mit 18 Jahren das einzige Tor. Später stürmte er für den FC Barcelona. In 79 Länderspielen für die Niederlande traf er vierzigmal.',
        'In Rostock arbeitet er mit einem Landsmann zusammen: Trainer Elias van der Meer ist in Rotterdam geboren. Die Mannschaft überwintert mit 17 Punkten auf Platz 15. Anfang Januar öffnet das Transferfenster, am 15. Januar geht es in Duisburg weiter.'
      ],
      daten:'Aufgabe: Scout. Vertrag: bis Juni 2030. Bisheriger Verein: De Graafschap. Entschädigung: 55.000 Euro.'
    },
    {
      datum:'2027-12-18',erschienen:'Montag, 20. Dezember 2027',blatt:'Rostocker Hafenblatt',
      titel:'Hansa holt einen Punkt in Kaiserslautern',
      unterzeile:'Unbehaun hält das 0:0 fest, Rostock überwintert über dem Abstiegsstrich',
      text:[
        'KAISERSLAUTERN. Hansa Rostock hat am Samstag im letzten Ligaspiel des Jahres ein 0:0 beim 1. FC Kaiserslautern geholt. Torwart Luca Unbehaun war der beste Rostocker. Zum zweiten Mal unter Trainer Elias van der Meer blieb die Mannschaft ohne Gegentor.',
        'Mathis Lambourde fehlte verletzt, für ihn begann Julian Guttau. Lukas Wallner und David Kopacz standen ebenfalls neu in der Startelf. Van der Meer ließ kurz vorsichtig spielen, nach neun Minuten stellte er wieder auf eine ausgewogene Ausrichtung um. Rostock hatte vor der Pause viel vom Spiel.',
        'Nach dem Seitenwechsel wurde Kaiserslautern stärker. In der 53. Minute kamen Ahmet Gürleyen und Benno Dietze für Florian Carstens und Kopacz, elf Minuten später Leon Reichardt und Peter Kiedl für Guttau und Andu Kelati. Mohannad Abu Taha rückte dabei auf den linken Flügel. Ab der 70. Minute verteidigte Hansa den Punkt.',
        'Kaiserslautern schlug 38 Flanken, vier kamen an. Einmal traf der Gastgeber Aluminium, dazu hatte er die einzige Großchance des Spiels. Rostock kam auf 64 Prozent Ballbesitz, die meisten Abschlüsse hatte David Otto mit vier. Sechs Rostocker Schüsse gingen aufs Tor, Julian Krahl hielt sie alle und wurde zum Spieler des Spiels gewählt.',
        'Hansa steht mit 17 Punkten auf Platz 15. Cottbus und Wiesbaden haben 13 und vor der Pause noch je ein Spiel, vorbeiziehen können sie in diesem Jahr nicht mehr. Weiter geht es am Samstag, dem 15. Januar, um 20.30 Uhr beim MSV Duisburg.'
      ],
      daten:'Tore: keine. Schüsse: Kaiserslautern 11 (5 aufs Tor), Rostock 10 (6). xG: 1,55 zu 0,76. Großchancen: 1 zu 0. Ballbesitz: Kaiserslautern 36 Prozent, Rostock 64 Prozent. Ecken: 5 zu 3. Gelb: Gyamfi (34.), Joly (53.), Schramm (75.) für Kaiserslautern.'
    },
    {
      datum:'2027-12-10',erschienen:'Samstag, 11. Dezember 2027',blatt:'Rostocker Hafenblatt',
      titel:'Hansa verliert spät auf St. Pauli',
      unterzeile:'Pérez gleicht in der 70. Minute aus, Fujita trifft sieben Minuten später zum 2:1',
      text:[
        'HAMBURG. Hansa Rostock hat am Freitagabend mit 1:2 beim FC St. Pauli verloren. Es war die erste Niederlage unter Trainer Elias van der Meer, davor hatte die Mannschaft drei Ligaspiele nacheinander gewonnen. 29.546 Zuschauer sahen das Spiel bei Nieselregen im Millerntor-Stadion.',
        'Van der Meer ließ von Beginn an vorsichtig spielen. Mohannad Abu Taha kehrte nach seiner Sperre in die Startelf zurück, Leon Dajaku begann auf dem rechten Flügel. Zur Pause stand es 0:0. Danach kamen Lukas Wallner und Julian Guttau für Ahmet Gürleyen und Dajaku.',
        'In der 51. Minute legte Mohamed Bamba auf, Waniss Taïbi traf aus dem Fünfmeterraum volley zum 1:0. Van der Meer wechselte mit David Kopacz und Mathis Lambourde zwei weitere Offensivspieler ein. Lambourde bereitete in der 70. Minute den Ausgleich vor: Dani Pérez traf mit einem harten Schuss. Das Tor zählte erst nach dem Videobeweis. Pérez hat damit in zwei Ligaspielen hintereinander getroffen.',
        'Sieben Minuten später schoss Joel Chima Fujita aus 24 Metern. Luca Unbehaun machte dabei einen Fehler, der Ball ging vom Innenpfosten ins Tor. Kopacz hatte die einzige Großchance des Spiels, sie blieb ungenutzt. St. Pauli kam auf 15 Schüsse, Rostock auf neun.',
        'Hansa hat weiter 16 Punkte und ist vorerst Vierzehnter. Cottbus auf Platz 16 liegt drei Punkte zurück und hat ein Spiel weniger. Am Samstag, dem 18. Dezember, spielt Rostock um 13 Uhr beim 1. FC Kaiserslautern.'
      ],
      daten:'Tore: 1:0 Taïbi (51., Vorlage Bamba), 1:1 Pérez (70., Vorlage Lambourde), 2:1 Fujita (77.). Schüsse: St. Pauli 15 (9 aufs Tor), Rostock 9 (4). xG: 1,05 zu 1,09. Großchancen: 0 zu 1. Ballbesitz: St. Pauli 57 Prozent, Rostock 43 Prozent. Ecken: 6 zu 2. Gelb: Mathisen (3.), Porath (90.) für St. Pauli, Abu Taha (80.), Carstens (88.) für Rostock. Zuschauer: 29.546.'
    },
    {
      datum:'2027-12-04',erschienen:'Montag, 6. Dezember 2027',blatt:'Rostocker Hafenblatt',
      titel:'Hansa dreht das Spiel gegen Heidenheim',
      unterzeile:'Otto gleicht aus, Pérez schlenzt den Ball aus 24 Metern zum 2:1 ins Tor',
      text:[
        'ROSTOCK. Hansa Rostock hat auch das zweite Spiel unter Trainer Elias van der Meer gewonnen. Am Samstag schlug die Mannschaft den 1. FC Heidenheim nach Rückstand mit 2:1. Bei Platzregen und Wind kamen 25.232 Zuschauer ins Ostseestadion. Es war der dritte Ligasieg in Folge.',
        'Für die gesperrten Lukas Wallner und Mohannad Abu Taha begannen Ahmet Gürleyen und Florian Bohnert in der Abwehr. Van der Meer ließ schon nach sechs Minuten offensiver spielen, das erste Tor schoss aber Heidenheim: In der 13. Minute legte Oualid Mhamdi auf, der abgefälschte Flachschuss von Kapitän Jan Schöppner ging ins Tor. Rostock hatte danach viel den Ball, zur Pause stand es weiter 0:1.',
        'In der 57. Minute spielte Andu Kelati den Ball zu David Otto, der aus kurzer Entfernung kraftvoll zum 1:1 traf. Es war sein sechstes Ligator der Saison. Gleich danach kam Niklas Kölle für Bohnert, wenig später Julian Guttau für Kelati. In der 77. Minute zog Dani Pérez aus 24 Metern ab. Sein Schlenzer sprang vom Innenpfosten ins Tor, für den 22-Jährigen war es das erste Ligator dieser Saison. Er wurde zum Spieler des Spiels gewählt.',
        'Rostock hatte 66 Prozent Ballbesitz und zwölf Ecken, Heidenheim kam auf neun Schüsse. Mit 16 Punkten bleibt Hansa Fünfzehnter, der Vorsprung auf Cottbus auf Platz 16 beträgt drei Punkte. Braunschweig hat ebenfalls 16 Punkte und ein Spiel weniger. Am Freitag, dem 10. Dezember, spielt Rostock um 18.30 Uhr beim FC St. Pauli. Wallner und Abu Taha dürfen dann wieder mitspielen.'
      ],
      daten:'Tore: 0:1 Schöppner (13., Vorlage Mhamdi), 1:1 Otto (57., Vorlage Kelati), 2:1 Pérez (77.). Schüsse: Rostock 14 (4 aufs Tor), Heidenheim 9 (5). xG: 1,04 zu 0,67. Großchancen: 1 zu 0. Ballbesitz: Rostock 66 Prozent, Heidenheim 34 Prozent. Ecken: 12 zu 4. Gelb: Gürleyen (87.), Kölle (90.) für Rostock. Zuschauer: 25.232.'
    },
    {
      datum:'2027-11-26',erschienen:'Samstag, 27. November 2027',blatt:'Rostocker Hafenblatt',
      titel:'Hansa gewinnt in Dresden und klettert auf Platz 15',
      unterzeile:'Dietze und Guttau treffen beim 2:0, Unbehaun hält im ersten Spiel unter van der Meer alles',
      text:[
        'DRESDEN. Hansa Rostock hat das erste Spiel mit seinem neuen Trainer Elias van der Meer gewonnen. Einen Tag nach dessen Unterschrift hieß es am Freitagabend bei Dynamo Dresden 2:0. Vor 31.859 Zuschauern im Rudolf-Harbig-Stadion war es bei Nieselregen der zweite Sieg in Folge. Rostock ist vorerst Fünfzehnter.',
        'In der 18. Minute spielte Jonas Dirkner den Ball zu Benno Dietze, der aus kurzer Entfernung volley zum 1:0 traf. Für den 24-Jährigen, der seit 2009 im Verein ist, war es das erste Ligator dieser Saison. Kurz vor der Pause wurde es ruppig: Zwischen der 41. und der 45. Minute sahen Lukas Wallner, Diogo Coelho, Mohannad Abu Taha und der Dresdner Nicolai Rapp Gelb.',
        'Dresden kam auf 18 Schüsse und zwölf Ecken. Elf Schüsse gingen auf das Tor von Luca Unbehaun, keiner war drin. Der Torwart wurde zum Spieler des Spiels gewählt. In der 82. Minute musste Abu Taha nach einem absichtlichen Handspiel mit Gelb-Rot vom Platz. Van der Meer wechselte in der 88. Minute dreimal, einer der Neuen war Julian Guttau. In der dritten Minute der Nachspielzeit legte ihm der ebenfalls eingewechselte Peter Kiedl auf, Guttau traf in Unterzahl zum 2:0. Es war sein erstes Tor für Hansa.',
        'Rostock hat nun 13 Punkte, einen mehr als Wehen Wiesbaden und Cottbus. Wiesbaden hat noch ein Spiel weniger. Dresden bleibt mit neun Punkten Letzter. Am Samstag, dem 4. Dezember, kommt Heidenheim um 13 Uhr ins Ostseestadion. Dann fehlen Abu Taha und Wallner gesperrt, für Wallner war es die fünfte Gelbe Karte.'
      ],
      daten:'Tore: 0:1 Dietze (18., Vorlage Dirkner), 0:2 Guttau (90.+3, Vorlage Kiedl). Schüsse: Dresden 18 (11 aufs Tor), Rostock 15 (10). xG: 0,72 zu 1,23. Großchancen: 0 zu 2. Ballbesitz: Dresden 44 Prozent, Rostock 56 Prozent. Ecken: 12 zu 7. Gelb: Masanka Bungi (6.), Rapp (45.), Wagner (53.), Keller (58.) für Dresden, Wallner (41.), Coelho (43.), Abu Taha (44.) für Rostock. Gelb-Rot: Abu Taha (82.). Zuschauer: 31.859.'
    },
    {datum:'2027-11-25',erschienen:'Freitag, 26. November 2027',blatt:'Lohner Sportbote',titel:'Elias van der Meer geht zu Hansa Rostock',unterzeile:'Der Meistertrainer verlässt Lohne nach 46 Pflichtspielen, der Verein sucht einen Nachfolger',
      text:[
        'LOHNE. Elias van der Meer ist nicht mehr Trainer von TuS Blau-Weiß Lohne. Der 25-Jährige hat am Donnerstag bei Hansa Rostock unterschrieben und wechselt sofort in die 2. Bundesliga. Sein Vertrag dort läuft bis zum 30. Juni 2029. In Lohne war er noch bis Juni 2028 gebunden.',
        'Van der Meer kam am 15. August 2026 nach Lohne, es war seine erste Stelle als Cheftrainer. Sein erstes Spiel gewann die Mannschaft mit 3:0 beim Lehndorfer TSV. Am 25. April 2027 stand die Meisterschaft in der Oberliga Niedersachsen fest, am Ende hatte Lohne 73 Punkte und zehn Punkte Vorsprung. Seit dem Sommer spielt der Verein als Profimannschaft in der Regionalliga Nord.',
        'Unter ihm bestritt Lohne 46 Pflichtspiele. 32 davon gewann die Mannschaft, acht endeten unentschieden, sechs gingen verloren. Das Torverhältnis steht bei 88:33. Bester Torschütze dieser Zeit ist Jakob Völkerding mit 39 Pflichtspieltoren. Elf davon hat er in der laufenden Ligasaison erzielt.',
        'Das letzte Spiel mit van der Meer war das 1:0 in Wilhelmshaven am vergangenen Samstag. Er verlässt die Mannschaft auf Platz 3. Mit 36 Punkten aus 17 Spielen liegt Lohne einen Punkt hinter Emden und Werder Bremen II.',
        'Wer die Nachfolge antritt, ist offen. Am Samstag kommt Jeddeloh um 14 Uhr ins Heinz-Dettmer-Stadion. Für van der Meer beginnt die neue Aufgabe schon am Freitagabend in Dresden. Rostock steht dort als Siebzehnter unter Druck.'
      ],
      daten:'Pflichtspiele: 46. Siege: 32. Unentschieden: 8. Niederlagen: 6. Tore: 88:33. Titel: Meister der Oberliga Niedersachsen 2026/27.'},
    {
      datum:'2027-11-20',erschienen:'Montag, 22. November 2027',blatt:'Lohner Sportbote',
      titel:'Lohne gewinnt in Wilhelmshaven und rückt an die Spitze heran',
      unterzeile:'Völkerding trifft kurz vor der Pause, Dedović bleibt ohne Gegentor',
      text:[
        'WILHELMSHAVEN. TuS Blau-Weiß Lohne hat nach drei Ligaspielen ohne Sieg wieder gewonnen. Beim Tabellenvorletzten Wilhelmshaven hieß es am Samstag im Jadestadion 1:0. Lohne ist Dritter und hat noch einen Punkt Rückstand auf Emden und Werder Bremen II.',
        'Leonard Bredol spielte wieder auf dem linken Flügel, Luke Bodnar und Andrew Johnson kehrten in die Abwehr zurück. Nach elf Minuten ließ Trainer Elias van der Meer offensiver spielen. In der 44. Minute legte Ilias Splinter auf, Jakob Völkerding traf zum 1:0. Für den Stürmer war es das elfte Ligator der Saison und das vierte in den letzten drei Spielen. Splinter hat in jedem dieser drei Spiele ein Tor vorbereitet.',
        'Nach der Pause wechselte Lohne früh. Nicolas Fenski und Boran-Firat Coskun kamen in der 52. Minute für Christian Düker und Oğuzcan Büyükarslan, später auch Jonas Eilers, Baek Seung-Heon und Malte Wengerowski. Wilhelmshaven brachte im ganzen Spiel nur einen Schuss auf das Tor von Marko Dedović. Die Mannschaft von Trainer Sebastian Polter, der in dieser Saison selbst acht Tore geschossen hat, wartet zu Hause weiter auf den ersten Sieg.',
        'Emden führt die Tabelle mit 37 Punkten vor den punktgleichen Bremern an, Lohne hat 36. Am Samstag, dem 27. November, kommt Jeddeloh um 14 Uhr ins Heinz-Dettmer-Stadion.'
      ],
      daten:'Tor: 0:1 Völkerding (44., Vorlage Splinter). Schüsse: Wilhelmshaven 6 (1 aufs Tor), Lohne 13 (7). xG: 0,48 zu 1,11. Großchancen: 0 zu 1. Ballbesitz: Wilhelmshaven 46 Prozent, Lohne 54 Prozent. Ecken: 3 zu 8. Gelb: Gottschling (6.), Brehmer (46.), Hoti (67.), Kaissis (73.), Regäsel (83.) für Wilhelmshaven, Düker (20.), Fenski (53.) für Lohne.'
    },
    {
      datum:'2027-11-13',erschienen:'Montag, 15. November 2027',blatt:'Lohner Sportbote',
      titel:'Lohne und der Tabellenführer trennen sich 1:1',
      unterzeile:'Völkerding trifft zum zehnten Mal, Šimić gleicht für Werder Bremen II aus',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne hat im Spitzenspiel der Regionalliga Nord einen Punkt geholt. Gegen Tabellenführer Werder Bremen II hieß es am Samstag im Heinz-Dettmer-Stadion 1:1. Lohne hatte die besseren Chancen, Bremen bleibt auswärts ungeschlagen.',
        'Trainer Elias van der Meer hatte die Abwehr umgebaut. Nicolas Fenski spielte innen für Andrew Johnson, Leonard Bredol rückte vom Flügel auf die linke Abwehrseite. Schon in der 8. Minute kam Dennis Lütke-Frie für Jonah Wagner. In der 28. Minute legte Ilias Splinter auf, Jakob Völkerding traf zum 1:0. Es war sein zehntes Ligator in dieser Saison. Die Führung hielt fünf Minuten, dann glich Karlo Šimić nach Vorlage von Arian Römers aus. Bis zur Pause drückte Bremen.',
        'Nach dem Seitenwechsel wurde Lohne stärker. In der 56. Minute kamen mit Drew Baiera, Luke Bodnar und Jonas Eilers drei frische Verteidiger. Bremen erspielte sich im ganzen Spiel keine Großchance. Lohne traf einmal Aluminium, das zweite Tor fiel nicht mehr. Splinter war der beste Spieler auf dem Platz, auch Nico Thoben überzeugte im defensiven Mittelfeld.',
        'Mit 33 Punkten ist Lohne Vierter. Werder Bremen II führt mit 36 Punkten und hat ein Spiel mehr ausgetragen, dazwischen liegen Drochtersen und Emden. Am Samstag, dem 20. November, spielt Lohne um 14 Uhr in Wilhelmshaven.'
      ],
      daten:'Tore: 1:0 Völkerding (28., Vorlage Splinter), 1:1 Šimić (33., Vorlage Römers). Schüsse: Lohne 9 (4 aufs Tor), Werder Bremen II 10 (2). xG: 1,33 zu 0,43. Großchancen: 1 zu 0. Ballbesitz: Lohne 54 Prozent, Werder Bremen II 46 Prozent. Ecken: 6 zu 2. Gelb: Thoben (21.) für Lohne, Schmetgens (2.) für Werder Bremen II.'
    },
    {
      datum:'2027-11-06',erschienen:'Montag, 8. November 2027',blatt:'Lohner Sportbote',
      titel:'Völkerding trifft doppelt, Lohne verliert 2:4',
      unterzeile:'Hannover 96 II dreht das Spiel, Werder Bremen II ist wieder Erster',
      text:[
        'HANNOVER. TuS Blau-Weiß Lohne hat die Tabellenführung der Regionalliga Nord verloren. Bei Hannover 96 II unterlag die Mannschaft am Samstag mit 2:4. Vier Gegentore hatte es für Lohne in dieser Ligasaison noch nicht gegeben, in den 14 Spielen davor waren es zusammen sieben.',
        'Vor 508 Zuschauern im Eilenriedestadion begann der Nachmittag gut. Jakob Völkerding traf in der 4. Minute flach nach Vorlage von Ilias Splinter. Zehn Minuten später glich Denis Husser aus kurzer Distanz aus. In der 36. Minute köpfte der 1,96 Meter große Stürmer eine Hereingabe von Fin-Luca Rüdiger zum 2:1 für Hannover ein.',
        'Peter Rask erhöhte in der 71. Minute aus 22 Metern, der Ball sprang vom Innenpfosten ins Tor. Drei Minuten danach verkürzte Völkerding nach Vorlage des eingewechselten Boran-Firat Coskun. Für den Stürmer waren es die ersten Ligatore seit Ende August, er hat jetzt neun. Lohne drängte auf den Ausgleich. In der sechsten Minute der Nachspielzeit nutzte Mika Hoffmann einen Fehler in der Lohner Abwehr zum 4:2.',
        'Lohne ist mit 32 Punkten Zweiter, gleichauf mit Drochtersen. Werder Bremen II hat 35 Punkte und ein Spiel mehr ausgetragen. Am Samstag, dem 13. November, treffen beide um 14 Uhr im Heinz-Dettmer-Stadion aufeinander.'
      ],
      daten:'Tore: 0:1 Völkerding (4., Vorlage Splinter), 1:1 Husser (14., Vorlage Schwarz), 2:1 Husser (36., Vorlage Rüdiger), 3:1 Rask (71., Vorlage Hoffmann), 3:2 Völkerding (74., Vorlage Coskun), 4:2 Hoffmann (90.+6, Vorlage Rask). Schüsse: Hannover 96 II 12 (6 aufs Tor), Lohne 13 (7). xG: 1,86 zu 1,66. Großchancen: 2 zu 0. Ballbesitz: Hannover 96 II 51 Prozent, Lohne 49 Prozent. Ecken: 7 zu 6. Gelb: Mannel (72.), Jemai (83.) für Hannover 96 II, Baiera (17.), Wengerowski (60.) für Lohne. Zuschauer: 508.'
    },
    {
      datum:'2027-10-23',erschienen:'Montag, 25. Oktober 2027',blatt:'Lohner Sportbote',
      titel:'Lohne ist Erster und verliert Baytar',
      unterzeile:'Beim 1:1 gegen Emden trifft Leonard Bredol früh, der Linksverteidiger fällt zwei bis drei Monate aus',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne steht nach dem 14. Spieltag an der Spitze der Regionalliga Nord. Beim 1:1 gegen Kickers Emden reichte am Samstag ein Punkt, weil Werder Bremen II verlor. Drochtersen hat ebenfalls 32 Punkte, Lohne die um ein Tor bessere Differenz.',
        'Der Preis war hoch. Mikail Baytar wurde bei einem Foul schwer am Oberschenkel verletzt und musste in der 33. Minute vom Platz. Der Linksverteidiger hat einen Muskelbündelriss erlitten und soll von einem Spezialisten behandelt werden. Erwartet wird eine Pause von zwei bis drei Monaten. Baytar hatte bis dahin in jedem Ligaspiel dieser Saison auf dem Platz gestanden. Für ihn kam Luke Bodnar.',
        'Lohne hatte nach drei Minuten geführt. Jakob Völkerding legte auf, Leonard Bredol schoss sein viertes Ligator innerhalb einer Woche. Die Gastgeber hatten die besseren Chancen, zwei davon sehr große, und trafen einmal Aluminium. Emden schoss meist aus der Distanz und glich in der 60. Minute durch Nick Stepantsev aus. Marko Dedović hielt sieben Schüsse.',
        'Emden bleibt mit 27 Punkten Vierter und hat ein Spiel weniger ausgetragen. Lohne spielt am Samstag, dem 6. November, um 14 Uhr bei Hannover 96 II. Eine Woche später kommt Werder Bremen II ins Heinz-Dettmer-Stadion.'
      ],
      daten:'Tore: 1:0 Bredol (3., Vorlage Völkerding), 1:1 Stepantsev (60.). Schüsse: Lohne 15 (4 aufs Tor), Emden 14 (8). xG: 1,53 zu 0,61. Großchancen: 2 zu 0. Ballbesitz: Lohne 59 Prozent, Emden 41 Prozent. Ecken: 3 zu 9. Gelb: Johnson (36.), Baiera (76.) für Lohne, Plechaty (77.) für Emden.'
    },
    {
      datum:'2027-10-16',erschienen:'Montag, 18. Oktober 2027',blatt:'Lohner Sportbote',
      titel:'Dreimal Bredol',
      unterzeile:'Lohne gewinnt 3:0 in Todesfelde und ist punktgleich mit Tabellenführer Werder Bremen II',
      text:[
        'TODESFELDE. Leonard Bredol hat TuS Blau-Weiß Lohne am Samstag zum Auswärtssieg geschossen. Der Linksaußen erzielte beim 3:0 in Todesfelde alle drei Treffer. In der 42. Minute traf er nach Vorlage von Jakob Völkerding, in der 68. und 87. Minute legte jeweils Pedro Fonseca auf. Es waren Bredols erste Tore in dieser Ligasaison, vor vier Wochen hatte er noch auf seinen ersten Startelfeinsatz gewartet.',
        'Das Spiel war enger, als das Ergebnis klingt. Todesfelde schoss zwölfmal, Lohne elfmal, und eine Großchance hatte keine der beiden Mannschaften. Zweimal rettete Aluminium für die Gäste. Marko Dedović hielt fünf Schüsse und blieb zum achten Mal in dieser Ligasaison ohne Gegentor.',
        'Fonseca war in der 56. Minute für Oğuzcan Büyükarslan gekommen, zusammen mit Rilind Neziri, der Nico Thoben ablöste. Schon zur Pause hatte Luke Bodnar den gelbverwarnten Mikail Baytar ersetzt. Für Todesfelde endete eine Serie von fünf Ligaspielen ohne Niederlage.',
        'Lohne ist mit 31 Punkten Zweiter. Werder Bremen II hat bei gleicher Tordifferenz mehr Treffer erzielt und führt, Drochtersen folgt mit 29. Am Samstag, dem 23. Oktober, kommt um 14 Uhr Emden ins Heinz-Dettmer-Stadion. Die Ostfriesen sind mit 26 Punkten Vierter und haben ein Spiel weniger ausgetragen.'
      ],
      daten:'Tore: 0:1 Bredol (42., Vorlage Völkerding), 0:2 Bredol (68., Vorlage Fonseca), 0:3 Bredol (87., Vorlage Fonseca). Schüsse: Todesfelde 12 (5 aufs Tor), Lohne 11 (4). xG: 0,54 zu 0,62. Großchancen: 0 zu 0. Ballbesitz: Todesfelde 44 Prozent, Lohne 56 Prozent. Ecken: 8 zu 7. Gelb: Soares (7.), Erfmann (11.), Prabakaran (37.), Jablonksi (52.) für Todesfelde, Baytar (27.) für Lohne.'
    },
    {
      datum:'2027-10-09',erschienen:'Montag, 11. Oktober 2027',blatt:'Lohner Sportbote',
      titel:'Büyükarslan trifft früh, Lohne zieht an Emden vorbei',
      unterzeile:'Der Aufsteiger gewinnt 2:1 gegen St. Pauli II, obwohl die Gäste die besseren Chancen haben',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne hat am Samstag im Heinz-Dettmer-Stadion 2:1 gegen St. Pauli II gewonnen. Oğuzcan Büyükarslan brachte den Aufsteiger in der 10. Minute in Führung, Ilias Splinter hatte aufgelegt. In der 62. Minute lenkte Fynn Braun den Ball ins eigene Tor. Der Anschlusstreffer von Younan Faghir Afghani fiel erst in der dritten Minute der Nachspielzeit.',
        'Das Ergebnis schmeichelt den Gastgebern etwas. St. Pauli II kam auf 20 Schüsse, Lohne auf 15, und auch die einzige Großchance der Partie hatten die Gäste. Aufs Tor brachten sie nur vier Bälle, Lohne zehn. Abdul Alassani, der den späten Treffer vorbereitete, wurde zum Spieler des Spiels gewählt.',
        'Trainer Elias van der Meer hatte Jonah Wagner und Mikail Baytar zurück in die Startelf geholt, und auch Jakob Völkerding stand nach seiner Verletzung wieder von Beginn an auf dem Platz. Nach 56 Minuten kam Jonas Eilers für Drew Baiera in die Innenverteidigung, Christian Düker rückte dafür nach rechts.',
        'Weil Emden zu Hause 0:1 gegen Todesfelde verlor, ist Lohne an den Ostfriesen vorbeigezogen. Werder Bremen II, Drochtersen und Blau-Weiß haben je 28 Punkte, Lohne ist Dritter. Emden folgt mit 26. Am Samstag, dem 16. Oktober, spielt Lohne um 14 Uhr in Todesfelde. Eine Woche später kommt Emden zum direkten Duell.'
      ],
      daten:'Tore: 1:0 Büyükarslan (10., Vorlage Splinter), 2:0 Braun (62., Eigentor), 2:1 Faghir Afghani (90.+3, Vorlage Alassani). Schüsse: Lohne 15 (10 aufs Tor), St. Pauli II 20 (4). xG: 0,75 zu 2,12. Großchancen: 0 zu 1. Ballbesitz: Lohne 52 Prozent, St. Pauli II 48 Prozent. Ecken: 7 zu 7. Gelb: Johnson (78.) für Lohne, Eboh (1.), Ngambia Dzonga (20.) für St. Pauli II.'
    },
    {
      datum:'2027-10-02',erschienen:'Montag, 4. Oktober 2027',blatt:'Lohner Sportbote',
      titel:'Zwanzig Flanken, kein Tor',
      unterzeile:'Lohne spielt 0:0 bei Weiche und fällt auf Platz drei zurück',
      text:[
        'FLENSBURG. TuS Blau-Weiß Lohne ist am Samstag bei Weiche nicht über ein 0:0 hinausgekommen. Es war das erste Unentschieden des Aufsteigers in dieser Ligasaison. Die Gastgeber warten nach zehn Spielen weiter auf ihren ersten Sieg und haben jetzt fünfmal unentschieden gespielt.',
        'Im Manfred-Werner-Stadion kam Weiche auf 13 Schüsse, Lohne auf neun. Eine Großchance gab es auf beiden Seiten nicht. Von den 20 Lohner Flanken fand keine einen Mitspieler. Marko Dedović hielt fünf Schüsse und blieb zum siebten Mal in dieser Ligasaison ohne Gegentor. Zum Spieler des Spiels wurde Weiches Innenverteidiger Tanyel Eckstein gewählt.',
        'Trainer Elias van der Meer hatte mit Luke Bodnar, Dennis Lütke-Frie und Simone Cannizzaro drei neue Leute in die Startelf genommen. Jakob Völkerding, der sich eine Woche zuvor gegen Schöningen verletzt hatte, kam zur Pause für Cannizzaro. Kurz darauf folgten Jonah Wagner und Baek Seung-Heon. In den letzten Minuten rückte Lohne weiter vor, ein Treffer fiel nicht mehr.',
        'Weil Werder Bremen II und Drochtersen gewannen, stehen nun drei Mannschaften bei 25 Punkten. Lohne ist nach Tordifferenz Dritter, Emden führt mit 26. Am Samstag, dem 9. Oktober, kommt um 14 Uhr der Tabellenfünfte St. Pauli II nach Lohne.'
      ],
      daten:'Tore: keine. Schüsse: Weiche 13 (5 aufs Tor), Lohne 9 (4). xG: 0,86 zu 0,68. Großchancen: 0 zu 0. Ballbesitz: Weiche 52 Prozent, Lohne 48 Prozent. Ecken: 5 zu 5. Gelb: Bock (4.), Čmajčanin (9.), Korup (53.), Ali (65.) für Weiche.'
    },
    {
      datum:'2027-09-25',erschienen:'Montag, 27. September 2027',blatt:'Lohner Sportbote',
      titel:'Bredol legt auf, Völkerding beißt sich durch',
      unterzeile:'Lohne gewinnt 2:0 gegen Schöningen, der Torjäger verletzt sich leicht',
      text:[
        'LOHNE. Leonard Bredol stand am Samstag zum ersten Mal in dieser Ligasaison in der Startelf von TuS Blau-Weiß Lohne und wurde nach 90 Minuten zum Spieler des Spiels gewählt. Der Aufsteiger gewann im Heinz-Dettmer-Stadion 2:0 gegen Schöningen. In der 30. Minute traf Oğuzcan Büyükarslan nach Vorlage von Drew Baiera, der ebenfalls neu in die Elf gekommen war. In der 76. Minute legte Bredol für Baek Seung-Heon auf.',
        'Ab der 39. Minute spielten die Gäste zu zehnt, Marcel Hofrath hatte die Rote Karte gesehen. Lohne kam auf 19 Schüsse, Schöningen auf fünf. Marko Dedović kehrte ins Tor zurück und blieb zum sechsten Mal in dieser Ligasaison ohne Gegentor. Baek war kurz nach der Pause für den gelbverwarnten Ilias Splinter gekommen und erzielte sein erstes Ligator für Lohne.',
        'Sorgen bereitet Jakob Völkerding. Der Stürmer verletzte sich während der Partie leicht und stand trotzdem bis zum Abpfiff auf dem Platz. Trainer Elias van der Meer hatte nach 71 Minuten schon fünfmal gewechselt. Mit sieben Treffern ist der 19-Jährige weiter der beste Lohner Torschütze, in den vergangenen vier Ligaspielen ging er leer aus. Ob er am nächsten Samstag dabei ist, steht noch offen.',
        'Lohne hat acht von zehn Ligaspielen gewonnen und steht mit 24 Punkten auf Platz zwei. Emden siegte ebenfalls und führt mit 25 Punkten. Werder Bremen II und Drochtersen folgen mit je 22. Am 2. Oktober spielt Blau-Weiß um 14 Uhr bei Weiche in Flensburg. Der Gegner hat in neun Spielen zwei Tore geschossen und wartet auf den ersten Sieg.'
      ],
      daten:'Tore: 1:0 Büyükarslan (30., Vorlage Baiera), 2:0 Baek (76., Vorlage Bredol). Schüsse: Lohne 19 (11 aufs Tor), Schöningen 5 (2). xG: 1,62 zu 0,26. Großchancen: 1 zu 0. Ballbesitz: Lohne 63 Prozent, Schöningen 37 Prozent. Ecken: 9 zu 2. Gelb: Baiera (8.), Splinter (14.), Bredol (67.) für Lohne, Brandt (27.), Bahls (71.) für Schöningen. Rot: Hofrath (39.).'
    },
    {
      datum:'2027-09-18',erschienen:'Montag, 20. September 2027',blatt:'Lohner Sportbote',
      titel:'Wagner trifft wieder, Flick hält die Null',
      unterzeile:'Lohne gewinnt 2:0 beim HSC Hannover und bleibt Tabellenführer Emden auf den Fersen',
      text:[
        'HANNOVER. TuS Blau-Weiß Lohne hat eine Woche nach der Niederlage gegen Meppen wieder gewonnen. In der VW-Podbi-Arena setzte sich der Aufsteiger am Samstag 2:0 beim HSC Hannover durch. Jonah Wagner traf in der 13. Minute nach Vorlage von Oğuzcan Büyükarslan. In der 67. Minute lenkte Leander Baar den Ball ins eigene Tor.',
        'Im Lohner Tor stand Daniel Flick, Marko Dedović war unter der Woche angeschlagen. Der 16-Jährige wehrte alle vier Schüsse ab, die auf sein Tor kamen. In seinem vierten Ligaspiel für die erste Mannschaft blieb er zum dritten Mal ohne Gegentor.',
        'Lohne hatte mehr vom Spiel und kam auf 15 Schüsse, Hannover auf sechs. Kurz vor der Pause vergab Jakob Völkerding einen Elfmeter. Wagner, der zum Spieler des Spiels gewählt wurde, war in den vergangenen vier Ligaspielen an vier Toren direkt beteiligt. In der Innenverteidigung vertrat Nicolas Fenski den gesperrten Christian Düker.',
        'Emden führt die Tabelle mit 22 Punkten an, Lohne folgt mit 21. Dahinter stehen Werder Bremen II und Drochtersen mit je 19. Der HSC Hannover bleibt Letzter und wartet weiter auf den ersten Sieg. Am Samstag, dem 25. September, empfängt Blau-Weiß um 14 Uhr Schöningen.'
      ],
      daten:'Tore: 0:1 Wagner (13., Vorlage Büyükarslan), 0:2 Baar (67., Eigentor). Besonderes: Völkerding (Lohne) vergibt Elfmeter (44.). Schüsse: HSC Hannover 6 (4 aufs Tor), Lohne 15 (6). xG: 0,58 zu 1,67. Großchancen: 1 zu 1. Ballbesitz: HSC Hannover 48 Prozent, Lohne 52 Prozent. Ecken: 5 zu 6. Gelb: Röhrbein (37.) für Hannover, Johnson (9.), Thoben (17.) für Lohne.'
    },
    {
      datum:'2027-09-11',erschienen:'Montag, 13. September 2027',blatt:'Lohner Sportbote',
      titel:'Dedović hält lange stand, Meppen jubelt spät',
      unterzeile:'Lohne verliert 1:2 gegen den SV Meppen und gibt die Tabellenführung an Emden ab',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne hat in der Regionalliga Nord die erste Heimniederlage der Saison kassiert. Im Heinz-Dettmer-Stadion gewann der SV Meppen am Samstag 2:1. Den Siegtreffer erzielte Cyrill Akono in der 89. Minute nach Vorlage von Marco Pledl.',
        'Lohne ging in der 27. Minute in Führung. Kai Westerhoff traf nach Vorarbeit von Ilias Splinter zu seinem ersten Ligator in dieser Saison. Elf Minuten später glich Serhat-Semih Güler für Meppen aus, vorbereitet von Kevin Brechmann.',
        'Meppen war über weite Strecken die bessere Mannschaft und kam auf 21 Schüsse, 15 davon gingen auf das Tor. Marko Dedović wehrte 13 ab und wurde trotz der Niederlage zum Spieler des Spiels gewählt. Lohne kam auf neun Schüsse. Christian Düker sah seine fünfte Gelbe Karte und fehlt im nächsten Spiel gesperrt.',
        'Emden hat nach dem 2:0 gegen den HSC Hannover 19 Punkte und ist neuer Tabellenführer. Lohne folgt mit 18 Punkten vor St. Pauli II mit 17. Am Samstag, dem 18. September, spielt Blau-Weiß um 14 Uhr beim HSC Hannover. Der Tabellenletzte wartet noch auf den ersten Sieg.'
      ],
      daten:'Tore: 1:0 Westerhoff (27., Vorlage Splinter), 1:1 Güler (38., Vorlage Brechmann), 1:2 Akono (89., Vorlage Pledl). Schüsse: Lohne 9 (5 aufs Tor), Meppen 21 (15). xG: 0,61 zu 1,81. Großchancen: 0 zu 1. Ballbesitz: je 50 Prozent. Ecken: 5 zu 7. Gelb: Düker (59.) für Lohne.'
    },
    {
      datum:'2027-09-04',erschienen:'Montag, 6. September 2027',blatt:'Lohner Sportbote',
      titel:'Wagner trifft, Lohne bleibt oben',
      unterzeile:'Der Tabellenführer gewinnt 1:0 bei Holstein Kiel II und lässt dabei kaum Chancen zu',
      text:[
        'KIEL. TuS Blau-Weiß Lohne hat die Tabellenführung in der Regionalliga Nord verteidigt. Der Aufsteiger gewann am Samstag im Citti-Fußball-Park 1:0 bei Holstein Kiel II. Jonah Wagner erzielte in der 21. Minute nach Vorarbeit von Nico Thoben das einzige Tor. Es war sein erstes für Lohne.',
        'Eine Woche nach seinen beiden Vorlagen gegen Drochtersen stand Wagner in der Startelf. Seine Mannschaft kam auf 21 Schüsse, Kiel II auf zehn. Zur Pause ersetzte Jonas Eilers den gelbverwarnten Christian Düker in der Innenverteidigung, kurz danach kamen Rilind Neziri und Leonard Bredol. In der 62. Minute stellte Trainer Elias van der Meer auf eine vorsichtigere Ausrichtung um.',
        'Kiel II schlug 29 Flanken, eine davon kam an. Marko Dedović blieb in seinem sechsten Ligaspiel dieser Saison zum fünften Mal ohne Gegentor. Andrew Johnson war hinter Wagner, dem Spieler des Spiels, der zweitbeste Lohner auf dem Platz.',
        'Lohne hat 18 Punkte aus sieben Spielen. Emden und Drochtersen folgen mit je 16. Am Samstag, dem 11. September, kommt der SV Meppen nach Lohne. Meppen ist mit zwölf Punkten Sechster und hat ein Spiel weniger. Anstoß ist um 14 Uhr.'
      ],
      daten:'Tor: 0:1 Wagner (21., Vorlage Thoben). Schüsse: Kiel II 10 (3 aufs Tor), Lohne 21 (7). xG: 0,30 zu 1,63. Großchancen: 0 zu 1. Ballbesitz: je 50 Prozent. Ecken: 5 zu 6. Gelb: Wagner (16.), Düker (45.+2), Thoben (49.), Neziri (90.+5), alle Lohne.'
    },
    {
      datum:'2027-08-28',erschienen:'Montag, 30. August 2027',blatt:'Lohner Sportbote',
      titel:'Völkerding schießt Lohne an die Spitze',
      unterzeile:'Der Aufsteiger gewinnt das Spitzenspiel gegen Drochtersen 2:0, Jonah Wagner bereitet beide Tore vor',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne ist Tabellenführer der Regionalliga Nord. Der Aufsteiger gewann am Samstag im Heinz-Dettmer-Stadion 2:0 gegen den bisherigen Ersten Drochtersen, der zum ersten Mal in dieser Saison verlor. Jakob Völkerding traf in der 60. und 62. Minute.',
        'Vor der Pause hatte Drochtersen die besseren Chancen. Trainer Elias van der Meer wechselte zur zweiten Halbzeit doppelt: Luke Bodnar und Leonard Bredol kamen für Mikail Baytar und Baek Seung-Heon, die beide Gelb gesehen hatten. In der 55. Minute folgte Jonah Wagner für Rilind Neziri. Fünf Minuten später legte Wagner das 1:0 auf, kurz darauf auch das 2:0. Es waren seine ersten Ligavorlagen für Lohne.',
        'Völkerding hat nun sieben Tore in sechs Ligaspielen erzielt und wurde zum Spieler des Spiels gewählt. Drochtersen kam auf 13 Schüsse, drei davon gingen auf das Tor. Marko Dedović hielt sie alle und blieb zum vierten Mal in dieser Ligasaison ohne Gegentor.',
        'Lohne hat 15 Punkte aus sechs Spielen. St. Pauli II, Emden und Drochtersen folgen mit je 13. Meppen hat zwölf Punkte und ein Spiel weniger. Van der Meer schloss am Sonntag außerdem den Lehrgang zur internationalen C-Lizenz ab. Für Blau-Weiß geht es am Samstag, dem 4. September, um 14 Uhr bei Holstein Kiel II weiter.'
      ],
      daten:'Tore: 1:0 Völkerding (60., Vorlage Wagner), 2:0 Völkerding (62., Vorlage Wagner). Schüsse: Lohne 12 (7 aufs Tor), Drochtersen 13 (3). xG: 1,54 zu 0,94. Großchancen: 2 zu 0. Ballbesitz: Lohne 58 Prozent, Drochtersen 42 Prozent. Ecken: 10 zu 5. Gelb: Baek (18.), Baytar (36.) für Lohne, Giwah (74.) für Drochtersen.'
    },
    {
      datum:'2027-08-21',erschienen:'Montag, 23. August 2027',blatt:'Lohner Sportbote',
      titel:'Lohne ist Zweiter, jetzt kommt der Erste',
      unterzeile:'Büyükarslan und Splinter treffen beim 2:0 bei Phönix Lübeck, das zweimal Aluminium trifft',
      text:[
        'LÜBECK. TuS Blau-Weiß Lohne hat auch das zweite Spiel gegen eine Lübecker Mannschaft 2:0 gewonnen. Zwei Wochen nach dem Heimsieg gegen Lübeck traf der Aufsteiger am Samstag bei Phönix durch Oğuzcan Büyükarslan in der 37. und Ilias Splinter in der 79. Minute.',
        'Es war enger, als das Ergebnis aussieht. Lohne hatte mehr Ballbesitz und mehr Abschlüsse, elf der vierzehn Schüsse kamen aber aus der Distanz. Phönix hatte die besseren Chancen und traf zweimal Aluminium. Marko Dedović blieb zum dritten Mal in dieser Ligasaison ohne Gegentor.',
        'Rilind Neziri stand nach seiner Verletzung wieder in der Startelf und spielte im linken Mittelfeld vor Nico Thoben. Er bereitete das 1:0 vor. Büyükarslan begann diesmal auf der rechten Seite und traf im zweiten Ligaspiel nacheinander. Für Splinter war es das erste Ligator der Saison. Nach Jakob Völkerding und Büyükarslan ist er der dritte Lohner Torschütze in der Regionalliga.',
        'Mit zwölf Punkten aus fünf Spielen ist Lohne Zweiter. Davor steht nur noch Drochtersen mit 13 Punkten, und genau dieser Gegner kommt am Samstag, dem 28. August, um 14 Uhr nach Lohne.'
      ],
      daten:'Tore: 0:1 Büyükarslan (37., Vorlage Neziri), 0:2 Splinter (79.). Schüsse: Phönix 12 (5 aufs Tor), Lohne 14 (7). xG: 1,64 zu 0,56. Aluminium: 2 zu 0. Ballbesitz: Phönix 46 Prozent, Lohne 54 Prozent. Ecken: 3 zu 6. Gelb: Haritonov (17.) für Phönix, Baytar (15.), Wengerowski (23.), Düker (89.) für Lohne.'
    },
    {
      datum:'2027-08-07',erschienen:'Montag, 9. August 2027',blatt:'Lohner Sportbote',
      titel:'Büyükarslan trifft, Lohne gewinnt wieder',
      unterzeile:'2:0 gegen Lübeck: Völkerding legt vor der Pause vor, der eingewechselte Rechtsaußen erhöht',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne hat eine Woche nach der Niederlage in Hamburg wieder gewonnen. Der Aufsteiger schlug Lübeck am Samstag im Heinz-Dettmer-Stadion 2:0. Jakob Völkerding traf in der 44. Minute, Oğuzcan Büyükarslan in der 76.',
        'Bis kurz vor der Pause hatte Lübeck die besseren Gelegenheiten. Dann bereitete Pedro Fonseca das 1:0 vor. Für Völkerding war es das fünfte Tor im vierten Ligaspiel. In der zweiten Halbzeit spielte Lohne sich die größeren Chancen heraus, eine davon hatte der eingewechselte Jonah Wagner.',
        'In der 56. Minute machte Fonseca auf der rechten Seite Platz für Büyükarslan. Zwanzig Minuten später traf der Sommerzugang nach Vorlage von Malte Wengerowski, der erst sechs Minuten auf dem Platz stand. Es ist Büyükarslans erstes Ligator für Lohne. Die fünf Lohner Ligatore davor hatte alle Völkerding erzielt.',
        'Marko Dedović kehrte ins Tor zurück und blieb zum zweiten Mal in dieser Ligasaison ohne Gegentor. Zum Spieler des Spiels wurde Fonseca gewählt. Lohne ist mit neun Punkten aus vier Spielen Fünfter, einen Punkt hinter Tabellenführer Drochtersen. Weiter geht es in der Liga am Samstag, dem 21. August, um 14 Uhr bei Phönix Lübeck.'
      ],
      daten:'Tore: 1:0 Völkerding (44., Vorlage Fonseca), 2:0 Büyükarslan (76., Vorlage Wengerowski). Schüsse: Lohne 17 (10 aufs Tor), Lübeck 14 (6). xG: 1,92 zu 1,28. Ballbesitz: je 50 Prozent. Ecken: 11 zu 7. Gelb: Johnson (26.), Düker (79.), Baytar (85.) für Lohne, Eilerts (48.), Marino (83.) für Lübeck.'
    },
    {
      datum:'2027-07-31',erschienen:'Montag, 2. August 2027',blatt:'Lohner Sportbote',
      titel:'Lohne verliert in der Nachspielzeit',
      unterzeile:'Blau-Weiß führt beim Hamburger SV II bis zur 84. Minute und unterliegt noch 1:2',
      text:[
        'HAMBURG. TuS Blau-Weiß Lohne hat das erste Spiel in dieser Regionalligasaison verloren. Beim Hamburger SV II führte der Aufsteiger am Samstag bis zur 84. Minute, am Ende stand es 1:2. Jakob Völkerding hatte Lohne in der 41. Minute nach Vorlage von Ilias Splinter in Führung gebracht. Es war sein viertes Tor im dritten Ligaspiel, alle vier Lohner Treffer der Saison gehen auf sein Konto.',
        'Die Hamburger hatten im Sportpark Eimsbüttel mehr Ballbesitz und mehr Abschlüsse. Lohne hielt die Führung lange und kam in der Schlussphase durch den eingewechselten Kai Westerhoff noch zu einer großen Chance. Dann glich Jannes von Diczelski aus, die Vorlage gab Berk Çakallıoğlu. In der ersten Minute der Nachspielzeit bereitete Olamide Medaiyese das 2:1 durch Joonas Frenzel vor. Von Diczelski, Çakallıoğlu und Medaiyese waren erst nach der Pause gekommen.',
        'Trainer Elias van der Meer musste auf der Sechs umbauen. Rilind Neziri hatte sich in der Woche vor dem Spiel verletzt, für ihn begann Nico Thoben. Im Tor stand zum ersten Mal in dieser Ligasaison Daniel Flick. Boran-Firat Coskun kam in der 84. Minute zu seinem ersten Ligaeinsatz für Lohne. Zum Spieler des Spiels wurde trotz der Niederlage Splinter gewählt.',
        'Lohne ist mit sechs Punkten aus drei Spielen Achter, punkt- und torgleich mit den siebtplatzierten Hamburgern. An der Spitze steht Werder Bremen II mit neun Punkten. Am Samstag, dem 7. August, kommt um 14 Uhr Lübeck nach Lohne.'
      ],
      daten:'Tore: 0:1 Völkerding (41., Vorlage Splinter), 1:1 von Diczelski (84., Vorlage Çakallıoğlu), 2:1 Frenzel (90.+1, Vorlage Medaiyese). Schüsse: Hamburg 15 (8 aufs Tor), Lohne 11 (5). xG: 2,02 zu 1,68. Ballbesitz: Hamburg 56 Prozent, Lohne 44 Prozent. Ecken: 7 zu 6. Gelb: Bissi-Mouelle (37.), Migalić (45.), Agyekum (73.) für Hamburg, Lütke-Frie (26.) für Lohne.'
    },
    {
      datum:'2027-07-23',erschienen:'Samstag, 24. Juli 2027',blatt:'Lohner Sportbote',
      titel:'Völkerding trifft zweimal, Lohne steht oben',
      unterzeile:'Blau-Weiß gewinnt das erste Heimspiel der Regionalligasaison 2:1 gegen Norderstedt',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne hat auch das zweite Spiel in der Regionalliga Nord gewonnen. Am Freitagabend schlug der Aufsteiger im Heinz-Dettmer-Stadion Norderstedt mit 2:1. Beide Tore schoss Jakob Völkerding. In der 13. Minute traf er nach Vorlage von Baek Seung-Heon, in der 31. nach Vorlage von Ilias Splinter.',
        'Lohne hatte 63 Prozent Ballbesitz und traf zweimal Aluminium. Norderstedt schoss seltener, kam aber zu den beiden größten Chancen des Spiels. In der 60. Minute verkürzte Lukas Krüger nach Vorlage von Erjanik Ghubasaryan auf 2:1. Danach gehörte das Spiel wieder überwiegend den Lohnern, ein drittes Tor gelang ihnen nicht.',
        'Malte Wengerowski sah in der 15. Minute Gelb und blieb nach der Pause draußen, für ihn kam Drew Baiera. Der Amerikaner machte sein erstes Ligaspiel für Lohne. In der 52. Minute folgten Pedro Fonseca und Dennis Lütke-Frie, später Nico Thoben und Mikail Baytar. Völkerding wurde zum Spieler des Spiels gewählt. Er hat alle drei Lohner Tore dieser Ligasaison erzielt.',
        'Mit sechs Punkten steht Lohne an der Spitze der Tabelle. Die anderen Mannschaften haben ihr zweites Spiel noch vor sich. Für Blau-Weiß geht es am Samstag, dem 31. Juli, um 14 Uhr beim Hamburger SV II weiter.'
      ],
      daten:'Tore: 1:0 Völkerding (13., Vorlage Baek), 2:0 Völkerding (31., Vorlage Splinter), 2:1 Krüger (60., Vorlage Ghubasaryan). Schüsse: Lohne 14 (6 aufs Tor), Norderstedt 10 (4). xG: 0,96 zu 0,95. Ballbesitz: Lohne 63 Prozent, Norderstedt 37 Prozent. Ecken: 4 zu 2. Gelb: Wengerowski (15.) für Lohne.'
    },
    {
      datum:'2027-07-17',erschienen:'Montag, 19. Juli 2027',blatt:'Lohner Sportbote',
      titel:'Völkerding trifft, Lohne gewinnt zum Auftakt',
      unterzeile:'Blau-Weiß startet mit einem 1:0 beim VfB Oldenburg in die Regionalliga Nord',
      text:[
        'OLDENBURG. TuS Blau-Weiß Lohne hat sein erstes Spiel in der Regionalliga Nord gewonnen. Der Aufsteiger setzte sich am Samstag im Marschweg-Stadion mit 1:0 beim VfB Oldenburg durch. Jakob Völkerding traf in der elften Minute nach Vorlage von Malte Wengerowski. In der Oberliga hatte er in der vergangenen Saison 29 Tore erzielt.',
        'Die Führung hielt bis zum Schluss, obwohl Oldenburg mehr Schüsse abgab. Seine stärkste Phase hatte der VfB kurz nach der Pause, auch in den letzten Minuten drängte er noch einmal. Fünf Bälle kamen auf das Lohner Tor, Marko Dedović hielt sie alle. Von 22 Oldenburger Flanken fand eine einen Mitspieler. Lohne hatte die besseren Gelegenheiten, zwei Großchancen gegenüber einer.',
        'Elias van der Meer stellte fünf Sommerzugänge in die Startelf: Andrew Johnson, Mikail Baytar, Dennis Lütke-Frie, Baek Seung-Heon und Oğuzcan Büyükarslan. Johnson spielte in der Innenverteidigung durch und gehörte zu den besten Lohnern. In der 55. Minute kamen Nicolas Fenski und Pedro Fonseca, acht Minuten später Nico Thoben und Kai Westerhoff. Westerhoff schoss noch dreimal. Jonah Wagner wurde in der 85. Minute eingewechselt. Zum Spieler des Spiels wurde Wengerowski gewählt.',
        'Nach dem ersten Spieltag steht Lohne mit drei Punkten auf dem siebten Platz. Das erste Heimspiel folgt am Freitag, dem 23. Juli. Um 19.30 Uhr kommt Norderstedt.'
      ],
      daten:'Tor: 0:1 Völkerding (11., Vorlage Wengerowski). Schüsse: Oldenburg 14 (5 aufs Tor), Lohne 10 (4). xG: 0,88 zu 1,11. Ballbesitz: Oldenburg 52 Prozent, Lohne 48 Prozent. Ecken: 8 zu 6. Gelb: Mai (18.) für Oldenburg, Düker (40.) für Lohne.'
    },
    {
      datum:'2027-07-09',erschienen:'Freitag, 9. Juli 2027',blatt:'Lohner Sportbote',
      titel:'Büyükarslan macht den Kader komplett',
      unterzeile:'Der Linksfuß für die rechte Seite unterschreibt bei Blau-Weiß Lohne bis 2030',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne hat Oğuzcan Büyükarslan verpflichtet. Der 23-Jährige unterschrieb bis 2030, eine Ablöse wird nicht fällig. Damit steht der Kader für die erste Saison in der Regionalliga Nord.',
        'Büyükarslan ist Linksfuß und spielt rechts außen. Ausgebildet wurde er bei Rot-Weiss Essen, zuletzt stand er bei Velbert 02 unter Vertrag. In Lohne war er seit dem 2. Juli auf Probe und stand am Tag darauf beim 0:1 gegen den TSV Havelse in der Startelf. Angebote hatte er auch vom FC Flénu, von Racing Luxemburg und von Mandel United.',
        'Zur ersten Mannschaft gehören jetzt 28 Spieler, im Schnitt sind sie 24 Jahre alt. Neun von ihnen sind in diesem Sommer dazugekommen. Büyükarslan hat von allen den längsten Vertrag.',
        'In den Testspielen gewann Lohne 4:0 gegen Brakel und verlor 0:1 gegen Havelse. Am Mittwoch folgte ein 7:0 bei Schönberg 95. Jakob Völkerding kommt in der Vorbereitung auf vier Tore, Nico Thoben auf drei. Morgen steht der letzte Test an, und für Büyükarslan geht es gleich zu seinem früheren Verein nach Velbert. Eine Woche später beginnt die Liga beim VfB Oldenburg.'
      ],
      daten:'Oğuzcan Büyükarslan, 23 Jahre, 1,82 m, Rechtsaußen, Vertrag bis 30. Juni 2030. Kader: 28 Spieler.'
    },
    {
      datum:'2027-07-01',erschienen:'Donnerstag, 1. Juli 2027',blatt:'Lohner Sportbote',
      titel:'Acht Neue für die Regionalliga',
      unterzeile:'Blau-Weiß Lohne verstärkt Abwehr, Mittelfeld und Angriff',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne geht mit acht neuen Spielern in die Regionalliga Nord. Seit heute gelten ihre Verträge. Sieben Zugänge haben bis 2029 unterschrieben, Simone Cannizzaro kommt als Amateur.',
        'In der Abwehr sind Andrew Johnson (23) für die Mitte und Drew Baiera (20) für die rechte Seite dabei, der zuletzt bei Louisville City unter Vertrag stand. Im Mittelfeld kommen Dennis Lütke-Frie (24) und Jonah Wagner (23). Beide können im Zentrum und auf der Sechs spielen. Wagner wechselt vom SV Westfalia Rhynern.',
        'Auf den Flügeln hat Elias van der Meer drei neue Möglichkeiten. Mikail Baytar (21) kommt vom SC Herford und spielt links, dort ist auch Baek Seung-Heon (22) zu Hause. Boran-Firat Coskun (19) wechselt von Werder Bremen und ist für rechts vorgesehen. Baek bereitete am Sonntag beim 4:0 im Testspiel gegen Brakel schon ein Tor vor. Für den Sturm kommt der 18-jährige Cannizzaro von Bayer 04 Leverkusen.',
        'Linksverteidiger Luke Bodnar hat seinen Vertrag bis 2029 verlängert. Thorsten Tönnies hat seine Karriere beendet, Louis Thöle geht zu Blau-Weiß Bornreihe, und die Leihe von Samuel dos Santos ist ausgelaufen. Am Samstag testet Lohne zu Hause gegen den TSV Havelse. Die Liga beginnt am 17. Juli beim VfB Oldenburg.'
      ],
      daten:'Zugänge: Johnson, Baiera, Lütke-Frie, Wagner, Baytar, Baek, Coskun, Cannizzaro. Abgänge: Tönnies, Thöle, dos Santos.'
    },
    {
      datum:'2027-06-29',erschienen:'Dienstag, 29. Juni 2027',blatt:'Lohner Sportbote',
      titel:'Nach 443 Spielen ist Schluss: Tönnies hängt die Schuhe an den Nagel',
      unterzeile:'Lohnes Kapitän beendet nach 21 Jahren, 83 Ligatoren und vier Titeln seine aktive Laufbahn',
      text:[
        'LOHNE. Thorsten Tönnies hat seine aktive Laufbahn beendet. Der 36-jährige Kapitän von TuS Blau-Weiß Lohne schließt damit eine 21-jährige Karriere ab, in der er von 2006 bis 2027 auf 443 Ligaeinsätze und 83 Tore kam.',
        'Geboren am 13. März 1991 in Lohne, begann der linke Mittelfeldspieler 2006/07 bei Blau-Weiß und wechselte 2007/08 zum SV Werder Bremen, wo er ohne Pflichtspieleinsatz blieb. Über den BSV Schwarz-Weiß Rehden (2011/12, 32 Ligaspiele, zehn Tore) führte ihn sein Weg zum VfB Oldenburg. Für Rehden hatte Tönnies am 14. August 2011 gegen den VfL Osnabrück II sein erstes Tor im Seniorenbereich erzielt.',
        'In Oldenburg spielte Tönnies ab 2012/13 sechs Jahre lang und bestritt 176 Partien mit 24 Toren, ehe er 2018/19 zum SSV Jeddeloh II wechselte (64 Ligaspiele, sechs Treffer). Zur Saison 2021/22 kehrte er nach Lohne zurück und absolvierte dort noch einmal 171 Ligaspiele, in denen er 43 Tore erzielte.',
        'Sämtliche vier Titel seiner Karriere gewann Tönnies mit Blau-Weiß Lohne: den Verbandspokal Niedersachsen (Amateure) 2022, die Oberliga Niedersachsen 2022 und 2027 sowie den Verbandspokal Niedersachsen 2025. In der abgelaufenen Meistersaison stand er als einziger Lohner in allen 30 Ligaspielen auf dem Platz und bereitete wettbewerbsübergreifend neun Treffer vor. Eine Anschlussaufgabe im Verein oder anderswo hat er bislang nicht übernommen.'
      ],
      daten:'Karriere (2006–2027): 443 Ligaspiele, 83 Tore. Stationen: TuS Blau-Weiß Lohne (2006/07), SV Werder Bremen (2007/08, 0/0), BSV Schwarz-Weiß Rehden (2011/12, 32/10), VfB Oldenburg (2012–2018, 176/24), SSV Jeddeloh II (2018–2021, 64/6), TuS Blau-Weiß Lohne (2021–2027, 171/43). Titel: Oberliga Niedersachsen 2022 und 2027, Verbandspokal (Amateure) 2022, Verbandspokal Niedersachsen 2025.'
    },
    {
      datum:'2027-06-20',erschienen:'Sonntag, 20. Juni 2027',blatt:'Lohner Sportbote',
      titel:'Blau-Weiß Lohne wird Profiverein',
      unterzeile:'Der Vorstand um Präsident Michael Lehmann stellt den Aufsteiger auf Vollzeitbetrieb um',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne geht als Profiverein in die Regionalliga Nord. Das hat der Vorstand um Präsident Michael Lehmann nach dem Aufstieg entschieden. Spieler und Mitarbeiter sollen in nächster Zeit Vollzeitverträge erhalten.',
        'Bisher arbeitete der Verein im Halbprofibetrieb. In der Meistersaison hatte ein großer Teil der Mannschaft Teilzeitverträge, einige Spieler liefen als Amateure auf.',
        'Auch das Team um Elias van der Meer kann wachsen. Der Vorstand hat die Zahl der Mitarbeiter erhöht, die der Trainer einstellen darf.',
        'Lohne hatte die Oberliga Niedersachsen mit 73 Punkten gewonnen. Für die erste Saison in der Regionalliga ist der Klassenerhalt das Ziel.'
      ],
      daten:'Lohne in der Saison 2026/27: Meister der Oberliga Niedersachsen, 73 Punkte, 64:21 Tore, 23 Siege, vier Unentschieden, drei Niederlagen.'
    },
    {
      datum:'2027-06-16',erschienen:'Juni 2027',blatt:'Lohner Sportbote',
      titel:'Thorsten Tönnies beendet seine Karriere',
      unterzeile:'Der Lohner Kapitän hört Ende Juni nach der Meistersaison auf',
      text:[
        'LOHNE. Thorsten Tönnies, Kapitän von TuS Blau-Weiß Lohne, hat das Ende seiner Laufbahn angekündigt. Am Dienstag, 29. Juni, will der 36-Jährige offiziell aufhören. Er möchte Schluss machen, bevor es sportlich abwärtsgeht.',
        'Tönnies verabschiedet sich als Meister der Oberliga Niedersachsen. Als einziger Lohner kam er in allen 30 Ligaspielen zum Einsatz, 19-mal stand er in der Startelf. Er erzielte zwei Tore und bereitete sieben vor, zwei weitere Vorlagen gab er im Niedersachsenpokal. Der Linksfuß spielte meist auf der rechten Seite und half auch als Linksverteidiger aus.',
        'Am 7. Februar stand er in Meppen sogar im Tor. Tönnies hatte in der 79. Minute das 2:0 geschossen, wenig später verletzte sich Marko Dedović am Handgelenk. Gewechselt hatte Lohne da schon fünfmal, also ging der Kapitän ins Tor. Er blieb bis zum Abpfiff ohne Gegentor.',
        'Sein zweites Ligator erzielte er im April beim 4:2 in Egestorf, wo er in der Nachspielzeit auch noch den letzten Treffer von Lucas Reis vorbereitete. Zum letzten Mal in der Liga spielte Tönnies am 16. Mai in Heeslingen. Er kam in der 65. Minute, Lohne gewann 2:0.',
        'In der neuen Saison spielt Blau-Weiß in der Regionalliga. Wer die Mannschaft dann als Kapitän aufs Feld führt, ist noch offen.'
      ],
      daten:'Tönnies in der Saison 2026/27: 30 Ligaspiele, 1474 Minuten, zwei Tore, sieben Vorlagen, Notenschnitt 6,92. Drei Spiele im Niedersachsenpokal, zwei Vorlagen.'
    },
    {
      datum:'2027-05-16',erschienen:'Montag, 17. Mai 2027',blatt:'Lohner Sportbote',
      titel:'Der Meister verabschiedet sich mit einem Sieg',
      unterzeile:'Blau-Weiß gewinnt 2:0 in Heeslingen und beendet die Saison mit 73 Punkten',
      text:[
        'HEESLINGEN. TuS Blau-Weiß Lohne hat auch das letzte Spiel der Saison gewonnen. Der Meister setzte sich am Sonntag im Waldstadion mit 2:0 bei Heeslingen durch. Jakob Völkerding traf in der 13. Minute, Jonas Eilers in der 71. nach Vorlage von Christian Düker.',
        'Leicht war es nicht. Heeslingen hatte vor allem in der ersten Halbzeit mehr vom Spiel und traf einmal das Aluminium. Zehn Schüsse kamen auf das Lohner Tor, Daniel Flick hielt sie alle. Der 16-Jährige blieb damit auch in seinem zweiten Pflichtspiel ohne Gegentor. Eilers kam zur Pause für Nicolas Fenski, erzielte sein erstes Saisontor und wurde zum Spieler des Spiels gewählt. Kai Westerhoff verletzte sich und wurde in der 51. Minute durch Leonard Bredol ersetzt.',
        'Lohne schließt die Oberliga mit 73 Punkten ab, zehn mehr als Wilhelmshaven und Hildesheim. 23 der 30 Spiele wurden gewonnen, vier endeten unentschieden, drei gingen verloren. Mit 64 Toren hat Lohne die meisten der Liga erzielt. In 16 Spielen blieb die Mannschaft ohne Gegentor.',
        'Elias van der Meer hatte im August nach vier Spieltagen übernommen, Lohne stand damals bei neun Punkten. Unter ihm folgten 20 Siege, vier Unentschieden und zwei Niederlagen. Verloren hat die Mannschaft in dieser Zeit nur zu Hause, gegen Wilhelmshaven und Hemmingen. Auswärts gewann sie zehn von 13 Ligaspielen, die übrigen drei endeten unentschieden. Im Niedersachsenpokal war im Oktober beim VfL Oldenburg Schluss.',
        'Völkerding kommt auf 29 Ligatore, obwohl er zwei Monate verletzt fehlte. Dahinter folgen Westerhoff und Bredol mit je sechs Treffern und Ilias Splinter mit fünf. Splinter kam erst im Winter und machte elf Ligaspiele. Westerhoff und Kapitän Thorsten Tönnies bereiteten je sieben Tore vor. Der 36-jährige Tönnies wurde als einziger Lohner in allen 30 Ligaspielen eingesetzt.'
      ],
      daten:'Tore: 0:1 Völkerding (13.), 0:2 Eilers (71., Vorlage Düker). Schüsse: Heeslingen 15 (10 aufs Tor), Lohne 14 (7). xG: 0,63 zu 0,58. Ballbesitz: Heeslingen 51 Prozent, Lohne 49 Prozent. Gelb: Schallschmidt (12.) für Heeslingen, Wengerowski (42.), Bodnar (77.) für Lohne. Saison: 30 Spiele, 23 Siege, 4 Unentschieden, 3 Niederlagen, 64:21 Tore, 73 Punkte.'
    },
    {
      datum:'2027-05-09',erschienen:'Montag, 10. Mai 2027',blatt:'Lohner Sportbote',
      titel:'Völkerding trifft wieder, Flick hält die Null',
      unterzeile:'Der Meister gewinnt 5:0 bei Drochtersen II, im Tor steht ein 16-Jähriger',
      text:[
        'DROCHTERSEN. TuS Blau-Weiß Lohne hat am Sonntag bei Drochtersen II mit 5:0 gewonnen. Es ist der höchste Sieg der Saison. Jakob Völkerding stand zum ersten Mal seit dem 21. Februar in der Startelf, erzielte zwei Tore und bereitete ein weiteres vor. Er wurde zum Spieler des Spiels gewählt.',
        'Im Kehdinger Stadion führte Lohne schnell. Ilias Splinter traf in der 6. Minute nach Vorarbeit von Pedro Fonseca, vier Minuten später legte Völkerding für Nico Thoben auf. Fonseca verletzte sich und wurde in der 28. Minute durch Lucas Reis ersetzt. Kurz vor der Pause folgten Völkerdings Treffer: In der 42. Minute gab Thorsten Tönnies die Vorlage, in der Nachspielzeit Reis. Nach dem Wechsel kam Drochtersen besser ins Spiel, das letzte Tor schoss aber Kai Westerhoff in der 89. Minute.',
        'Im Lohner Tor stand Daniel Flick. Der 16-Jährige aus der neuen Jugendmannschaft gehört seit Anfang Mai zum Kader der Ersten und machte sein erstes Pflichtspiel. Drei Schüsse kamen auf sein Tor, er hielt sie alle.',
        'Völkerding war mehr als zwei Monate wegen eines Muskelbündelrisses in der Bauchmuskulatur ausgefallen. Nach dem Spiel lobte er Trainer Elias van der Meer dafür, dass er ihm in dieser Zeit beigestanden habe. Er hoffe, das Vertrauen mit weiteren guten Auftritten zurückzahlen zu können. In der Liga steht er nun bei 28 Toren.',
        'Lohne hat 70 Punkte, dahinter liegen Wilhelmshaven, Hildesheim und Rehden mit je 60. Am kommenden Sonntag endet die Saison mit dem Spiel in Heeslingen. Auswärts hat die Mannschaft unter van der Meer in der Liga noch nicht verloren.'
      ],
      daten:'Tore: 0:1 Splinter (6., Vorlage Fonseca), 0:2 Thoben (10., Vorlage Völkerding), 0:3 Völkerding (42., Vorlage Tönnies), 0:4 Völkerding (45.+1, Vorlage Reis), 0:5 Westerhoff (89., Vorlage Westendorf). Schüsse: Drochtersen II 12 (3 aufs Tor), Lohne 26 (19). xG: 0,96 zu 3,09. Ballbesitz: Drochtersen II 55 Prozent, Lohne 45 Prozent. Gelb: Sattler (81.) für Drochtersen II, Splinter (45.+4), Wengerowski (69.) für Lohne.'
    },
    {
      datum:'2027-05-06',erschienen:'Donnerstag, 6. Mai 2027',blatt:'Lohner Sportbote',
      titel:'Der Meister stellt seinen Nachwuchs vor',
      unterzeile:'Alle 16 Jugendspieler von Blau-Weiß Lohne haben Verträge, Asey Redie und Daniel Flick gelten als größte Talente',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne hat am Donnerstag seinen Nachwuchsjahrgang 2027 offiziell vorgestellt. Zu ihm gehören 16 Spieler, alle sind 15 oder 16 Jahre alt. Der Verein hat sie sämtlich unter Vertrag genommen.',
        'Am meisten traut das Trainerteam Asey Redie und Daniel Flick zu. Redie ist 16 und spielt im offensiven Mittelfeld, sein Vertrag läuft bis Januar 2028. Torhüter Flick, ebenfalls 16, ist bis 2029 gebunden und gehört seit Anfang Mai schon zum Kader der ersten Mannschaft.',
        'Sieben weitere Spieler zählt der Verein zu seinen Top-Talenten. Ofek Mizrachi und Jamie Niehoff kommen aus der Abwehr, Jan-Ove Kovis, Cathal Byrne und Thomas Kohl spielen im Mittelfeld und auf den Flügeln, Shanoy Green und Michel Filter können auch im Sturm auflaufen. Niehoff ist mit 1,97 Metern der größte Spieler des Jahrgangs, Mizrachi mit 1,57 Metern der kleinste.',
        'Eine eigene Jugendmannschaft hat Blau-Weiß erst seit diesem Frühjahr. Die Erste tritt am Sonntag bei Drochtersen II an, es ist das vorletzte Spiel der Meistersaison.'
      ],
      daten:'Tor: Daniel Flick, Sıraç Özkara. Abwehr: Ofek Mizrachi, Jamie Niehoff, Hubertus Niehoff, Iddrisu Quarshie. Mittelfeld und Flügel: Asey Redie, Jan-Ove Kovis, Cathal Byrne, Thomas Kohl, İbrahim Duman, Ted Huxsohl, Akbar Zapel. Sturm: Shanoy Green, Michel Filter, Besar Ramani. Verträge bis 30. Juni 2029, bei Redie bis 19. Januar 2028.'
    },
    {
      datum:'2027-04-25',erschienen:'Sonntag, 25. April 2027',blatt:'Lohner Sportbote · Sonderausgabe',
      titel:'Lohne ist Meister',
      unterzeile:'Blau-Weiß verliert im Platzregen 2:3 gegen Hemmingen und steht zwei Spieltage vor Schluss als Titelträger fest',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne ist Meister der Oberliga Niedersachsen. Die Mannschaft von Elias van der Meer unterlag am Sonntag im Heinz-Dettmer-Stadion Hemmingen mit 2:3. Weil auch Hildesheim und Rehden nicht gewannen, ist Lohne mit 67 Punkten zwei Spieltage vor Schluss nicht mehr einzuholen. 1059 Zuschauer waren zum letzten Heimspiel der Saison gekommen.',
        'Im Platzregen begann der Nachmittag gut für Lohne. Ilias Splinter traf in der 6. Minute nach Vorlage von Pedro Fonseca und in der 28. nach Vorlage von Kapitän Thorsten Tönnies. In der 52. Minute sah Luke Bodnar die Rote Karte. Julian Merk verkürzte vier Minuten später per Kopf, Maurizio Serena glich in der 67. Minute aus, und Maximilian Kaiser schoss in der 76. das 3:2 für Hemmingen.',
        'Kurz vor Schluss kam Jakob Völkerding für Fonseca auf den Platz. Der 19-Jährige hatte seit seinem Muskelbündelriss Ende Februar gefehlt. Mit 26 Ligatoren ist er der erfolgreichste Lohner Schütze dieser Saison. Leonard Bredol kommt auf sechs Treffer, Kai Westerhoff auf fünf Tore und sieben Vorlagen.',
        'Elias van der Meer hat Lohne im August übernommen. Seitdem gewann die Mannschaft 18 von 24 Ligaspielen, vier endeten unentschieden, zwei gingen verloren. In 13 dieser Spiele blieb sie ohne Gegentor. Zu den höchsten Siegen gehören das 5:2 in Hildesheim und das 4:0 in Vorsfelde. Seit dem 1:0 im Hinspiel in Hemmingen am 1. November steht Lohne an der Tabellenspitze.',
        'Für den 24-jährigen Trainer aus Rotterdam ist es der erste Titel. Am 9. Mai spielt der Meister bei Drochtersen II, am 16. Mai endet die Saison in Heeslingen. In Drochtersen fehlen Bodnar nach der Roten Karte sowie Christian Düker und Rilind Neziri, die am Sonntag jeweils ihre fünfte Gelbe Karte sahen.'
      ],
      daten:'Tore: 1:0 Splinter (6., Vorlage Fonseca), 2:0 Splinter (28., Vorlage Tönnies), 2:1 Merk (56., Vorlage Aslan), 2:2 Serena (67., Vorlage Merk), 2:3 Kaiser (76., Vorlage Merk). Rot: Bodnar (52.). Schüsse: Lohne 15 (9 aufs Tor), Hemmingen 13 (5). xG: 1,15 zu 2,66. Ballbesitz: Lohne 62 Prozent, Hemmingen 38 Prozent. Gelb: Düker (19.), Neziri (42.), Fonseca (71.) für Lohne, Leidemann (14.), El-Haj (17.), Youbi (57.), Kambamba (69.) für Hemmingen. Zuschauer: 1059.'
    },
    {
      datum:'2027-04-11',erschienen:'Montag, 12. April 2027',blatt:'Lohner Sportbote',
      titel:'Vier Tore in Egestorf, Lohne fehlt noch ein Sieg',
      unterzeile:'Blau-Weiß gewinnt 4:2 bei Germania Egestorf und kann gegen Hemmingen Meister werden',
      text:[
        'EGESTORF. TuS Blau-Weiß Lohne hat bei Germania Egestorf mit 4:2 gewonnen. Mit einem Sieg im letzten Heimspiel der Saison am 25. April gegen Hemmingen wäre der Mannschaft von Elias van der Meer die Meisterschaft in der Oberliga nicht mehr zu nehmen.',
        'Dabei lag Lohne am Sonntag in der Joyetech Arena zuerst zurück. Ferdinand Takyi traf in der 12. Minute für Egestorf. Drei Minuten später legte Lucas Reis auf, und Ilias Splinter glich aus. In der 29. Minute brachte Innenverteidiger Nicolas Fenski die Gäste nach Vorarbeit von Pedro Fonseca in Führung.',
        'Der eingewechselte Thorsten Tönnies erhöhte in der 70. Minute auf 3:1, wieder kam die Vorlage von Fonseca. Takyi verkürzte vier Minuten danach mit seinem zweiten Treffer und wurde später zum Spieler des Spiels gewählt. In der sechsten Minute der Nachspielzeit bereitete Tönnies das 4:2 durch Reis vor. Für Reis war es das erste Ligator im Lohner Trikot. Lohne hatte fünf Großchancen, Egestorf eine.',
        'Lohne steht bei 67 Punkten. Hildesheim (59), Rehden (58) und Wilhelmshaven (56) haben ebenfalls gewonnen. Nach dem Spiel gegen Hemmingen folgen noch die Auswärtsspiele bei Drochtersen II und in Heeslingen.'
      ],
      daten:'Tore: 1:0 Takyi (12., Vorlage J. Grobelny), 1:1 Splinter (15., Vorlage Reis), 1:2 Fenski (29., Vorlage Fonseca), 1:3 Tönnies (70., Vorlage Fonseca), 2:3 Takyi (74., Vorlage Özdemir), 2:4 Reis (90.+6, Vorlage Tönnies). Schüsse: Egestorf 6 (3 aufs Tor), Lohne 16 (11). xG: 1,06 zu 2,73. Ballbesitz: Egestorf 43 Prozent, Lohne 57 Prozent. Gelb: Takyi (47.), Zürn (59.), Tidow (76.) für Egestorf, Reis (18.) für Lohne.'
    },
    {
      datum:'2027-03-28',erschienen:'Montag, 29. März 2027',blatt:'Lohner Sportbote',
      titel:'Bodnar trifft früh, Lohne gewinnt am Fan-Tag',
      unterzeile:'1:0 gegen den LSK Hansa, dem Tabellenführer fehlen noch fünf Punkte zum sicheren Titel',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne hat sein Heimspiel am Fan-Tag gewonnen. Gegen den LSK Hansa reichte am Sonntag im Heinz-Dettmer-Stadion ein Tor aus der 2. Minute zum 1:0. Luke Bodnar traf nach Vorarbeit von Pedro Fonseca. Für den Linksverteidiger war es das erste Ligator der Saison.',
        'Danach wurde es enger. Vor allem kurz vor und kurz nach der Pause kam Hansa zu guten Gelegenheiten, zwei Großchancen blieben ungenutzt. Marko Dedović hielt alle fünf Schüsse auf sein Tor. Malte Meyer, der 14 der 23 Lüneburger Ligatore erzielt hat, blieb diesmal ohne Treffer.',
        'Elias van der Meer wechselte in der 51. Minute Jonas Eilers und Nico Thoben ein, später kamen Kai Westerhoff, Leonard Bredol und Louis Thöle. In der zweiten Halbzeit hatte Lohne über weite Strecken wieder mehr vom Spiel. Innenverteidiger Christian Düker wurde zum Spieler des Spiels gewählt.',
        'Lohne hat nun 64 Punkte. Hildesheim gewann ebenfalls und bleibt mit 56 Punkten Zweiter. Rehden ist mit 55 Punkten an Wilhelmshaven (53) vorbeigezogen, das in Braunschweig 1:1 spielte. Vier Spieltage stehen noch aus. Am 11. April tritt Lohne bei Germania Egestorf an.'
      ],
      daten:'Tor: 1:0 Bodnar (2., Vorlage Fonseca). Schüsse: Lohne 12 (7 aufs Tor), LSK Hansa 11 (5). xG: 1,28 zu 1,09. Ballbesitz: Lohne 58 Prozent, LSK Hansa 42 Prozent. Gelb: Tönnies (58.), Düker (62.), Fonseca (73.), Thoben (75.) für Lohne, Muhlack (22.), Hasse (45.+2) für LSK Hansa.'
    },
    {
      datum:'2027-03-27',erschienen:'Samstag, 27. März 2027',blatt:'Lohner Sportbote',
      titel:'Fan-Tag gegen den LSK Hansa',
      unterzeile:'Blau-Weiß lädt am Sonntag ins Heinz-Dettmer-Stadion, für Einheimische gibt es Freikarten',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne macht das Heimspiel gegen den LSK Hansa zum Fan-Tag. Der Vorstand möchte am Sonntag für den Verein werben und neue Fans gewinnen. Einheimische können sich um Freikarten bewerben. Anstoß im Heinz-Dettmer-Stadion ist um 15 Uhr, Platz ist für 7.150 Zuschauer.',
        'Einen Fan-Tag gab es in dieser Saison schon einmal. Am 15. November gewann Lohne dabei 2:0 gegen Heeslingen, die Tore schossen Leonard Bredol und Jakob Völkerding. Völkerding fehlt diesmal, er fällt mit einem Muskelbündelriss noch länger aus.',
        'Fünf Spieltage vor dem Saisonende führt die Mannschaft von Elias van der Meer die Oberliga mit 61 Punkten an. Hildesheim hat acht Punkte Rückstand, Wilhelmshaven und Rehden haben neun. Elf der bisherigen 13 Heimspiele in der Liga hat Lohne gewonnen. Das letzte ging allerdings mit 0:1 gegen Wilhelmshaven verloren, danach folgte das 2:2 in Verden.',
        'Der LSK Hansa steht auf dem neunten Platz und hat zuletzt 1:0 in Spelle gewonnen. Malte Meyer erzielte 14 der 23 Lüneburger Ligatore, auch beim 1:1 im Hinspiel traf er. Nach dem Sonntag bleibt für Lohne in dieser Saison noch ein Heimspiel, am 25. April kommt Hemmingen.'
      ],
      daten:'TuS Blau-Weiß Lohne gegen LSK Hansa, Oberliga Niedersachsen. Sonntag, 28. März 2027, 15 Uhr, Heinz-Dettmer-Stadion. Hinspiel: 1:1 am 18. Oktober.'
    },
    {
      datum:'2027-03-14',erschienen:'Montag, 15. März 2027',blatt:'Lohner Sportbote',
      titel:'Verden gleicht in der Nachspielzeit aus',
      unterzeile:'Blau-Weiß führt zweimal und kommt beim FC Verden 04 nicht über ein 2:2 hinaus',
      text:[
        'VERDEN. TuS Blau-Weiß Lohne hat beim FC Verden 04 zweimal geführt und am Ende einen Punkt mitgenommen. Am Sonntag trennten sich die Mannschaften bei windigem Wetter im Stadion am Berliner Ring 2:2. Den Ausgleich erzielte Dennis Hoins in der sechsten Minute der Nachspielzeit.',
        'Vor der Pause spielte fast nur Lohne. Pedro Fonseca brachte die Gäste in der 43. Minute per Elfmeter in Führung. Ilias Splinter hatte da schon verletzt das Feld verlassen, für ihn war in der 34. Minute Leonard Bredol gekommen.',
        'Verden brachte in der 58. Minute Hoins, und der Einwechselspieler prägte die Schlussphase. In der 71. Minute bereitete er das 1:1 durch Milan Berenschot vor. Rilind Neziri traf in der 87. Minute nach Vorarbeit von Malte Wengerowski zum 2:1, ehe Hoins selbst zum Endstand traf. Er wurde zum Spieler des Spiels gewählt. Lohne kam auf 21 Schüsse und vier Großchancen, Verden auf sieben Schüsse und eine Großchance.',
        'Zwei Gegentore in einem Ligaspiel hatte Lohne zuletzt im September beim 5:2 in Hildesheim zugelassen. Mit 61 Punkten bleibt die Mannschaft von Elias van der Meer Tabellenführer. Hildesheim ist mit 53 Punkten wieder Zweiter, Wilhelmshaven und Rehden haben je 52. Am 28. März kommt der LSK Hansa ins Heinz-Dettmer-Stadion.'
      ],
      daten:'Tore: 0:1 Fonseca (43., Elfmeter), 1:1 Berenschot (71., Vorlage Hoins), 1:2 Neziri (87., Vorlage Wengerowski), 2:2 Hoins (90.+6). Schüsse: Verden 7 (5 aufs Tor), Lohne 21 (5). xG: 0,69 zu 3,16. Ballbesitz: Verden 41 Prozent, Lohne 59 Prozent. Gelb: Neziri (5.), Fonseca (9.), Düker (27.), Eilers (85.) für Lohne.'
    },
    {
      datum:'2027-02-28',erschienen:'Montag, 1. März 2027',blatt:'Lohner Sportbote',
      titel:'Mansaray trifft, Lohne bleibt ohne Tor',
      unterzeile:'0:1 gegen Wilhelmshaven, die erste Liganiederlage unter van der Meer',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne hat das Spitzenspiel gegen den SV Wilhelmshaven mit 0:1 verloren. Für Trainer Elias van der Meer war es am Sonntag im Heinz-Dettmer-Stadion die erste Niederlage in der Liga, nach 19 Spielen ohne. Zuvor hatte Lohne in dieser Ligasaison nur am 2. August verloren, mit 0:2 in Rehden.',
        'Das Tor fiel in der 32. Minute. Efkan Erdoğan legte auf, Shamsu Mansaray traf für die Gäste. Wilhelmshaven war vor der Pause die gefährlichere Mannschaft und hatte im gesamten Spiel zwei Großchancen.',
        'Ohne den verletzten Jakob Völkerding begann Lucas Reis im Sturm. Nach dem Seitenwechsel kam Lohne öfter nach vorn, die besten Gelegenheiten blieben aber aus. Sieben der zehn Schüsse gaben die Blau-Weißen aus der Distanz ab, vier gingen auf das Tor. Felix Bohe hielt sie alle und wurde zum Spieler des Spiels gewählt. Van der Meer brachte nach der Pause Jonas Eilers, Thorsten Tönnies, Samuel dos Santos, Julian Klich und Louis Thöle.',
        'Lohne bleibt mit 60 Punkten Tabellenführer. Wilhelmshaven hat 51, Hildesheim nach einem 3:0 bei LSK Hansa 50 und Rehden 49. Sechs Spieltage stehen noch aus. Der nächste führt Lohne am 14. März nach Verden.'
      ],
      daten:'Tor: 0:1 Mansaray (32., Vorlage Erdoğan). Schüsse: Lohne 10 (4 aufs Tor), Wilhelmshaven 9 (5). xG: 0,25 zu 1,51. Ballbesitz: je 50 Prozent. Gelb: Fenski (44.), Bodnar (49.) für Lohne, Eilerts (20.), Papachristodoulou (37.) für Wilhelmshaven.'
    },
    {
      datum:'2027-02-27',erschienen:'Samstag, 27. Februar 2027',blatt:'Lohner Sportbote · Sonderausgabe',
      titel:'Völkerding fehlt gegen Wilhelmshaven',
      unterzeile:'Muskelbündelriss im Training: Lohnes Torjäger fällt mindestens sieben Wochen aus',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne muss am Sonntag gegen Wilhelmshaven ohne Jakob Völkerding auskommen. Der 19-jährige Stürmer hat sich am Samstag im Training bei einer schnellen Drehung einen Muskelbündelriss in der Bauchmuskulatur zugezogen. Er wird von einem Spezialisten behandelt und fällt voraussichtlich sieben Wochen bis drei Monate aus. Damit verpasst er mindestens vier der letzten sieben Ligaspiele, im ungünstigen Fall ist die Saison für ihn beendet.',
        'Völkerding hat 26 der 48 Lohner Ligatore in dieser Saison geschossen, dazu kommen drei Treffer im Pokal. Bisher stand er in allen 26 Pflichtspielen in der Startelf. Sein letztes Tor war das 1:0 gegen Hildesheim am 14. Februar. Auch beim 2:0 im Hinspiel in Wilhelmshaven traf er zweimal.',
        'In fünf Ligaspielen unter Elias van der Meer blieb Völkerding ohne eigenen Treffer. Lohne hat keines davon verloren, drei wurden gewonnen, zwei endeten 0:0. Beim 3:1 gegen Bersenbrück kam Pedro Fonseca für ihn ins Spiel und erzielte zwei Tore. Auch Lucas Reis kann in der Sturmmitte spielen.',
        'Neben Völkerding fehlt am Sonntag Jakub Westendorf, er ist nach seiner fünften Gelben Karte gesperrt. Rilind Neziri hat sich am Samstag ebenfalls verletzt, bei ihm ist es eine leichte Blessur. Lohne geht mit zwölf Punkten Vorsprung in das Spiel gegen den Tabellenzweiten.'
      ],
      daten:'Jakob Völkerding 2026/27: Liga 23 Spiele, 26 Tore, 3 Vorlagen. Pokal 3 Spiele, 3 Tore. Alle Spiele von Beginn an.'
    },
    {
      datum:'2027-02-21',erschienen:'Montag, 22. Februar 2027',blatt:'Lohner Sportbote',
      titel:'Splinter trifft im Schnee',
      unterzeile:'Blau-Weiß gewinnt 1:0 bei Spelle-Venhaus und führt mit zwölf Punkten',
      text:[
        'SPELLE. TuS Blau-Weiß Lohne hat auch auf verschneitem Platz gewonnen. Im Getränke Hoffmann Stadion setzte sich die Mannschaft von Elias van der Meer am Sonntag bei Spelle-Venhaus mit 1:0 durch. Es war der fünfte Ligasieg in Folge.',
        'Ilias Splinter sah nach 14 Minuten Gelb. Zwanzig Minuten später erzielte der 21-Jährige das Tor des Tages, Lucas Reis hatte vorbereitet. Für Splinter war es im vierten Ligaspiel für Blau-Weiß der erste Treffer.',
        'Nach der Pause wurde Spelle stärker und brachte insgesamt fünf Schüsse auf das Tor von Jakob Sieve, zwei mehr als Lohne auf der anderen Seite. Sieve hielt alle und wurde zum Spieler des Spiels gewählt. Der Vertreter des verletzten Marko Dedović hat in dieser Saison drei Ligaspiele bestritten und noch kein Gegentor bekommen. Zur Pause war Jonas Eilers für Nicolas Fenski in die Abwehr gekommen, im Lauf der zweiten Halbzeit wechselte van der Meer noch viermal.',
        'Lohne hat jetzt 60 Punkte. Wilhelmshaven und Rehden gewannen ebenfalls und stehen bei je 48, Hildesheim folgt mit 47. Am 28. Februar kommt Wilhelmshaven als neuer Tabellenzweiter nach Lohne. Jakub Westendorf fehlt dann, er sah in Spelle seine fünfte Gelbe Karte.'
      ],
      daten:'Tor: 0:1 Splinter (34., Vorlage Reis). Schüsse: Spelle-Venhaus 10 (5 aufs Tor), Lohne 9 (3). xG: 0,60 zu 0,87. Ballbesitz: Spelle-Venhaus 46 Prozent, Lohne 54 Prozent. Gelb: Golkowski (18.), Winnemöller (45.+1), Ahillen (59.), Kühling (82.) für Spelle-Venhaus, Splinter (14.), Westendorf (52.) für Lohne.'
    },
    {
      datum:'2027-02-14',erschienen:'Montag, 15. Februar 2027',blatt:'Lohner Sportbote',
      titel:'Ein Tor für elf Punkte Vorsprung',
      unterzeile:'Blau-Weiß gewinnt das Spitzenspiel gegen Hildesheim 1:0, Jakob Völkerding trifft vor der Pause',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne hat am Valentinstag das Spitzenspiel gegen den VfV 06 Hildesheim gewonnen. Im Heinz-Dettmer-Stadion reichte der Mannschaft von Elias van der Meer am Sonntag ein 1:0, um den Vorsprung auf den Tabellenzweiten auf elf Punkte auszubauen.',
        'Das Tor des Tages fiel in der 40. Minute. Kai Westerhoff, nach seiner Gelbsperre zurück in der Startelf, legte auf, und Jakob Völkerding erzielte sein 26. Ligator. Hildesheim kam vor allem zu Beginn beider Halbzeiten nach vorn und traf einmal Pfosten oder Latte, auch Lohne hatte einmal Pech mit dem Aluminium.',
        'Im Tor vertrat Jakob Sieve den verletzten Marko Dedović und blieb in seinem zweiten Ligaspiel der Saison zum zweiten Mal ohne Gegentor. Auf seinen Kasten kamen zwei der 13 Hildesheimer Schüsse. In der 57. Minute wechselte van der Meer dreimal und brachte Jonas Eilers, Leonard Bredol und Pedro Fonseca. Eilers kam für den verwarnten Nicolas Fenski und wurde zum Spieler des Spiels gewählt.',
        'Lohne hat jetzt 57 Punkte. Dahinter stehen Hildesheim mit 46 sowie Wilhelmshaven und Rehden mit je 45 Zählern eng zusammen. Am 21. Februar spielt Blau-Weiß bei Spelle-Venhaus, eine Woche später kommt Wilhelmshaven nach Lohne.'
      ],
      daten:'Tor: 1:0 Völkerding (40., Vorlage Westerhoff). Schüsse: Lohne 17 (8 aufs Tor), Hildesheim 13 (2). xG: 1,42 zu 0,95. Ballbesitz: Lohne 56 Prozent, Hildesheim 44 Prozent. Gelb: Fenski (17.), Wengerowski (64.), Fonseca (80.) für Lohne.'
    },
    {
      datum:'2027-02-07',erschienen:'Montag, 8. Februar 2027',blatt:'Lohner Sportbote',
      titel:'Tönnies trifft und geht ins Tor',
      unterzeile:'Blau-Weiß gewinnt 2:0 bei Meppen II, Torwart Marko Dedović bricht sich das Handgelenk',
      text:[
        'MEPPEN. TuS Blau-Weiß Lohne hat am Sonntag beim SV Meppen II mit 2:0 gewonnen und führt die Tabelle jetzt mit acht Punkten Vorsprung an. Torwart Marko Dedović zog sich dabei einen Bruch des Handgelenks zu.',
        'In der ersten Halbzeit fiel auf dem B-Platz der Hänsch-Arena kein Tor. Gleich nach Wiederbeginn brachte Jakob Völkerding die Gäste in Führung, Christian Düker hatte den Treffer in der 46. Minute vorbereitet. Es war Völkerdings 25. Ligator. Düker wurde zum Spieler des Spiels gewählt.',
        'In der 79. Minute erhöhte Thorsten Tönnies nach Vorlage von Lucas Reis. Der 35-Jährige war zur Pause gekommen und erzielte sein erstes Ligator der Saison. Sechs Minuten später musste Dedović vom Feld, er hatte sich beim Fangen eines Balles verletzt. Lohne hatte zu diesem Zeitpunkt schon fünfmal gewechselt und spielte zu zehnt weiter. Tönnies ging ins Tor und blieb ohne Gegentreffer.',
        'Wie lange Dedović ausfällt, steht noch nicht fest. Ein Spezialist soll sich die Verletzung ansehen. Zweiter Torwart ist Jakob Sieve, der in dieser Saison einmal in der Liga gespielt hat. Hildesheim verlor in Braunschweig mit 1:2 und bleibt bei 46 Punkten, Lohne hat 54. Am 14. Februar empfängt Blau-Weiß den Tabellenzweiten.'
      ],
      daten:'Tore: 0:1 Völkerding (46., Vorlage Düker), 0:2 Tönnies (79., Vorlage Reis). Schüsse: Meppen II 9 (2 aufs Tor), Lohne 16 (8). xG: 0,80 zu 2,19. Ballbesitz: Meppen II 45 Prozent, Lohne 55 Prozent. Gelb: Bensmann (9.), Herrmann (15.), Beerlink (56.) für Meppen II, Westendorf (4.), Düker (16.) für Lohne.'
    },
    {
      datum:'2027-01-31',erschienen:'Montag, 1. Februar 2027',blatt:'Lohner Sportbote',
      titel:'Fonseca kommt und trifft zweimal',
      unterzeile:'Blau-Weiß dreht das Spiel gegen Bersenbrück zum 3:1 und führt mit fünf Punkten',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne ist mit einem Sieg aus der Winterpause gekommen. Im böigen Heinz-Dettmer-Stadion gewann die Mannschaft von Elias van der Meer am Sonntag nach einem Rückstand mit 3:1 gegen Bersenbrück.',
        'Die Gäste gingen in der 8. Minute in Führung, Jason Ejesieme traf nach Vorlage von Elia Zucht. Rilind Neziri glich in der 17. Minute aus. Danach hatte Lohne mehr vom Spiel, bis in die Schlussphase blieb es aber beim 1:1.',
        'In der 59. Minute nahm van der Meer Torjäger Jakob Völkerding vom Feld und brachte Pedro Fonseca. Der 29-jährige Brasilianer ist seit dem 9. Januar im Verein und bestritt sein erstes Ligaspiel für Blau-Weiß. In der 80. und 82. Minute traf er zweimal, den zweiten Treffer bereitete der zur Pause eingewechselte Nico Thoben vor. Fonseca wurde zum Spieler des Spiels gewählt.',
        'Auch Lucas Reis und Ilias Splinter gaben ihr Ligadebüt, beide spielten durch. Kai Westerhoff sah in der 67. Minute seine fünfte Gelbe Karte und fehlt am 7. Februar beim SV Meppen II. Hildesheim spielte unentschieden und hat 46 Punkte, Lohne 51. Am 14. Februar treffen beide in Lohne aufeinander.'
      ],
      daten:'Tore: 0:1 Ejesieme (8., Vorlage Zucht), 1:1 Neziri (17.), 2:1 Fonseca (80.), 3:1 Fonseca (82., Vorlage Thoben). Schüsse: Lohne 19 (11 aufs Tor), Bersenbrück 12 (7). xG: 2,72 zu 1,10. Ballbesitz: Lohne 51 Prozent, Bersenbrück 49 Prozent. Gelb: Bodnar (20.), Westendorf (42.), Westerhoff (67.) für Lohne, drei Gelbe Karten für Bersenbrück.'
    },
    {
      datum:'2026-12-13',erschienen:'Montag, 14. Dezember 2026',blatt:'Lohner Sportbote',
      titel:'Drei Tore in sechzehn Minuten',
      unterzeile:'Blau-Weiß gewinnt 4:0 in Vorsfelde und geht als Tabellenführer in die Winterpause',
      text:[
        'VORSFELDE. TuS Blau-Weiß Lohne hat das letzte Ligaspiel des Jahres mit 4:0 gewonnen. Beim Tabellenletzten Vorsfelde stand es am Sonntag im böigen Drömlingstadion schon nach einer Viertelstunde 3:0.',
        'Jakob Völkerding traf in der 4. Minute und zwei Minuten später nach Vorlage von Leonard Bredol noch einmal. In der 16. Minute erzielte Kai Westerhoff das dritte Tor. Danach kam Vorsfelde besser ins Spiel, blieb aber ohne Großchance. Zwei von elf Schüssen der Gastgeber gingen auf das Tor von Marko Dedović.',
        'Nach gut einer Stunde brachte Elias van der Meer Jonas Eilers und Luke Bodnar. Bodnar bereitete wenig später Völkerdings dritten Treffer vor. In der 71. Minute ging Völkerding vom Platz, Leo Wobbe kam für ihn. Völkerding steht bei 24 Ligatoren und wurde zum Spieler des Spiels gewählt.',
        'Es ist der höchste Ligasieg dieser Saison. Malte Wengerowski sah in der 37. Minute seine fünfte Gelbe Karte und fehlt im nächsten Ligaspiel. Hildesheim gewann ebenfalls und bleibt mit 45 Punkten drei Zähler hinter Lohne, Rehden hat 40. Am 9. Januar testet Lohne zu Hause gegen den FSV Zwickau, am 31. Januar kommt Bersenbrück zum ersten Ligaspiel des neuen Jahres.'
      ],
      daten:'Tore: 0:1 Völkerding (4.), 0:2 Völkerding (6., Vorlage Bredol), 0:3 Westerhoff (16.), 0:4 Völkerding (zweite Halbzeit, Vorlage Bodnar). Schüsse: Vorsfelde 11 (2 aufs Tor), Lohne 16 (13). xG: 0,30 zu 2,24. Ballbesitz: je 50 Prozent. Gelb: Thöle (2.), Wengerowski (37.), Düker (48.) für Lohne, drei Gelbe Karten für Vorsfelde.'
    },
    {
      datum:'2026-12-06',erschienen:'Montag, 7. Dezember 2026',blatt:'Lohner Sportbote',
      titel:'Null zu null im Spitzenspiel',
      unterzeile:'Blau-Weiß und Rehden trennen sich torlos, Hildesheim rückt näher',
      text:[
        'LOHNE. Das Spitzenspiel der Niedersachsenliga ist am Sonntag ohne Tore zu Ende gegangen. TuS Blau-Weiß Lohne und Rehden trennten sich im windigen Heinz-Dettmer-Stadion 0:0. Lohne bleibt Tabellenführer, der Vorsprung beträgt noch drei Punkte.',
        'Beide Mannschaften schossen dreimal aufs Tor. Lohne kam auf zehn Abschlüsse, Rehden auf zwölf, acht davon aus der Distanz. Die einzige Großchance des Nachmittags hatte Rehden. In der Lohner Innenverteidigung überzeugte Christian Düker, er wurde zum Spieler des Spiels gewählt.',
        'Elias van der Meer wechselte zweimal doppelt. In der 52. Minute kamen Rilind Neziri und Luke Bodnar für Leonard Bredol und Louis Thöle, in der 64. Minute Julian Klich und Jonas Eilers für Thorsten Tönnies und Nicolas Fenski. Die einzige Gelbe Karte sah Malte Wengerowski in der 80. Minute, es war seine vierte in dieser Ligasaison.',
        'Für Lohne endet eine Serie von sechs Ligasiegen. Zu Hause hatte die Mannschaft bis dahin alle neun Ligaspiele der Saison gewonnen. Hildesheim siegte 3:1 bei der Reserve von Drochtersen/Assel und hat 42 Punkte, Lohne 45. Wilhelmshaven zog mit 37 Punkten dank der besseren Tordifferenz an Rehden vorbei. Am 13. Dezember spielt Lohne beim Tabellenletzten Vorsfelde, das nächste Ligaspiel danach folgt erst am 31. Januar.'
      ],
      daten:'Tore: keine. Schüsse: Lohne 10 (3 aufs Tor), Rehden 12 (3). xG: 1,09 zu 0,82. Ballbesitz: Lohne 52 Prozent, Rehden 48 Prozent. Gelb: Wengerowski (80.) für Lohne.'
    },
    {
      datum:'2026-11-29',erschienen:'Montag, 30. November 2026',blatt:'Lohner Sportbote',
      titel:'Zwei Tore vor der Pause, zittern danach',
      unterzeile:'Blau-Weiß schlägt Vorwärts Nordhorn 2:1, am Sonntag kommt Rehden',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne hat auch das sechste Ligaspiel in Folge gewonnen. Gegen Vorwärts Nordhorn setzte sich die Mannschaft von Elias van der Meer am Sonntag im windigen Heinz-Dettmer-Stadion mit 2:1 durch.',
        'Beide Lohner Treffer erzielte Jakob Völkerding noch vor der Pause. In der 25. Minute bereitete Christian Düker vor, in der 43. Minute Julian Klich. Klich stand diesmal von Beginn an auf dem Platz. Völkerding hat nun 21 Tore in 17 Ligaspielen und 24 in allen Pflichtspielen. Er wurde zum Spieler des Spiels gewählt.',
        'In der 58. Minute verkürzte Mustapha Yahaya. Es war das erste Gegentor für Lohne in der Liga seit dem 18. Oktober, dazwischen lagen fünf Spiele ohne Gegentreffer. Nordhorn traf am Sonntag außerdem zweimal Aluminium. Lohne brachte den Vorsprung über die Zeit.',
        'Rehden und Wilhelmshaven trennten sich 0:0. Lohne hat 44 Punkte, Hildesheim 39, Rehden 36. Am 6. Dezember kommt Rehden zum Spitzenspiel nach Lohne. Das Hinspiel im August gewann Rehden 2:0, damals noch vor der Zeit von van der Meer.'
      ],
      daten:'Tore: 1:0 Völkerding (25., Vorlage Düker), 2:0 Völkerding (43., Vorlage Klich), 2:1 Yahaya (58.). Schüsse: Lohne 12 (6 aufs Tor), Nordhorn 11 (6). xG: 1,07 zu 0,51. Ballbesitz: Lohne 49 Prozent, Nordhorn 51 Prozent. Gelb: Neziri (56.), Wengerowski (66.) für Lohne, Yahaya (24.) für Nordhorn.'
    },
    {
      datum:'2026-11-22',erschienen:'Montag, 23. November 2026',blatt:'Lohner Sportbote',
      titel:'Ein frühes Tor reicht',
      unterzeile:'Blau-Weiß gewinnt 1:0 bei Braunschweig II und führt mit fünf Punkten',
      text:[
        'BRAUNSCHWEIG. TuS Blau-Weiß Lohne hat auch bei der Reserve von Eintracht Braunschweig gewonnen. Am Sonntag siegte die Mannschaft von Elias van der Meer auf dem B-Platz des Eintracht-Stadions mit 1:0.',
        'Das Tor des Tages fiel schon in der fünften Minute. Jakob Völkerding legte auf, Kai Westerhoff traf. Es war sein viertes Ligator. Wie schon gegen Heeslingen wurde der 32-Jährige zum Spieler des Spiels gewählt.',
        'Braunschweig hatte mit 56 Prozent mehr Ballbesitz und kam auf zehn Schüsse. Nur einer davon ging auf das Tor von Marko Dedović. Lohne schoss elfmal und hatte sieben Ecken. Hinten rechts zeigte Malte Wengerowski über 90 Minuten eine starke Partie.',
        'Lohne ist damit seit fünf Ligaspielen ohne Gegentor. Das letzte fiel am 18. Oktober beim 1:1 in Lüneburg.',
        'Rehden spielte 1:1 bei Spelle-Venhaus und rutschte auf Platz drei. Neuer Zweiter ist Hildesheim. Lohne hat 41 Punkte, Hildesheim 36, Rehden 35. Am 29. November ist Vorwärts Nordhorn zu Gast.'
      ],
      daten:'Tor: 0:1 Westerhoff (5., Vorlage Völkerding). Schüsse: Braunschweig II 10 (1 aufs Tor), Lohne 11 (6). xG: 0,42 zu 1,25. Ballbesitz: Braunschweig II 56 Prozent, Lohne 44 Prozent. Gelb: Karaqi (72.) für Braunschweig II, Bodnar (69.) für Lohne.'
    },
    {
      datum:'2026-11-15',erschienen:'Montag, 16. November 2026',blatt:'Lohner Sportbote',
      titel:'Vier Punkte Vorsprung',
      unterzeile:'Blau-Weiß schlägt Heeslingen 2:0, Rehden spielt nur unentschieden',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne hat die Tabellenführung in der Oberliga ausgebaut. Gegen den Heeslinger SC gewann die Mannschaft von Elias van der Meer am Sonntag im Heinz-Dettmer-Stadion mit 2:0.',
        'Lohne begann druckvoll, das erste Tor fiel in der 35. Minute. Da legte Jakob Völkerding für Leonard Bredol auf, der sein sechstes Ligator erzielte. Nach der Pause hatten die Gäste zunächst mehr vom Spiel. In der 65. Minute traf dann Völkerding selbst, die Vorlage kam von Kai Westerhoff. Der Linksaußen wurde mit der Note 7,8 zum Spieler des Spiels gewählt.',
        'Völkerding steht nun bei 19 Toren in 15 Ligaspielen und 22 in allen Pflichtspielen. Westerhoff kommt auf sechs Vorlagen in der Liga.',
        'Marko Dedović und Malte Wengerowski kehrten in die Startelf zurück. Dedović blieb ohne Gegentor, Wengerowski machte zur Pause Platz für Jonas Eilers.',
        'Rehden kam in Bersenbrück nicht über ein 0:0 hinaus. Lohne hat jetzt 38 Punkte, Rehden 34, Hildesheim 33. Am 22. November geht es zur Reserve von Eintracht Braunschweig.'
      ],
      daten:'Tore: 1:0 Bredol (35., Vorlage Völkerding), 2:0 Völkerding (65., Vorlage Westerhoff). Schüsse: Lohne 12 (7 aufs Tor), Heeslingen 7 (4). xG: 1,61 zu 0,52. Ballbesitz: Lohne 59 Prozent, Heeslingen 41 Prozent. Gelb: Völkerding (25.) für Lohne, Stöhr (38.), Köhler (87.) für Heeslingen.'
    },
    {
      datum:'2026-11-08',erschienen:'Montag, 9. November 2026',blatt:'Lohner Sportbote',
      titel:'Völkerding trifft früh und spät',
      unterzeile:'Blau-Weiß schlägt die Reserve von Drochtersen/Assel 2:0 und bleibt vorn',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne bleibt Tabellenführer der Oberliga. Gegen die Reserve des SV Drochtersen/Assel gewann die Mannschaft von Elias van der Meer am Sonntag im Heinz-Dettmer-Stadion mit 2:0.',
        'Nach zehn Minuten stand es 1:0. Kai Westerhoff legte auf, Jakob Völkerding traf. Danach blieb Lohne das bessere Team, mit 58 Prozent Ballbesitz, 18 Schüssen und sieben Ecken. Drochtersen kam auf acht Schüsse und eine Ecke. In der Nachspielzeit machte Völkerding mit seinem zweiten Treffer alles klar. Er wurde mit der Note 8,1 zum Spieler des Spiels gewählt.',
        'Der 19-Jährige hat nun 18 Tore in 14 Ligaspielen erzielt und 21 in allen Pflichtspielen. Drochtersen bleibt bei zehn Saisontoren und hat in den letzten sechs Ligaspielen nur einmal getroffen.',
        'Im Tor stand Jakob Sieve für den angeschlagenen Marko Dedović, er bestritt sein erstes Ligaspiel der Saison und blieb ohne Gegentor. Luke Bodnar kam zur Pause für Louis Thöle und sah kurz vor Schluss seine fünfte Gelbe Karte. Er ist für das nächste Spiel gesperrt.',
        'Auch Rehden und Hildesheim gewannen. Lohne hat 35 Punkte, Rehden 33, Hildesheim 30. Am 15. November kommt der Heeslinger SC nach Lohne.'
      ],
      daten:'Tore: 1:0 Völkerding (10., Vorlage Westerhoff), 2:0 Völkerding (90.+4). Schüsse: Lohne 18 (7 aufs Tor), Drochtersen 8 (3). xG: 1,98 zu 0,81. Ballbesitz: Lohne 58 Prozent, Drochtersen 42 Prozent. Gelb: Thöle (2.), Bodnar (88.) für Lohne, Nieber (45.) für Drochtersen.'
    },
    {
      datum:'2026-11-01',erschienen:'Montag, 2. November 2026',blatt:'Lohner Sportbote',
      titel:'Ein Elfmeter bringt Platz eins',
      unterzeile:'Blau-Weiß gewinnt 1:0 in Hemmingen, Rehden verliert zum ersten Mal',
      text:[
        'HEMMINGEN. TuS Blau-Weiß Lohne ist wieder Tabellenführer. Vier Tage nach dem Pokal-Aus in Oldenburg gewann die Mannschaft von Elias van der Meer am Sonntag beim SC Hemmingen-Westerfeld mit 1:0.',
        'Lange stand es 0:0. Lohne hatte etwas mehr vom Spiel und acht Ecken, ein Treffer nach einer Flanke von Julian Klich zählte wegen Abseits nicht. In der 71. Minute bekam Blau-Weiß dann einen Elfmeter. Jakob Völkerding verwandelte ihn, es war sein 19. Pflichtspieltor.',
        'Hemmingen brachte drei Schüsse aufs Tor. Marko Dedović hielt den Sieg fest und wurde zum Spieler des Spiels gewählt. Für Malte Wengerowski war nach einer Stunde Schluss, der Rechtsverteidiger hat sich in der Partie verletzt. Christian Düker übernahm seinen Platz.',
        'Zur gleichen Zeit verlor Rehden 1:4 in Hildesheim, die erste Niederlage des bisherigen Spitzenreiters. Lohne hat nach 13 Spielen 32 Punkte, Rehden 30 und Hildesheim 27. Am 8. November kommt die Reserve von Drochtersen/Assel ins Heinz-Dettmer-Stadion.'
      ],
      daten:'Tor: 0:1 Völkerding (71., Elfmeter). Schüsse: Hemmingen 9, Lohne 12. Ballbesitz: Hemmingen 49 Prozent, Lohne 51 Prozent. Gelb: Meier (16.), Kiy (25.), Merk (64.) für Hemmingen.'
    },
    {
      datum:'2026-10-28',erschienen:'Donnerstag, 29. Oktober 2026',blatt:'Lohner Sportbote',
      titel:'Sieben Tore und das Pokal-Aus',
      unterzeile:'Blau-Weiß verliert 3:4 beim VfL Oldenburg, die erste Niederlage unter van der Meer',
      text:[
        'OLDENBURG. TuS Blau-Weiß Lohne ist aus dem Niedersachsenpokal ausgeschieden. Beim VfL Oldenburg verlor die Mannschaft von Elias van der Meer am Mittwochabend bei starkem Wind mit 3:4. Es ist die erste Niederlage unter dem neuen Trainer, nach zehn Pflichtspielen ohne.',
        'Schon in der 9. Minute lag Lohne zurück, T. Awuah traf nach Vorlage von Ephrem Giesenberg. Jakob Völkerding glich in der 18. Minute aus, Ajlen Kameric hatte aufgelegt. Kurz vor der Pause brachte Kai Westerhoff die Gäste in Führung. Sie hielt bis in die Nachspielzeit, dann stellte Pascal Richter auf 2:2.',
        'Völkerding schoss Lohne in der 55. Minute ein zweites Mal nach vorn, wie beim Treffer von Westerhoff kam die Vorlage von Thorsten Tönnies. Kalle Bensch glich in der 64. Minute aus. Das 4:3 für den VfL erzielte Hanke in der Schlussphase.',
        'Zum Spieler des Spiels wurde Giesenberg gewählt. Völkerding hat nun 18 Pflichtspieltore auf dem Konto, die besten Noten der Lohner bekamen Tönnies und der 17-jährige Kameric. Westerhoff hat sich in der Partie verletzt. In der Liga geht es am Sonntag beim SC Hemmingen-Westerfeld weiter.'
      ],
      daten:'Tore: 1:0 Awuah (9.), 1:1 Völkerding (18.), 1:2 Westerhoff (43.), 2:2 Richter (45.+1), 2:3 Völkerding (55.), 3:3 Bensch (64.), 4:3 Hanke. Schüsse: VfL Oldenburg 16, Lohne 14. Ballbesitz: VfL Oldenburg 51 Prozent, Lohne 49 Prozent. Gelb: Bodnar (10.) für Lohne.'
    },
    {
      datum:'2026-10-25',erschienen:'Montag, 26. Oktober 2026',blatt:'Lohner Sportbote',
      titel:'Sechstes Heimspiel, sechster Sieg',
      unterzeile:'Blau-Weiß schlägt Germania Egestorf 2:0 und bleibt an Rehden dran',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne hat auch das sechste Heimspiel dieser Ligasaison gewonnen. Gegen Germania Egestorf setzte sich die Mannschaft von Elias van der Meer am Sonntag im Heinz-Dettmer-Stadion mit 2:0 durch.',
        'Lohne war von Beginn an überlegen und kam schon vor der Pause auf 16 Schüsse. Das Tor fiel kurz vor dem Halbzeitpfiff. In der 44. Minute legte Jakub Westendorf auf, und Kai Westerhoff traf zum 1:0. Es war sein drittes Ligator.',
        'In der 58. Minute bekam Blau-Weiß einen Elfmeter. Jakob Völkerding verwandelte zum 2:0 und steht nun bei 16 Pflichtspieltoren. Egestorf brachte im ganzen Spiel zwei Schüsse aufs Tor, Marko Dedović blieb ohne Gegentreffer.',
        'Zum Spieler des Spiels wurde Westerhoff gewählt, der nach 57 Minuten Platz für einen frischen Mann gemacht hatte. Lohne hat nach zwölf Spielen 29 Punkte und bleibt Zweiter, Rehden führt mit 30. Am Mittwoch geht es im Niedersachsenpokal zum VfL Oldenburg.'
      ],
      daten:'Tore: 1:0 Westerhoff (44.), 2:0 Völkerding (58., Elfmeter). Schüsse: Lohne 26, Egestorf 6. Ballbesitz: Lohne 55 Prozent, Egestorf 45 Prozent. Gelb: Neziri (17.), Wengerowski (20.), Tönnies (30.), Bodnar (90.) für Lohne, Ampaw (71.) für Egestorf.'
    },
    {
      datum:'2026-10-18',erschienen:'Montag, 19. Oktober 2026',blatt:'Lohner Sportbote',
      titel:'Ein Punkt auf den Sülzwiesen',
      unterzeile:'Blau-Weiß spielt 1:1 beim LSK Hansa und rutscht auf Platz zwei',
      text:[
        'LÜNEBURG. Nach fünf Ligasiegen in Folge hat TuS Blau-Weiß Lohne wieder einmal unentschieden gespielt. Beim LSK Hansa kam die Mannschaft von Elias van der Meer am Sonntag bei böigem Wind zu einem 1:1.',
        'Die Partie begann nach Maß. Schon in der 3. Minute traf Jakob Völkerding zur Führung, sein 15. Pflichtspieltor in dieser Saison. Lohne hatte bis zur Pause mehr vom Ball und ließ nur vier Schüsse zu.',
        'Nach dem Wechsel kam Hansa besser ins Spiel. Jonas-Finn Hartig legte in der 52. Minute für Malte Meyer auf, und der Mittelstürmer glich aus. Für ihn war es das sechste Ligator. In der Schlussphase beruhigte sich das Spiel, ein Siegtreffer gelang keiner Mannschaft.',
        'Zum Spieler des Spiels wurde der Lüneburger Ole Brammer gewählt, bei Lohne bekam Malte Wengerowski die beste Note. Blau-Weiß steht nach elf Spielen bei 26 Punkten, Rehden ist vorbeigezogen. Am 25. Oktober kommt Germania Egestorf ins Heinz-Dettmer-Stadion.'
      ],
      daten:'Tore: 0:1 Völkerding (3.), 1:1 Meyer (52.). Schüsse: LSK Hansa 13, Lohne 14. Ballbesitz: LSK Hansa 45 Prozent, Lohne 55 Prozent. Gelb: Westerhoff (15.) für Lohne.'
    },
    {
      datum:'2026-10-04',erschienen:'Montag, 5. Oktober 2026',blatt:'Lohner Sportbote',
      titel:'Lohne ist Tabellenführer',
      unterzeile:'Blau-Weiß schlägt Verden 2:1 und feiert den fünften Ligasieg in Folge',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne steht an der Spitze der Niedersachsenliga. Vor 902 Zuschauern im Heinz-Dettmer-Stadion gewann die Mannschaft von Elias van der Meer am Sonntag bei Nieselregen mit 2:1 gegen den FC Verden 04.',
        'Elf Tage nach dem torlosen Pokalabend in Verden fiel der erste Treffer diesmal früh. Leonard Bredol köpfte den Ball in der 9. Minute aus kurzer Distanz ins Netz. In der Nachspielzeit der ersten Hälfte nutzte Jakob Völkerding einen Fehler von Nils Bremer und traf per Volley zum 2:0. Die Vorlage kam vom früh eingewechselten Julian Klich.',
        'Zur Pause hatte Lohne drei Großchancen gezählt, Verden keine. Spannend wurde es erst spät, als Phil Sarrasch in der 81. Minute auf 2:1 verkürzte. Dabei blieb es.',
        'Für Völkerding war es das 14. Pflichtspieltor der Saison. Zum Spieler des Spiels wurde der Verdener Vincent Bischoff gewählt. Sorgen macht Thorsten Tönnies, der nach der Partie als verletzt gemeldet wurde. Mit 25 Punkten aus zehn Spielen fährt Blau-Weiß am 18. Oktober zum LSK Hansa.'
      ],
      daten:'Tore: 1:0 Bredol (9.), 2:0 Völkerding (45.+1), 2:1 Sarrasch (81.). Schüsse: Lohne 13, Verden 9. Ballbesitz: Lohne 58 Prozent, Verden 42 Prozent. Zuschauer: 902.'
    },
    {
      datum:'2026-09-27',erschienen:'Montag, 28. September 2026',blatt:'Lohner Sportbote',
      titel:'Völkerding entscheidet das Spitzenspiel',
      unterzeile:'Blau-Weiß gewinnt 2:0 beim Dritten Wilhelmshaven, Westerhoff ist Spieler des Spiels',
      text:[
        'WILHELMSHAVEN. TuS Blau-Weiß Lohne hat am Sonntag mit 2:0 beim Tabellendritten Wilhelmshaven gewonnen. Beide Tore im Jadestadion schoss Jakob Völkerding. Der 18-Jährige steht damit bei 13 Pflichtspieltoren in dieser Saison.',
        'Die Gäste lagen früh vorn. Kai Westerhoff legte auf, Völkerding traf in der 8. Minute. Lohne blieb danach lange am Drücker, kurz vor und kurz nach der Pause hatte Wilhelmshaven seine beste Phase.',
        'In der 70. Minute bereitete der eingewechselte Julian Klich das zweite Tor vor, wieder war Völkerding zur Stelle. Am Ende standen 28 Lohner Schüsse und 15 Ecken auf dem Zettel, Torwart Bohe bekam die beste Note der Gastgeber.',
        'Marko Dedović blieb im Lohner Tor ohne Gegentreffer. Westerhoff wurde zum Spieler des Spiels gewählt. Mit 22 Punkten aus neun Spielen ist Blau-Weiß weiter Zweiter. Am 4. Oktober kommt der FC Verden 04 nach Lohne, den die Mannschaft am Mittwoch aus dem Pokal geworfen hat.'
      ],
      daten:'Tore: 0:1 Völkerding (8.), 0:2 Völkerding (70.). Schüsse: Wilhelmshaven 8, Lohne 28. Gelb: Brehmer (14.) für Wilhelmshaven, Bodnar (49.) für Lohne.'
    },
    {
      datum:'2026-09-23',erschienen:'Donnerstag, 24. September 2026',blatt:'Lohner Sportbote',
      titel:'Lohne behält die Nerven',
      unterzeile:'0:0 nach 90 Minuten, dann gewinnt Blau-Weiß in Verden das Elfmeterschießen',
      text:[
        'VERDEN. TuS Blau-Weiß Lohne steht in der nächsten Runde des Niedersachsenpokals. Beim Ligakonkurrenten FC Verden 04 fiel am Mittwochabend in 90 Minuten kein Tor. Im anschließenden Elfmeterschießen setzte sich die Mannschaft von Elias van der Meer durch.',
        'Der Trainer hatte drei Tage nach dem Sieg gegen Spelle-Venhaus umgestellt. Im Tor stand Jakob Sieve, der sein erstes Pflichtspiel der Saison bestritt. Der 17-jährige Ajlen Kameric und der 18-jährige Julian Klich durften zum ersten Mal in dieser Saison von Beginn an ran.',
        'Vor der Pause war Verden näher am Tor. Zweimal rettete Pfosten oder Latte die Lohner. Zur zweiten Halbzeit kamen Leonard Bredol und Jonas Eilers, und nun spielte vor allem Blau-Weiß nach vorn. Gute Chancen blieben aber auf beiden Seiten selten.',
        'So mussten die Elfmeter entscheiden. Jakub Westendorf trat als erster Lohner an und verwandelte. Sieve wurde zum Spieler des Spiels gewählt. Am Sonntag tritt Lohne in der Liga beim Tabellendritten Wilhelmshaven an, eine Woche später kommt Verden ins Heinz-Dettmer-Stadion.'
      ],
      daten:'Tore: keine. Lohne gewinnt im Elfmeterschießen. Schüsse: Verden 9, Lohne 8. Gelb: Bremer (31.), Bischoff (81.) für Verden, Völkerding (1.), Thoben (85.) für Lohne.'
    },
    {
      datum:'2026-09-20',erschienen:'Montag, 21. September 2026',blatt:'Lohner Sportbote',
      titel:'Völkerding trifft und trifft',
      unterzeile:'Lohne gewinnt auch gegen Spelle-Venhaus, 4:1 nach frühem Rückstand',
      text:[
        'LOHNE. TuS Blau-Weiß Lohne bleibt dem Spitzenreiter Rehden auf den Fersen. Bei Sonnenschein im Heinz-Dettmer-Stadion schlug die Mannschaft von Elias van der Meer am Sonntag den SC Spelle-Venhaus mit 4:1. Es war der dritte Ligasieg in Folge.',
        'Die Gäste erwischten den besseren Start, Tom Winnemöller traf schon in der 6. Minute. Vier Minuten später legte Kai Westerhoff für Jakob Völkerding auf, und es stand 1:1. Dabei blieb es bis zur Pause.',
        'Danach spielte fast nur noch Lohne. Völkerding erzielte nach Zuspiel von Thorsten Tönnies das 2:1 (52.). Der eingewechselte Julian Klich erhöhte auf Vorlage von Nico Thoben (68.), wenig später machte Leonard Bredol den vierten Treffer. Die Vorarbeit kam von Jakub Westendorf, der diesmal von der Bank gekommen war.',
        'Spelle-Venhaus schlug 44 Flanken, nur drei fanden einen Mitspieler. Völkerding steht nach neun Pflichtspielen der Saison bei elf Toren. Schon am Mittwochabend geht es für die Blau-Weißen weiter, dann im Niedersachsenpokal in Verden.'
      ],
      daten:'Tore: 0:1 Winnemöller (6.), 1:1 Völkerding (10.), 2:1 Völkerding (52.), 3:1 Klich (68.), 4:1 Bredol.'
    },
    {
      datum:'2026-09-13',erschienen:'Montag, 14. September 2026',blatt:'Lohner Sportbote',
      titel:'Aus 1:2 mach 5:2',
      unterzeile:'Blau-Weiß dreht nach der Pause auf und fügt Hildesheim die erste Liganiederlage zu',
      text:[
        'HILDESHEIM. TuS Blau-Weiß Lohne hat am Sonntag beim VfV 06 Hildesheim einen Rückstand in einen klaren Sieg verwandelt. Vor 489 Zuschauern im Friedrich-Ebert-Stadion gewann die Elf von Elias van der Meer bei Wind und Nieselregen mit 5:2.',
        'Das erste Tor leitete der Torwart ein. Marko Dedović gab die Vorlage, VfV-Schlussmann Michael Ehresmann patzte, und Jakob Völkerding traf per Volley (9.). Die Antwort kam schnell. Fred MC Mensah Quarshie köpfte zum Ausgleich ein (11.), Mick Gudra schoss die Gastgeber flach in Führung (20.).',
        'Zur Pause nahm van der Meer die verwarnten Luke Bodnar und Jakub Westendorf vom Feld und brachte Louis Thöle und Nico Thoben. Kai Westerhoff glich nach Vorarbeit von Thorsten Tönnies aus, der Ball sprang vom Innenpfosten ins Netz (56.). Leonard Bredol verwandelte einen Strafstoß (73.) und legte aus dem Fünfmeterraum nach (83.). Den Schlusspunkt setzte Völkerding mit seinem zweiten Treffer (88.). Der eingewechselte Thoben steuerte eine Vorlage bei.',
        'Hildesheim hatte mehr Ballbesitz, blieb aber ohne Großchance. Lohne kam auf vier. Die Blau-Weißen bleiben Zweiter hinter Rehden und stellen mit 18 Toren den besten Angriff der Liga. Am kommenden Sonntag empfangen sie Spelle-Venhaus, den Tabellenvierten.'
      ],
      daten:'Tore: 0:1 Völkerding (9.), 1:1 Mensah Quarshie (11.), 2:1 Gudra (20.), 2:2 Westerhoff (56.), 2:3 Bredol (73., Strafstoß), 2:4 Bredol (83.), 2:5 Völkerding (88.). Zuschauer: 489.'
    },
    {
      datum:'2026-08-30',erschienen:'Montag, 31. August 2026',blatt:'Lohner Sportbote',
      titel:'Fünf Tore zum Heimdebüt',
      unterzeile:'Blau-Weiß schlägt Meppen II mit 5:2 und klettert auf Rang zwei',
      text:[
        'LOHNE. Der neue Trainer Elias van der Meer hat sein erstes Heimspiel mit TuS Blau-Weiß Lohne gewonnen. Im windigen Heinz-Dettmer-Stadion besiegte seine Mannschaft die Reserve des SV Meppen am Sonntag mit 5:2.',
        'Jakob Völkerding brachte Lohne nach zehn Minuten in Führung, Leonard Bredol hatte aufgelegt. In der 28. Minute traf der 18-Jährige erneut, diesmal nach Vorarbeit von Thorsten Tönnies. Meppen kam durch Klaß heran (41.), doch noch vor der Pause stellte Bredol auf 3:1.',
        'Bodnar, Westendorf und Westerhoff sahen schon in den ersten 22 Minuten Gelb. Van der Meer nahm alle drei im Lauf der Partie vom Feld. Seine Wechsel zahlten sich aus: Julian Klich und Nico Thoben kamen von der Bank und trafen beide. Für die Gäste war Goldenstein zum 4:2 erfolgreich. Auch der 16-jährige Ajlen Kameric bekam Einsatzzeit.',
        'Mit 23:13 Schüssen war der Sieg verdient. In der Tabelle liegt nur noch Rehden vor den Blau-Weißen, der Abstand beträgt drei Punkte. Am 13. September tritt Lohne beim ungeschlagenen VfV 06 Hildesheim an.'
      ],
      daten:'Tore: 1:0 Völkerding (10.), 2:0 Völkerding (28.), 2:1 Klaß (41.), 3:1 Bredol. Nach der Pause: Klich und Thoben für Lohne, Goldenstein für Meppen II.'
    },
    {
      datum:'2026-08-23',erschienen:'Montag, 24. August 2026',blatt:'Lohner Sportbote',
      titel:'Das Aluminium hilft mit',
      unterzeile:'Lohne holt beim 0:0 in Bersenbrück einen Punkt',
      text:[
        'BERSENBRÜCK. TuS Blau-Weiß Lohne hat im ersten Ligaspiel unter Elias van der Meer einen Punkt mitgenommen. Beim Tabellennachbarn Bersenbrück trennten sich beide Mannschaften am Sonntag torlos.',
        'Vor der Pause gehörte der Ball meist den Gastgebern. Viermal trafen sie im Lauf der Partie Pfosten oder Latte. Lohne kam im ersten Durchgang auf vier Schüsse.',
        'Zur zweiten Halbzeit brachte van der Meer Kai Westerhoff und Jonas Eilers, später auch den 18-jährigen Julian Klich. Die Blau-Weißen kamen nun öfter zum Abschluss. Am Ende standen für beide Seiten 13 Schüsse zu Buche, eine Großchance hatte keine.',
        'Torwart Marko Dedović blieb damit auch im zweiten Pflichtspiel unter dem neuen Trainer ohne Gegentor. Lohne ist mit zehn Punkten aus fünf Spielen Vierter. Am kommenden Sonntag ist der SV Meppen II zu Gast.'
      ],
      daten:'Tore: keine. Schüsse: 13:13. Ballbesitz: Bersenbrück 57 Prozent, Lohne 43 Prozent.'
    },
    {
      datum:'2026-08-15',erschienen:'Montag, 17. August 2026',blatt:'Lohner Sportbote',
      titel:'Westerhoff trifft doppelt',
      unterzeile:'Lohne gewinnt im Niedersachsenpokal 3:0 in Lehndorf, Elias van der Meer sein erstes Spiel als Cheftrainer',
      text:[
        'LEHNDORF. TuS Blau-Weiß Lohne steht in der nächsten Runde des Niedersachsenpokals. Beim Lehndorfer TSV gewann die Mannschaft am Samstag mit 3:0. Für den neuen Trainer Elias van der Meer war es das erste Spiel als Cheftrainer.',
        'Eine halbe Stunde lang hielt Lehndorf das 0:0. Dann brachte Kai Westerhoff die Blau-Weißen in Führung. Kurz vor der Pause traf er nach Vorarbeit von Rilind Neziri zum zweiten Mal.',
        'Zur Halbzeit nahm van der Meer Thorsten Tönnies vom Feld und brachte Louis Thöle. Westerhoff wechselte dabei vom linken auf den rechten Flügel. In der 67. Minute legte er für Jakob Völkerding auf, der das 3:0 erzielte.',
        'Lohne kam auf 19 Schüsse, Lehndorf auf sechs. Einer davon ging auf das Tor von Marko Dedović. Zwölfmal liefen die Blau-Weißen ins Abseits. Am kommenden Sonntag geht es in der Liga nach Bersenbrück.'
      ],
      daten:'Tore: 0:1 Westerhoff (30.), 0:2 Westerhoff (43.), 0:3 Völkerding (67.). Schüsse: 6:19. Ballbesitz: Lehndorf 47 Prozent, Lohne 53 Prozent.'
    }
  ],

  /* Neue Einträge kommen dazu, ältere bleiben stehen. "datum" sortiert, "datumText" wird gezeigt. */
  chronik:[
    {
      datum:'2028-03-01',datumText:'1. März 2028',kategorie:'Elias’ Notizen',
      titel:'Fünf vor vier',
      text:'Nele vergleicht wieder die Uhrzeiten, und Jakob bringt Nudeln für neun Leute mit.',
      link:'notizen.html#notiz-2028-03-01'
    },
    {
      datum:'2028-03-01',datumText:'1. März 2028',kategorie:'Trainer',
      titel:'Elias besteht die internationale B-Lizenz',
      text:'Ein halbes Jahr nach dem Beginn in Lohne schließt Elias den Lehrgang in Rostock ab. Am Nachmittag genehmigt Hansas Vorstand den nächsten, jetzt lernt er für die internationale A-Lizenz. Sein Ansehen als Trainer gilt inzwischen als national.',
      link:'karriere.html#lizenzen'
    },
    {
      datum:'2028-02-25',datumText:'25. Februar 2028',kategorie:'Spiel',
      titel:'2:1 gegen Hertha, die Einwechselspieler drehen das Spiel',
      text:'Luca Bazzoli und Julian Guttau treffen in der 77. und 86. Minute. Tobias Raschl und Jakob Völkerding legen auf, Hansa hat 34 Punkte.',
      link:'spielberichte.html#presse-2028-02-25'
    },
    {
      datum:'2028-02-19',datumText:'19. Februar 2028',kategorie:'Spiel',
      titel:'0:0 in Osnabrück, Lukas Wallner ist Spieler des Spiels',
      text:'Hansa bleibt zum sechsten Mal unter Elias ohne Gegentor und steht mit 31 Punkten auf Platz neun. Am Freitag kommt Hertha BSC.',
      link:'spielberichte.html#presse-2028-02-19'
    },
    {
      datum:'2028-02-11',datumText:'11. Februar 2028',kategorie:'Spiel',
      titel:'1:0 gegen Cottbus, Florian Carstens trifft früh',
      text:'Tobias Raschl bereitet das Tor in der 9. Minute vor. Jakob Völkerding beginnt zum ersten Mal in der 2. Bundesliga, und Hansa hat 30 Punkte.',
      link:'spielberichte.html#presse-2028-02-11'
    },
    {
      datum:'2028-02-05',datumText:'5. Februar 2028',kategorie:'Spiel',
      titel:'0:1 in Darmstadt, Tobias Raschl gleich in der Startelf',
      text:'Rory Wilson trifft nach gut einer Stunde für den Tabellenvierten. Hansa bleibt Elfter und empfängt am Freitag Energie Cottbus.',
      link:'spielberichte.html#presse-2028-02-05'
    },
    {
      "datum": "2028-02-01",
      "datumText": "1. Februar 2028",
      "kategorie": "Elias’ Notizen",
      "titel": "David weiß es schon",
      "text": "Nele sagt Elias beim Abendessen, wie stolz sie auf ihn ist. Er möchte über David Otto reden. Nele hat eine Rückfrage.",
      "link": "notizen.html#notiz-2028-02-01"
    },
    {
      datum:'2028-02-01',datumText:'1. Februar 2028',kategorie:'Verein',
      titel:'Tobias Raschl kommt kurz vor Transferschluss',
      text:'Der Mittelfeldspieler wechselt für 96.000 Euro von Dynamo Dresden zu Hansa. Sein Vertrag läuft bis Juni 2031.',
      link:'spielberichte.html#presse-2028-02-01'
    },
    {
      datum:'2028-01-30',datumText:'30. Januar 2028',kategorie:'Spiel',
      titel:'3:1 in Bielefeld, David Otto an allen Toren beteiligt',
      text:'Otto trifft einmal und legt für Benno Dietze und Luca Bazzoli auf. Hansa gewinnt zum dritten Mal nacheinander auswärts und ist Elfter.',
      link:'spielberichte.html#presse-2028-01-30'
    },
    {
      datum:'2028-01-22',datumText:'22. Januar 2028',kategorie:'Spiel',
      titel:'0:0 gegen Köln im ersten Heimspiel des Jahres',
      text:'Hansa hat elf Ecken und sechzehn Schüsse, ein Tor fällt nicht. Jakob Völkerding spielt zum ersten Mal im Ostseestadion. Rostock ist vorerst Dreizehnter.',
      link:'spielberichte.html#presse-2028-01-22'
    },
    {
      datum:'2028-01-18',datumText:'18. Januar 2028',kategorie:'Spiel',
      titel:'2:1 in Magdeburg: der dritte Auswärtssieg mit Hansa',
      text:'Elias wechselt zur Pause dreimal, zwei Minuten später trifft Jakob Völkerding. Nach dem Ausgleich verwandelt Dani Pérez einen Elfmeter. Hansa ist vorerst Elfter.',
      link:'spielberichte.html#presse-2028-01-18'
    },
    {
      "datum": "2028-01-15",
      "datumText": "15. Januar 2028",
      "kategorie": "Elias’ Notizen",
      "titel": "Ich hatte die Hand schon draußen",
      "text": "Nach seinen beiden Toren in Duisburg telefoniert Jakob im Bus mit seiner Mutter. Elias glaubt zu wissen, wen sie sprechen möchte.",
      "link": "notizen.html#notiz-2028-01-15"
    },
    {
      datum:'2028-01-15',datumText:'15. Januar 2028',kategorie:'Spiel',
      titel:'3:0 in Duisburg: zwei Tore von Jakob Völkerding',
      text:'Im ersten Pflichtspiel für Hansa kommt er von der Bank und trifft zweimal, Luca Bazzoli legt beide Male auf. Niklas Agathon spielt mit 16 zum ersten Mal in der 2. Bundesliga.',
      link:'spielberichte.html#presse-2028-01-15'
    },
    {
      "datum": "2028-01-05",
      "datumText": "5. Januar 2028",
      "kategorie": "Elias’ Notizen",
      "titel": "Es ist ja Mittwoch",
      "text": "Jakob Völkerding kommt mit dem eigenen Auto in Rostock an. Abends sitzen er und Elias beim Italiener, wie früher in Lohne.",
      "link": "notizen.html#notiz-2028-01-05"
    },
    {
      datum:'2028-01-01',datumText:'1. Januar 2028',kategorie:'Verein',
      titel:'Jakob Völkerding kommt nach Rostock',
      text:'Der Stürmer wechselt für 83.000 Euro aus Lohne zu Hansa und trifft dort seinen alten Trainer wieder. Sein Vertrag läuft bis Juni 2030.',
      link:'spielberichte.html#presse-2028-01-01'
    },
    {
      "datum": "2028-01-01",
      "datumText": "1. Januar 2028",
      "kategorie": "Elias’ Notizen",
      "titel": "Karton 14",
      "text": "Das erste Weihnachten am eigenen Tisch in Rostock, mit Elias’ Eltern und drei Stühlen. Silvester feiern er und Nele im Trainingslager in Ankara, mit Oliebollen aus der Brotdose.",
      "link": "notizen.html#notiz-2028-01-01"
    },
    {
      datum:'2027-12-26',datumText:'26. Dezember 2027',kategorie:'Verein',
      titel:'Patrick Kluivert wird Scout in Rostock',
      text:'Der frühere niederländische Nationalstürmer kommt von De Graafschap. Er unterschreibt bis Juni 2030.',
      link:'spielberichte.html#presse-2027-12-26'
    },
    {
      "datum": "2027-12-18",
      "datumText": "18. Dezember 2027",
      "kategorie": "Elias’ Notizen",
      "titel": "Hundertvierzig",
      "text": "Elias und Nele haben ihre Wohnung in Rostock gefunden. Auf der Rückfahrt aus Kaiserslautern geht es um acht Zentimeter Küchentisch.",
      "link": "notizen.html#notiz-2027-12-18"
    },
    {
      datum:'2027-12-18',datumText:'18. Dezember 2027',kategorie:'Spiel',
      titel:'0:0 in Kaiserslautern: ein Punkt vor der Winterpause',
      text:'Luca Unbehaun hält die Null, Kaiserslautern bringt nur vier von 38 Flanken an. Hansa geht mit 17 Punkten in die Winterpause und kann bis Januar nicht mehr unter Platz 15 fallen.',
      link:'spielberichte.html#presse-2027-12-18'
    },
    {
      datum:'2027-12-10',datumText:'10. Dezember 2027',kategorie:'Spiel',
      titel:'1:2 bei St. Pauli: die erste Niederlage mit Hansa',
      text:'Dani Pérez gleicht auf Vorlage von Mathis Lambourde aus, sieben Minuten später trifft Joel Chima Fujita für St. Pauli. Nach drei Ligasiegen in Folge bleibt Rostock bei 16 Punkten.',
      link:'spielberichte.html#presse-2027-12-10'
    },
    {
      "datum": "2027-12-04",
      "datumText": "4. Dezember 2027",
      "kategorie": "Elias’ Notizen",
      "titel": "Ich geh mal eben runter",
      "text": "Nach dem ersten Heimsieg sitzt Elias mit nassen Schuhen in der Hotellobby. Papa möchte wissen, wie es Nele in Rostock gefällt.",
      "link": "notizen.html#notiz-2027-12-04"
    },
    {
      datum:'2027-12-04',datumText:'4. Dezember 2027',kategorie:'Spiel',
      titel:'2:1 gegen Heidenheim: Sieg nach Rückstand',
      text:'Im ersten Heimspiel mit Elias liegt Hansa nach 13 Minuten zurück. David Otto gleicht auf Vorlage von Andu Kelati aus, Dani Pérez trifft aus 24 Metern zum Sieg. Rostock hat 16 Punkte und liegt drei Punkte vor Platz 16.',
      link:'spielberichte.html#presse-2027-12-04'
    },
    {
      datum:'2027-11-26',datumText:'26. November 2027',kategorie:'Spiel',
      titel:'2:0 in Dresden: Sieg im ersten Spiel mit Hansa',
      text:'Benno Dietze trifft in der 18. Minute, Julian Guttau in der Nachspielzeit. Luca Unbehaun hält elf Schüsse aufs Tor. Rostock spielt nach Gelb-Rot gegen Mohannad Abu Taha die Schlussphase zu zehnt und ist vorerst Fünfzehnter.',
      link:'spielberichte.html#presse-2027-11-26'
    },
    {datum:'2027-11-25',datumText:'25. November 2027',kategorie:'Verein',titel:'Elias übernimmt Hansa Rostock',text:'Der neue Trainer folgt auf Robin Peter. Rostock ist Siebzehnter der 2. Bundesliga, zwei Punkte fehlen auf Platz 16. Der Vertrag bringt Elias 5.000 € pro Woche. Am 26. November geht es in Dresden los.',link:'saison.html'},
    {datum:'2027-11-25',datumText:'25. November 2027',kategorie:'Verein',titel:'Abschied aus Lohne',text:'46 Pflichtspiele, 32 Siege, 8 Unentschieden, 6 Niederlagen und eine Meisterschaft. Elias verlässt Blau-Weiß Lohne auf Platz 3 der Regionalliga Nord.',link:'spielberichte.html#presse-2027-11-25'},
    {
      "datum": "2027-11-25",
      "datumText": "25. November 2027",
      "kategorie": "Elias’ Notizen",
      "titel": "Ab sofort",
      "text": "Elias unterschreibt bei Hansa Rostock bis Juni 2029. Noch am selben Abend entscheiden Nele und er, gemeinsam an die Ostsee zu ziehen.",
      "link": "notizen.html#notiz-2027-11-25"
    },
    {
      datum:'2027-11-20',datumText:'20. November 2027',kategorie:'Spiel',
      titel:'Ein Punkt bis zur Spitze',
      text:'Lohne gewinnt 1:0 in Wilhelmshaven. Ilias Splinter legt auf, Jakob Völkerding trifft zum elften Mal in dieser Ligasaison. Marko Dedović muss nur einen Schuss halten. Lohne ist Dritter.',
      link:'spielberichte.html#presse-2027-11-20'
    },
    {
      datum:'2027-11-13',datumText:'13. November 2027',kategorie:'Spiel',
      titel:'Ein Punkt im Spitzenspiel',
      text:'Lohne spielt 1:1 gegen Tabellenführer Werder Bremen II und hat die besseren Chancen. Ilias Splinter legt auf, Jakob Völkerding schießt sein zehntes Ligator. Lohne ist Vierter, drei Punkte hinter Bremen.',
      link:'spielberichte.html#presse-2027-11-13'
    },
    {
      datum:'2027-11-06',datumText:'6. November 2027',kategorie:'Spiel',
      titel:'Vier Gegentore in Hannover',
      text:'Lohne verliert 2:4 bei Hannover 96 II. Jakob Völkerding schießt beide Tore, seine ersten in der Liga seit Ende August. Werder Bremen II übernimmt die Tabellenspitze, Lohne ist Zweiter.',
      link:'spielberichte.html#presse-2027-11-06'
    },
    {
      datum:'2027-11-03',datumText:'3. November 2027',kategorie:'Trainer',
      titel:'Ulm entscheidet sich für Glöckner',
      text:'Der SSV Ulm 1846 hatte Elias zu einem Vorstellungsgespräch eingeladen. Mit seinen Plänen war der Vorstand einverstanden, neuer Trainer wird trotzdem Patrick Glöckner. Elias bleibt in Lohne.',
      link:'karriere.html'
    },
    {
      datum:'2027-10-23',datumText:'23. Oktober 2027',kategorie:'Spiel',
      titel:'Tabellenführer ohne Baytar',
      text:'Lohne spielt 1:1 gegen Emden und ist mit 32 Punkten Erster. Leonard Bredol trifft nach drei Minuten. Mikail Baytar erleidet nach einem Foul einen Muskelbündelriss im Oberschenkel und fällt voraussichtlich zwei bis drei Monate aus.',
      link:'spielberichte.html#presse-2027-10-23'
    },
    {
      "datum": "2027-10-20",
      "datumText": "20. Oktober 2027",
      "kategorie": "Elias’ Notizen",
      "titel": "Fünftausendfünfhundertfünfzig",
      "text": "Ein Gerücht bringt Elias mit dem SSV Ulm in Verbindung. Beim Frühstück mit Nele bleibt er an der Reaktion des Lohner Vorstands hängen.",
      "link": "notizen.html#notiz-2027-10-20"
    },
    {
      datum:'2027-10-16',datumText:'16. Oktober 2027',kategorie:'Spiel',
      titel:'Dreimal Bredol',
      text:'Lohne gewinnt 3:0 in Todesfelde. Leonard Bredol schießt alle drei Tore, zwei davon nach Vorlage von Pedro Fonseca. Lohne ist mit 31 Punkten Zweiter, punktgleich mit Werder Bremen II.',
      link:'spielberichte.html#presse-2027-10-16'
    },
    {
      datum:'2027-10-09',datumText:'9. Oktober 2027',kategorie:'Spiel',
      titel:'An Emden vorbei',
      text:'Lohne gewinnt 2:1 gegen St. Pauli II. Oğuzcan Büyükarslan trifft, dazu kommt ein Eigentor. Weil Emden verliert, ist Lohne mit 28 Punkten Dritter, punktgleich mit Werder Bremen II und Drochtersen.',
      link:'spielberichte.html#presse-2027-10-09'
    },
    {
      "datum": "2027-10-02",
      "datumText": "2. Oktober 2027",
      "kategorie": "Elias’ Notizen",
      "titel": "Wo soll ich denn hinlaufen?",
      "text": "Nach dem 0:0 bei Weiche lässt sich Elias von Simone einen Laufweg zeigen.",
      "link": "notizen.html#notiz-2027-10-02"
    },
    {
      datum:'2027-10-02',datumText:'2. Oktober 2027',kategorie:'Spiel',
      titel:'Torlos in Flensburg',
      text:'Lohne spielt 0:0 bei Weiche, das erste Unentschieden der Ligasaison. Marko Dedović bleibt zum siebten Mal ohne Gegentor. Lohne ist mit 25 Punkten Dritter, einen Punkt hinter Emden.',
      link:'spielberichte.html#presse-2027-10-02'
    },
    {
      "datum": "2027-09-25",
      "datumText": "25. September 2027",
      "kategorie": "Elias’ Notizen",
      "titel": "Dreizehn Namen",
      "text": "Drew und Leonard bereiten beim 2:0 gegen Schöningen beide Tore vor. Nele hat den Zettel vom Montag aufgehoben.",
      "link": "notizen.html#notiz-2027-09-25"
    },
    {
      datum:'2027-09-25',datumText:'25. September 2027',kategorie:'Spiel',
      titel:'Bredol legt auf, Völkerding beißt sich durch',
      text:'Lohne gewinnt 2:0 gegen Schöningen. Oğuzcan Büyükarslan trifft nach Vorlage von Drew Baiera, Baek Seung-Heon nach Vorlage von Leonard Bredol. Jakob Völkerding verletzt sich leicht und spielt bis zum Schluss.',
      link:'spielberichte.html#presse-2027-09-25'
    },
    {
      "datum": "2027-09-20",
      "datumText": "20. September 2027",
      "kategorie": "Elias’ Notizen",
      "titel": "Bis zum 19. November",
      "text": "Drew Baiera möchte öfter spielen. Elias verspricht es ihm und schaut danach, wer noch wartet.",
      "link": "notizen.html#notiz-2027-09-20"
    },
    {
      "datum": "2027-09-18",
      "datumText": "18. September 2027",
      "kategorie": "Elias’ Notizen",
      "titel": "Vier von vier",
      "text": "Daniel Flick hält in Hannover mit 16 Jahren zum dritten Mal in vier Ligaspielen die Null.",
      "link": "notizen.html#notiz-2027-09-18"
    },
    {
      datum:'2027-09-18',datumText:'18. September 2027',kategorie:'Spiel',
      titel:'Flick vertritt Dedović und hält zu null',
      text:'Lohne gewinnt 2:0 beim HSC Hannover. Jonah Wagner trifft, dazu kommt ein Eigentor. Der 16-jährige Daniel Flick bleibt in seinem vierten Ligaspiel zum dritten Mal ohne Gegentor.',
      link:'spielberichte.html#presse-2027-09-18'
    },
    {
      "datum": "2027-09-11",
      "datumText": "11. September 2027",
      "kategorie": "Elias’ Notizen",
      "titel": "Die erste Parade",
      "text": "Nach dem 1:2 gegen Meppen beschäftigt Elias die erste von Markos dreizehn Paraden.",
      "link": "notizen.html#notiz-2027-09-11"
    },
    {
      datum:'2027-09-11',datumText:'11. September 2027',kategorie:'Spiel',
      titel:'Meppen trifft in der 89. Minute',
      text:'Kai Westerhoff bringt Lohne in Führung, am Ende gewinnt Meppen 2:1. Marko Dedović hält 13 Schüsse. Lohne ist nun Zweiter, einen Punkt hinter Emden.',
      link:'spielberichte.html#presse-2027-09-11'
    },
    {
      "datum": "2027-09-04",
      "datumText": "4. September 2027",
      "kategorie": "Elias’ Notizen",
      "titel": "Eine von neunundzwanzig",
      "text": "In Kiel erkennt Elias wieder, worüber er nach dem Training mit Christian und Jonas gesprochen hat.",
      "link": "notizen.html#notiz-2027-09-04"
    },
    {
      datum:'2027-09-04',datumText:'4. September 2027',kategorie:'Spiel',
      titel:'Wagners erstes Tor für Lohne',
      text:'Jonah Wagner trifft beim 1:0 in Kiel nach Vorlage von Nico Thoben. Lohne bleibt Tabellenführer, Marko Dedović bleibt zum fünften Mal in dieser Ligasaison ohne Gegentor.',
      link:'spielberichte.html#presse-2027-09-04'
    },
    {
      "datum": "2027-08-29",
      "datumText": "29. August 2027",
      "kategorie": "Elias’ Notizen",
      "titel": "Sechs Stunden und achtundfünfzig Minuten",
      "text": "Nele rechnet nach, wie lange Elias zwischen zwei Lehrgängen frei hatte.",
      "link": "notizen.html#notiz-2027-08-29"
    },
    {
      datum:'2027-08-29',datumText:'29. August 2027',kategorie:'Trainer',
      titel:'Elias besteht die internationale C-Lizenz',
      text:'Einen Tag nach dem Sprung an die Tabellenspitze bestätigt Sportdirektor Nils Schlüter den Abschluss des Lehrgangs, den Elias im Mai begonnen hat. Kurz darauf genehmigt der Vorstand auch den nächsten, jetzt lernt Elias für die internationale B-Lizenz.',
      link:'karriere.html#lizenzen'
    },
    {
      "datum": "2027-08-28",
      "datumText": "28. August 2027",
      "kategorie": "Elias’ Notizen",
      "titel": "Diesmal die ganze Tabelle",
      "text": "Sieben Minuten nach seiner Einwechslung hat Jonah Wagner zweimal für Jakob aufgelegt. Elias meldet sich in Rotterdam.",
      "link": "notizen.html#notiz-2027-08-28"
    },
    {
      datum:'2027-08-28',datumText:'28. August 2027',kategorie:'Spiel',
      titel:'Lohne ist Tabellenführer',
      text:'Jakob Völkerding trifft beim 2:0 gegen Drochtersen innerhalb von zwei Minuten doppelt. Beide Tore bereitet der eingewechselte Jonah Wagner vor.',
      link:'spielberichte.html#presse-2027-08-28'
    },
    {
      "datum": "2027-08-21",
      "datumText": "21. August 2027",
      "kategorie": "Elias’ Notizen",
      "titel": "Das Geräusch",
      "text": "Nach dem 2:0 bei Phönix Lübeck will Elias von Marko wissen, was er bei den beiden Aluminiumtreffern gesehen hat.",
      "link": "notizen.html#notiz-2027-08-21"
    },
    {
      datum:'2027-08-21',datumText:'21. August 2027',kategorie:'Spiel',
      titel:'Lohne ist Zweiter',
      text:'Oğuzcan Büyükarslan und Ilias Splinter treffen beim 2:0 bei Phönix Lübeck. Eine Woche später kommt Tabellenführer Drochtersen nach Lohne.',
      link:'spielberichte.html#presse-2027-08-21'
    },
    {
      "datum": "2027-08-07",
      "datumText": "7. August 2027",
      "kategorie": "Elias’ Notizen",
      "titel": "Der Platz neben mir",
      "text": "Beim 2:0 gegen Lübeck schaut Elias nach Büyükarslans Treffer zuerst zur Bank. Abends kommt Nele auf den Vertrag zurück.",
      "link": "notizen.html#notiz-2027-08-07"
    },
    {
      datum:'2027-08-07',datumText:'7. August 2027',kategorie:'Spiel',
      titel:'Büyükarslans erstes Ligator',
      text:'Lohne gewinnt 2:0 gegen Lübeck. Jakob Völkerding trifft vor der Pause, Oğuzcan Büyükarslan zwanzig Minuten nach seiner Einwechslung.',
      link:'spielberichte.html#presse-2027-08-07'
    },
    {
      "datum": "2027-07-31",
      "datumText": "31. Juli 2027",
      "kategorie": "Elias’ Notizen",
      "titel": "Was ich Kai gesagt habe",
      "text": "Nach dem 1:2 beim HSV II geht Elias ein Satz aus der Kabine nach.",
      "link": "notizen.html#notiz-2027-07-31"
    },
    {
      datum:'2027-07-31',datumText:'31. Juli 2027',kategorie:'Spiel',
      titel:'Erste Niederlage in der Regionalliga',
      text:'Lohne führt beim Hamburger SV II nach einem Tor von Jakob Völkerding bis zur 84. Minute und verliert in der Nachspielzeit 1:2.',
      link:'spielberichte.html#presse-2027-07-31'
    },
    {
      "datum": "2027-07-23",
      "datumText": "23. Juli 2027",
      "kategorie": "Elias’ Notizen",
      "titel": "Schick mir die Tabelle",
      "text": "Nach dem 2:1 gegen Norderstedt bekommt Elias eine Bitte aus Rotterdam.",
      "link": "notizen.html#notiz-2027-07-23"
    },
    {
      datum:'2027-07-23',datumText:'23. Juli 2027',kategorie:'Spiel',
      titel:'Zweites Spiel, zweiter Sieg',
      text:'Lohne gewinnt das erste Heimspiel in der Regionalliga Nord 2:1 gegen Norderstedt. Jakob Völkerding trifft in der 13. und in der 31. Minute.',
      link:'spielberichte.html#presse-2027-07-23'
    },
    {
      datum:'2027-07-17',datumText:'17. Juli 2027',kategorie:'Spiel',
      titel:'Auftaktsieg in Oldenburg',
      text:'Lohne gewinnt sein erstes Spiel in der Regionalliga Nord mit 1:0 beim VfB Oldenburg. Jakob Völkerding trifft in der elften Minute, Malte Wengerowski bereitet das Tor vor.',
      link:'spielberichte.html#presse-2027-07-17'
    },
    {
      datum:'2027-07-09',datumText:'9. Juli 2027',kategorie:'Verein',
      titel:'Büyükarslan macht den Kader komplett',
      text:'Oğuzcan Büyükarslan unterschreibt bis 2030. Der 23-jährige Linksfuß kommt ablösefrei und ist für die rechte Seite eingeplant. Mit ihm stehen 28 Spieler im Kader für die Regionalliga.',
      link:'spielberichte.html#presse-2027-07-09'
    },
    {
      datum:'2027-07-02',datumText:'2. Juli 2027',kategorie:'Elias’ Notizen',
      titel:'Ein Platz in der Reihe',
      text:'Präsident Michael Lehmann breitet die Verträge der acht Neuen auf seinem Tisch aus und holt den Taschenrechner. Nele hat die Spieler fotografiert und weitergemacht, als sie dachten, sie wären fertig.',
      link:'notizen.html#notiz-2027-07-02'
    },
    {
      datum:'2027-07-01',datumText:'1. Juli 2027',kategorie:'Verein',
      titel:'Acht Neue für die Regionalliga',
      text:'Andrew Johnson, Drew Baiera, Dennis Lütke-Frie, Jonah Wagner, Mikail Baytar, Baek Seung-Heon, Boran-Firat Coskun und Simone Cannizzaro gehören ab heute zum Verein. Luke Bodnar verlängert bis 2029. Thorsten Tönnies, Louis Thöle und Samuel dos Santos sind nicht mehr dabei.',
      link:'spielberichte.html#presse-2027-07-01'
    },
    {
      datum:'2027-06-29',sortDatum:'2027-06-29T18:00',datumText:'29. Juni 2027',kategorie:'Interview',
      titel:'„Die Handschuhe hänge ich daneben“',
      text:'Nach 21 Jahren, 443 Ligaspielen, 83 Toren und vier Titeln hört Thorsten Tönnies auf. Im Abschiedsinterview spricht Lohnes Kapitän über Rehden, Oldenburg, die Schlussminuten in Meppen und einen Sommer ohne Spielplan.',
      link:'toennies-abschied.html'
    },
    {
      datum:'2027-06-29',sortDatum:'2027-06-29T12:00',datumText:'29. Juni 2027',kategorie:'Verein',
      titel:'Thorsten Tönnies beendet nach 443 Spielen seine Karriere',
      text:'Mit dem 29. Juni endet die 21-jährige Laufbahn des 36-Jährigen. Alle vier Titel gewann er mit Blau-Weiß Lohne, eine Rolle hinter den Kulissen übernimmt er vorerst nicht.',
      link:'spielberichte.html#presse-2027-06-29'
    },
    {
      datum:'2027-06',sortDatum:'2027-06-20T23:59',datumText:'Juni 2027',kategorie:'Elias’ Notizen',
      titel:'Bis Juni',
      text:'Elias hat das Angebot zur Vertragsverlängerung vorerst abgelehnt. Vor dem ersten Regionalligaspiel weiß er noch nicht, ob er mit dieser Mannschaft die Klasse halten kann. Mehr Gehalt hat ihm der Verein auch nicht angeboten.',
      link:'notizen.html#notiz-2027-06-bis-juni'
    },
    {
      "datum": "2027-06-20",
      "datumText": "20. Juni 2027",
      "titel": "Eine Treppe über dir",
      "kategorie": "Elias’ Notizen",
      "text": "Elias kann in Lohne Profis trainieren. Auf dem Weg zu Nele überlegt er, wie er es ihr sagen soll. Sie hat eine Frage, mit der er nicht gerechnet hat.",
      "link": "notizen.html#notiz-2027-06-20"
    },
    {
      "datum": "2027-06-17",
      "datumText": "17. Juni 2027",
      "titel": "Die rechte Seite",
      "kategorie": "Elias’ Notizen",
      "text": "Thorsten Tönnies hört auf. Beim Versuch, seinen Nachfolger zu beschreiben, landet Elias ausgerechnet bei einer Szene ohne Ball.",
      "link": "notizen.html#notiz-2027-06-17"
    },
    {
      "datum": "2027-06-13",
      "datumText": "13. Juni 2027",
      "titel": "Die acht Sekunden davor",
      "kategorie": "Elias’ Notizen",
      "text": "Elf Namen aus dem Probetraining. Mit Chefscout Thomas Kost schaut Elias besonders genau hin, wenn sich im Mittelfeld einer anspielen lässt.",
      "link": "notizen.html#notiz-2027-06-13"
    },
    {
      "datum": "2027-05-27",
      "datumText": "27. Mai 2027",
      "titel": "Das zweite Fahrrad",
      "kategorie": "Elias’ Notizen",
      "text": "Nele probiert das Fahrrad aus, das schon im Februar für sie bereitstand. Elias hat für den Weg zum Wasser einen kleinen Umweg eingeplant.",
      "link": "notizen.html#notiz-2027-05-27"
    },
    {
      datum:'2027-06-20',datumText:'20. Juni 2027',kategorie:'Verein',sortDatum:'2027-06-20',
      titel:'Lohne wird Profiverein',
      text:'Nach dem Aufstieg in die Regionalliga Nord stellt der Vorstand den Verein auf Profibetrieb um. Spieler und Mitarbeiter sollen Vollzeitverträge bekommen, und Elias darf mehr Personal einstellen.',
      link:'spielberichte.html#presse-2027-06-20'
    },
    {
      datum:'2027-06',datumText:'Juni 2027',kategorie:'Verein',sortDatum:'2027-06-16',
      titel:'Kapitän Tönnies hört auf',
      text:'Thorsten Tönnies beendet mit 36 Jahren am 29. Juni seine Karriere. In der Meistersaison war er in jedem Ligaspiel dabei, in Meppen stand er am Ende sogar im Tor.',
      link:'spielberichte.html#presse-2027-06-16'
    },
    {
      datum:'2027-05',datumText:'Ende Mai 2027',kategorie:'Verein',sortDatum:'2027-05-30',
      titel:'Lohne und Wilhelmshaven steigen auf',
      text:'Der Meister und der Zweite der Oberliga Niedersachsen spielen in der neuen Saison beide in der Regionalliga. In der Oberliga hat Lohne in Wilhelmshaven 2:0 gewonnen und das Rückspiel zu Hause 0:1 verloren.'
    },
    {
      datum:'2027-05-16',datumText:'Saison 2026/27',kategorie:'Saisonrückblick',sortDatum:'2027-05-16T23:30',
      titel:'Meister 2026/27: die Saison in Bildern',
      text:'Alle 64 Ligatore, das Titelrennen, Jakob Völkerdings 29 Treffer und die Noten jedes Spielers. Dazu die Auszeichnungen und zehn Stationen von August bis Mai.',
      link:'rueckblick-2026-27.html'
    },
    {
      "datum": "2027-05",
      "datumText": "Nach dem Saisonrückblick im Mai 2027",
      "titel": "Der erste Dienstag",
      "sortDatum": "2027-05-16T23:00",
      "kategorie": "Elias’ Notizen",
      "text": "Der Vorstand gibt den Klassenerhalt in der Regionalliga als Ziel aus. Elias hat für den ersten Trainingsabend schon eine Übung im Kopf. Nele will wissen, wer sie mitmachen darf.",
      "link": "notizen.html#notiz-2027-05-regionalliga"
    },
    {
      "datum": "2027-05",
      "datumText": "Preisverleihung im Mai 2027",
      "titel": "Ein Tor",
      "sortDatum": "2027-05-16T22:00",
      "kategorie": "Elias’ Notizen",
      "text": "Jakob räumt bei der Preisverleihung ab. Ilias Splinter wird Transfer der Saison. Auf Elias’ Handy meldet sich ein alter Bekannter aus Rotterdam.",
      "link": "notizen.html#notiz-2027-05-preisverleihung"
    },
    {
      "datum": "2027-05-16",
      "datumText": "16. Mai 2027",
      "titel": "Die Null mit nach Hause",
      "kategorie": "Elias’ Notizen",
      "text": "Beim 2:0 in Heeslingen trifft Völki zum 29. Mal in der Liga. Daniel Flick hält auch im zweiten Spiel die Null. Auf der Rückfahrt geht es um ein Foto.",
      "link": "notizen.html#notiz-2027-05-16"
    },
    {
      datum:'2027-05-16',datumText:'16. Mai 2027',kategorie:'Spiel',
      titel:'2:0 in Heeslingen, Lohne beendet die Saison mit 73 Punkten',
      text:'Völkerding schießt sein 29. Ligator, Eilers trifft zum ersten Mal in dieser Saison. Daniel Flick hält alle zehn Schüsse auf sein Tor. Auswärts bleibt Lohne unter Elias in der Liga ungeschlagen.',
      link:'spielberichte.html#presse-2027-05-16'
    },
    {
      datum:'2027-05-09',datumText:'9. Mai 2027',kategorie:'Elias’ Notizen',
      titel:'Die zwei sind für mich',
      text:'Völki fehlen noch zwei Tore bis zur 30. Daniel Flick will bei seinem Debüt unbedingt die Null halten. Und Elias erfährt auf der Rückfahrt, was Jakob über ihn gesagt hat.',
      link:'notizen.html#notiz-2027-05-09'
    },
    {
      datum:'2027-05-09',datumText:'9. Mai 2027',kategorie:'Spiel',
      titel:'5:0 bei Drochtersen II, Völkerding ist zurück',
      text:'Völkerding beginnt zum ersten Mal seit Februar, trifft zweimal und dankt Elias danach für den Rückhalt während der Verletzung. Im Tor bleibt Daniel Flick (16) in seinem ersten Pflichtspiel ohne Gegentor.',
      link:'spielberichte.html#presse-2027-05-09'
    },
    {
      datum:'2027-05-06',datumText:'6. Mai 2027',kategorie:'Verein',
      titel:'Jürgen Westendorf verlängert um ein Jahr',
      text:'Der 64-jährige Co-Trainer bleibt beim Meister und geht mit Elias in die neue Saison. Schon im ersten Sommer in Lohne hat Elias ihn oft um Rat gefragt.'
    },
    {
      datum:'2027-05-06',datumText:'6. Mai 2027',kategorie:'Verein',
      titel:'Lohne stellt den Nachwuchsjahrgang 2027 vor',
      text:'Alle 16 Jugendspieler haben jetzt Verträge. Als größte Talente gelten Asey Redie und Torhüter Daniel Flick, beide 16. Flick gehört schon zum Kader der ersten Mannschaft.',
      link:'spielberichte.html#presse-2027-05-06'
    },
    {
      datum:'2027-05-01',datumText:'1. Mai 2027',kategorie:'Trainer',
      titel:'Elias besteht die nationale A-Lizenz',
      text:'Sechs Tage nach der Meisterschaft bestätigt Sportdirektor Nils Schlüter den Abschluss des Lehrgangs, den Elias im Januar begonnen hat. Der Vorstand hat auch schon den nächsten genehmigt, jetzt lernt Elias für die internationale C-Lizenz. Sein Ansehen als Trainer gilt inzwischen als regional, im Januar war es noch lokal.',
      link:'karriere.html#lizenzen'
    },
    {
      datum:'2027',sortDatum:'2027-04-25T23:59',datumText:'Nach der Meisterschaft 2027',kategorie:'Elias’ Notizen',
      titel:'15:57 Uhr. Schon wieder.',
      text:'Elias hat die nationale A-Lizenz bestanden und lernt schon für die internationale C-Lizenz. Nele braucht für ihren eigenen Plan genau eine seiner neuen Karteikarten.',
      link:'notizen.html#notiz-2027-fruehjahr'
    },
    {
      datum:'2027-04-25',datumText:'25. April 2027',kategorie:'Elias’ Notizen',
      titel:'Auf der anderen Seite der Linie',
      text:'Am Meisterabend hängt Papas Jackett zum Trocknen in Elias’ Küche. Nele zeigt ihm die Bilder vom Abpfiff. Für sein Lieblingsfoto hat jemand anderes auf den Auslöser gedrückt.',
      link:'notizen.html#notiz-2027-04-25'
    },
    {
      datum:'2027-04-25',datumText:'25. April 2027',kategorie:'Titel',
      titel:'Meister der Oberliga Niedersachsen',
      text:'Lohne verliert das letzte Heimspiel nach zwei Toren von Ilias Splinter und einer Roten Karte für Luke Bodnar mit 2:3 gegen Hemmingen. Hildesheim und Rehden gewinnen ebenfalls nicht, damit ist Lohne zwei Spieltage vor Schluss Meister. Für Elias ist es der erste Titel als Trainer. Jakob Völkerding steht nach seiner Verletzung wieder auf dem Platz.',
      link:'spielberichte.html#presse-2027-04-25'
    },
    {
      "datum": "2027-04-14",
      "datumText": "14. April 2027",
      "kategorie": "Hintergrund",
      "titel": "Drei Anrufe im Winter, sechs Tore im Frühling",
      "text": "Ein Punkt aus den ersten beiden Spielen ohne Völkerding. Dann bereitet Fonseca drei Tore vor und Reis trifft endlich selbst. Was die Winterzugänge in Lohne verändert haben.",
      "link": "wintertransfers.html"
    },
    {
      "datum": "2027-04-14",
      "datumText": "14. April 2027",
      "kategorie": "Elias’ Notizen",
      "titel": "Fußballschuhe",
      "text": "Elf Tage vor Hemmingen fragt Papa nach seinem guten Jackett. Nele weiß schon, wohin sie ihre Kamera richten würde.",
      "link": "notizen.html#notiz-2027-04-14"
    },
    {
      "datum": "2027-04-11",
      "datumText": "11. April 2027",
      "kategorie": "Elias’ Notizen",
      "titel": "Das erste Tor noch mal",
      "text": "Auf der Rückfahrt aus Egestorf will Lucas Reis das erste Tor noch einmal sehen. Elias spult an die falsche Stelle.",
      "link": "notizen.html#notiz-2027-04-11"
    },
    {
      datum:'2027-04-14',datumText:'14. April 2027',kategorie:'Verein',
      titel:'Simone Cannizzaro kommt im Sommer',
      text:'Der 18-jährige Mittelstürmer wechselt zum 1. Juli von Bayer 04 Leverkusen nach Lohne und erhält einen Amateurvertrag. Seit Ende März trainiert er zur Probe bei Blau-Weiß mit.'
    },
    {
      datum:'2027-04-11',datumText:'11. April 2027',kategorie:'Spiel',
      titel:'4:2 in Egestorf: noch ein Sieg bis zum Titel',
      text:'Ilias Splinter, Nicolas Fenski, Thorsten Tönnies und Lucas Reis drehen das Spiel nach frühem Rückstand. Für Reis ist es das erste Ligator für Lohne, Pedro Fonseca bereitet zwei Treffer vor. Mit 67 Punkten und acht Vorsprung kann Lohne am 25. April zu Hause gegen Hemmingen Meister werden.',
      link:'spielberichte.html#presse-2027-04-11'
    },
    {
      datum:'2027-04-04',datumText:'4. April 2027',kategorie:'Verein',
      titel:'Lohne hat eine Jugendmannschaft',
      text:'Blau-Weiß stellt eine eigene Jugendmannschaft mit 16 Spielern, alle sind 15 oder 16 Jahre alt. Torhüter Daniel Flick (16) und Rechtsverteidiger Ofek Mizrachi (15) haben Verträge bis 2029.'
    },
    {
      datum:'2027-03-28',datumText:'28. März 2027',kategorie:'Spiel',
      titel:'1:0 gegen LSK Hansa am Fan-Tag',
      text:'Luke Bodnar trifft in der 2. Minute nach Vorlage von Pedro Fonseca, es ist sein erstes Ligator der Saison. Marko Dedović hält die Führung fest. Mit 64 Punkten bleibt Lohne acht Punkte vor Hildesheim. Fünf Punkte aus den letzten vier Spielen reichen sicher zur Meisterschaft.',
      link:'spielberichte.html#presse-2027-03-28'
    },
    {
      datum:'2027-03-27',datumText:'27. März 2027',kategorie:'Verein',
      titel:'Fan-Tag gegen den LSK Hansa',
      text:'Der Vorstand erklärt das Heimspiel am 28. März zum Fan-Tag, Einheimische können sich um Freikarten bewerben. Beim ersten Fan-Tag der Saison gewann Lohne am 15. November 2:0 gegen Heeslingen.',
      link:'spielberichte.html#presse-2027-03-27'
    },
    {
      datum:'2027-03-14',datumText:'14. März 2027',kategorie:'Spiel',
      titel:'2:2 in Verden: Ausgleich in der Nachspielzeit',
      text:'Pedro Fonseca trifft per Elfmeter, Rilind Neziri in der 87. Minute zum 2:1. In der sechsten Minute der Nachspielzeit gleicht Dennis Hoins für Verden aus. Lohne hat 61 Punkte und acht Vorsprung auf Hildesheim, fünf Spieltage stehen noch aus.',
      link:'spielberichte.html#presse-2027-03-14'
    },
    {
      datum:'2027-02-28',datumText:'28. Februar 2027',kategorie:'Elias’ Notizen',
      titel:'Wie lange ist eigentlich irgendwann?',
      text:'Am Abend nach dem 0:1 gegen Wilhelmshaven trocknet Elias bei Nele Geschirr ab. Sie möchte wissen, wann er seine Pläne für Portugal und Brasilien eigentlich wahr machen will.',
      link:'notizen.html#notiz-2027-02-28-abends'
    },
    {
      datum:'2027-02-28',datumText:'28. Februar 2027',kategorie:'Spiel',
      titel:'0:1 gegen Wilhelmshaven: die erste Liganiederlage unter Elias',
      text:'Shamsu Mansaray trifft in der 32. Minute für den Tabellenzweiten. Lohne spielt ohne den verletzten Jakob Völkerding und kommt kaum zu klaren Chancen. Nach 19 Ligaspielen ist es für Elias die erste Niederlage, der Vorsprung beträgt noch neun Punkte. Am 14. März geht es nach Verden.',
      link:'spielberichte.html#presse-2027-02-28'
    },
    {
      datum:'2027-02-28',datumText:'28. Februar 2027',kategorie:'Elias’ Notizen',
      titel:'Wie geht es dir, Jakob?',
      text:'Nele fragt, wie es Jakob nach seiner Verletzung geht. Elias kennt die Ausfallzeit. Für die Antwort braucht er eine Nacht und einen Anruf vor dem Spiel gegen Wilhelmshaven.',
      link:'notizen.html#notiz-2027-02-28'
    },
    {
      datum:'2027-02-27',datumText:'27. Februar 2027',kategorie:'Verein',
      titel:'Völkerding schwer verletzt',
      text:'Jakob Völkerding zieht sich einen Tag vor dem Spiel gegen Wilhelmshaven im Training einen Muskelbündelriss in der Bauchmuskulatur zu und fällt voraussichtlich sieben Wochen bis drei Monate aus. Der 19-Jährige hat in dieser Saison 26 der 48 Lohner Ligatore geschossen und stand bisher in jedem Pflichtspiel in der Startelf.',
      link:'spielberichte.html#presse-2027-02-27'
    },
    {
      datum:'2027-02-21',datumText:'21. Februar 2027',kategorie:'Spiel',
      titel:'1:0 bei Spelle-Venhaus: zwölf Punkte Vorsprung',
      text:'Im Schnee von Spelle trifft Ilias Splinter in der 34. Minute zum ersten Mal für Lohne, Lucas Reis bereitet vor. Jakob Sieve bleibt auch in seinem dritten Ligaspiel der Saison ohne Gegentor. Jakub Westendorf sieht seine fünfte Gelbe Karte und fehlt gegen den neuen Tabellenzweiten Wilhelmshaven.',
      link:'spielberichte.html#presse-2027-02-21'
    },
    {
      datum:'2027-02-14',datumText:'14. Februar 2027',kategorie:'Elias’ Notizen',
      titel:'Bis zu deiner Tür',
      text:'Nach dem Sieg gegen Hildesheim wartet Nele am Stadionausgang. Elias braucht einen Moment, bis er versteht, wozu sie ihn gerade eingeladen hat.',
      link:'notizen.html#notiz-2027-02-14'
    },
    {
      datum:'2027-02-14',datumText:'14. Februar 2027',kategorie:'Spiel',
      titel:'1:0 gegen Hildesheim: elf Punkte Vorsprung',
      text:'Jakob Völkerding trifft in der 40. Minute nach Vorlage von Kai Westerhoff. Jakob Sieve vertritt Marko Dedović im Tor und bleibt ohne Gegentor. Lohne gewinnt damit beide Ligaspiele gegen den Tabellenzweiten und hat 57 Punkte.',
      link:'spielberichte.html#presse-2027-02-14'
    },
    {
      datum:'2027-02-07',datumText:'7. Februar 2027',kategorie:'Spiel',
      titel:'2:0 bei Meppen II, Dedović verletzt',
      text:'Jakob Völkerding und Thorsten Tönnies treffen in der zweiten Halbzeit. Marko Dedović bricht sich in der Schlussphase das Handgelenk. Weil Lohne schon fünfmal gewechselt hat, geht Tönnies für die letzten Minuten ins Tor. Vor dem Heimspiel gegen Hildesheim beträgt der Vorsprung acht Punkte.',
      link:'spielberichte.html#presse-2027-02-07'
    },
    {
      datum:'2027-01-31',datumText:'31. Januar 2027',kategorie:'Spiel',
      titel:'3:1 gegen Bersenbrück',
      text:'Lohne liegt früh zurück, Rilind Neziri gleicht aus. Pedro Fonseca kommt in der 59. Minute für Jakob Völkerding und schießt in seinem ersten Ligaspiel die beiden Tore zum Sieg. Der Vorsprung auf Hildesheim wächst auf fünf Punkte.',
      link:'spielberichte.html#presse-2027-01-31'
    },
    {"datum":"2027-01-28","datumText":"28. Januar 2027","kategorie":"Hintergrund","titel":"„Und die wissen, wo Lohne liegt?“","text":"Lucas Reis wollte nur nach Lohne, wenn ein weiterer Brasilianer mitkommt. Wie Pedro Fonseca den Trainer ins Schwitzen brachte und ein Anruf in Rotterdam zu Ilias Splinter führte.","link":"wintertelefonate.html"},
    {
      datum:'2027-01-28',datumText:'28. Januar 2027',kategorie:'Elias’ Notizen',
      titel:'Vollzählig',
      text:'Lohne geht mit 21 Spielern in die zweite Saisonhälfte. Serhat Yüksel und Ignacio Cuffaro erhalten nach dem Probetraining keinen Vertrag. Elias erinnert sich an den langen Weg zu seinem Jugendtrainer bei Sparta.',
      link:'notizen.html#notiz-2027-01-28'
    },
    {
      datum:'2027-01-27',datumText:'27. Januar 2027',kategorie:'Verein',
      titel:'Mit Ilias Splinter ist der Kader komplett',
      text:'Ilias Splinter (21) unterschreibt nach seinem Probetraining bis 2029. Der Mittelfeldspieler wurde bei AZ Alkmaar ausgebildet und kommt ohne Ablöse. Vier Tage vorher hat er im Testspiel gegen Garbsen das 1:0 geschossen, am Ende stand es 2:0. Schon seit dem 9. Januar gehört der brasilianische Außenstürmer Pedro Fonseca (29) zur Mannschaft. Kai Westerhoff und Christian Düker haben bis 2029 verlängert. Tomás Hidalgo spielt jetzt beim Eimsbütteler TV.',
      link:'saison.html?saison=2026-27'
    },
    {
      datum:'2027-01-04',datumText:'4. Januar 2027',kategorie:'Verein',
      titel:'Lucas Reis kommt, Hidalgo trainiert zur Probe',
      text:'Lucas Reis (27) kommt vom portugiesischen Klub CD Santa Clara und unterschreibt bis 2029. Der Brasilianer spielt auf beiden Flügeln und im Sturm. Tomás Hidalgo (22) ist im Probetraining. Lohne hat dem vereinslosen Argentinier einen Vertrag angeboten.',
      link:'saison.html?saison=2026-27'
    },
    {
      datum:'2027-01-03',datumText:'3. Januar 2027',kategorie:'Vertrag',
      titel:'Elias bleibt bis Sommer 2028 in Lohne',
      text:'Elias und Präsident Michael Lehmann einigen sich auf ein weiteres Jahr bis zum 30. Juni 2028. Das Wochengehalt steigt von 650 auf 675 Euro. Wem Elias zuerst davon erzählen wollte, steht in seinen Notizen.',
      link:'notizen.html#notiz-2027-01-03'
    },
    {
      datum:'2027-01-02',datumText:'2. Januar 2027',kategorie:'Trainer',
      titel:'Einen Tag später beginnt der A-Lehrgang',
      text:'Am Neujahrstag hat Elias die nationale B-Lizenz bestanden. Jetzt meldet sich Sportdirektor Nils Schlüter schon wieder. Der Vorstand hat den nächsten Lehrgang genehmigt und Elias lernt bereits für die nationale A-Lizenz.',
      link:'notizen.html#notiz-2027-01-02'
    },
    {
      "datum": "2027-01-01",
      "datumText": "1. Januar 2027",
      "kategorie": "Trainer",
      "titel": "Elias besteht die nationale B-Lizenz",
      "text": "Sportdirektor Nils Schlüter bestätigt den Abschluss. Elias darf jetzt die nationale A-Lizenz angehen. In seinen Notizen erzählt er, welche Karteikarte er behält.",
      "link": "notizen.html#notiz-2027-01-01"
    },
    {
      datum:'2027-01-01',datumText:'1. Januar 2027',kategorie:'Verein',
      titel:'Dos Santos kommt, Wobbe geht',
      text:'Lohne leiht Samuel dos Santos bis zum 30. Juni vom SC Verl aus. Der 18-Jährige spielt links vorne und kann auch in den Sturm rücken. Leo Wobbe, ebenfalls 18, wechselt zum TuS Erndtebrück. Unter Elias wurde er in zwei Ligaspielen eingewechselt.',
      link:'saison.html?saison=2026-27'
    },
    {
      datum:'2026-12-30',datumText:'30. Dezember 2026',kategorie:'Verein',
      titel:'Völkerding verlängert bis 2029',
      text:'Zwischen Weihnachten und Neujahr unterschreiben vier Spieler neue Verträge. Jakob Völkerding, Leonard Bredol und Nico Thoben bleiben bis 2029, Jakub Westendorf bis 2028.',
      link:'saison.html?saison=2026-27'
    },
    {
      "datum": "2026-12-13",
      "datumText": "13. Dezember 2026",
      "kategorie": "Elias’ Notizen",
      "titel": "Die Rückfahrkarte",
      "text": "Nach dem 4:0 in Vorsfelde ruft Mama an. Sie will wissen, wann ich nach Rotterdam komme. Ich weiß bisher nur, wann ich wieder in Lohne sein möchte.",
      "link": "notizen.html#notiz-2026-12-13"
    },
    {
      datum:'2026-12-13',datumText:'13. Dezember 2026',kategorie:'Spiel',
      titel:'4:0 in Vorsfelde: Tabellenführer zur Winterpause',
      text:'Nach 16 Minuten steht es 3:0. Jakob Völkerding trifft dreimal und hat jetzt 24 Ligatore, Kai Westerhoff einmal. Es ist Lohnes höchster Ligasieg der Saison. Lohne führt mit 48 Punkten vor Hildesheim (45) und Rehden (40). In der Liga geht es am 31. Januar gegen Bersenbrück weiter.',
      link:'spielberichte.html#presse-2026-12-13'
    },
    {
      "datum": "2026-12-10",
      "datumText": "10. Dezember 2026",
      "kategorie": "Elias’ Notizen",
      "titel": "Acht Minuten",
      "text": "Nele breitet zwölf Fotos aus Utrecht auf meinem Küchentisch aus. Ich soll eins aussuchen. Beim vierten achte ich nur noch auf die Kaffeetasse.",
      "link": "notizen.html#notiz-2026-12-10"
    },
    {
      datum:'2026-12-06',datumText:'6. Dezember 2026',kategorie:'Spiel',
      titel:'0:0 gegen Rehden: noch drei Punkte Vorsprung',
      text:'Im Spitzenspiel fällt kein Tor, Christian Düker wird Spieler des Spiels. Nach sechs Ligasiegen in Folge ist es wieder ein Unentschieden. Lohne führt mit 45 Punkten vor Hildesheim (42), Wilhelmshaven und Rehden haben je 37. Am 13. Dezember geht es nach Vorsfelde.',
      link:'spielberichte.html#presse-2026-12-06'
    },
    {
      datum:'2026-11-29',datumText:'29. November 2026',kategorie:'Spiel',
      titel:'2:1 gegen Nordhorn: Völkerding trifft doppelt',
      text:'Jakob Völkerding erzielt vor der Pause beide Tore und steht bei 21 Ligatreffern. Nordhorn verkürzt in der 58. Minute. Es ist Lohnes sechster Ligasieg in Folge. Vor dem Spitzenspiel gegen Rehden am 6. Dezember hat Lohne 44 Punkte, Hildesheim 39 und Rehden 36.',
      link:'spielberichte.html#presse-2026-11-29'
    },
    {
      datum:'2026-11-22',datumText:'22. November 2026',kategorie:'Spiel',
      titel:'1:0 in Braunschweig: fünf Punkte Vorsprung',
      text:'Kai Westerhoff trifft in der 5. Minute nach Vorlage von Jakob Völkerding. Es ist das fünfte Ligaspiel in Folge ohne Gegentor. Lohne führt mit 41 Punkten vor Hildesheim (36) und Rehden (35). Am 29. November kommt Vorwärts Nordhorn.',
      link:'spielberichte.html#presse-2026-11-22'
    },
    {
      datum:'2026-11-21',datumText:'21. November 2026',kategorie:'Verein',
      titel:'Lohne hat einen neuen Präsidenten',
      text:'Michael Lehmann gewinnt die Wahl bei TuS Blau-Weiß Lohne und löst Leon Anspach ab. Er setzt sich gegen Kristian Henke, Anna Bier, Yurij Freund und Ledion Friede durch. In einer persönlichen Nachricht dankt er Elias für seine Geduld. Investitionen in den Verein sind derzeit nicht geplant.',
      link:'karriere.html#chronik'
    },
    {
      datum:'2026-11-15',datumText:'15. November 2026',kategorie:'Spiel',
      titel:'2:0 gegen Heeslingen: vier Punkte Vorsprung',
      text:'Leonard Bredol trifft in der 35. Minute nach Vorlage von Jakob Völkerding, Völkerding selbst in der 65. nach Vorlage von Kai Westerhoff. Rehden spielt 0:0 in Bersenbrück. Lohne führt mit 38 Punkten vor Rehden (34) und Hildesheim (33). Am 22. November geht es nach Braunschweig zur Eintracht II.',
      link:'spielberichte.html#presse-2026-11-15'
    },
    {
      datum:'2026-11-15',datumText:'15. November 2026',kategorie:'Elias’ Notizen',
      titel:'Das Foto',
      text:'Zum Fan-Tag kommen meine Eltern aus Rotterdam. Nele bringt ihre Kamera mit. Erst am Abend sehe ich, wohin die beiden während des Spiels geschaut haben.',
      link:'notizen.html#notiz-2026-11-15'
    },
    {
      datum:'2026-11-08',datumText:'8. November 2026',kategorie:'Spiel',
      titel:'2:0 gegen Drochtersen II: Völkerding doppelt',
      text:'Jakob Völkerding trifft in der 10. Minute nach Vorlage von Kai Westerhoff und in der Nachspielzeit, er hat jetzt 18 Ligatore. Lohne bleibt mit 35 Punkten Erster vor Rehden (33). Am 15. November kommt Heeslingen.',
      link:'spielberichte.html#presse-2026-11-08'
    },
    {
      datum:'2026-11-01',datumText:'1. November 2026',kategorie:'Spiel',
      titel:'1:0 in Hemmingen: wieder Tabellenführer',
      text:'Jakob Völkerding verwandelt in der 71. Minute einen Elfmeter. Weil Rehden 1:4 in Hildesheim verliert, steht Lohne mit 32 Punkten aus 13 Spielen auf Platz eins. Malte Wengerowski verletzt sich. Am 8. November kommt Drochtersen/Assel II.',
      link:'spielberichte.html#presse-2026-11-01'
    },
    {
      datum:'2026-10-28',datumText:'28. Oktober 2026',kategorie:'Pokal',
      titel:'3:4 in Oldenburg: Lohne ist raus',
      text:'Zweimal geht Lohne beim VfL Oldenburg in Führung, am Ende gewinnt der Gastgeber. Jakob Völkerding trifft doppelt, Kai Westerhoff einmal. Für Elias ist es die erste Niederlage als Trainer, nach zehn Pflichtspielen ohne. Am 1. November geht es in der Liga nach Hemmingen.',
      link:'spielberichte.html#presse-2026-10-28'
    },
    {
      datum:'2026-10-25',datumText:'25. Oktober 2026',kategorie:'Spiel',
      titel:'2:0 gegen Germania Egestorf',
      text:'Kai Westerhoff trifft in der 44. Minute, Jakob Völkerding verwandelt in der 58. Minute einen Elfmeter. Lohne gewinnt auch das sechste Heimspiel der Ligasaison und ist mit 29 Punkten Zweiter, einen Punkt hinter Rehden. Am 28. Oktober folgt der Pokal beim VfL Oldenburg.',
      link:'spielberichte.html#presse-2026-10-25'
    },
    {
      datum:'2026-10-18',datumText:'18. Oktober 2026',kategorie:'Spiel',
      titel:'1:1 beim LSK Hansa',
      text:'Jakob Völkerding bringt Lohne in der 3. Minute in Führung, Malte Meyer gleicht in der 52. Minute aus. Mit 26 Punkten aus elf Spielen ist Lohne Zweiter hinter Rehden. Am 25. Oktober kommt Germania Egestorf.',
      link:'spielberichte.html#presse-2026-10-18'
    },
    {
      datum:'2026-10-04',datumText:'4. Oktober 2026',kategorie:'Spiel',
      titel:'2:1 gegen Verden: Lohne ist Tabellenführer',
      text:'Leonard Bredol trifft in der 9. Minute per Kopf, Jakob Völkerding legt kurz vor der Pause nach. Verden verkürzt in der 81. Minute. Es ist der fünfte Ligasieg in Folge, mit 25 Punkten aus zehn Spielen steht Lohne auf Platz eins. Am 18. Oktober geht es zum LSK Hansa.',
      link:'spielberichte.html#presse-2026-10-04'
    },
    {
      datum:'2026-10-04',datumText:'4. Oktober 2026',kategorie:'Elias’ Notizen',
      titel:'Die blaue Tasse',
      text:'Zweimal Deutsch mit Nele, zweimal abspülen. Und wie mir eine neue Kaffeemühle beim Lernen für die B-Lizenz geholfen hat.',
      link:'notizen.html#notiz-2026-10-04'
    },
    {
      datum:'2026-09-27',datumText:'27. September 2026',kategorie:'Spiel',
      titel:'2:0 in Wilhelmshaven: Völkerding trifft doppelt',
      text:'Lohne gewinnt beim Tabellendritten. Jakob Völkerding trifft in der 8. und 70. Minute, Kai Westerhoff und Julian Klich legen auf. Mit 22 Punkten aus neun Spielen bleibt Lohne Zweiter. Am 4. Oktober kommt Verden.',
      link:'spielberichte.html#presse-2026-09-27'
    },
    {
      datum:'2026-09-23',datumText:'23. September 2026',kategorie:'Pokal',
      titel:'Elfmeterkrimi in Verden: Lohne ist eine Runde weiter',
      text:'Nach 90 Minuten steht es 0:0, das Elfmeterschießen gewinnt Lohne. Jakob Sieve steht zum ersten Mal in dieser Saison in einem Pflichtspiel im Tor und wird Spieler des Spiels. Am 27. September geht es in der Liga nach Wilhelmshaven.',
      link:'spielberichte.html#presse-2026-09-23'
    },
    {
      datum:'2026-09-20',datumText:'20. September 2026',kategorie:'Spiel',
      titel:'4:1 gegen Spelle-Venhaus: der dritte Ligasieg in Folge',
      text:'Lohne liegt nach sechs Minuten zurück. Jakob Völkerding gleicht aus und trifft nach der Pause zum 2:1, Julian Klich und Leonard Bredol legen nach. Mit 19 Punkten aus acht Spielen ist Lohne Zweiter, drei Punkte hinter Rehden. Am 23. September folgt der Pokal in Verden.',
      link:'spielberichte.html#presse-2026-09-20'
    },
    {
      datum:'2026-09-13',datumText:'13. September 2026',kategorie:'Spiel',
      titel:'5:2 in Hildesheim: vier Tore nach der Pause',
      text:'Zur Halbzeit liegt Lohne 1:2 zurück. Dann treffen Kai Westerhoff, zweimal Leonard Bredol und zum zweiten Mal an diesem Tag Jakob Völkerding. Für Hildesheim ist es die erste Niederlage der Ligasaison. Lohne bleibt Zweiter, am 20. September kommt Spelle-Venhaus.',
      link:'spielberichte.html#presse-2026-09-13'
    },
    {
      datum:'2026-09-01',datumText:'1. September 2026',kategorie:'Trainer',
      titel:'Elias darf die B-Lizenz machen',
      text:'Der Vorstand von TuS Blau-Weiß Lohne genehmigt seinem Trainer den Lehrgang für die nationale B-Lizenz. Elias ist mit der nationalen C-Lizenz nach Lohne gekommen.',
      link:'karriere.html#lizenzen'
    },
    {
      datum:'2026-08-30',datumText:'30. August 2026',kategorie:'Spiel',
      titel:'5:2 gegen Meppen II: erster Ligasieg im ersten Heimspiel',
      text:'Jakob Völkerding trifft in der 10. und 28. Minute und wird Spieler des Spiels. Auch Leonard Bredol und die eingewechselten Julian Klich und Nico Thoben treffen. Drei der fünf Tore schießen mit Völkerding und Klich zwei 18-Jährige. Lohne ist nach sechs Spielen Zweiter, drei Punkte hinter Rehden. Am 13. September geht es nach Hildesheim.',
      link:'spielberichte.html#presse-2026-08-30'
    },
    {
      datum:'2026-08-23',datumText:'23. August 2026',kategorie:'Spiel',
      titel:'0:0 in Bersenbrück: ein Punkt beim Tabellennachbarn',
      text:'Im ersten Ligaspiel mit Elias hat Bersenbrück mehr vom Ball und trifft viermal Pfosten oder Latte. Zur Pause kommen Kai Westerhoff und Jonas Eilers, danach hat Lohne die besseren Chancen. Beide Mannschaften haben nun zehn Punkte aus fünf Spielen, Lohne steht auf Platz 4.',
      link:'spielberichte.html#presse-2026-08-23'
    },
    {
      datum:'2026-08-15',datumText:'15. August 2026',kategorie:'Spiel',
      titel:'3:0 in Lehndorf: Elias gewinnt sein erstes Spiel',
      text:'Kai Westerhoff trifft in der 30. und 43. Minute, Jakob Völkerding legt in der 67. nach. Lohne steht in der nächsten Runde des Niedersachsenpokals. Am 23. August geht es in der Liga nach Bersenbrück.',
      link:'spielberichte.html#presse-2026-08-15'
    },
    {
      datum:'2026-08-15',datumText:'15. August 2026',kategorie:'Verein',
      titel:'Elias unterschreibt bei TuS Blau-Weiß Lohne',
      text:'Sein erster Vertrag als Cheftrainer läuft bis zum 30. Juni 2027 und bringt ihm 650 € pro Woche. Lohne steht nach vier Spielen auf Platz 4 der Niedersachsenliga. Das erste Spiel mit Elias ist die Pokalpartie beim Lehndorfer TSV.',
      link:'saison.html?saison=2026-27'
    },
    {
      datum:'2026-06',datumText:'Sommer 2026',kategorie:'Trainer',
      titel:'Elias van der Meer sucht seinen ersten Verein',
      text:'Der 24-Jährige aus Rotterdam hat bei Sparta Jugendgruppen trainiert und seine erste nationale Lizenz erworben. Jetzt sucht er einen Posten als Cheftrainer, auch im Amateurfußball.',
      link:'trainer.html'
    }
  ]
};
