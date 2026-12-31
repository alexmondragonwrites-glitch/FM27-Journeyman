/* Spielberichte als Zeitung: oben die gewählte Ausgabe, darunter das Archiv. Adresse einer Ausgabe: spielberichte.html#presse-<Datum> */
(()=>{
  const esc=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const MONATE=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  const FOTOS=window.FM_PRESSEFOTOS||{},SPIELE=new Map((window.FM_SPIELE||[]).map(s=>[s[0],s]));
  const alle=[...(window.FM_KARRIERE?.presse||[])].sort((a,b)=>b.datum.localeCompare(a.datum));   // neueste zuerst
  const blatt=document.getElementById('ausgabe'),liste=document.getElementById('archivliste'),vor=document.getElementById('vorige'),nach=document.getElementById('naechste');
  if(!alle.length||!blatt)return;
  /* Lohner Ausgaben enden mit dem Abschied, danach berichtet das Rostocker Blatt */
  const lohne=p=>/^Lohner/.test(p.blatt);
  /* Noch kein eigenes Pressebild: das Stadion oder der Hafen */
  const bild=(p,klein='')=>FOTOS[p.datum]||lohne(p)?`assets/bilder/presse/${FOTOS[p.datum]?p.datum:'ohne-bild'}${klein}.webp`:'assets/bilder/hafen/rostock-1280.webp';
  const ziel=p=>`#presse-${p.datum}`;
  const tag=d=>{const [,m,t]=d.split('-');return `${+t}. ${MONATE[m-1]}`;};
  const partie=p=>{
    const s=SPIELE.get(p.datum);if(!s)return null;
    const [,heim,gegner,wir,sie,,elf,verein='Lohne']=s;
    return {links:heim?verein:gegner,rechts:heim?gegner:verein,stand:heim?`${wir}:${sie}`:`${sie}:${wir}`,elf:elf?(heim?elf:[...elf].reverse()).join(':'):''};
  };
  /* „LOHNE. Text“ → Ortsmarke hervorheben */
  const absatz=t=>{const m=/^([A-ZÄÖÜẞ][A-ZÄÖÜẞ\-/ ]{2,}\.)\s/.exec(t);return m?`<p><b class="ortsmarke">${esc(m[1])}</b> ${esc(t.slice(m[0].length))}</p>`:`<p>${esc(t)}</p>`;};
  /* „Tore: …. Schüsse: …. Gelb: ….“ in einzelne Zeilen teilen; was nicht passt, bleibt ein Satz */
  const zahlen=t=>{
    const teile=String(t||'').split(/(?<=\.)\s+(?=[A-ZÄÖÜx][^.:]{1,42}:\s)/);
    return teile.map(x=>{const m=/^([^.:]{2,43}):\s+([\s\S]+)$/.exec(x);return m?`<div><dt>${esc(m[1])}</dt><dd>${esc(m[2].replace(/\.$/,''))}</dd></div>`:`<div><dd>${esc(x)}</dd></div>`;}).join('');
  };
  const anreisser=p=>`<li><a href="${ziel(p)}"><img src="${bild(p,'-klein')}" width="420" height="280" loading="lazy" alt=""><strong>${esc(p.titel)}</strong><span>${tag(p.datum)}</span></a></li>`;

  function zeige(p,wechsel){
    const i=alle.indexOf(p),s=partie(p),foto=FOTOS[p.datum],sonder=/Sonderausgabe/.test(p.blatt),nummer=alle.slice(i).filter(q=>lohne(q)===lohne(p)).length;
    const nachbarn=[alle[i+1],alle[i+2],alle[i-1]].filter(Boolean).slice(0,2);
    blatt.classList.toggle('sonder',sonder);
    blatt.innerHTML=`<header class="blattkopf"><p class="blattname" style="--n:${p.blatt.replace(/ · Sonderausgabe$/,'').length}">${esc(p.blatt.replace(/ · Sonderausgabe$/,''))}</p><p class="blattzeile"><span>${esc(p.erschienen)}</span>${sonder?'<strong>Sonderausgabe</strong>':''}<span>Ausgabe ${nummer}</span></p></header>
<h2>${esc(p.titel)}</h2><p class="unterzeile">${esc(p.unterzeile)}</p>
<div class="satz">
<figure><img src="${bild(p)}" width="1200" height="800" alt=""><figcaption>${esc(foto||(lohne(p)?'Symbolbild: das Heinz-Dettmer-Stadion unter Flutlicht.':'Symbolbild: Rostock bei Nacht.'))}</figcaption></figure>
<div class="spalten">${p.text.map(absatz).join('')}</div>
<aside>${s?`<div class="endstand"><span>${esc(s.links)}</span><strong>${s.stand}</strong><span>${esc(s.rechts)}</span>${s.elf?`<small>${s.elf} im Elfmeterschießen</small>`:''}</div>`:''}
${p.daten?`<h3>${s?'Zahlen zum Spiel':'Zum Thema'}</h3><dl>${zahlen(p.daten)}</dl>`:''}
${s?`<p class="zum-spiel"><a href="spiel.html?tag=${p.datum}">Das Spiel in 3D ansehen</a></p>`:''}
${nachbarn.length?`<h3>Aus anderen Ausgaben</h3><ul class="anreisser">${nachbarn.map(anreisser).join('')}</ul>`:''}</aside>
</div>`;
    document.getElementById('kurvenecke').innerHTML=lohne(p)?'':window.FM_KURVENPAAR?.(p.datum)||'';
    const setze=(a,q,text)=>{a.textContent=text;if(q){a.href=ziel(q);a.title=q.titel;a.removeAttribute('aria-disabled');}else{a.removeAttribute('href');a.removeAttribute('title');a.setAttribute('aria-disabled','true');}};
    setze(vor,alle[i+1],'Vorige Ausgabe');setze(nach,alle[i-1],'Nächste Ausgabe');
    liste.querySelectorAll('a').forEach(a=>a.hash===ziel(p)?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
    if(wechsel){
      blatt.classList.remove('neu','zurueck');void blatt.offsetWidth;blatt.classList.add(wechsel<0?'zurueck':'neu');
      document.querySelector('.blaettern').scrollIntoView({behavior:'instant'});blatt.focus({preventScroll:true});
    }
  }

  const mini=q=>{
    const s=partie(q);
    return `<li><a href="${ziel(q)}"><span class="mini${/Sonderausgabe/.test(q.blatt)?' sonder':''}"><span class="mini-kopf">${esc(q.blatt.replace(/ · .*/,''))}</span><strong>${esc(q.titel)}</strong><img src="${bild(q,'-klein')}" width="420" height="280" loading="lazy" alt=""><i aria-hidden="true"></i></span><span class="mini-fuss">${s?`<b>${esc(s.links)} – ${esc(s.rechts)} ${s.stand}</b>`:''}<span>${tag(q.datum)} ${q.datum.slice(0,4)}</span></span></a></li>`;
  };
  const neu=alle.filter(q=>!lohne(q)),alt=alle.filter(lohne),abschied=(window.FM_KARRIERE.stationen||[]).some(s=>s.archiv&&s.bis)||!!window.FM_SPIELSTAND?.stationen?.some(s=>s.bis);
  liste.innerHTML=`${neu.length?`<h3>${esc(neu[0].blatt.replace(/ · .*/,''))}</h3><ul>${neu.map(mini).join('')}</ul>`:''}${alt.length?`<h3 id="archiv-lohne">Lohner Sportbote${abschied?', Archiv':''}</h3><ul>${alt.map(mini).join('')}</ul>`:''}`;

  let jetzt=null;
  const gewaehlt=()=>alle.find(p=>ziel(p)===location.hash);
  const stelle=erstes=>{
    const p=gewaehlt();
    if(!p&&jetzt)return;                       // #archiv oder Ähnliches: Ausgabe bleibt liegen
    const neu=p||alle[0],richtung=erstes?(p?1:0):alle.indexOf(neu)<=alle.indexOf(jetzt)?1:-1;
    jetzt=neu;zeige(neu,richtung);
  };
  addEventListener('hashchange',()=>stelle(false));
  addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest?.('input,dialog'))return;
    const q=alle[alle.indexOf(jetzt)+(e.key==='ArrowLeft'?1:e.key==='ArrowRight'?-1:NaN)];
    if(q){e.preventDefault();location.hash=ziel(q);}
  });
  stelle(true);
})();
