/* Karte auf der Karriereseite: Elias' Stationen in Europa und Lohnes Auswärtsfahrten. Orte aus data/orte.js, Spiele aus data/spiele/liste.js */
(()=>{
  /* Beschriftung rechts, links, unten oder oben, wo sie nichts verdeckt */
  window.FM_KARTE_BESCHRIFTE=function(el,ebene){
    const belegt=[],bild=el.querySelector('.wk-bild'),rand=bild.getBoundingClientRect(),knoepfe=[...ebene.querySelectorAll('.wk-punkt')];
    const w=ebene.offsetWidth,h=ebene.offsetHeight,ex=ebene.offsetLeft,ey=ebene.offsetTop;
    const orte=knoepfe.map(b=>[ex+parseFloat(b.style.left)*w/100,ey+parseFloat(b.style.top)*h/100]);
    orte.forEach(([x,y])=>belegt.push([x-9,y-9,x+9,y+9]));
    const text=el.querySelector('.wk-text').getBoundingClientRect(),wahl=[];
    if(getComputedStyle(el.querySelector('.wk-text')).position==='absolute')belegt.push([text.left-rand.left,text.top-rand.top,text.right-rand.left,text.bottom-rand.top]);
    knoepfe.forEach((b,i)=>{
      const s=b.querySelector('span'),bw=s.offsetWidth,bh=s.offsetHeight,[x,y]=orte[i];let beste=null;
      const wege=[['rechts',x+13,y-bh/2],['links',x-13-bw,y-bh/2],['unten',x-bw/2,y+12],['oben',x-bw/2,y-12-bh]];
      if(b.classList.contains('jetzt'))wege.unshift(wege.splice(2,1)[0]);
      for(const [lage,l,t] of wege){
        const r=[l,t,l+bw,t+bh],stoss=belegt.reduce((n,q)=>n+Math.max(0,Math.min(r[2],q[2])-Math.max(r[0],q[0]))*Math.max(0,Math.min(r[3],q[3])-Math.max(r[1],q[1])),0)+(l<4||r[2]>rand.width-4?4000:0);
        if(!beste||stoss<beste.stoss)beste={lage,r,stoss};
      }
      b.dataset.lage=beste.lage;
      const zu=beste.stoss>70&&!b.classList.contains('jetzt');   // kein freier Platz: Name erst beim Antippen
      b.classList.toggle('eng',zu);if(!zu)belegt.push(beste.r);
    });
  };
  const O=window.FM_ORTE,K=window.FM_KARRIERE,el=document.getElementById('weltkarte');
  if(!O||!K||!el)return;
  const esc=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const MONATE=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  const tag=d=>{const [j,m,t]=d.split('-');return `${+t}. ${MONATE[m-1]} ${j}`;};
  const ganz=n=>Math.round(n).toLocaleString('de-DE');
  const rad=g=>g*Math.PI/180;
  /* dieselbe Abbildung wie in buehne/karte.py */
  function punkt([lon,lat],M){
    const f=rad(lat),d=rad(lon-10),f0=rad(52),k=63.71*Math.sqrt(2/(1+Math.sin(f0)*Math.sin(f)+Math.cos(f0)*Math.cos(f)*Math.cos(d)));
    const v=[k*Math.cos(f)*Math.sin(d),k*(Math.cos(f0)*Math.sin(f)-Math.sin(f0)*Math.cos(f)*Math.cos(d)),1],[x,y,w]=M.map(z=>z[0]*v[0]+z[1]*v[1]+z[2]*v[2]);
    return [50+50*x/w,50-50*y/w];
  }
  const km=([a,b],[c,d])=>{const s=Math.sin(rad(d-b)/2)**2+Math.cos(rad(b))*Math.cos(rad(d))*Math.sin(rad(c-a)/2)**2;return 12742*Math.asin(Math.sqrt(s));};
  const bogen=([a,b],[c,d],hub)=>`M${a*16} ${b*9}Q${(a+c)*8} ${(b+d)*4.5-hub} ${c*16} ${d*9}`;

  const st=O.stationen,heute=st.at(-1),bild=el.querySelector('.wk-bild'),tafel=el.querySelector('.wk-tafel');
  const ausgang=([,,,w,s,,e])=>e?(e[0]>e[1]?'sieg':'niederlage'):w>s?'sieg':w<s?'niederlage':'remis';

  /* --- Europa --- */
  const europa=st.map((s,i)=>{
    const titel=s.verein?(K.titel||[]).filter(t=>t.verein===s.verein):[];
    return {ort:s.ort,lage:s.lage,art:s===heute?'jetzt':'station',weg:i?st[i-1].lage:null,
      html:`<h2>${esc(s.verein||s.ort)}</h2><p class="wk-zeit">${esc(s.zeit)}</p><p>${esc(s.text)}</p>${titel.map(t=>`<p><strong>${esc(t.name)} ${esc(t.saison)}</strong></p>`).join('')}${i?`<p>${ganz(km(st[i-1].lage,s.lage))} Kilometer Luftlinie von ${esc(st[i-1].ort)}.</p>`:''}<p>${s.links.map(l=>`<a href="${esc(l[0])}">${esc(l[1])}</a>`).join('')}</p>`};
  });
  for(const b of K.bewerbungen||[]){
    const o=O.angebote[b.verein];if(!o||/, angenommen/.test(b.ergebnis))continue;
    const fern=o[1][0]<-30||o[1][1]<30||o[1][0]>45;
    europa.push({ort:o[0],zusatz:fern?`${b.land}, ${ganz(km(st[0].lage,o[1]))} km`:'',lage:o[1],art:'angebot',fern,html:`<h2>${esc(b.verein)}</h2><p class="wk-zeit">${esc(b.datum)}</p><p>${[b.liga,b.land].filter(Boolean).map(esc).join(', ')}. ${/Absage/.test(b.ergebnis)?'Elias war zum Vorstellungsgespräch eingeladen, der Verein entschied sich für einen anderen Trainer.':/Angebot/.test(b.ergebnis)?'Elias bekam ein Angebot und nahm es nicht an.':'Der Verein lud Elias zum Vorstellungsgespräch ein.'}</p><p>${ganz(km(st[0].lage,o[1]))} Kilometer Luftlinie von ${esc(st[0].ort)}.</p>`});
  }
  /* --- Auswärtsfahrten, je Trainerstation ein Kartenausschnitt (karte in data/orte.js) --- */
  const naechste=window.FM_SPIELSTAND?.aktuell;
  const berichte=new Set((K.presse||[]).map(p=>p.datum));
  const auswaerts=h=>{
  const eigene=(window.FM_SPIELE||[]).filter(s=>(s[7]||'Lohne')===(h.kurz||h.ort));
  const jeOrt=new Map(),fahrten=eigene.filter(s=>!s[1]&&O.orte[O.gegner[s[2]]]);
  const ohneOrt=[...new Set(eigene.filter(s=>!s[1]&&!O.orte[O.gegner[s[2]]]).map(s=>s[2]))];   // Ort fehlt noch in data/orte.js
  for(const s of fahrten){const o=O.gegner[s[2]];jeOrt.set(o,[...(jeOrt.get(o)||[]),s]);}
  const zahl=a=>fahrten.filter(s=>ausgang(s)===a).length,strecke=fahrten.reduce((n,s)=>n+2*km(h.lage,O.orte[O.gegner[s[2]]]),0);
  /* Was als Nächstes ansteht, steht gestrichelt auf der Karte */
  const plan=h===heute&&naechste?.verein===h.verein?(naechste.naechste||[]).filter(s=>!s.heim&&O.orte[O.gegner[s.gegner]]&&!jeOrt.has(O.gegner[s.gegner])):[];
  const geplant=plan.filter((s,i)=>plan.findIndex(q=>O.gegner[q.gegner]===O.gegner[s.gegner])===i).map(s=>({ort:O.gegner[s.gegner],lage:O.orte[O.gegner[s.gegner]],art:'geplant',weg:h.lage,
    html:`<h2>${esc(O.gegner[s.gegner])}</h2><p class="wk-zeit">${esc(s.datum)}</p><p>${esc(s.gegner)} – ${esc(h.kurz||h.ort)}, ${esc(s.wettbewerb)}.</p><p>${ganz(km(h.lage,O.orte[O.gegner[s.gegner]]))} Kilometer Luftlinie.</p>`}));
  if(!fahrten.length)return [{ort:h.ort,lage:h.lage,art:'jetzt',html:`<h2>${geplant.length?'Die ersten Fahrten':'Noch keine Fahrt'}</h2><p class="wk-zeit">${esc(h.zeit)}</p><p>${plan[0]?`Zuerst geht es am ${esc(plan[0].datum)} nach ${esc(O.gegner[plan[0].gegner])}.`:'Die erste Auswärtsfahrt steht noch aus.'}</p>`},...geplant];
  return [{ort:h.ort,lage:h.lage,art:'jetzt',html:`<h2>${fahrten.length} ${fahrten.length===1?'Fahrt':'Fahrten'}</h2><p class="wk-zeit">${h===heute?`seit ${tag(fahrten[0][0])}`:`${tag(fahrten[0][0])} bis ${tag(fahrten.at(-1)[0])}`}</p><p>${zahl('sieg')} Siege, ${zahl('remis')} Unentschieden, ${zahl('niederlage')} ${zahl('niederlage')===1?'Niederlage':'Niederlagen'}. Hin und zurück sind das ${ganz(Math.round(strecke/10)*10)} Kilometer Luftlinie.${ohneOrt.length?` Noch ohne Punkt auf der Karte: ${ohneOrt.map(esc).join(', ')}.`:''}</p><ul class="wk-legende"><li class="sieg">Sieg</li><li class="remis">Unentschieden</li><li class="niederlage">Niederlage</li></ul>`},
    ...[...jeOrt].map(([ort,sp])=>({ort,lage:O.orte[ort],art:ausgang(sp.at(-1)),weg:h.lage,
      html:`<h2>${esc(ort)}</h2><p class="wk-zeit">${ganz(km(h.lage,O.orte[ort]))} Kilometer Luftlinie</p>${sp.map(s=>`<p><strong>${esc(s[2])} – ${esc(s[7]||'Lohne')} ${s[4]}:${s[3]}</strong><br>${tag(s[0])}${s[6]?`, ${s[6][1]}:${s[6][0]} im Elfmeterschießen`:''}<br><a href="spiel.html?tag=${s[0]}">Spiel in 3D</a>${berichte.has(s[0])?` <a href="spielberichte.html#presse-${s[0]}">Bericht</a>`:''}</p>`).join('')}`})),...geplant];
  };
  const teams=st.filter(s=>s.karte).reverse(),SICHT={europa,...Object.fromEntries(teams.map(s=>[s.karte,auswaerts(s)]))};
  el.querySelector('.wk-wahl').innerHTML=`<button type="button" data-wahl="europa">Europa</button>${teams.map(s=>`<button type="button" data-wahl="${s.karte}">Auswärts mit ${esc(s.ort)}</button>`).join('')}`;
  for(const [name,punkte] of Object.entries(SICHT)){
    const M=O.bild[name],ebene=document.createElement('div');
    ebene.className=`wk-ebene ${name}${name==='europa'?'':' fahrten'}`;
    for(const p of punkte){p.xy=p.fern?null:punkt(p.lage,M);if(p.xy&&p.xy.some(v=>v<2||v>98)){p.fern=true;p.weg=null;}}   // außerhalb des Bildes: zählt mit, steht aber nicht auf der Karte
    ebene.innerHTML=`<img src="assets/bilder/karte/${name}-2400.webp" srcset="assets/bilder/karte/${name}-1200.webp 1200w,assets/bilder/karte/${name}-2400.webp 2400w" sizes="(max-width:820px) 180vw,100vw" width="2400" height="1350" alt=""${name==='europa'?'':' loading="lazy"'}>
<svg viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">${punkte.filter(p=>p.weg).map((p,i)=>`<path class="${p.art}" pathLength="1" style="--i:${i}" d="${bogen(punkt(p.weg,M),p.xy,name==='europa'?46:30)}"/>`).join('')}</svg>
${punkte.filter(p=>!p.fern).map(p=>`<button type="button" class="wk-punkt ${p.art}" data-nr="${punkte.indexOf(p)}" style="left:${p.xy[0].toFixed(2)}%;top:${p.xy[1].toFixed(2)}%"><i></i><span>${esc(p.ort)}</span></button>`).join('')}`;
    bild.append(ebene);
  }
  const fern=el.querySelector('.wk-fern');
  fern.innerHTML=europa.filter(p=>p.fern).map(p=>`<button type="button" class="wk-punkt angebot" data-nr="${europa.indexOf(p)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 5 6 18M6 8v10h10"/></svg><span>${esc(p.ort)}<small>${esc(p.zusatz)}</small></span></button>`).join('');

  let sicht='europa';
  const beschrifte=()=>window.FM_KARTE_BESCHRIFTE(el,bild.querySelector('.wk-ebene.'+sicht));
  function waehle(nr){
    const p=SICHT[sicht][nr];tafel.innerHTML=p.html;
    el.querySelectorAll('.wk-punkt').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.nr===nr&&(b.closest('.wk-ebene')?.classList.contains(sicht)??sicht==='europa'))));
  }
  function zeige(neu){
    sicht=neu;el.dataset.sicht=neu;
    el.querySelectorAll('[data-wahl]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.wahl===neu)));
    bild.querySelectorAll('.wk-ebene').forEach(e=>{const an=e.classList.contains(neu);e.inert=!an;e.classList.toggle('an',an);});
    waehle(neu==='europa'?st.length-1:0);beschrifte();
  }
  const [lx,ly]=punkt(heute.lage,O.bild.europa);
  el.style.setProperty('--lx',lx+'%');el.style.setProperty('--ly',ly+'%');
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.wahl)zeige(b.dataset.wahl);else if(b.dataset.nr)waehle(+b.dataset.nr);});
  addEventListener('resize',beschrifte);
  zeige('europa');document.fonts?.ready.then(beschrifte);
})();
