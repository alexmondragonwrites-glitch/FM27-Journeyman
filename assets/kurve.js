/* Kaikante. Zeichnet kurve.html und stellt FM_KURVENPAAR bereit: die beiden besten Beiträge zu einem Spieltag für Startseite und Spielbericht.
   Alle Texte stehen in data/kurve.js. */
(()=>{
  const D=window.FM_KURVE;if(!D)return;
  const esc=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const MONATE=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],TAGE=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
  const tag=d=>`${TAGE[new Date(d+'T00:00Z').getUTCDay()]}, ${+d.slice(8)}. ${MONATE[d.slice(5,7)-1]}`;
  const zeichen=k=>`<span class="ku-zeichen ${D.konten[k].art||'fan'}"${D.konten[k].farbe?` style="--f:${D.konten[k].farbe}"`:''} aria-hidden="true">${esc(D.konten[k].kurz)}</span>`;
  const uhr=(b,t)=>`<time datetime="${b.zeit}">${b.zeit.slice(0,10)===t.datum?'':`${+b.zeit.slice(8,10)}. ${MONATE[b.zeit.slice(5,7)-1]}, `}${b.zeit.slice(11)} Uhr</time>`;
  const herz=n=>`<span class="ku-herz"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5 4.4 13a4.8 4.8 0 0 1 6.8-6.8l.8.8.8-.8a4.8 4.8 0 0 1 6.8 6.8Z"/></svg><span class="nur-vorlesen">Gefällt </span>${n.toLocaleString('de-DE')}</span>`;
  const beitrag=(b,t,vor='')=>{
    const k=D.konten[b.konto];
    return `<article class="ku-post ${k.art||'fan'}${b.minute?' mit-minute':''}" id="${b.id}">${zeichen(b.konto)}<div>
      <p class="ku-kopf"><b>${esc(k.name)}</b>${uhr(b,t)}</p>${vor}
      ${b.minute?`<p class="ku-minute"><b>${esc(b.minute)}</b><span>${esc(b.stand)}</span></p>`:''}<p class="ku-text">${esc(b.text)}</p>
      ${b.bild?`<img src="${b.bild[0]}" alt="${esc(b.bild[1])}" loading="lazy"${/elias-/.test(b.bild[0])?' class="hoch"':''}>`:''}
      <p class="ku-fuss">${herz(b.herzen)}${b.link?`<a href="${b.link[0]}">${esc(b.link[1])}</a>`:''}</p></div></article>`;
  };

  /* Zwei Beiträge für andere Seiten, leer ohne Einträge zu diesem Tag */
  window.FM_KURVENPAAR=datum=>{
    const t=D.tage.find(t=>t.datum===datum),b=t?.beitraege.filter(b=>b.best).slice(0,2)||[];
    return b.length?`<div class="ku-ecke"><div class="ku-eckkopf"><h2>Auf der Kaikante</h2><p>Erfundene Fans zum Spieltag</p><a href="kurve.html#tag-${datum}">Alle Beiträge</a></div>${b.map(b=>`<a class="ku-kurz" href="kurve.html#${b.id}"><q>${esc(b.text)}</q><span>${zeichen(b.konto)}<b>${esc(D.konten[b.konto].name)}</b></span></a>`).join('')}</div>`:'';
  };

  const strom=document.getElementById('strom');if(!strom)return;
  const spiele=new Map((window.FM_SPIELE||[]).map(s=>[s[0],s])),auswahl=document.getElementById('leute');
  const kopf=t=>{
    const s=spiele.get(t.datum);
    return `<header class="ku-tag" id="tag-${t.datum}"><p>${tag(t.datum)}</p><h2>${esc(t.titel)}</h2>${s?`<a href="spiel.html?tag=${t.datum}"><span>${esc(s[1]?s[7]:s[2])}</span><b>${s[1]?`${s[3]}:${s[4]}`:`${s[4]}:${s[3]}`}</b><span>${esc(s[1]?s[2]:s[7])}</span></a>`:''}</header>`;
  };
  function zeige(konto){
    strom.innerHTML=[...D.tage].reverse().map(t=>{
      const liste=[...t.beitraege].sort((a,b)=>a.zeit.localeCompare(b.zeit));
      const inhalt=konto?liste.filter(b=>b.konto===konto).map(b=>{const q=liste.find(x=>x.id===b.antwort);return beitrag(b,t,q?`<p class="ku-bezug">Antwort an ${esc(D.konten[q.konto].name)}: „${esc(q.text.length>90?q.text.slice(0,88).replace(/\s\S*$/,'')+' …':q.text)}“</p>`:'');}).join('')
        :liste.filter(b=>!b.antwort).map(b=>{const a=liste.filter(x=>x.antwort===b.id);return beitrag(b,t)+(a.length?`<div class="ku-antworten">${a.map(x=>beitrag(x,t)).join('')}</div>`:'');}).join('');
      return inhalt?`<section>${kopf(t)}${inhalt}</section>`:'';
    }).join('');
    auswahl.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.konto||'')===(konto||''))));
  }
  const anzahl=k=>D.tage.reduce((n,t)=>n+t.beitraege.filter(b=>!k||b.konto===k).length,0);
  auswahl.innerHTML=`<button type="button"><b>Alle Beiträge</b><small>${anzahl()} bisher</small></button>`+Object.entries(D.konten).filter(([k])=>anzahl(k)).map(([k,v])=>`<button type="button" data-konto="${k}">${zeichen(k)}<span><b>${esc(v.name)}</b><small>${esc(v.info)}</small></span></button>`).join('');
  auswahl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;zeige(b.dataset.konto);strom.scrollIntoView({behavior:'instant',block:'start'});});
  zeige();
  const springe=()=>{if(location.hash.length<2)return;if(!document.getElementById(location.hash.slice(1)))zeige();document.getElementById(location.hash.slice(1))?.scrollIntoView();};
  addEventListener('hashchange',springe);springe();
})();
