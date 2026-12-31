(()=>{
  const $=(s,r=document)=>r.querySelector(s);
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const leer=(titel,text)=>`<div class="leer"><b>${esc(titel)}</b><p>${esc(text)}</p></div>`;
  const tabelle=(koepfe,zeilen,{fett=1,eigen=()=>false,zone=()=>'',klasse=''}={})=>`<div class="table-shell"><table class="career-table ${klasse}"><thead><tr>${koepfe.map(k=>`<th scope="col">${esc(k)}</th>`).join('')}</tr></thead><tbody>${zeilen.map(z=>`<tr class="${[eigen(z)&&'eigen',zone(z)].filter(Boolean).join(' ')}">${z.slice(0,koepfe.length).map((f,i)=>`<td>${i===fett?`<b>${esc(f??'–')}</b>`:esc(f??'–')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const seite=location.pathname.split('/').pop()||'index.html';
  /* Bis Dezember 2026 standen Berichte, Notizen und Saison auf der Karriereseite. Alte Verweise führen weiter ans Ziel. */
  const umziehen=()=>{
    const ziel={presse:'spielberichte.html',notiz:'notizen.html',saison:'saison.html'}[location.hash.slice(1).split('-')[0]];
    if(ziel)location.replace(ziel+location.hash);
  };
  if(seite==='karriere.html'){umziehen();addEventListener('hashchange',umziehen);}

  const MONATE=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  const iso=d=>d.split('.').reverse().join('-');
  const monatKurz=m=>MONATE[m-1].length>4?MONATE[m-1].slice(0,3)+'.':MONATE[m-1];
  const tagMonat=(d,kurz)=>{const [tag,m]=d.split('.');return `${Number(tag)}. ${kurz?monatKurz(m):MONATE[m-1]}`;};
  const AUSGANG={S:'Sieg',U:'Unentschieden',N:'Niederlage'};
  const marke=a=>AUSGANG[a]?`<b class="marke ${a}" title="${AUSGANG[a]}">${a}</b>`:'';
  const ort=s=>s.heim?'Heim':'Auswärts';
  const menge=(n,eins,viele)=>`${n} ${n===1?eins:viele}`;
  const punkte=n=>`${['null','einen','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf'][n]??n} ${n===1?'Punkt':'Punkte'}`;

  function navigation(){
    const nav=$('.main-nav');
    if(!nav)return;
    /* Fünf Punkte, zwei davon mit einer zweiten Zeile. Zur Startseite führt das Logo. */
    const menue=[['saison.html','Saison'],['dossier.html','Mannschaft'],
      ['spielberichte.html','Berichte',[['spielberichte.html','Spielberichte'],['notizen.html','Notizen'],['kurve.html','Kaikante']]],
      ['karriere.html','Karriere'],
      ['trainer.html','Elias',[['trainer.html','Trainer'],['privatleben.html','Privatleben']]]];
    const aktivSeite={'spiel.html':'spielberichte.html','wohnung.html':'privatleben.html','stadt.html':'karriere.html','rueckblick-2026-27.html':'saison.html','wintertelefonate.html':'karriere.html','wintertransfers.html':'karriere.html','toennies-abschied.html':'karriere.html','trophaeen.html':'karriere.html','lohne.html':'karriere.html','hotel.html':'privatleben.html'}[seite]||seite;
    const punkt=(href,name,aktiv)=>`<a href="${href}"${aktiv?` class="active" aria-current="${href===seite?'page':'true'}"`:''}>${name}</a>`;
    const gruppe=menue.find(([href,,unter])=>href===aktivSeite||unter?.some(u=>u[0]===aktivSeite));
    nav.setAttribute('aria-label','Hauptnavigation');
    nav.innerHTML=menue.map(m=>punkt(m[0],m[1],m===gruppe)).join('');
    /* Die zweite Zeile steht nur auf den Seiten, die in ihr vorkommen */
    if(gruppe?.[2]?.some(u=>u[0]===seite)){
      const unter=document.createElement('nav');
      unter.className='unter-nav';unter.setAttribute('aria-label',gruppe[1]);
      unter.innerHTML=gruppe[2].map(u=>punkt(u[0],u[1],u[0]===seite)).join('');
      nav.closest('header').after(unter);
    }
    const logo=$('.club-brand');
    if(logo)logo.title='Zur Startseite';
    const suche=document.createElement('button');
    suche.type='button';suche.className='such-knopf';suche.title='Suche (Taste /)';
    suche.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>Suche';
    nav.after(suche);
    /* Die Suche lädt sich erst beim ersten Öffnen */
    let geladen;
    const oeffne=()=>{
      geladen??=Promise.all([
        new Promise((ok,weg)=>{const l=document.createElement('link');l.rel='stylesheet';l.href='assets/suche.css';l.onload=ok;l.onerror=weg;document.head.append(l);}),
        new Promise((ok,weg)=>{const s=document.createElement('script');s.src='assets/suche.js';s.onload=ok;s.onerror=weg;document.head.append(s);})
      ]);
      geladen.then(()=>window.FM_SUCHE(),()=>{geladen=null;});
    };
    suche.addEventListener('click',oeffne);
    addEventListener('keydown',e=>{
      const tippt=e.target.closest?.('input,textarea,select,[contenteditable]');
      if((e.key==='/'&&!tippt&&!e.ctrlKey&&!e.altKey&&!e.metaKey)||(e.key.toLowerCase()==='k'&&(e.ctrlKey||e.metaKey))){e.preventDefault();oeffne();}
    });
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
    for(const t of s.titel||[])if(!titel.some(e=>e.saison===t.saison&&(e.name===t.name||e.imSpiel===t.name)))titel.push(t);
    return {...k,stand:s.stand||k.stand,stationen:[...eigene,...gelesen].filter(t=>t.von||!s.stationen?.length),titel,
      aktuell:s.aktuell&&{...s.aktuell,kader:(s.aktuell.kader||[]).filter(z=>!(k.probetraining||[]).includes(z[0]))}};
  }

  /* Ein Spiel als Ergebnis mit Marke, verlinkt auf den Spielbericht, wenn es einen gibt. */
  const ergebnis=(s,link)=>{
    const inhalt=`${marke(s.ausgang)}<span>${esc(s.ergebnis??'–')}</span>`;
    return link?`<a class="ergebnis" href="${esc(link)}" title="Zum Spielbericht">${inhalt}</a>`:`<span class="ergebnis">${inhalt}</span>`;
  };
  const gegner=s=>`<b>${esc(s.gegner)}</b><small>${ort(s)} · ${esc(s.wettbewerb)}</small>`;
  const raster=(koepfe,zeilen,klasse='')=>`<div class="table-shell"><table class="career-table ${klasse}"><thead><tr>${koepfe.map(k=>`<th scope="col">${esc(k)}</th>`).join('')}</tr></thead><tbody>${zeilen.map(z=>`<tr>${z.map(f=>`<td>${f}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  /* Die besten fünf, bei Gleichstand auch mehr, höchstens acht. zeilen: [Name, Zusatz, Zahl] */
  function rangliste(zeilen){
    const sortiert=zeilen.filter(z=>z[2]>0).sort((x,y)=>y[2]-x[2]);
    const grenze=sortiert[4]?.[2]??0;
    let oben=sortiert.filter(z=>z[2]>=grenze);
    if(oben.length>8)oben=sortiert.filter(z=>z[2]>grenze);
    if(!oben.length)oben=sortiert.slice(0,5);
    const meiste=oben[0]?.[2];
    return `<ol class="balken">${oben.map(([name,zusatz,zahl])=>`<li><span class="balken-name"><b>${esc(name)}</b><small>${esc(zusatz)}</small></span><span class="balken-bahn"><i style="--anteil:${zahl/meiste}"></i><strong>${zahl}</strong></span></li>`).join('')}</ol>`;
  }

  /* Fieberkurve: Tabellenplatz nach jedem Ligaspiel, darunter die Ergebnisse. */
  function fieberkurve(el,spiele,bericht){
    const liga=spiele.filter(s=>s.spieltag);
    const plaetze=liga.map(s=>s.platz).filter(Boolean);
    const abschnitt=el.closest('section');
    abschnitt.hidden=plaetze.length<2;
    if(abschnitt.hidden)return;
    const HOEHE=190,OBEN=44,UNTEN=16,tief=Math.max(5,...plaetze);
    const y=platz=>OBEN+(platz-1)/(tief-1)*(HOEHE-OBEN-UNTEN);
    const stufen=tief<=8?Array.from({length:tief},(_,i)=>i+1):[1,5,10,15,20].filter(p=>p<=tief);
    const beginn=liga.findIndex(s=>!s.vorher);
    const spalten=liga.map((s,i)=>{
      const link=bericht(s),monat=s.datum.split('.')[1];
      const name=`${s.spieltag}. Spieltag, ${tagMonat(s.datum)}: ${s.ergebnis} gegen ${s.gegner}, ${ort(s)}, ${AUSGANG[s.ausgang]??''}${s.platz?`, danach Platz ${s.platz}`:''}`;
      const [auf,zu]=link?[`a href="${esc(link)}"`,'a']:['div tabindex="0" role="img"','div'];
      return `<${auf} class="fieber-spiel${s.vorher?' vorher':''}" data-nr="${i}" aria-label="${esc(name)}">${marke(s.ausgang).replace(/ title="[^"]*"/,'')}<span class="fieber-stand">${esc(s.ergebnis)}</span><span class="fieber-monat">${i===0||liga[i-1].datum.split('.')[1]!==monat?monatKurz(monat):''}</span></${zu}>`;
    }).join('');
    el.classList.add('fieber');
    el.style.setProperty('--hoehe',HOEHE+'px');
    el.innerHTML=`<div class="fieber-achse" aria-hidden="true"><span class="fieber-titel">Platz</span>${stufen.map(p=>`<span style="top:${y(p)}px">${p}.</span>`).join('')}</div>
      <div class="fieber-rolle"><div class="fieber-innen" style="--anzahl:${liga.length}"><svg aria-hidden="true"></svg><div class="fieber-spiele">${spalten}</div></div></div><div class="fieber-hinweis" hidden><strong></strong><span></span><small></small></div>`;
    const rolle=$('.fieber-rolle',el),innen=$('.fieber-innen',el),svg=$('svg',el),hinweis=$('.fieber-hinweis',el);
    const male=()=>{
      const breite=innen.clientWidth,spalte=breite/liga.length,x=i=>(i+.5)*spalte;
      svg.setAttribute('width',breite);svg.setAttribute('height',HOEHE);
      let pfad='',auf=true;
      liga.forEach((s,i)=>{if(!s.platz){auf=true;return;}pfad+=`${auf?'M':'L'}${x(i).toFixed(1)} ${y(s.platz).toFixed(1)}`;auf=false;});
      const erster=liga.findIndex(s=>s.platz),letzter=liga.findLastIndex(s=>s.platz);
      const zahl=i=>`<text class="wert" x="${x(i)}" y="${y(liga[i].platz)-13}">${liga[i].platz}.</text>`;
      svg.innerHTML=`${stufen.map(p=>`<path class="stufe" d="M0 ${y(p)}H${breite}"/>`).join('')}
        ${beginn>0?`<path class="beginn" d="M${beginn*spalte} 0V${HOEHE}"/><text class="beginn-text" x="${beginn*spalte+8}" y="13">Elias übernimmt</text>`:''}
        <path class="lot" d=""/><path class="kurve" d="${pfad}"/>
        ${liga.map((s,i)=>s.platz?`<circle data-punkt="${i}" cx="${x(i)}" cy="${y(s.platz)}" r="${i===letzter?6:4.5}"/>`:'').join('')}${zahl(erster)}${letzter!==erster?zahl(letzter):''}`;
      return {x,spalte};
    };
    let lage=male();
    rolle.scrollLeft=rolle.scrollWidth;
    const zeige=ziel=>{
      const i=Number(ziel.dataset.nr),s=liga[i];
      $('strong',hinweis).textContent=s.platz?`Platz ${s.platz}`:'Platz nicht bekannt';
      $('span',hinweis).textContent=`${s.ergebnis} gegen ${s.gegner}`;
      $('small',hinweis).textContent=`${s.spieltag}. Spieltag · ${tagMonat(s.datum)} · ${ort(s)}`;
      hinweis.hidden=false;
      $('.lot',svg)?.setAttribute('d',`M${lage.x(i)} ${OBEN-10}V${HOEHE}`);
      el.querySelectorAll('circle.an').forEach(c=>c.classList.remove('an'));
      $(`[data-punkt="${i}"]`,svg)?.classList.add('an');
      const mitte=ziel.getBoundingClientRect().left-el.getBoundingClientRect().left+lage.spalte/2;
      hinweis.style.left=Math.min(Math.max(mitte-hinweis.offsetWidth/2,0),el.clientWidth-hinweis.offsetWidth)+'px';
    };
    const weg=()=>{hinweis.hidden=true;$('.lot',svg)?.setAttribute('d','');el.querySelectorAll('circle.an').forEach(c=>c.classList.remove('an'));};
    el.querySelectorAll('.fieber-spiel').forEach(z=>{
      z.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')zeige(z);});
      z.addEventListener('focus',()=>zeige(z));
      z.addEventListener('blur',weg);
    });
    $('.fieber-spiele',el).addEventListener('pointerleave',weg);
    el._waechter?.disconnect();
    el._waechter=new ResizeObserver(()=>{weg();lage=male();});
    el._waechter.observe(innen);
  }

  /* Vier Felder unter dem Kopf der Startseite. */
  function lagefelder(k,station,spiele,bericht){
    const a=k.aktuell,letztes=spiele.filter(s=>!s.vorher).at(-1),naechstes=a?.naechste?.[0];
    const platzVon=name=>a?.tabelle?.find(z=>z[1]===name)?.[0];
    const schuetze=[...(a?.kader||[])].sort((x,y)=>(y[4]||0)-(x[4]||0))[0];
    const felder=[];
    if(letztes){
      const link=bericht(letztes);
      felder.push(['Letztes Spiel',`${marke(letztes.ausgang)} ${esc(letztes.ergebnis)} gegen ${esc(letztes.gegner)}`,`${tagMonat(letztes.datum)} · ${ort(letztes)}${link?` · <a href="${esc(link)}">Zum Bericht →</a>`:''}`]);
    }
    if(naechstes)felder.push(['Nächstes Spiel',esc(naechstes.gegner),[tagMonat(naechstes.datum),ort(naechstes),platzVon(naechstes.gegner)&&naechstes.wettbewerb===a.liga&&`Platz ${platzVon(naechstes.gegner)}`].filter(Boolean).join(' · ')]);
    if(station?.spiele)felder.push(['Bilanz mit Elias',menge(station.siege,'Sieg','Siege'),`${station.remis} Unentschieden, ${menge(station.niederlagen,'Niederlage','Niederlagen')}${station.tore==null?'':` · ${station.tore}:${station.gegentore} Tore`}`]);
    if(schuetze?.[4])felder.push(['Bester Torschütze',esc(schuetze[0]),`${menge(schuetze[4],'Tor','Tore')} in ${menge(schuetze[3],'Pflichtspiel','Pflichtspielen')}`]);
    if(felder.length<4)felder.push(['Trainerlizenz',esc(k.lizenzen?.at(-1)?.name??'Keine'),'']);
    if(felder.length<4)felder.push(['Stationen',String(k.stationen.length),'']);
    if(felder.length<4)felder.push(['Stand',esc(k.stand),'']);
    return felder.slice(0,4).map(([name,wert,zusatz])=>`<article><span>${name}</span><strong>${wert}</strong>${zusatz?`<small>${zusatz}</small>`:''}</article>`).join('');
  }

  /* Alle Saisons für die Auswahl, die neueste zuerst. Abgeschlossene archiviert der Monitor in data/saisons.js. */
  const kennung=a=>a.id||a.saison.replace('/','-');
  const ARCHIV=window.FM_SAISONS||[];
  const gewaehlt=seite==='saison.html'?ARCHIV.find(s=>s.id===new URLSearchParams(location.search).get('saison')):null;
  function saisonwahl(laufend,titel){
    const el=document.getElementById('saisonwahl');
    if(!el)return;
    const alle=[...(laufend?[laufend]:[]),...[...ARCHIV].reverse()].filter(s=>!laufend||s.verein===(gewaehlt||laufend).verein);   // nur die Saisons desselben Vereins
    el.hidden=alle.length<2;
    const an=gewaehlt||alle[0];
    el.innerHTML=alle.map(s=>{
      const platz=s.tabelle?.find(z=>z[8])?.[0],spielt=(s.verlauf||[]).length;
      const meister=(titel||[]).some(t=>t.saison===s.saison&&t.verein===s.verein&&/^Meister/.test(t.name));
      const lage=meister?'Meister':platz?`Platz ${platz}`:spielt?'läuft':'beginnt bald';
      return `<a href="saison.html${s===laufend?'':`?saison=${esc(kennung(s))}`}"${s===an?' aria-current="page"':''}><strong>${esc(s.saison)}</strong><span>${esc(s.liga)}, ${lage}</span></a>`;
    }).join('');
    document.querySelectorAll('[data-saison]').forEach(e=>{e.hidden=e.dataset.saison!==an?.saison;});
  }
  /* Vor dem ersten Pflichtspiel gibt es weder Tabelle noch Bilanz. Dann stehen oben Ligastart, Testspiele und Kader. */
  function vorDerSaison(a,vorige){
    const start=(a.naechste||[]).find(s=>s.wettbewerb===a.liga),tests=(a.ergebnisse||[]).filter(s=>s.wettbewerb==='Testspiel'&&(!vorige||iso(s.datum)>iso(vorige.verlauf.at(-1).datum)));
    const platz=vorige?.tabelle?.find(z=>z[8]);
    return [
      start&&['Ligastart',tagMonat(start.datum),`${start.heim?'gegen':'bei'} ${start.gegner}`],
      tests[0]&&['Letztes Testspiel',tests[0].ergebnis,`gegen ${tests[0].gegner}, ${tagMonat(tests[0].datum)}`],
      a.kader&&['Kader',menge(a.kader.length,'Spieler','Spieler'),''],
      platz&&['Vorige Saison',`Platz ${platz[0]}`,`${vorige.liga}, ${punkte(platz[7])}`]
    ].filter(Boolean).map(([n,w,z])=>`<article><span>${esc(n)}</span><strong>${esc(w)}</strong><small>${esc(z)}</small></article>`).join('');
  }

  function saison(a,spiele,bericht){
    const el=document.getElementById('saison');
    if(!el)return;
    if(!a){el.innerHTML=leer('Gerade keine Saison','Sobald Elias einen Verein trainiert, stehen hier Spiele, Tabelle und Kader.');return;}
    const kopf=(titel,vor)=>`<div class="section-head klein"><div><p class="kicker dark">${esc(vor)}</p><h2>${esc(titel)}</h2></div></div>`;
    const platzVon=name=>a.tabelle?.find(z=>z[1]===name)?.[0];
    const zusatz=z=>[z[1],menge(z[3],'Spiel','Spiele')].filter(Boolean).join(' · ');
    const liga=a.tabelle?`<section>${kopf('Tabelle',a.liga||'Liga')}${tabelle(['Platz','Verein','Sp','S','U','N','Tore','Punkte'],a.tabelle,{eigen:z=>z[8],zone:z=>a.liga!=='2. Bundesliga'?'':z[0]>16?'ab-platz':z[0]===16?'rel-platz':'',klasse:'liga'})}</section>`:'';
    const tore=a.kader?.some(z=>z[4])?`<section>${kopf('Torjäger','Tore in Pflichtspielen')}${rangliste(a.kader.map(z=>[z[0],zusatz(z),z[4]]))}</section>`:'';
    const vorlagen=a.kader?.some(z=>z[5])?`<section>${kopf('Vorlagen','Direkt vor dem Tor')}${rangliste(a.kader.map(z=>[z[0],zusatz(z),z[5]]))}</section>`:'';
    const naechste=a.naechste?.length?`<section>${kopf('Nächste Spiele','Spielplan')}${raster(['Datum','Gegner','Platz'],a.naechste.map(s=>[esc(tagMonat(s.datum,true)),gegner(s),esc(s.wettbewerb===a.liga&&platzVon(s.gegner)||'–')]),'spielplan')}</section>`:'';
    /* Lange Spiellisten stehen am Rechner in zwei Hälften nebeneinander, am Handy untereinander */
    const haelften=(koepfe,zeilen)=>{
      if(zeilen.length<=8)return raster(koepfe,zeilen,'spielplan');
      const halb=Math.ceil(zeilen.length/2);
      return `<div class="spiele-paar">${raster(koepfe,zeilen.slice(0,halb),'spielplan')}${raster(koepfe,zeilen.slice(halb),'spielplan')}</div>`;
    };
    const alle=spiele.length?`<section>${kopf(a.verlauf?'Alle Spiele':'Letzte Spiele','Ergebnisse')}${haelften(['Datum','Gegner','Ergebnis',...(a.verlauf?['Platz']:[])],[...spiele].reverse().map(s=>[esc(tagMonat(s.datum,true)),gegner(s),ergebnis(s,bericht(s)),...(a.verlauf?[esc(s.platz?s.platz+'.':'–')]:[])]))}</section>`:'';
    const vorher=a.verlauf&&!a.verlauf.length&&!a.tabelle,spalten=['Name','Position','Alter','Spiele','Tore','Vorlagen'];
    const kader=a.kader?.length?`<section>${kopf('Kader',gewaehlt?'Alle mit Einsatz in einem Pflichtspiel':'Erste Mannschaft')}${tabelle(vorher?spalten.slice(0,3):spalten,a.kader,{fett:0,klasse:'kader'})}</section>`:'';
    const neueste=[...spiele].reverse();
    const tests=vorher&&neueste.some(s=>s.wettbewerb==='Testspiel')?`<section>${kopf('Testspiele','Ergebnisse')}${raster(['Datum','Gegner','Ergebnis'],neueste.filter(s=>s.wettbewerb==='Testspiel').map(s=>[esc(tagMonat(s.datum,true)),gegner(s),ergebnis(s,bericht(s))]),'spielplan')}</section>`:'';
    const spalte=(...teile)=>`<div class="saison-spalte">${teile.join('')}</div>`;
    const oben=vorher?naechste.replace('<th scope="col">Platz</th>','').replace(/<td>–<\/td>/g,'')+tests:liga?liga+spalte(tore,vorlagen,naechste):spalte(tore,vorlagen)+spalte(naechste);
    el.innerHTML=`<div class="saison-raster">${oben}</div>${vorher?'':alle}${kader}`;
    // Namen im Kader führen zum Dossier, wenn es eines gibt
    el.querySelectorAll('.kader tbody tr td:first-child b').forEach(b=>{const zu=window.FM_DOSSIER?.(b.textContent);if(zu)b.innerHTML=`<a href="${zu}">${esc(b.textContent)}</a>`;});
  }

  // Bestätigte Chronikeinträge können dem letzten Monitor-Export voraus sein.
  function standAnzeige(k){
    const m=/^(\d+)\. (\S+) (\d{4})$/.exec(k.stand);
    if(!m||!MONATE.includes(m[2]))return k.stand;
    const datum=[m[3],String(MONATE.indexOf(m[2])+1).padStart(2,'0'),m[1].padStart(2,'0')].join('-');
    const neu=(k.chronik||[]).filter(e=>e.datumText&&e.datum.length===10&&e.datum>datum).sort((a,b)=>b.datum.localeCompare(a.datum))[0];
    return neu?.datumText||k.stand;
  }
  function alterJahre(gebStr,standStr){
    const gm=/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(gebStr||'');
    const sm=/^(\d{1,2})\.\s*(\S+)\s+(\d{4})$/.exec(standStr||'');
    if(!gm||!sm)return null;
    const monat=MONATE.indexOf(sm[2])+1;
    if(!monat)return null;
    const gebIso=`${gm[3]}-${gm[2].padStart(2,'0')}-${gm[1].padStart(2,'0')}`;
    const standIso=`${sm[3]}-${String(monat).padStart(2,'0')}-${sm[1].padStart(2,'0')}`;
    return Number(sm[3])-Number(gm[3])-(standIso.slice(5)<gebIso.slice(5)?1:0);
  }
  /* Zu welchem Verein gehört, was die Seite gerade zeigt? Nur gefragt, wenn es ein früherer sein kann. */
  function vereinDerSeite(stationen){
    const frage=new URLSearchParams(location.search),tagIso=s=>{const m=/^(\d+)\. (\S+) (\d{4})$/.exec(s||'');return m?`${m[3]}-${String(MONATE.indexOf(m[2])+1).padStart(2,'0')}-${m[1].padStart(2,'0')}`:'';};
    const am=d=>stationen.find(s=>s.bis&&tagIso(s.von)<=d&&d<=tagIso(s.bis))?.verein;
    if(seite==='saison.html')return gewaehlt?.verein;
    if(seite==='spiel.html')return am(frage.get('tag')||'2027-04-25');
    if(seite==='dossier.html'&&frage.get('verein'))return stationen.find(s=>s.archiv?.ort===frage.get('verein'))?.verein;
    if(seite==='dossier.html'&&frage.get('name'))return (window.FM_KADER||[]).findLast(v=>[...v.da,...v.weg].includes(frage.get('name')))?.verein;
    return stationen.find(s=>s.archiv&&(s.archiv.seite===seite||s.archiv.seiten.includes(seite)||seite==='stadt.html'&&s.archiv.ort===frage.get('ort')))?.verein;
  }
  function zeichnen(karriere,spielstand){
    const k=verbinde(karriere,spielstand),laufend=k.aktuell;
    if(gewaehlt)k.aktuell=gewaehlt;
    const stationen=(k.stationen||[]).map(s=>{
      if(!s.vertrag)return s;
      const {woche,waehrung}=s.vertrag;
      return {...s,gehalt:woche.toLocaleString("de-DE",{style:"currency",currency:waehrung,minimumFractionDigits:0})+" pro Woche"};
    });
    const aktuell=gewaehlt?{...stationen.findLast(s=>s.verein===gewaehlt.verein),liga:gewaehlt.liga,verein:gewaehlt.verein}:stationen.filter(s=>!s.bis).at(-1);
    const summe=feld=>stationen.reduce((n,s)=>n+(Number(s[feld])||0),0);

    /* Seiten über einen früheren Verein behalten dessen Farben und führen zurück in sein Archiv, alle anderen tragen den aktuellen Verein. */
    const damals=stationen.find(s=>s.bis&&s.verein===vereinDerSeite(stationen)),farben=(damals||aktuell)?.farben;
    document.body.classList.toggle('archivseite',!!damals);document.body.classList.toggle('hafen',!damals);
    if(damals&&seite!=='lohne.html'&&!$('.archivzeile')){
      const zeile=document.createElement('p');
      zeile.className='archivzeile';zeile.innerHTML=`<span>Archiv: ${esc(damals.verein)}, ${esc(damals.von)} bis ${esc(damals.bis)}</span>${damals.archiv?`<a href="${esc(damals.archiv.seite)}">Zum ${esc(damals.archiv.name)}</a>`:''}`;
      ($('.unter-nav')||$('.site-header')).after(zeile);
    }
    const wurzel=document.documentElement.style;
    for(const [variable,wert] of Object.entries({'--blue':farben?.haupt,'--blue2':farben?.dunkel,'--hero-a':farben?.tief,'--hero-c':farben?.hell,'--lachs':farben?.licht,'--green':farben?.hell})){
      if(wert)wurzel.setProperty(variable,wert);else wurzel.removeProperty(variable);
    }

    const a=k.aktuell,platz=aktuell&&a?.tabelle?.find(z=>z[8]);
    const vorSaison=!gewaehlt&&a?.verlauf&&!a.verlauf.length&&!a.tabelle,vorige=ARCHIV.at(-1);
    const seitVoriger=s=>!vorige||iso(s.datum)>iso(vorige.verlauf.at(-1).datum);
    const spiele=vorSaison&&seite==='saison.html'?(a.ergebnisse||[]).filter(seitVoriger).reverse():a?.verlauf??[...(a?.ergebnisse||[])].reverse();
    const berichte=new Set((k.presse||[]).map(p=>p.datum));
    const bericht=s=>berichte.has(iso(s.datum))?`spielberichte.html#presse-${iso(s.datum)}`:null;
    /* Oben zählt der Abstand zur Spitze, im unteren Drittel der zum nächsten Platz */
    const unten=platz&&platz[0]>a.tabelle.length*2/3,rivale=platz&&a.tabelle.find(z=>z[0]===(platz[0]===1?2:unten?platz[0]-1:1));
    const abstand=rivale?Math.abs(platz[7]-rivale[7]):null;
    const vorbei=platz&&a.tabelle.every(z=>z[2]===2*(a.tabelle.length-1));          // Hin- und Rückrunde gespielt
    const abstandText=rivale?`${abstand?punkte(abstand)+(platz[0]===1?' vor':' hinter'):'punktgleich mit'} ${rivale[1]}`:'';
    const heldText=!aktuell?'Elias sucht einen Posten als Cheftrainer, zuerst in Europa, auch im Amateurfußball.'
      :[platz&&(vorbei?`${aktuell.verein} beendet die Saison mit ${platz[7]} Punkten auf Platz ${platz[0]}, ${abstandText}.`
        :platz[0]===1?`${aktuell.verein} führt nach ${menge(platz[2],'Ligaspiel','Ligaspielen')} die Tabelle an, ${abstand?punkte(abstand)+' vor':'punktgleich mit'} ${rivale[1]}.`
        :`${aktuell.verein} steht nach ${menge(platz[2],'Ligaspiel','Ligaspielen')} auf Platz ${platz[0]}, ${abstand?punkte(abstand)+' hinter':'punktgleich mit'} ${rivale[1]}.`),
        `Elias ist ${aktuell.von?`seit dem ${aktuell.von} `:''}Cheftrainer. Mit 20 musste er das Fußballspielen aufgeben.`].filter(Boolean).join(' ');
    const standText=standAnzeige(k);
    const alterZahl=alterJahre(k.profil?.angaben?.Geburtsdatum,standText);
    const geburtsort=k.profil?.angaben?.Geburtsort||'Rotterdam';
    const werte={
      verein:aktuell?aktuell.verein:'Vereinslos',
      vereinKlein:aktuell?[aktuell.liga,aktuell.land].filter(Boolean).join(' · '):'Sucht seinen ersten Cheftrainerposten',
      ...(platz
        ?{lageTitel:'Tabelle',lage:`Platz ${platz[0]}`,lageKlein:`${platz[7]} ${platz[7]===1?'Punkt':'Punkte'} aus ${platz[2]} ${platz[2]===1?'Spiel':'Spielen'}`}
        :aktuell?{lageTitel:'Im Amt',lage:`seit ${aktuell.von}`,lageKlein:''}
        :{lageTitel:'Suche',lage:'Europa zuerst',lageKlein:'Bewerbungen weltweit'}),
      heldKicker:aktuell?[aktuell.liga,a?.saison].filter(Boolean).join(' · '):'Zwischen zwei Vereinen',
      heldTitel:!aktuell?'Auf Vereinssuche':platz?(platz[0]===1?((k.titel||[]).some(t=>t.verein===aktuell.verein&&t.saison===k.aktuell?.saison&&/^Meister/.test(t.name))?'Meister':'Tabellenführer'):`Platz ${platz[0]}`):'Im Amt',
      heldText,
      saison:a?.saison??'',
      punkte:platz?platz[7]:'–',
      ligaspiele:platz?menge(platz[2],'Ligaspiel','Ligaspiele'):'',
      ligaTore:platz?platz[6]:'–',
      ligaBilanz:platz?`${platz[3]} – ${platz[4]} – ${platz[5]}`:'–',
      stand:standText,
      alter:alterZahl!=null?`${alterZahl} Jahre`:'24 Jahre',
      alterOrt:`${alterZahl!=null?`${alterZahl} Jahre`:'24 Jahre'} · ${geburtsort}`,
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
      +stationen.filter(s=>s.bis&&s.archiv).map(s=>`<p class="archiv-verweis"><a class="arrow-link" href="${esc(s.archiv.seite)}">Zum ${esc(s.archiv.name)} →</a></p>`).join('')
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

    setze('lagefelder',lagefelder({...k,stationen},aktuell,spiele,bericht));
    const kurve=document.getElementById('fieberkurve');
    if(kurve)fieberkurve(kurve,spiele,bericht);

    // Bei undatierten Notizen kann die Reihenfolge vom angezeigten Zeitraum abweichen.
    const neuZuerst=(a,b)=>(b.sortDatum||b.datum).localeCompare(a.sortDatum||a.datum);
    const eintraege=[...(k.chronik||[])].sort(neuZuerst);
    const karte=(e,gross)=>{
      const [auf,zu]=e.link?[`a href="${esc(e.link)}"`,'a']:['article','article'];
      return `<${auf} class="news-card${gross?' featured':''}"><time>${esc(e.datumText||e.datum)}</time><h3>${esc(e.titel)}</h3><p>${esc(e.text)}</p><span class="news-category">${esc(e.kategorie)}${e.link?' →':''}</span></${zu}>`;
    };
    setze('neuestes',eintraege.slice(0,3).map((e,i)=>karte(e,i===0)).join(''));
    const zeile=e=>{
      const [jahr,monat,tag]=e.datum.split('-');
      return `<li><time datetime="${esc(e.datum)}">${tag?`${Number(tag)}. ${monatKurz(monat)}`:esc(e.datumText||e.datum)}</time><div><span class="zeit-art">${esc(e.kategorie)}</span><h4>${e.link?`<a href="${esc(e.link)}">${esc(e.titel)}</a>`:esc(e.titel)}</h4><p>${esc(e.text)}</p></div></li>`;
    };
    const monate=liste=>Object.entries(Object.groupBy(liste,e=>e.datum.slice(0,7))).map(([m,l])=>`<h3>${l.some(e=>e.datum.length>7)?`${MONATE[m.slice(5)-1]} ${m.slice(0,4)}`:esc(l[0].datumText||m)}</h3><ol>${l.map(zeile).join('')}</ol>`).join('');
    const frisch=eintraege.slice(0,8),aelter=eintraege.slice(8);
    setze('chronik',monate(frisch)+(aelter.length?`<details class="aeltere"><summary>${menge(aelter.length,'älterer Eintrag','ältere Einträge')}</summary>${monate(aelter)}</details>`:''));
    const notizText=n=>n.text.map((t,i)=>{
      const bilder=(n.fotos||[]).filter(f=>f.nach===i+1);
      const absatz='<p>'+esc(t)+'</p>';
      if(!bilder.length)return absatz;
      return absatz+'<div class="notiz-fotos">'+bilder.map(f=>{
        const url='assets/bilder/'+encodeURIComponent(f.datei);
        return `<figure><a href="${url}" target="_blank" rel="noopener"><img src="${url}" width="1536" height="1024" loading="lazy" alt="${esc(f.alt)}"></a><figcaption>${esc(f.zeile)}</figcaption></figure>`;
      }).join('')+'</div>';
    }).join('')+'<p class="notiz-name">Elias</p>'+(n.fotos?.length?'<p class="notiz-kopf">Neles Fotostrecke · KI-generierte Szenen zur fiktiven Geschichte</p>':'');
    setze('notizen',[...(k.notizen||[])].sort(neuZuerst).map((n,i)=>`<details class="notiz" id="notiz-${esc(n.datum)}"${i?'':' open'}><summary><span class="notiz-kopf">${esc(n.ort)}, <time>${esc(n.datumText)}</time></span><h2>${esc(n.titel)}</h2><span class="anriss">${esc(n.text[0])}</span></summary>${notizText(n)}</details>`).join(''));
    saisonwahl(laufend,k.titel);
    if(seite==='saison.html'){
      document.title=`${gewaehlt?`Saison ${gewaehlt.saison}`:'Saison'} | Elias van der Meer`;
      if(vorSaison){
        setze('saisonzahlen',vorDerSaison(a,vorige));
        const start=(a.naechste||[]).find(s=>s.wettbewerb===a.liga);
        document.getElementById('saisontext').textContent=start?`Am ${tagMonat(start.datum)} geht es los. Bis dahin stehen hier Testspiele, Spielplan und Kader.`:'Bis zum ersten Pflichtspiel stehen hier Testspiele und Kader.';
      }
    }
    saison(a,spiele,bericht);
    window.FM_PRIVAT_RENDER?.({...k,stand:standAnzeige(k)}, {esc, tabelle});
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
  /* Notizen entstehen erst hier, der Browser kennt ihr Sprungziel beim Laden noch nicht. Ein verlinkter Beitrag klappt auf. */
  const springe=()=>{
    const hash=location.hash==='#notiz-2026-12'?'#notiz-2027-01-01':location.hash;
    const ziel=/^#notiz-/.test(hash)&&document.getElementById(hash.slice(1));
    if(!ziel)return;
    ziel.parentElement.querySelectorAll('details[open]').forEach(d=>{d.open=d===ziel;});
    ziel.open=true;
    ziel.scrollIntoView({behavior:'instant'});
  };
  springe();
  addEventListener('hashchange',springe);
})();

/* Fehlt zu einem Spieler oder Bericht noch das Bild, springt ein schlichtes ein. So bleibt die Seite vollständig, bis das echte da ist. */
addEventListener('error',e=>{
  const b=e.target,m=b?.tagName==='IMG'&&!b.dataset.ersatz&&/assets\/bilder\/(spieler|presse)\//.exec(b.src);
  if(!m)return;
  b.dataset.ersatz='1';b.removeAttribute('srcset');b.src=m[1]==='spieler'?'assets/bilder/spieler/ohne-figur.webp':'assets/bilder/presse/ohne-bild.webp';
},true);
