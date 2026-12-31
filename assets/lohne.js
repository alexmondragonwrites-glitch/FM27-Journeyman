/* Lohner Archiv (lohne.html): alles aus Elias' Zeit bei TuS Blau-Weiß Lohne auf einer Seite. Die Zahlen kommen aus den vorhandenen Daten,
   gepflegt werden hier nur die Verweise auf die Hintergrundtexte. */
(()=>{
  const VEREIN='TuS Blau-Weiß Lohne',KURZ='Lohne',K=window.FM_KARRIERE,S=window.FM_SPIELSTAND||{},el=document.getElementById('lohne');
  const esc=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const MONATE=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  const st=(S.stationen||[]).find(s=>s.verein===VEREIN)||{},titel=(K.titel||[]).filter(t=>t.verein===VEREIN);
  const saisons=(window.FM_SAISONS||[]).filter(s=>s.verein===VEREIN),alle=(window.FM_SPIELE||[]).filter(s=>(s[7]||KURZ)===KURZ);
  const berichte=new Set((K.presse||[]).map(p=>p.datum)),T=window.FM_SPIELER_TEXTE||{},kader=(window.FM_KADER||[]).find(v=>v.verein===VEREIN)||{da:[],weg:[]};
  /* Testspiele haben weder Liga noch Bericht und zählen in der Bilanz nicht mit */
  const spiele=alle.filter(s=>s[5]||berichte.has(s[0])),tests=alle.filter(s=>!spiele.includes(s));
  const punkte=((3*st.siege+st.remis)/st.spiele).toFixed(2).replace('.',',');
  const saisonVon=d=>{const j=+d.slice(0,4),a=d.slice(5)<'07-01'?j-1:j;return `${a}/${String(a+1).slice(2)}`;};
  const ausgang=s=>s[6]?(s[6][0]>s[6][1]?'S':'N'):s[3]>s[4]?'S':s[3]<s[4]?'N':'U',NAME={S:'Sieg',U:'Unentschieden',N:'Niederlage'};

  const saison=s=>{
    const z=s.tabelle?.find(z=>z[8]),meister=titel.some(t=>t.saison===s.saison),bester=[...(s.kader||[])].sort((a,b)=>b[4]-a[4])[0],ganz=z&&z[2]===2*(s.tabelle.length-1);
    return `<li><a href="saison.html?saison=${esc(s.id)}"><strong>${esc(s.saison)}</strong><span class="lo-platz">${meister?'Meister':z?`Platz ${z[0]}`:''}</span>
      <span class="lo-was">${esc(s.liga)}. ${z?`${z[7]} Punkte aus ${z[2]} Spielen${ganz?'':' beim Abschied'}, ${z[3]} Siege, ${z[6]} Tore.`:''}${bester?.[4]?` Bester Torschütze: ${esc(bester[0])} mit ${bester[4]} Pflichtspieltoren.`:''}</span></a></li>`;
  };
  const spiel=s=>{
    const [d,heim,gegner,wir,sie,liga,elf]=s,a=ausgang(s);
    return `<li><time datetime="${d}">${+d.slice(8)}. ${MONATE[d.slice(5,7)-1].slice(0,3)}</time><a href="spiel.html?tag=${d}"><b class="marke ${a}" title="${NAME[a]}">${a}</b><span class="lo-stand">${wir}:${sie}</span><span>${heim?'':'bei '}${esc(gegner)}${liga||!berichte.has(d)?'':' <small>Pokal</small>'}${elf?` <small>${elf.join(':')} n. E.</small>`:''}</span></a>${berichte.has(d)?`<a class="lo-bericht" href="spielberichte.html#presse-${d}" aria-label="Bericht zum Spiel gegen ${esc(gegner)}">Bericht</a>`:''}</li>`;
  };
  const jeSaison=Object.entries(Object.groupBy(spiele,s=>saisonVon(s[0])));
  const figuren=['jakob-voelkerding','ilias-splinter','marko-dedovic','jonah-wagner','leonard-bredol','lucas-reis'].filter(k=>T[k]&&[...kader.da,...kader.weg].includes(k));
  const texte=[
    ['rueckblick-2026-27.html','Die Meistersaison','Der Rückblick auf 2026/27 mit Titelrennen, Toren und Noten'],
    ['spielberichte.html#archiv-lohne','Lohner Sportbote',`${(K.presse||[]).filter(p=>/^Lohner/.test(p.blatt)).length} Ausgaben, vom ersten Spiel bis zum Abschied`],
    ['trophaeen.html','Rekorde und Trophäen','Die Meisterschale und alle Bestwerte'],
    ['wintertelefonate.html','Telefonate im Winter','Wie Fonseca, Reis und Splinter nach Lohne kamen'],
    ['wintertransfers.html','Drei Anrufe, sechs Tore','Was die drei im Frühling daraus gemacht haben'],
    ['toennies-abschied.html','Thorsten Tönnies hört auf','Der Abschied des Kapitäns']
  ];

  el.innerHTML=`
  <section class="lo-held"><img src="assets/bilder/meisterschale-2400.webp" srcset="assets/bilder/meisterschale-1400.webp 1400w,assets/bilder/meisterschale-2400.webp 2400w" sizes="100vw" alt="" fetchpriority="high">
    <div><h1>Blau-Weiß Lohne</h1><p class="lo-zeit">${esc(st.von)} bis ${esc(st.bis||'heute')}</p><p class="lo-satz">Elias’ erste Mannschaft als Cheftrainer: im ersten Jahr Meister, im zweiten oben dabei.</p></div></section>
  <dl class="lo-zahlen">${[['Pflichtspiele',st.spiele],['Siege',st.siege],['Unentschieden',st.remis],['Niederlagen',st.niederlagen],['Tore',`${st.tore}:${st.gegentore}`],['Punkte pro Spiel',punkte]].map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
  <section class="section-wrap lo-saisons"><h2>Zwei Saisons</h2><ul>${saisons.map(saison).join('')}</ul></section>
  <section class="lo-elf"><div class="section-wrap"><div class="lo-kopf"><h2>Die Mannschaft</h2><p>${kader.da.length+kader.weg.length} Spieler hatten unter Elias ein Dossier. <a href="dossier.html?verein=lohne">Alle ansehen</a></p></div>
    <ul>${figuren.map(k=>`<li><a href="dossier.html?name=${k}"><img src="assets/bilder/spieler/${k}.webp" alt="" loading="lazy"><span><small>${esc(T[k].vorname)}</small><b>${esc(T[k].nachname)}</b></span></a></li>`).join('')}</ul></div></section>
  <section class="section-wrap lo-spiele" id="spiele"><h2>Alle ${spiele.length} Pflichtspiele</h2><p>Jedes Ergebnis führt zum Spiel in 3D. Lohnes Tore stehen vorn.</p>${jeSaison.map(([j,l])=>`<h3>${j}</h3><ol>${l.map(spiel).join('')}</ol>`).join('')}${tests.length?`<h3>Testspiele</h3><ol>${tests.map(s=>spiel(s)).join('')}</ol>`:''}</section>
  <section class="lo-lesen"><div class="section-wrap"><h2>Zum Nachlesen</h2><ul>${texte.map(([h,t,x])=>`<li><a href="${h}"><strong>${esc(t)}</strong><span>${esc(x)}</span></a></li>`).join('')}</ul></div></section>
  <section class="lo-orte"><a href="stadt.html?ort=lohne"><img src="assets/bilder/stadt/lohne-1200.webp" width="1200" height="675" loading="lazy" alt=""><span><strong>Die Stadt</strong>Stadion, Bahnhof und Bäcker</span></a><a href="wohnung.html"><img src="assets/bilder/wohnung/wohnung-1600.webp" width="1600" height="900" loading="lazy" alt=""><span><strong>Die Wohnung</strong>Vierzehn Stufen über Nele</span></a></section>`;
})();
