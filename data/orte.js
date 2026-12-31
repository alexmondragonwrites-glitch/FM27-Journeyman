/* Orte der Karte auf karriere.html, von Hand gepflegt: [Länge, Breite].
   stationen: Lebens- und Trainerstationen in zeitlicher Folge. karte = Ausschnitt für die Auswärtsfahrten, kurz = Vereinsname in data/spiele/liste.js. verein = Name wie in FM_KARRIERE.stationen, dann kommen Titel von selbst dazu.
   angebote: Name wie in FM_KARRIERE.bewerbungen. gegner: Name wie im Spielstand → Ort. Fehlt ein Gegner hier, fehlt er nur auf der Karte.
   Neues Land: STATIONEN in buehne/karte.py ergänzen und die Karte neu rendern. */
window.FM_ORTE={
  stationen:[
    {ort:'Rotterdam',lage:[4.48,51.92],zeit:'geboren 2002, zurück 2017',text:'Hier kommt Elias am 4. Mai 2002 zur Welt. Die Arbeit seiner Eltern führt die Familie durch viele Länder. Mit 15 kehrt er zurück und spielt in der Jugend von Sparta. Später trainiert er dort Jugendgruppen.',links:[['stadt.html?ort=rotterdam','Rotterdam ansehen'],['trainer.html','Zum Trainerdossier']]},
    {ort:'Lohne',kurz:'Lohne',karte:'nordwest',lage:[8.238,52.667],verein:'TuS Blau-Weiß Lohne',zeit:'15. August 2026 bis 25. November 2027',text:'Seine erste Mannschaft als Cheftrainer.',links:[['lohne.html','Zum Lohner Archiv'],['stadt.html?ort=lohne','Lohne ansehen']]},
    {ort:'Rostock',kurz:'Hansa Rostock',karte:'deutschland',lage:[12.13,54.09],verein:'FC Hansa Rostock',zeit:'seit 25. November 2027',text:'Mitten in der Saison übernimmt Elias einen Zweitligisten im Abstiegskampf.',links:[['saison.html','Zur Saison'],['stadt.html?ort=rostock','Rostock ansehen']]}
  ],
  angebote:{
    'GKS Tychy':['Tychy',[18.99,50.12]],
    'TSV Hartberg':['Hartberg',[15.97,47.28]],
    'SSV Ulm 1846':['Ulm',[9.99,48.40]],
    'Lüneburger SK Hansa':['Lüneburg',[10.41,53.25]],
    "Sant'Elena Quartu":['Quartu Sant’Elena',[9.18,39.24]],
    'Crosshaven':['Crosshaven',[-8.29,51.80]],
    'Club Deportes Copiapó':['Copiapó',[-70.33,-27.37]]
  },
  orte:{
    Braunschweig:[10.52,52.265],Bersenbrück:[7.947,52.553],Hildesheim:[9.95,52.152],Verden:[9.235,52.923],Wilhelmshaven:[8.11,53.53],Lüneburg:[10.41,53.25],Oldenburg:[8.214,53.143],
    Hemmingen:[9.725,52.315],Vorsfelde:[10.84,52.44],Meppen:[7.29,52.69],Spelle:[7.47,52.37],Egestorf:[9.50,52.30],Drochtersen:[9.385,53.705],Heeslingen:[9.335,53.32],
    Schönberg:[10.93,53.85],Velbert:[7.045,51.34],Lübeck:[10.687,53.866],Kiel:[10.135,54.323],Hamburg:[9.99,53.55],Hannover:[9.735,52.375],Flensburg:[9.437,54.782],Todesfelde:[10.18,53.90],Norderstedt:[10.01,53.70],
    Gelsenkirchen:[7.07,51.555],Kaiserslautern:[7.777,49.435],Darmstadt:[8.672,49.858],Mönchengladbach:[6.386,51.175],Duisburg:[6.779,51.409],Berlin:[13.24,52.515],Bielefeld:[8.517,52.031],Heidenheim:[10.139,48.668],Köln:[6.875,50.934],Osnabrück:[8.071,52.281],Karlsruhe:[8.413,49.02],Magdeburg:[11.671,52.125],Cottbus:[14.346,51.752],Wiesbaden:[8.257,50.071],Dresden:[13.748,51.041]
  },
  gegner:{
    'Lehndorfer TSV':'Braunschweig','Braunschweig II':'Braunschweig','Bersenbrück':'Bersenbrück','VfV 06 Hildesheim':'Hildesheim','Verden':'Verden','Wilhelmshaven':'Wilhelmshaven','LSK Hansa':'Lüneburg',
    'VfL Oldenburg':'Oldenburg','VfB Oldenburg':'Oldenburg','Hemmingen':'Hemmingen','Vorsfelde':'Vorsfelde','SV Meppen II':'Meppen','Spelle-Venhaus':'Spelle','Germania Egestorf':'Egestorf',
    'Drochtersen II':'Drochtersen','Heeslingen':'Heeslingen','Schönberg 95':'Schönberg','Velbert 02':'Velbert','Hamburger SV II':'Hamburg','Phönix Lübeck':'Lübeck','Lübeck':'Lübeck','Kiel II':'Kiel','HSC Hannover':'Hannover','Hannover 96 II':'Hannover','Weiche':'Flensburg','Todesfelde':'Todesfelde','Norderstedt':'Norderstedt',
    'Schalke 04':'Gelsenkirchen','Kaiserslautern':'Kaiserslautern','Darmstadt 98':'Darmstadt','Gladbach':'Mönchengladbach',"Borussia M'gladbach II":'Mönchengladbach','Duisburg':'Duisburg','Hertha BSC':'Berlin','Arminia Bielefeld':'Bielefeld','Heidenheim':'Heidenheim','FC Köln':'Köln',
    'Osnabrück':'Osnabrück','St. Pauli':'Hamburg','Karlsruhe':'Karlsruhe','1. FC Magdeburg':'Magdeburg','Eintracht Braunschweig':'Braunschweig','Energie Cottbus':'Cottbus','Wehen Wiesbaden':'Wiesbaden','Dynamo Dresden':'Dresden'
  },
  /* aus karte.json, schreibt buehne/karte.py */
  bild:{"europa":[[2.7777777,0.0,11.8383884],[0.0,4.2766685,16.7309215],[0.0,0.5,63.3556284]],"deutschland":[[2.7777777,0.0,4.0859256],[0.0,4.2766685,5.4161915],[0.0,0.5,19.8930479]],"nordwest":[[2.7777777,0.0,2.9503801],[0.0,4.2766685,-3.5970219],[0.0,0.5,5.5593708]]}
};
