/* Spieler-Dossier (dossier.html). Daten: data/spieler/<name>.js, Texte: data/spieler/texte.js */
(()=>{
  const TEXTE=window.FM_SPIELER_TEXTE||{},D=window.FM_SPIELER,T=TEXTE[D?.kurzname],$=(s,e=document)=>e.querySelector(s);
  const ort=$('#dossier');
  const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const bild=(k,name,mehr='')=>`<img src="assets/bilder/spieler/${k}.webp" alt="${esc(name)} von hinten im Trikot" ${mehr}>`;

  /* Ohne Namen in der Adresse: die ganze Mannschaft */
  const REIHEN=['Tor','Abwehr','Mittelfeld','Angriff','Abgänge'];
  if(!D||!T){
    document.title='Mannschaft | Elias van der Meer';
    document.body.classList.add('do-alle');
    const karte=([k,t],i)=>`<li><a href="dossier.html?name=${k}">${bild(k,`${t.vorname} ${t.nachname}`,i>5?'loading="lazy"':'')}<span><small>${esc(t.vorname)}</small><b>${esc(t.nachname)}</b><em>${esc(t.rolle)}</em></span></a></li>`;
    let nr=0;
    ort.innerHTML=`<header class="mannschaft-kopf"><h1>Die Mannschaft</h1><p>Der Kader von heute und alle, die unter Elias dabei waren.</p></header>
    ${REIHEN.map(r=>`<section class="mannschaft"><h2>${r}</h2><ul>${Object.entries(TEXTE).filter(([,t])=>t.reihe===r).map(e=>karte(e,nr++)).join('')}</ul></section>`).join('')}
    <p class="section-wrap do-hinweis">Die Figuren sind gestaltet: Gesicht, Haare und Trikot beschreibt der Spielstand nicht.</p>`;
    return;
  }

  const MONATE=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  const tag=d=>{const [j,m,t]=d.split('-');return `${+t}. ${MONATE[m-1]} ${j}`;};
  const komma=(z,n)=>z.toFixed(n).replace('.',',');
  const menge=(n,eins,viele)=>`${n} ${n===1?eins:viele}`;
  /* Wertung in Worten. Die Stufen stehen auch unter der Liste. */
  const STUFEN=[[15,'herausragend'],[13,'stark'],[11,'gut'],[9,'ordentlich'],[6,'mäßig'],[0,'schwach']];
  const wort=w=>STUFEN.find(s=>w>=s[0])[1];
  /* Neigungen sagen, wie oft ein Torwart etwas tut, und sind keine Güte */
  const NEIGUNG=/Neigung|Exzentrik|Exzentrizität/,neigt=w=>w>=13?'oft':w>=8?'manchmal':'selten';
  document.title=`${D.name} | Dossier`;

  const tw=D.position[0]==='GK',weg=T.reihe==='Abgänge',feld=tw?'Torhüter':'Feldspieler';
  /* Eine Saison auf einmal, die jüngste zuerst. Frühere über ?saison=2026 */
  const jahre=Object.keys(D.saisons).sort().reverse(),wunsch=new URLSearchParams(location.search).get('saison');
  const jahr=jahre.includes(wunsch)?wunsch:jahre[0],saisonName=j=>`${j}/${String(+j+1).slice(2)}`;
  const liga=D.saisons[jahr]?.league,pokal=D.saisons[jahr]?.cup;
  const summe=f=>(liga?.[f]||0)+(pokal?.[f]||0);
  const pflicht=D.spiele.filter(s=>s.art!=='test'&&String(s.jahr)===jahr&&s.datum>=D.attribute_seit&&s.datum<=D.stand),dabei=pflicht.filter(s=>s.werte);
  const vorElias=jahr==='2026'&&D.attribute_seit<='2026-08-15';
  const stand=s=>`${s.ergebnis[0]}:${s.ergebnis[1]}`;
  const wo=s=>`${s.heim?'gegen':'bei'} ${esc(s.gegner)}`;
  const zu=s=>`spiel.html?tag=${s.datum}`;
  const treffer=dabei.flatMap(s=>s.tore.map(t=>({...t,s,was:'tor'})));
  const auflagen=dabei.flatMap(s=>s.vorlagen.map(t=>({...t,s,was:'vorlage'})));
  const kassiert=dabei.flatMap(s=>(s.gegentore||[]).map(t=>({...t,s,was:'gegentor'})));
  const zuNull=dabei.filter(s=>s.gegentore&&!s.gegentore.length&&!s.ergebnis[1]);
  const punkte=tw?kassiert:[...treffer,...auflagen];

  /* Uhr: 90 Minuten als Ring. Volle Bälle sind Tore, Ringe sind Vorlagen, beim Torwart die Gegentore */
  const M=250,R=170,uhrzeit=u=>Math.min(90,parseInt(u,10));
  const punkt=(min,r)=>{const w=min/90*2*Math.PI-Math.PI/2;return [M+Math.cos(w)*r,M+Math.sin(w)*r];};
  const belegt=[];
  const baelle=punkte.map(t=>({...t,min:uhrzeit(t.uhr)})).sort((a,b)=>a.min-b.min).map(t=>{
    let r=R;
    while(belegt.some(([x,y])=>{const p=punkt(t.min,r);return Math.hypot(p[0]-x,p[1]-y)<21;}))r+=11;
    const p=punkt(t.min,r);belegt.push(p);
    return {...t,x:p[0],y:p[1]};
  });
  const strich=(min,a,b,k)=>{const p=punkt(min,a),q=punkt(min,b);return `<path class="${k}" d="M${p.map(z=>z.toFixed(1)).join(' ')}L${q.map(z=>z.toFixed(1)).join(' ')}"/>`;};
  const zusatz=t=>t.was==='vorlage'?`Vorlage für ${t.fuer}`:t.was==='gegentor'?'Gegentor':t.elfmeter?'Elfmeter':t.vorlage?`Tor, Vorlage ${t.vorlage}`:'Tor ohne Vorlage';
  const uhr=()=>`<svg viewBox="0 0 500 500" class="uhr-bild" role="group" aria-label="${tw?'Gegentore':'Tore und Vorlagen'} nach Spielminute">
    <defs><radialGradient id="ball" cx=".35" cy=".28" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#d4e4fb"/><stop offset="1" stop-color="#5d8fd8"/></radialGradient></defs>
    <circle class="ring" cx="${M}" cy="${M}" r="${R-22}"/>
    ${Array.from({length:18},(_,i)=>strich(i*5,R-22,R-(i%3?28:34),i%9?'strich':'strich halb')).join('')}
    ${[0,15,30,45,60,75].map(m=>{const p=punkt(m,R-50);return `<text x="${p[0]}" y="${p[1]+5}">${m||90}</text>`;}).join('')}
    ${baelle.map((t,i)=>`<a href="${zu(t.s)}" data-tor="${i}" aria-label="${esc(`${t.uhr} Minute ${t.s.heim?'gegen':'bei'} ${t.s.gegner}, ${zusatz(t)}`)}"><circle class="flaeche" cx="${t.x}" cy="${t.y}" r="14"/><circle class="ball ${t.was}" cx="${t.x}" cy="${t.y}" r="${t.was==='tor'?8.5:7}"/></a>`).join('')}
  </svg>`;

  const zaehle=(l,f)=>Object.entries(l.reduce((o,t)=>(t[f]&&(o[t[f]]=(o[t[f]]||0)+1),o),{})).sort((a,b)=>b[1]-a[1]);
  const rangliste=(titel,l)=>l.length?`<h3>${titel}</h3><ol class="zuspieler">${l.map(([n,z])=>`<li><span>${esc(n)}</span><i style="--b:${z/l[0][1]*100}%"></i><b>${z}</b></li>`).join('')}</ol>`:'';
  const paesse=dabei.reduce((n,s)=>n+(s.werte.paesse||0),0),an=dabei.reduce((n,s)=>n+(s.werte.paesse_an||0),0);
  const werte=()=>[
    ['Ligaspiele',liga.spiele],['davon von Beginn an',liga.startelf],
    ...(tw?[['Pflichtspiele zu null unter Elias',zuNull.length],['Gegentore unter Elias',kassiert.length]]:[]),
    ...(liga.schuesse>=10?[['Schüsse in der Liga',liga.schuesse],liga.tore>=10?['davon im Tor',`${Math.round(liga.tore/liga.schuesse*100)} %`]:['davon aufs Tor',liga.aufs_tor],['erwartete Tore (xG)',komma(liga.xg,1)]]:[]),
    ...(paesse>=20?[['Pässe kamen an',`${Math.round(an/paesse*100)} %`]]:[]),
    ...(liga.spieler_des_spiels?[['Spieler des Spiels',`${liga.spieler_des_spiels}-mal`]]:[])
  ];
  const leistung=()=>{
    const tore=summe('tore'),vorlagen=summe('vorlagen'),teile=[tore&&menge(tore,'Tor','Tore'),vorlagen&&menge(vorlagen,'Vorlage','Vorlagen')].filter(Boolean);
    const titel=tw?(kassiert.length?`${zuNull.length} von ${menge(dabei.length,'Spiel','Spielen')} zu null`:'Noch kein Gegentor'):teile.join(' und ')||menge(summe('spiele'),'Pflichtspiel','Pflichtspiele');
    const gezeigt=[treffer.length&&menge(treffer.length,'Tor','Tore'),auflagen.length&&menge(auflagen.length,'Vorlage','Vorlagen')].filter(Boolean).join(' und ');
    const erklaert=tw?(kassiert.length?`Die Uhr zeigt die Gegentore in ihrer Spielminute, solange er im Tor stand. Jeder Punkt führt zum Spiel in 3D.`:`Die Uhr würde Gegentore in ihrer Spielminute zeigen. In ${menge(dabei.length,'Pflichtspiel','Pflichtspielen')} blieb sie leer.`)
      :gezeigt?`Pflichtspiele der Saison ${saisonName(jahr)}. Die Uhr zeigt ${gezeigt} unter Elias in der Spielminute${treffer.length&&auflagen.length?', volle Bälle sind Tore und Ringe Vorlagen':''}. Jeder ${treffer.length?'Ball':'Ring'} führt zum Spiel in 3D.`:`Liga und Pokal der Saison ${saisonName(jahr)}.`;
    const allein=treffer.filter(t=>!t.vorlage&&!t.elfmeter).length,elf=treffer.filter(t=>t.elfmeter).length;
    const rest=treffer.length>4?[elf&&menge(elf,'Elfmeter','Elfmeter'),allein&&`${menge(allein,'Tor','Tore')} ohne Vorlage`].filter(Boolean).join(' und '):'';
    const mitUhr=tw||punkte.length;
    return `<section class="do-nacht"><div class="section-wrap do-tore${mitUhr?'':' ohne-uhr'}">
    ${mitUhr?`<div class="uhr">${uhr()}<p class="uhr-mitte" aria-live="polite"></p></div>`:''}
    <div><h2>${titel}</h2><p>${erklaert}</p>
      <dl class="do-werte">${werte().map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
      ${tw?'':rangliste('Wer ihm aufgelegt hat',zaehle(treffer,'vorlage'))+rangliste('Für wen er aufgelegt hat',zaehle(auflagen,'fuer'))}
      ${rest?`<p class="klein">Dazu ${rest}.</p>`:''}
    </div></div></section>`;
  };

  /* Saisonband: jede Pflichtpartie mit Note, Toren und Vorlagen */
  const hoch=n=>Math.max(11,(n-5.5)/4.3*100);
  const zeichen=s=>tw?(zuNull.includes(s)?'<b class="null">0</b>':''):'<b></b>'.repeat(s.werte.tore)+'<b class="auf"></b>'.repeat(s.werte.vorlagen);
  const partie=(s,i)=>{
    const w=s.werte,monat=MONATE[s.datum.slice(5,7)-1].slice(0,3),neu=!i||pflicht[i-1].datum.slice(0,7)!==s.datum.slice(0,7);
    const titel=`${tag(s.datum)}, ${stand(s)} ${s.heim?'gegen':'bei'} ${s.gegner}: ${w?[`Note ${komma(w.note,1)}`,w.tore&&menge(w.tore,'Tor','Tore'),w.vorlagen&&menge(w.vorlagen,'Vorlage','Vorlagen'),w.rein!=null&&`eingewechselt in der ${w.rein}. Minute`].filter(Boolean).join(', '):'nicht im Einsatz'}`;
    return `<a href="${zu(s)}" class="partie${w?'':' fehlt'}${s.art==='pokal'?' pokal':''}" aria-label="${esc(titel)}" title="${esc(titel)}"><span class="saeule"${w?` style="--h:${hoch(w.note).toFixed(1)}%"`:''}>${w?`<i>${zeichen(s)}</i><em>${komma(w.note,1)}</em>`:''}</span><small>${neu?monat:''}</small></a>`;
  };
  const saison=()=>`<section class="section-wrap do-saison"><h2>Seine Saison, Spiel für Spiel</h2>
    ${jahre.length>1?`<nav class="saisons" aria-label="Saison wählen">${jahre.map(j=>`<a href="?name=${D.kurzname}&saison=${j}"${j===jahr?' aria-current="page"':''}>${saisonName(j)}</a>`).join('')}</nav>`:''}
    <p>Die Säule zeigt die Note. Sie beginnt bei 5,5, damit die Unterschiede sichtbar werden. ${tw?'Eine 0 darüber heißt: kein Gegentor.':dabei.some(s=>s.werte.tore||s.werte.vorlagen)?'Darüber stehen volle Bälle für Tore und Ringe für Vorlagen.':''}${liga?.note?` Ligaschnitt: ${komma(liga.note,2)}.`:''}</p>
    <div class="band-rolle" tabindex="0" role="group" aria-label="Alle Pflichtspiele unter Elias"><div class="band${dabei.some(zeichen)?'':' flach'}"${pflicht.length<18?` style="min-width:0;max-width:${pflicht.length*64}px"`:''}>${pflicht.map(partie).join('')}</div></div>
    <p class="klein">${[pflicht.some(s=>s.art==='pokal')&&'Hell: Niedersachsenpokal.',dabei.length<pflicht.length&&'Gestrichelt: Spiele ohne ihn.',vorElias&&'Die ersten vier Ligaspiele lagen vor Elias und haben hier keine Säule.'].filter(Boolean).join(' ')}</p>
  </section>`;

  const alle=D.gruppen.flatMap(g=>g.werte),wert=n=>alle.find(a=>a.name===n);
  const damals=weg?'im damaligen Kader':'im Kader';
  const rang=a=>a.rang===1?`Kein ${feld} ${damals} hat mehr`:!tw&&a.rang<=3?`Platz ${a.rang} unter den Feldspielern`:`Schnitt der ${feld}: ${komma(a.schnitt,1)}`;
  const zeile=a=>{const n=NEIGUNG.test(a.name);return `<li class="s${n?3:STUFEN.findIndex(s=>a.wert>=s[0])}"><span>${esc(a.name)}${a.neu?`<small class="neu${a.neu<0?' ab':''}">${a.neu>0?'+':'−'}${Math.abs(a.neu)}</small>`:''}</span><em>${n?neigt(a.wert):wort(a.wert)}</em><b>${a.wert}</b><i style="--w:${a.wert*5}%;--m:${a.schnitt*5}%"></i></li>`;};
  const gruppen=tw?[...D.gruppen].sort((a,b)=>(b.titel==='Torwart')-(a.titel==='Torwart')):D.gruppen;
  const akte=[['Position',T.rolle],['Geboren',`${tag(D.geboren)} (${D.alter})`],['Größe',`${komma(D.groesse/100,2)} m`],['Starker Fuß',D.fuss],
    ...(T.akte||[['Im Verein seit',D.seit?tag(D.seit):'2027, aus der Jugend'],['Vertrag',D.vertrag?`bis ${tag(D.vertrag)}`:'Amateurvertrag']]),
    ...(D.ausbildung?.length?[['Ausgebildet beim',D.ausbildung.filter(v=>!/ I+$/.test(v)).join(', ')]]:[])];
  const namen=Object.keys(TEXTE),hier=namen.indexOf(D.kurzname),nachbar=n=>{const k=namen[(hier+n+namen.length)%namen.length];return [k,`${TEXTE[k].vorname} ${TEXTE[k].nachname}`];};
  const [vk,vn]=nachbar(-1),[nk,nn]=nachbar(1);

  ort.innerHTML=`
  <section class="do-buehne">
    <div class="do-grund" aria-hidden="true"></div>
    <h1><span class="vor">${esc(T.vorname)}</span> <span class="nach" style="--n:${Math.max(7,T.nachname.length)}">${esc(T.nachname)}</span></h1>
    ${bild(D.kurzname,D.name,'class="do-figur"')}
    <div class="do-vorn">
      ${T.zeile?`<p class="do-zeile">${esc(T.zeile)}</p>`:''}
      <p class="do-zahl"><strong>${T.zahl[0]}</strong><span>${esc(T.zahl[1])}</span></p>
    </div>
  </section>
  <dl class="do-akte">${akte.map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
  ${T.text.length?`<section class="section-wrap do-geschichte"><h2>${esc(T.kopf)}</h2><div>${T.text.map(p=>`<p>${esc(p)}</p>`).join('')}</div></section>`:''}
  ${liga&&dabei.length?leistung()+saison():''}

  <section class="do-attribute"><div class="section-wrap">
    <h2>${weg?'Was er konnte':'Was er kann'}</h2>
    <ul class="staerken">${T.staerken.map(n=>{const a=wert(n);return `<li><strong>${a.wert}</strong><div><b>${esc(n)}</b><span>${wort(a.wert)}</span><small>${rang(a)}</small></div></li>`;}).join('')}</ul>
    <div class="gruppen${tw?' vier':''}">${gruppen.map(g=>`<section><h3>${g.titel}</h3>${T.worte[g.titel]?`<p>${esc(T.worte[g.titel])}</p>`:''}
      <ul>${[...g.werte].sort((a,b)=>b.wert-a.wert).map(zeile).join('')}</ul></section>`).join('')}</div>
    <p class="klein">Skala von 1 bis 20: ab 15 herausragend, ab 13 stark, ab 11 gut, ab 9 ordentlich, ab 6 mäßig, darunter schwach.${tw?' Neigungen zeigen, wie oft er etwas tut.':''} Der Strich im Balken ist der Schnitt der ${D.vergleich} ${feld} ${damals}.${alle.some(a=>a.neu)?` Plus und Minus zeigen die Veränderung seit ${MONATE[D.attribute_seit.slice(5,7)-1]} ${D.attribute_seit.slice(0,4)}.`:''} Stand ${tag(D.stand)}.</p>
  </div></section>

  ${T.zitat?`<section class="do-zitat"><blockquote>${T.zitat.text.map(z=>`<p>${esc(z)}</p>`).join('')}<footer><a href="${T.zitat.link}">${esc(T.zitat.quelle)}</a></footer></blockquote></section>`:''}

  ${T.momente?.length?`<section class="section-wrap do-momente"><h2>Momente</h2>
    <ol>${T.momente.map(([d,k,x,l,anders])=>`<li><a href="${l}"><time datetime="${d}">${anders||tag(d)}</time><h3>${esc(k)}</h3><p>${esc(x)}</p></a></li>`).join('')}</ol>
  </section>`:''}
  <p class="section-wrap do-hinweis">Einsätze, Noten, Attribute und Vertrag stammen aus dem Spielstand. Die Figur ist gestaltet: Gesicht, Haare und Trikot beschreibt der Spielstand nicht.</p>
  <nav class="do-weiter" aria-label="Weitere Dossiers"><a href="?name=${vk}"><small>Vorheriger</small><b>${esc(vn)}</b></a><a href="dossier.html"><small>Alle</small><b>Die Mannschaft</b></a><a href="?name=${nk}"><small>Nächster</small><b>${esc(nn)}</b></a></nav>`;

  /* Mitte der Tor-Uhr folgt Maus und Tastatur */
  const mitte=$('.uhr-mitte'),zeigen=i=>{
    ort.querySelectorAll('[data-tor]').forEach(a=>a.classList.toggle('an',+a.dataset.tor===i));
    const t=baelle[i];
    if(!mitte)return;
    mitte.innerHTML=t?`<strong>${esc(t.uhr)}</strong><span>${stand(t.s)} ${wo(t.s)}</span><small>${esc(zusatz(t))}</small>`
      :tw?`<strong>${kassiert.length}</strong><span>${kassiert.length===1?'Gegentor':'Gegentore'} unter Elias</span>`
      :treffer.length?`<strong>${treffer.length}</strong><span>${treffer.length===1?'Tor':'Tore'} unter Elias</span>`:`<strong>${auflagen.length}</strong><span>${auflagen.length===1?'Vorlage':'Vorlagen'} unter Elias</span>`;
  };
  zeigen(-1);
  ort.querySelectorAll('[data-tor]').forEach(a=>{
    const i=+a.dataset.tor;
    a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')zeigen(i);});
    a.addEventListener('focus',()=>zeigen(i));
    a.addEventListener('blur',()=>zeigen(-1));
    /* Auf dem Handy zeigt der erste Tipp das Tor, der zweite öffnet das Spiel */
    a.addEventListener('pointerdown',e=>{a.dataset.offen=a.classList.contains('an')||e.pointerType==='mouse'?'1':'';});
    a.addEventListener('click',e=>{if(a.dataset.offen===''){e.preventDefault();zeigen(i);}});
  });
  $('.uhr')?.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')zeigen(-1);});

  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  /* Tiefe auf der Titelbühne: Grund, Name und Figur bewegen sich verschieden schnell */
  const buehne=$('.do-buehne');
  let mx=0,my=0,wartet=false;
  const setzen=()=>{wartet=false;buehne.style.setProperty('--mx',mx.toFixed(3));buehne.style.setProperty('--my',my.toFixed(3));buehne.style.setProperty('--s',Math.min(1,scrollY/innerHeight).toFixed(3));};
  const bald=()=>{if(!wartet){wartet=true;requestAnimationFrame(setzen);}};
  buehne.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;bald();});
  addEventListener('scroll',bald,{passive:true});
  /* Säulen und Balken wachsen, wenn sie ins Bild kommen */
  document.body.classList.add('bewegt');
  const sicht=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('da');sicht.unobserve(e.target);}}),{threshold:.15});
  ort.querySelectorAll('.band,.gruppen>section,.zuspieler,.uhr').forEach(e=>sicht.observe(e));
})();
