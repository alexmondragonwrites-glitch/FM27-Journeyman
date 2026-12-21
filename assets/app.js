(()=>{
  const $=(s,r=document)=>r.querySelector(s);
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const leer=(titel,text)=>`<div class="leer"><b>${esc(titel)}</b><p>${esc(text)}</p></div>`;
  const tabelle=(koepfe,zeilen,{fett=1,eigen=()=>false}={})=>`<div class="table-shell"><table class="career-table"><thead><tr>${koepfe.map(k=>`<th scope="col">${esc(k)}</th>`).join('')}</tr></thead><tbody>${zeilen.map(z=>`<tr${eigen(z)?' class="eigen"':''}>${z.slice(0,koepfe.length).map((f,i)=>`<td>${i===fett?`<b>${esc(f??'–')}</b>`:esc(f??'–')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  function navigation(){
    const seite=location.pathname.split('/').pop()||'index.html';
    const nav=$('.main-nav');
    if(!nav)return;
    nav.setAttribute('aria-label','Hauptnavigation');
    nav.innerHTML=[['index.html','Start'],['trainer.html','Trainer'],['karriere.html','Karriere'],['privatleben.html','Privatleben']]
      .map(([href,name])=>`<a href="${href}"${href===seite?' class="active" aria-current="page"':''}>${name}</a>`).join('');
  }

  /* Ergänzt karriere.js um das, was der Monitor aus dem Spielstand gelesen hat. Eigene Einträge haben Vorrang. */
  function verbinde(k,s){
    if(!s)return k;
    const gefuellt=o=>Object.fromEntries(Object.entries(o).filter(([,w])=>w!==undefined&&w!==null&&w!==''));
    const eigene=[...(k.stationen||[])];
    const gelesen=(s.stationen||[]).map(a=>{
      const i=eigene.findIndex(e=>e.verein===a.verein);
      return i<0?a:{...a,...gefuellt(eigene.splice(i,1)[0])};
    });
    const titel=[...(k.titel||[])];
    for(const t of s.titel||[])if(!titel.some(e=>e.saison===t.saison&&e.name===t.name))titel.push(t);
    return {...k,stand:s.stand||k.stand,stationen:[...eigene,...gelesen],titel,aktuell:s.aktuell};
  }

  function saison(a){
    const el=document.getElementById('saison');
    if(!el)return;
    el.hidden=!a;
    if(!a)return;
    const spiele=(titel,liste,letzte)=>liste?.length?`<div><h3>${titel}</h3>${tabelle(['Datum','Gegner',...(letzte?['Ergebnis']:[]),'Ort','Wettbewerb'],liste.map(s=>[s.datum,s.gegner,...(letzte?[[s.ausgang,s.ergebnis].filter(Boolean).join(' ')]:[]),s.heim?'Heim':'Auswärts',s.wettbewerb]))}</div>`:'';
    const liga=a.tabelle?`<div><h3>Tabelle</h3>${tabelle(['Platz','Verein','Sp','S','U','N','Tore','Punkte'],a.tabelle,{eigen:z=>z[8]})}</div>`:'';
    const kader=a.kader?.length?`<div><h3>Kader</h3>${tabelle(['Name','Position','Alter','Spiele','Tore','Vorlagen'],a.kader,{fett:0})}</div>`:'';
    el.innerHTML=`<div class="section-head"><div><p class="kicker dark">${esc([a.liga,a.saison].filter(Boolean).join(' · '))}</p><h2>Laufende Saison</h2></div></div><div class="saison-raster"><div class="saison-spalte">${spiele('Letzte Ergebnisse',a.ergebnisse,true)}${spiele('Nächste Spiele',a.naechste,false)}</div>${liga}</div>${kader}`;
  }

  function zeichnen(karriere,spielstand){
    const k=verbinde(karriere,spielstand);
    const stationen=(k.stationen||[]).map(s=>{
      if(!s.vertrag)return s;
      const {woche,waehrung}=s.vertrag;
      return {...s,gehalt:woche.toLocaleString("de-DE",{style:"currency",currency:waehrung,minimumFractionDigits:0})+" pro Woche"};
    });
    const aktuell=stationen.filter(s=>!s.bis).at(-1);
    const summe=feld=>stationen.reduce((n,s)=>n+(Number(s[feld])||0),0);

    const farben=aktuell?.farben;
    const wurzel=document.documentElement.style;
    for(const [variable,wert] of Object.entries({'--blue':farben?.haupt,'--blue2':farben?.dunkel,'--hero-a':farben?.tief,'--hero-c':farben?.hell,'--lachs':farben?.licht,'--green':farben?.hell})){
      if(wert)wurzel.setProperty(variable,wert);else wurzel.removeProperty(variable);
    }

    const platz=aktuell&&k.aktuell?.tabelle?.find(z=>z[8]);
    const werte={
      verein:aktuell?aktuell.verein:'Vereinslos',
      vereinKlein:aktuell?[aktuell.liga,aktuell.land].filter(Boolean).join(' · '):'Sucht seinen ersten Cheftrainerposten',
      ...(platz
        ?{lageTitel:'Tabelle',lage:`Platz ${platz[0]}`,lageKlein:`${platz[7]} ${platz[7]===1?'Punkt':'Punkte'} aus ${platz[2]} ${platz[2]===1?'Spiel':'Spielen'}`}
        :aktuell?{lageTitel:'Im Amt',lage:`seit ${aktuell.von}`,lageKlein:''}
        :{lageTitel:'Suche',lage:'Europa zuerst',lageKlein:'Bewerbungen weltweit'}),
      stand:k.stand,
      stationen:stationen.length,
      laender:new Set(stationen.map(s=>s.land)).size,
      spiele:summe('spiele'),
      titel:(k.titel||[]).length,
      lizenz:k.lizenzen?.at(-1)?.name??'Keine'
    };
    if(!aktuell&&stationen.length)werte.vereinKlein=`Zuletzt ${stationen.at(-1).verein}`;
    document.querySelectorAll('[data-wert]').forEach(el=>{el.textContent=werte[el.dataset.wert]??'–';});

    const setze=(id,html)=>{const el=document.getElementById(id);if(el)el.innerHTML=html;};
    const mitGehalt=stationen.some(s=>s.gehalt);
    setze('stationen',stationen.length
      ?tabelle(['Zeitraum','Verein','Land','Liga',...(mitGehalt?['Gehalt']:[]),'Spiele','S','U','N','Abschied'],stationen.map(s=>[`${s.von} – ${s.bis||'heute'}`,s.verein,s.land,s.liga,...(mitGehalt?[s.gehalt]:[]),s.spiele,s.siege,s.remis,s.niederlagen,s.abschied]))
      :leer('Noch keine Station','Mit dem ersten Vertrag stehen hier Verein, Land, Liga, Zeitraum und Bilanz.'));
    setze('bewerbungen',k.bewerbungen?.length
      ?tabelle(['Datum','Verein','Land','Liga','Ergebnis'],k.bewerbungen.map(b=>[b.datum,b.verein,b.land,b.liga,b.ergebnis]))
      :leer(stationen.length?'Keine Bewerbung eingetragen':'Noch keine Bewerbung','Auch Absagen gehören hierher. Sie zeigen später, welche Vereine Elias am Anfang angeschrieben hat.'));
    setze('titel',k.titel?.length
      ?tabelle(['Saison','Titel','Verein'],k.titel.map(t=>[t.saison,t.name,t.verein]))
      :leer('Noch kein Titel','Meisterschaften, Pokale und Auszeichnungen kommen mit Saison und Verein dazu.'));
    setze('lizenzen',(k.lizenzen||[]).map(l=>`<li><b>${esc(l.name)}</b><br>${esc(l.erworben)}${l.hinweis?`. ${esc(l.hinweis)}`:''}</li>`).join(''));
    setze('traeume',(k.traeume||[]).map((t,i)=>`<article><span>Traum ${String(i+1).padStart(2,'0')}</span><h3>${esc(t.text)}</h3><span class="status-badge traum-status ${t.status==='erreicht'?'green':'amber'}">${esc(t.status)}</span></article>`).join(''));

    const p=k.profil;
    if(p){
      setze('profilStand',esc(p.stand));
      setze('profilAngaben',Object.entries(p.angaben).map(([n,w])=>`<div><span>${esc(n)}</span><strong>${esc(w)}</strong></div>`).join(''));
      setze('profilAttribute',Object.entries(p.attribute).map(([gruppe,w])=>`<article class="attribute-group"><h3>${esc(gruppe)}</h3>${Object.entries(w).map(([n,stufe])=>`<div class="attribute-row"><b>${esc(n)}</b><span class="attribute-value${stufe==='Ungeeignet'?' weak':''}">${esc(stufe)}</span></div>`).join('')}</article>`).join(''));
      setze('profilTendenzen',p.tendenzen.map(t=>`<span class="trait-pill">${esc(t)}</span>`).join(''));
    }

    const eintraege=[...(k.chronik||[])].sort((a,b)=>b.datum.localeCompare(a.datum));
    const karte=(e,gross)=>{
      const [auf,zu]=e.link?[`a href="${esc(e.link)}"`,'a']:['article','article'];
      return `<${auf} class="news-card${gross?' featured':''}"><time>${esc(e.datumText||e.datum)}</time><h3>${esc(e.titel)}</h3><p>${esc(e.text)}</p><span class="news-category">${esc(e.kategorie)}${e.link?' →':''}</span></${zu}>`;
    };
    setze('neuestes',eintraege.slice(0,3).map((e,i)=>karte(e,i===0)).join(''));
    setze('chronik',eintraege.map((e,i)=>karte(e,i===0)).join(''));
    const notizText=n=>n.text.map((t,i)=>{
      const bilder=(n.fotos||[]).filter(f=>f.nach===i+1);
      const absatz='<p>'+esc(t)+'</p>';
      if(!bilder.length)return absatz;
      return absatz+'<div class="notiz-fotos">'+bilder.map(f=>{
        const url='assets/bilder/'+encodeURIComponent(f.datei);
        return `<figure><a href="${url}" target="_blank" rel="noopener"><img src="${url}" width="1536" height="1024" loading="lazy" alt="${esc(f.alt)}"></a><figcaption>${esc(f.zeile)}</figcaption></figure>`;
      }).join('')+'</div>';
    }).join('')+'<p class="notiz-name">Elias</p>'+(n.fotos?.length?'<p class="notiz-kopf">Neles Fotostrecke · KI-generierte Szenen zur fiktiven Geschichte</p>':'');
    setze('notizen',[...(k.notizen||[])].sort((a,b)=>b.datum.localeCompare(a.datum)).map(n=>`<article class="notiz" id="notiz-${esc(n.datum)}"><p class="notiz-kopf">${esc(n.ort)}, <time>${esc(n.datumText)}</time></p><h3>${esc(n.titel)}</h3>${notizText(n)}</article>`).join(''));
    setze('presse',[...(k.presse||[])].sort((a,b)=>b.datum.localeCompare(a.datum)).map(p=>`<article class="zeitung" id="presse-${esc(p.datum)}"><header><strong>${esc(p.blatt)}</strong><time>${esc(p.erschienen)}</time></header><h3>${esc(p.titel)}</h3><p class="unterzeile">${esc(p.unterzeile)}</p><div class="spalten">${p.text.map(t=>`<p>${esc(t)}</p>`).join('')}</div><p class="spieldaten">${esc(p.daten)}</p></article>`).join(''));
    saison(k.aktuell);
    window.FM_PRIVAT_RENDER?.(k, {esc, tabelle});
  }

  /* Die Szene aus dem Dossier: ein Laufweg, zwei richtige Lösungen. */
  const SZENE={
    start:{iv:[290,392],acht:[190,232],gegner:[190,196],zehn:[368,168],fluegel:[62,120]},
    folgt:{
      name:'Gegner folgt',ort:{acht:[196,326],gegner:[196,282],zehn:[214,178]},
      ball:'M278 372 L226 200',
      text:'Der Gegenspieler folgt dem Achter. Der Zehner startet in den freien Raum, der Innenverteidiger spielt direkt zu ihm.'
    },
    bleibt:{
      name:'Gegner bleibt',ort:{acht:[196,326]},
      ball:'M268 384 L222 340 M214 306 C236 286 252 268 262 240',
      text:'Der Gegenspieler bleibt hinten. Der Achter bekommt den Ball und dreht auf.'
    }
  };
  function szene(el){
    const figur=(id,kuerzel,schild,art,x=0,y=37)=>`<g class="figur ${art}" data-figur="${id}"><circle r="18"/><text y="5">${kuerzel}</text><text class="schild" x="${x}" y="${y}"${x<0?' style="text-anchor:end"':''}>${schild}</text></g>`;
    el.classList.add('szene');
    el.innerHTML=`<div class="szene-wahl" role="group" aria-label="Verhalten des Gegenspielers">${['folgt','bleibt'].map(v=>`<button type="button" data-fall="${v}">${SZENE[v].name}</button>`).join('')}</div>
      <svg viewBox="0 0 480 450" role="img" aria-label="Spielszene mit Innenverteidiger, linkem Achter, Zehner, Flügel und Gegenspieler">
        <defs><marker id="spitze" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#ffd98a"/></marker></defs>
        <path class="linien" d="M0 70H480 M170 70a75 75 0 0 0 140 0 M20 0V450"/>
        <g class="laeufe"></g><path class="ball" marker-end="url(#spitze)"/>
        ${figur('fluegel','11','Flügel','eigen')}${figur('gegner','G','Gegner','gegner',-26,5)}${figur('zehn','10','Zehner','eigen',0,-27)}${figur('acht','8','Achter','eigen',-26,5)}${figur('iv','4','Innenverteidiger','eigen')}
      </svg><p class="szene-text" aria-live="polite"></p>`;
    const stelle=orte=>el.querySelectorAll('[data-figur]').forEach(g=>{const [x,y]=orte[g.dataset.figur];g.style.transform=`translate(${x}px,${y}px)`;});
    const spiele=fall=>{
      const s=SZENE[fall];
      el.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.fall===fall)));
      $('.szene-text',el).textContent=s.text;
      el.classList.add('start');
      stelle(SZENE.start);
      $('.laeufe',el).innerHTML=Object.entries(s.ort).map(([id,[x,y]])=>`<path class="lauf" d="M${SZENE.start[id]} L${x},${y}"/>`).join('');
      $('.ball',el).setAttribute('d',s.ball);
      el.getBoundingClientRect();
      el.classList.remove('start');
      stelle({...SZENE.start,...s.ort});
    };
    el.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>spiele(b.dataset.fall)));
    spiele('folgt');
  }

  navigation();
  if(window.FM_KARRIERE)zeichnen(window.FM_KARRIERE,window.FM_SPIELSTAND);
  document.querySelectorAll('[data-szene]').forEach(szene);
  window.FM_ZEICHNEN=zeichnen;
  /* Berichte und Notizen entstehen erst hier, der Browser kennt ihr Sprungziel beim Laden noch nicht. */
  if(/^#(presse|notiz)-/.test(location.hash))document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
})();
