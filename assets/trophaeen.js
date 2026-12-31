/* Trophäenschrank und Rekordtafel (trophaeen.html)
   Fächer: vitrine und traeume in data/karriere.js. Rekorde: data/rekorde.js, geschrieben von monitor/rekorde.py. */
(()=>{
  const K=window.FM_KARRIERE,R=window.FM_REKORDE,ziel=document.getElementById('trophaeen');
  if(!K||!ziel)return;
  const esc=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const MONATE=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  const tag=(d,mitJahr=true)=>{const [j,m,t]=d.split('-');return `${+t}.&nbsp;${MONATE[m-1]}${mitJahr?` ${j}`:''}`;};
  const spanne=([a,b])=>`${tag(a,a.slice(0,4)!==b.slice(0,4))} bis ${tag(b)}`;
  const liste=t=>t.length<2?t.join(''):`${t.slice(0,-1).join(', ')} und ${t.at(-1)}`;

  const stueck=v=>`<li class="f-${esc(v.fach)}"><a href="${esc(v.link)}"><img src="assets/bilder/vitrine/${esc(v.fach)}.webp" alt="${esc(v.alt)}"><span class="schild"><strong>${esc(v.titel)}</strong>${esc(v.text)}</span></a></li>`;
  const offen=(K.traeume||[]).filter(t=>t.status!=='erreicht');
  const platz=(t,i)=>{const breit=i%3===1;return `<li class="leer-fach"><img src="assets/bilder/vitrine/leer${breit?'-breit':''}.webp" alt=""><p>${esc(t.text)}</p></li>`;};

  const name=n=>{const zu=window.FM_DOSSIER?.(n);return zu?`<a href="${zu}">${esc(n)}</a>`:esc(n);};
  const spiel=s=>`<a href="spiel.html?tag=${s.datum}">${s.heim?'gegen':'bei'} ${esc(s.gegner)}</a>`;
  const zeile=z=>{
    const wann=z.spiele.length?z.spiele.map(s=>`${spiel(s)}${z.titel==='Höchster Sieg'?'':` (${s.ergebnis.join(':')})`}, ${tag(s.datum)}`):(z.von_bis||[]).map(spanne);
    const kopf=z.wer.length?liste(z.wer.map(name)):'';
    return `<li><h3>${esc(z.titel)}</h3><div>${kopf?`<b>${kopf}</b>`:''}${wann.map(w=>`<span>${w}</span>`).join('')}</div><p><strong>${esc(z.wert)}</strong>${z.einheit?` ${esc(z.einheit)}`:''}</p></li>`;
  };
  const VEREINE=(R?.vereine||(R?.rekorde?[R]:[])).filter(v=>v.rekorde?.length).reverse();   // der aktuelle Verein zuerst
  const tafel=(v,titel,gruppe)=>`<section class="tafel"><h2>${titel}</h2><ol>${v.rekorde.filter(z=>z.gruppe===gruppe).map(zeile).join('')}</ol></section>`;

  ziel.innerHTML=`
  <section class="raum"><div class="raum-innen">
    <h1>Trophäenschrank</h1>
    <ul class="schrank">${(K.vitrine||[]).map(stueck).join('')}${offen.map(platz).join('')}</ul>
    <p class="raum-hinweis">In den leeren Fächern stehen die Träume, die Elias noch vor sich hat. Schale, Ball und Urkunde sind gestaltet, die Erfolge dahinter stammen aus dem Spiel.</p>
  </div></section>
  ${VEREINE.map(v=>`<section class="tafeln"${v.kurz?` id="rekorde-${esc(v.kurz.toLowerCase().replace(/[^a-z]+/g,'-'))}"`:''}><div class="raum-innen">${v.verein?`<h2 class="tafeln-verein">Rekorde mit ${esc(v.verein)}</h2>`:''}<p class="tafeln-text">${v.spiele} ${v.spiele===1?'Pflichtspiel':'Pflichtspiele'} unter Elias, vom ${tag(v.von)} bis zum ${tag(v.bis)}. Testspiele zählen nicht mit.</p><div class="tafel-paar">${tafel(v,'Rekorde der Spieler','spieler')}${tafel(v,'Rekorde der Mannschaft','mannschaft')}</div></div></section>`).join('')}`;
})();
