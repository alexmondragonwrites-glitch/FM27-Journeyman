/* Orte der Karte auf karriere.html, von Hand gepflegt: [Länge, Breite].
   stationen: Lebens- und Trainerstationen in zeitlicher Folge. verein = Name wie in FM_KARRIERE.stationen, dann kommen Titel von selbst dazu.
   angebote: Name wie in FM_KARRIERE.bewerbungen. gegner: Name wie im Spielstand → Ort. Fehlt ein Gegner hier, fehlt er nur auf der Karte.
   Neues Land: STATIONEN in buehne/karte.py ergänzen und die Karte neu rendern. */
window.FM_ORTE={
  stationen:[
    {ort:'Rotterdam',lage:[4.48,51.92],zeit:'geboren 2002, zurück 2017',text:'Hier kommt Elias am 4. Mai 2002 zur Welt. Die Arbeit seiner Eltern führt die Familie durch viele Länder. Mit 15 kehrt er zurück und spielt in der Jugend von Sparta. Später trainiert er dort Jugendgruppen.',links:[['stadt.html?ort=rotterdam','Rotterdam ansehen'],['trainer.html','Zum Trainerdossier']]},
    {ort:'Lohne',lage:[8.238,52.667],verein:'TuS Blau-Weiß Lohne',zeit:'seit 15. August 2026',text:'Seine erste Mannschaft als Cheftrainer.',links:[['stadt.html?ort=lohne','Lohne ansehen'],['saison.html','Zur Saison']]}
  ],
  angebote:{
    'SSV Ulm 1846':['Ulm',[9.99,48.40]],
    'Lüneburger SK Hansa':['Lüneburg',[10.41,53.25]],
    "Sant'Elena Quartu":['Quartu Sant’Elena',[9.18,39.24]],
    'Crosshaven':['Crosshaven',[-8.29,51.80]],
    'Club Deportes Copiapó':['Copiapó',[-70.33,-27.37]]
  },
  orte:{
    Braunschweig:[10.52,52.265],Bersenbrück:[7.947,52.553],Hildesheim:[9.95,52.152],Verden:[9.235,52.923],Wilhelmshaven:[8.11,53.53],Lüneburg:[10.41,53.25],Oldenburg:[8.214,53.143],
    Hemmingen:[9.725,52.315],Vorsfelde:[10.84,52.44],Meppen:[7.29,52.69],Spelle:[7.47,52.37],Egestorf:[9.50,52.30],Drochtersen:[9.385,53.705],Heeslingen:[9.335,53.32],
    Schönberg:[10.93,53.85],Velbert:[7.045,51.34],Lübeck:[10.687,53.866],Kiel:[10.135,54.323],Hamburg:[9.99,53.55],Hannover:[9.735,52.375],Flensburg:[9.437,54.782],Todesfelde:[10.18,53.90],Norderstedt:[10.01,53.70]
  },
  gegner:{
    'Lehndorfer TSV':'Braunschweig','Braunschweig II':'Braunschweig','Bersenbrück':'Bersenbrück','VfV 06 Hildesheim':'Hildesheim','Verden':'Verden','Wilhelmshaven':'Wilhelmshaven','LSK Hansa':'Lüneburg',
    'VfL Oldenburg':'Oldenburg','VfB Oldenburg':'Oldenburg','Hemmingen':'Hemmingen','Vorsfelde':'Vorsfelde','SV Meppen II':'Meppen','Spelle-Venhaus':'Spelle','Germania Egestorf':'Egestorf',
    'Drochtersen II':'Drochtersen','Heeslingen':'Heeslingen','Schönberg 95':'Schönberg','Velbert 02':'Velbert','Hamburger SV II':'Hamburg','Phönix Lübeck':'Lübeck','Lübeck':'Lübeck','Kiel II':'Kiel','HSC Hannover':'Hannover','Hannover 96 II':'Hannover','Weiche':'Flensburg','Todesfelde':'Todesfelde','Norderstedt':'Norderstedt'
  },
  /* aus karte.json, schreibt buehne/karte.py */
  bild:{"europa":[[2.7777777,0.0,11.8383884],[0.0,4.2766685,16.7309215],[0.0,0.5,63.3556284]],"nordwest":[[2.7777777,0.0,2.9503801],[0.0,4.2766685,-3.5970219],[0.0,0.5,5.5593708]]}
};
