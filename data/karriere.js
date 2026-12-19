/* Alles, was sich im Lauf der Karriere ändert. Aufbau der Einträge: README.md */
window.FM_KARRIERE={
  stand:'Sommer 2026',
  trainer:'Elias van der Meer',

  /* Trainerprofil, abgelesen im Spiel. Bei neuen Werten "stand" mitziehen. */
  profil:{
    stand:'Trainereditor vor dem Spielstart',
    angaben:{Geburtsdatum:'04.05.2002',Trainerlizenz:'Nationale C-Lizenz',Nationen:'Niederlande und Brasilien',Geburtsort:'Rotterdam',Lieblingsverein:'Sparta Rotterdam',Ansehen:'Unbekannt',Sprachen:'Niederländisch, Portugiesisch und Englisch'},
    attribute:{
      Coaching:{Offensive:'Ungeeignet',Defensive:'Ungeeignet',Fitness:'Ungeeignet','Torhüter':'Ungeeignet',Taktik:'Ungeeignet',Techniken:'Ungeeignet',Ballbesitz:'Ungeeignet',Standardsituationen:'Ungeeignet',Nachwuchsarbeit:'Mäßig'},
      Mental:{'Anpassungsfähigkeit':'Mäßig','Autorität':'Ungeeignet',Zielstrebigkeit:'Ungeeignet','Führungsqualitäten':'Mäßig','Motivationsfähigkeit':'Mäßig'}
    },
    tendenzen:['Spielt offensiven Fußball','Entwickelt Nachwuchsspieler','Holt das Optimum aus Standardsituationen heraus','Geborener Führungsspieler','Allseits bekannter Erfolgstyp']
  },

  /* Eine Zeile je Verein. Ohne "bis" läuft die Station, dann gelten ihre Farben auf der ganzen Seite. */
  stationen:[
    /* Land, Liga, Zeitraum und Bilanz liefert der Monitor. Blau und Weiß nach dem Vereinsnamen, die Töne sind für diese Seite gewählt. */
    {verein:'TuS Blau-Weiß Lohne',vertrag:{ende:'2027-06-30',woche:650,waehrung:'EUR'},
     farben:{haupt:'#1f55a5',dunkel:'#174485',tief:'#0c2650',hell:'#4a86d0',licht:'#b5d0f0'}}
  ],

  /* Die fünf Vertragsangebote aus dem Spielstand vom 11. August 2026, in der Reihenfolge ihres Vertragsbeginns. */
  bewerbungen:[
    {datum:'August 2026',verein:'Lüneburger SK Hansa',land:'Deutschland',liga:'Niedersachsenliga',ergebnis:'Angebot, nicht angenommen'},
    {datum:'August 2026',verein:'TuS Blau-Weiß Lohne',land:'Deutschland',liga:'Niedersachsenliga',ergebnis:'Angebot, angenommen'},
    {datum:'August 2026',verein:'Club Deportes Copiapó',land:'Chile',liga:'First Division B',ergebnis:'Angebot, nicht angenommen'},
    {datum:'August 2026',verein:'Sant\'Elena Quartu',land:'Italien',liga:'Promozione Sardegna Grp. A',ergebnis:'Angebot, nicht angenommen'},
    {datum:'August 2026',verein:'Crosshaven',land:'Irland',liga:'Munster Senior League First Division',ergebnis:'Angebot, nicht angenommen'}
  ],

  titel:[],

  lizenzen:[
    {name:'Nationale C-Lizenz',erworben:'vor dem Spielstart'}
  ],

  traeume:[
    {text:'Mit seiner eigenen Spielidee die Champions League gewinnen.',status:'offen'},
    {text:'Ein Talent entdecken und auf dem Weg zum Weltfußballer begleiten.',status:'offen'},
    {text:'In mehreren europäischen Ländern Meister werden.',status:'offen'}
  ],

  /* Neue Einträge kommen dazu, ältere bleiben stehen. "datum" sortiert, "datumText" wird gezeigt. */
  chronik:[
    {
      datum:'2026-08-30',datumText:'30. August 2026',kategorie:'Spiel',
      titel:'5:2 gegen Meppen II: erster Ligasieg im ersten Heimspiel',
      text:'Jakob Völkerding trifft in der 10. und 28. Minute und wird Spieler des Spiels. Auch Leonard Bredol und die eingewechselten Julian Klich und Nico Thoben treffen. Drei der fünf Tore schießen mit Völkerding und Klich zwei 18-Jährige. Lohne ist nach sechs Spielen Zweiter, drei Punkte hinter Rehden. Am 13. September geht es nach Hildesheim.',
      link:'karriere.html#saison'
    },
    {
      datum:'2026-08-23',datumText:'23. August 2026',kategorie:'Spiel',
      titel:'0:0 in Bersenbrück: ein Punkt beim Tabellennachbarn',
      text:'Im ersten Ligaspiel mit Elias hat Bersenbrück mehr vom Ball und trifft viermal Pfosten oder Latte. Zur Pause kommen Kai Westerhoff und Jonas Eilers, danach hat Lohne die besseren Chancen. Beide Mannschaften haben nun zehn Punkte aus fünf Spielen, Lohne steht auf Platz 4.',
      link:'karriere.html#saison'
    },
    {
      datum:'2026-08-15',datumText:'15. August 2026',kategorie:'Spiel',
      titel:'3:0 in Lehndorf: Elias gewinnt sein erstes Spiel',
      text:'Kai Westerhoff trifft in der 30. und 43. Minute, Jakob Völkerding legt in der 67. nach. Lohne steht in der nächsten Runde des Niedersachsenpokals. Am 23. August geht es in der Liga nach Bersenbrück.',
      link:'karriere.html#saison'
    },
    {
      datum:'2026-08-15',datumText:'15. August 2026',kategorie:'Verein',
      titel:'Elias unterschreibt bei TuS Blau-Weiß Lohne',
      text:'Sein erster Vertrag als Cheftrainer läuft bis zum 30. Juni 2027 und bringt ihm 650 € pro Woche. Lohne steht nach vier Spielen auf Platz 4 der Niedersachsenliga. Das erste Spiel mit Elias ist die Pokalpartie beim Lehndorfer TSV.',
      link:'karriere.html#saison'
    },
    {
      datum:'2026-06',datumText:'Sommer 2026',kategorie:'Trainer',
      titel:'Elias van der Meer sucht seinen ersten Verein',
      text:'Der 24-Jährige aus Rotterdam hat bei Sparta Jugendgruppen trainiert und seine erste nationale Lizenz erworben. Jetzt sucht er einen Posten als Cheftrainer, auch im Amateurfußball.',
      link:'trainer.html'
    }
  ]
};
