/* Startseite: letztes Spiel als Bild, vier Werte, das Neueste, der Weg der Karriere. Alles kommt aus den vorhandenen Daten, hier wird nichts gepflegt.
   Im Sommer (assets/start.js, Klasse „sommer“) treten Kopf und Werte zurück. Fehlt etwas, etwa Pressebild oder Bericht, entfällt es oder bekommt einen Ersatz. */
(()=>{
  const K=window.FM_KARRIERE||{},S=window.FM_SPIELSTAND||{},a=S.aktuell,el=id=>document.getElementById(id);
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const MONATE=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  const TAGE=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
  const iso=d=>d.split('.').reverse().join('-');
  const tag=(d,jahr)=>{const [t,m,j]=d.split('.').map(Number);return `${TAGE[new Date(Date.UTC(j,m-1,t)).getUTCDay()]}, ${t}. ${MONATE[m-1]}${jahr?` ${j}`:''}`;};
  const menge=(n,eins,viele)=>`${n} ${n===1?eins:viele}`;
  const zahlwort=z=>['keinem','einem','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf'][z]??z;
  const neuZuerst=(x,y)=>(y.sortDatum||y.datum).localeCompare(x.sortDatum||x.datum);

  const stationen=[...(S.stationen||[]),...(K.stationen||[]).filter(s=>s.von&&!(S.stationen||[]).some(t=>t.verein===s.verein))];
  const jetzt=stationen.find(s=>!s.bis);
  const eigen=a?.tabelle?.find(z=>z[8]),kurz=eigen?.[1]||window.FM_SPIELE?.at(-1)?.[7]||jetzt?.verein;
  const platz=name=>a?.tabelle?.find(z=>z[1]===name)?.[0];

  /* --- Letztes Pflichtspiel --- */
  const letztes=jetzt&&(a?.verlauf||[]).filter(s=>!s.vorher&&s.ergebnis).at(-1);
  if(letztes){
    const d=iso(letztes.datum),foto=window.FM_PRESSEFOTOS?.[d],m=/^(\d+):(\d+)\s*(.*)$/.exec(letztes.ergebnis)||['','','',letztes.ergebnis];
    const wir=[kurz,m[1],'wir'],sie=[letztes.gegner,m[2],'sie'],[eins,zwei]=letztes.heim?[wir,sie]:[sie,wir];
    const wo=[letztes.spieltag?`${letztes.spieltag}. Spieltag`:'',letztes.wettbewerb].filter(Boolean).join(', ');
    let lage='';
    if(eigen){
      const andere=a.tabelle.find(z=>z[0]===(eigen[0]===1?2:1)),ab=Math.abs(eigen[7]-(andere?.[7]??0)),pkt=menge(ab,'Punkt','Punkte');
      lage=`${kurz} steht nach ${zahlwort(eigen[2])} ${eigen[2]===1?'Ligaspiel':'Ligaspielen'} auf Platz ${eigen[0]}${andere?`, ${ab?`${pkt} ${eigen[0]===1?'vor':'hinter'}`:'punktgleich mit'} ${andere[1]}`:''}.`;
    }
    const spiel=(window.FM_SPIELE||[]).some(s=>s[0]===d),bericht=(K.presse||[]).some(p=>p.datum===d);
    const wege=[spiel&&[`spiel.html?tag=${d}`,'Das Spiel in 3D'],bericht&&[`spielberichte.html#presse-${d}`,'Spielbericht'],['saison.html','Zur Saison']].filter(Boolean).slice(0,2);
    el('nuHeld').innerHTML=`${foto?`<img class="nu-bild" src="assets/bilder/presse/${d}.webp" width="1200" height="800" fetchpriority="high" alt="">`:'<div class="nu-bild nu-ersatz"></div>'}
      <div class="nu-text"><div class="nu-oben"><p class="nu-wann">${esc(tag(letztes.datum,true))}<span>${esc(wo)}</span></p>${foto?`<p class="nu-zeile">${esc(foto)} Szene nachgestellt.</p>`:''}</div>
      <h1><span class="nu-vorlesen">${esc(`${eins[0]} ${eins[1]}:${zwei[1]} ${zwei[0]} ${m[3]}`.trim())}</span><span class="nu-paarung" aria-hidden="true" style="--n:${eins[0].length+zwei[0].length+5};--laenge:${Math.max(eins[0].length,zwei[0].length)+4}"><span class="${eins[2]}">${esc(eins[0])}</span><b>${eins[1]}</b><i>:</i><b>${zwei[1]}</b><span class="${zwei[2]}">${esc(zwei[0])}</span></span>${m[3]?`<small aria-hidden="true">${esc(m[3])}</small>`:''}</h1>
      <div class="nu-unten">${lage?`<p class="nu-lage">${esc(lage)}</p>`:''}<p class="nu-wege">${wege.map(([ziel,name],i)=>`<a${i?'':' class="voll"'} href="${ziel}">${name}</a>`).join('')}</p></div></div>`;
  }

  /* --- Neue Aufgabe: Elias ist im Amt, sein erstes Pflichtspiel steht noch aus --- */
  const neu=jetzt&&!letztes&&eigen;
  if(neu){
    const n=a.tabelle.length,ueber=a.tabelle.find(z=>z[0]===(eigen[0]===1?2:eigen[0]-1)),ab=Math.abs(eigen[7]-ueber[7]);
    const amt=[...(K.notizen||[])].sort(neuZuerst)[0];
    document.body.classList.add('neu');
    el('nuHeld').innerHTML=`<img class="nu-bild" src="assets/bilder/hafen/rostock-2560.webp" srcset="assets/bilder/hafen/rostock-1280.webp 1280w, assets/bilder/hafen/rostock-2560.webp 2560w" sizes="(max-width:700px) 1000px, 100vw" width="2560" height="1440" fetchpriority="high" alt="Rostock bei Nacht über die Warnow gesehen, rechts das Flutlicht des Ostseestadions">
      <div class="nu-text"><p class="nu-wann">Seit ${esc(jetzt.von)}<span>${esc(a.liga)}</span></p><h1>${esc(kurz)}</h1>
      <div class="nu-unten"><p class="nu-lage">Elias ist neuer Trainer in Rostock. Die Mannschaft steht nach ${esc(zahlwort(eigen[2]))} Ligaspielen auf Platz ${eigen[0]}, ${ab?`${ab===1?'einen Punkt':`${zahlwort(ab)} Punkte`} ${eigen[0]===1?'vor':'hinter'}`:'punktgleich mit'} ${esc(ueber[1])}${a.liga==='2. Bundesliga'&&ueber[0]===16?' auf dem Relegationsplatz':''}.</p><p class="nu-wege"><a class="voll" href="dossier.html">Zur Mannschaft</a>${amt?`<a href="notizen.html#notiz-${esc(amt.datum)}">Notiz: ${esc(amt.titel)}</a>`:''}</p></div></div>`;
    // Fünf Plätze rund um die eigene Mannschaft und die nächsten Spiele
    const von=Math.min(Math.max(eigen[0]-3,1),n-4),zeilen=a.tabelle.filter(z=>z[0]>=von&&z[0]<von+5);
    const zone=p=>a.liga==='2. Bundesliga'?p>=17?'ab':p===16?'rel':'':'';
    el('nuLage').hidden=false;
    el('nuLage').innerHTML=`<div class="nu-tabelle"><h2>Tabelle vor dem ersten Spiel</h2><table><thead><tr><th scope="col">Platz</th><th scope="col">Verein</th><th scope="col">Tore</th><th scope="col">Punkte</th></tr></thead><tbody>${zeilen.map(z=>`<tr class="${zone(z[0])}${z[8]?' wir':''}"${z[8]?' aria-current="true"':''}><td>${z[0]}</td><th scope="row">${esc(z[1])}</th><td>${esc(z[6])}</td><td>${z[7]}</td></tr>`).join('')}</tbody></table>${zeilen.some(z=>zone(z[0]))?'<p class="nu-zonen"><span class="rel">Relegation</span><span class="ab">Abstieg</span></p>':''}</div>
      <div class="nu-plan"><h2>Die nächsten Spiele</h2><ol>${(a.naechste||[]).slice(0,5).map(s=>`<li><time datetime="${iso(s.datum)}"><b>${+s.datum.slice(0,2)}.</b> ${MONATE[s.datum.slice(3,5)-1].replace(/^(...).{2,}$/,'$1.')}</time><strong>${esc(s.gegner)}</strong><span>${s.heim?'zu Hause':'auswärts'}${platz(s.gegner)?`, Platz ${platz(s.gegner)}`:''}</span></li>`).join('')}</ol></div>`;
  }

  /* --- Zwei Stimmen von der Kaikante zum letzten Spieltag --- */
  const stimmen=(window.FM_KURVE?.tage||[]).filter(t=>t.beitraege.some(b=>b.best)).at(-1);
  if(stimmen&&el('nuKurve'))el('nuKurve').innerHTML=window.FM_KURVENPAAR?.(stimmen.datum)||'';

  /* --- Vier Werte: nächstes Spiel und die Bilanz über alle Stationen --- */
  const summe=f=>stationen.reduce((n,s)=>n+(Number(s[f])||0),0),spiele=summe('spiele'),siege=summe('siege'),punkte=3*siege+summe('remis');
  const n=a?.naechste?.[0],p=n&&n.wettbewerb===a.liga&&platz(n.gegner),lizenz=K.lizenzen?.at(-1),titel=K.titel||[];
  const werte=[
    n&&['Nächstes Spiel',n.gegner,`${tag(n.datum)}, ${n.heim?'zu Hause':'auswärts'}${p?`, Platz ${p}`:n.wettbewerb===a.liga?'':`, ${n.wettbewerb}`}`],
    spiele&&[neu?'Siegquote als Trainer':'Siegquote',`${Math.round(100*siege/spiele)} %`,`${menge(siege,'Sieg','Siege')} in ${menge(spiele,'Pflichtspiel','Pflichtspielen')}`],
    spiele&&['Punkte pro Spiel',(punkte/spiele).toFixed(2).replace('.',','),`${menge(summe('remis'),'Unentschieden','Unentschieden')}, ${menge(summe('niederlagen'),'Niederlage','Niederlagen')}`],
    lizenz&&['Trainerlizenz',lizenz.name.replace(/-Lizenz$/,''),/^\d/.test(lizenz.erworben)?`seit ${lizenz.erworben}`:lizenz.erworben],
    titel.length&&['Titel',String(titel.length),titel.at(-1).name]
  ].filter(Boolean).slice(0,4);
  el('nuWerte').innerHTML=werte.map(([name,wert,zusatz],i)=>`<div${n&&!i?' class="lang"':''}><dt>${esc(name)}</dt><dd><strong>${esc(wert)}</strong><span>${esc(zusatz)}</span></dd></div>`).join('');
  el('nuWerte').style.setProperty('--felder',werte.length);

  /* --- Das Neueste: Zeitung, Torjäger, Notiz --- */
  const blatt=[...(K.presse||[])].sort(neuZuerst)[0],notiz=[...(K.notizen||[])].sort(neuZuerst)[0];
  const schuetze=(a?.kader||[]).filter(z=>z[4]&&!(K.probetraining||[]).includes(z[0])).sort((x,y)=>y[4]-x[4]||x[3]-y[3])[0];
  const zu=schuetze&&window.FM_DOSSIER?.(schuetze[0]),figur=zu&&zu.split('name=')[1],nach=schuetze?.[0].split(' ').slice(1).join(' ')||schuetze?.[0];
  const kacheln=[
    blatt&&`<a class="nu-blatt" href="spielberichte.html#presse-${esc(blatt.datum)}"><p class="nu-kopf"><b>${esc(blatt.blatt)}</b><span>${esc(blatt.erschienen)}</span></p><h2>${esc(blatt.titel)}</h2><p class="nu-unter">${esc(blatt.unterzeile)}</p><p class="nu-satz">${esc(blatt.text?.[0])}</p><span class="nu-mehr">Bericht lesen</span></a>`,
    schuetze&&`<${zu?`a href="${esc(zu)}"`:'div'} class="nu-spieler" style="--n:${nach.length}"><h2><span>${esc(schuetze[0].slice(0,schuetze[0].length-nach.length).trim())}</span>${esc(nach)}</h2>${figur?`<img src="assets/bilder/spieler/${esc(figur)}.webp" loading="lazy" alt="">`:''}<p><strong>${schuetze[4]}</strong><span>${schuetze[4]===1?'Tor':'Tore'} in ${menge(schuetze[3],'Pflichtspiel','Pflichtspielen')}<br>Bester Torschütze ${esc(a.saison)}</span></p></${zu?'a':'div'}>`,
    notiz&&`<a class="nu-notiz" href="notizen.html#notiz-${esc(notiz.datum)}"><p class="nu-ort">${esc(notiz.ort)}, ${esc(notiz.datumText)}</p><h2>${esc(notiz.titel)}</h2><p class="nu-satz">${esc(notiz.text.slice(0,neu?5:2).join(' '))}</p><p class="nu-name">Elias</p><span class="nu-mehr">Notiz lesen</span></a>`
  ].filter(Boolean);
  el('nuNeues').innerHTML=kacheln.join('');el('nuNeues').hidden=!kacheln.length;el('nuNeues').dataset.zahl=kacheln.length;
  el('nuNeues').querySelectorAll('img').forEach(b=>b.addEventListener('error',()=>b.remove(),{once:true}));

  /* --- Der vorige Verein in seinen eigenen Farben --- */
  const vorher=stationen.filter(s=>s.bis).at(-1),vk=vorher&&(K.stationen||[]).find(s=>s.verein===vorher.verein),vf=vk?.archiv&&vk.farben;
  if(jetzt&&vorher&&vf){
    const t=titel.filter(t=>t.verein===vorher.verein);
    el('nuArchiv').hidden=false;el('nuArchiv').style.cssText=`--av:${vf.dunkel};--at:${vf.tief};--al:${vf.licht}`;
    el('nuArchiv').innerHTML=`<div><h2>${esc(vorher.verein)}</h2><p class="nu-zeit">${esc(vorher.von)} bis ${esc(vorher.bis)}</p><p class="nu-satz2">${t.map(t=>`${esc(t.name)} ${esc(t.saison)}. `).join('')}Alle Saisons, Berichte und Spiele aus dieser Zeit bleiben im Archiv.</p><p class="nu-wege"><a class="voll" href="${esc(vk.archiv.seite)}">Zum ${esc(vk.archiv.name)}</a></p></div>
      <dl>${[['Pflichtspiele',vorher.spiele],['Siege',vorher.siege],['Unentschieden',vorher.remis],['Niederlagen',vorher.niederlagen],['Tore',`${vorher.tore}:${vorher.gegentore}`]].map(([x,y])=>`<div><dt>${x}</dt><dd>${y}</dd></div>`).join('')}</dl>`;
  }

  /* --- Der Weg: Orte aus data/orte.js, dazu Stationen, die dort noch fehlen, am Ende die offene nächste --- */
  const orte=window.FM_ORTE?.stationen||[];
  const dauer=s=>s.bis?`${s.von} bis ${s.bis}`:`seit ${s.von}`;
  const schritte=[...orte.map(o=>{const s=stationen.find(t=>t.verein===o.verein);return [o.ort,o.verein,s?.bis?dauer(s):o.zeit];}),...stationen.filter(s=>!orte.some(o=>o.verein===s.verein)).map(s=>[s.verein,s.verein,dauer(s)])];
  const vertrag=(K.stationen||[]).find(s=>s.verein===jetzt?.verein)?.vertrag?.ende;
  el('nuWeg').innerHTML=schritte.map(([ort,verein,zeit])=>{
    const erfolge=titel.filter(t=>verein&&t.verein===verein).map(t=>`${t.name} ${t.saison}`);
    return `<li${verein&&verein===jetzt?.verein?' class="jetzt" aria-current="step"':''}><b>${esc(ort)}</b><span>${esc(verein&&verein!==ort?`${verein}, ${zeit}`:zeit)}</span>${erfolge.map(e=>`<em>${esc(e)}</em>`).join('')}</li>`;
  }).join('')+`<li class="offen"><b>${jetzt?'Wie es weitergeht':'Der nächste Verein'}</b><span>${jetzt?vertrag?`Vertrag bis ${+vertrag.slice(8)}. ${MONATE[vertrag.slice(5,7)-1]} ${vertrag.slice(0,4)}`:'offen':'Elias sucht'}</span></li>`;

  /* Im Sommer stellt assets/start.js den Trainer mit seiner Bilanz vor, der Text gehört dann zum Porträt unten */
  const bilanz=document.querySelector('.club-hero [data-wert="heldText"]')?.textContent;
  if(document.body.classList.contains('sommer')&&bilanz)document.querySelector('.nu-wer').textContent=bilanz;
})();
