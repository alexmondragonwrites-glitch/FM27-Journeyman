/* Startseite im Sommer: Countdown zum Ligastart, Spielplan bis dahin, Zu- und Abgänge.
   Sobald ein Ligaspiel der neuen Saison gespielt ist, bleibt die gewohnte Startseite aus app.js stehen.
   Daten: data/spielstand.js (Spielplan, Stand), data/karriere.js (sommer), data/spieler/texte.js (Positionen, Adressen) */
(()=>{
  const K=window.FM_KARRIERE,S=window.FM_SPIELSTAND,a=S?.aktuell,W=K?.sommer,ort=document.getElementById('sommer');
  const liga=(a?.naechste||[]).filter(s=>s.wettbewerb===a.liga),start=liga[0];
  if(!ort||!start||!W||W.saison!==a.saison||a.verlauf?.length)return;

  const esc=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const MONATE=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  const TAGE=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
  const zeit=d=>{const [t,m,j]=d.split('.').map(Number);return Date.UTC(j,m-1,t);};
  const lang=d=>{const [t,m]=d.split('.').map(Number);return `${t}. ${MONATE[m-1]}`;};
  const wochentag=d=>TAGE[new Date(zeit(d)).getUTCDay()];
  const isoTag=d=>d.split('.').reverse().join('-');
  /* Gezählt wird ab dem Datum im Spiel, so wie es oben auf der Seite steht */
  const standText=document.querySelector('[data-wert="stand"]').textContent,m=/^(\d+)\. (\S+) (\d{4})/.exec(standText);
  if(!m)return;
  const heute=Date.UTC(+m[3],MONATE.indexOf(m[2]),+m[1]),tage=Math.round((zeit(start.datum)-heute)/864e5);
  if(tage<0)return;
  const zahlwort=n=>['kein','ein','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf'][n]??n;
  const gross=t=>t[0].toUpperCase()+t.slice(1);

  const T=window.FM_SPIELER_TEXTE||{},zu=n=>window.FM_DOSSIER?.(n)||'',text=n=>T[zu(n).split('name=')[1]];
  const mitFigur=W.zugaenge.filter(z=>text(z.name));
  const figur=z=>{const k=zu(z.name).split('name=')[1];return `<a href="${zu(z.name)}" aria-label="${esc(z.name)}, zum Dossier"><img src="assets/bilder/spieler/${k}.webp" alt=""></a>`;};
  const titel=tage===0?'Heute':tage===1?'1 Tag':`${tage} Tage`;

  /* Testspiele seit dem Saisonende, dann alles bis zum ersten Heimspiel */
  const gespielt=(a.ergebnisse||[]).filter(s=>s.wettbewerb==='Testspiel'&&zeit(s.datum)>=zeit(W.ab)).reverse();
  const heimstart=liga.find(s=>s.heim),bis=zeit((heimstart||start).datum);
  const plan=[...gespielt,...a.naechste.filter(s=>zeit(s.datum)<=bis)];
  const spielAuf=new Set((window.FM_SPIELE||[]).map(s=>s[0]));
  const karte=s=>{
    const abstand=Math.round((zeit(s.datum)-heute)/864e5),erstes=s===start;
    const was=erstes?'Ligastart':s===heimstart?'Erstes Heimspiel':s.wettbewerb;
    const wann=s.ergebnis?'':abstand===0?'heute':abstand===1?'morgen':abstand>0?`in ${abstand} Tagen`:'';
    const innen=`<time datetime="${isoTag(s.datum)}"><b>${+s.datum.split('.')[0]}</b>${MONATE[+s.datum.split('.')[1]-1]}</time><span class="was">${esc(was)}</span><h3>${esc(s.gegner)}</h3><p>${s.heim?'zu Hause':'auswärts'}${wann?`, ${wann}`:''}</p>${s.ergebnis?`<strong>${esc(s.ergebnis)}</strong>`:''}`;
    const link=s.ergebnis&&spielAuf.has(isoTag(s.datum));
    return `<li class="${erstes?'start':''}${s.ergebnis?' gespielt':''}">${link?`<a href="spiel.html?tag=${isoTag(s.datum)}">${innen}<em>Das Spiel in 3D</em></a>`:`<div>${innen}</div>`}</li>`;
  };
  const wechsel=(z,ziel)=>{const l=zu(z.name),t=text(z.name),inhalt=`<b>${esc(z.name)}</b><span>${esc([ziel?'':t?.rolle,z.hinweis].filter(Boolean).join(', '))}</span>`;return `<li>${l?`<a href="${l}">${inhalt}</a>`:`<div>${inhalt}</div>`}</li>`;};

  const wirKurz=esc((window.FM_ORTE?.stationen||[]).find(s=>s.verein===a.verein)?.kurz||a.verein);
  ort.hidden=false;
  document.body.classList.add('sommer');
  ort.innerHTML=`
  <section class="st-buehne">
    <div class="st-grund" aria-hidden="true"></div>
    <h1><span class="st-zahl" style="--n:${titel.length}">${titel}</span><span class="st-bis">${tage?"bis zum":"ist"} Ligastart</span></h1>
    <div class="st-reihe">${mitFigur.map(figur).join('')}</div>
    <div class="st-vorn"><p>${wochentag(start.datum)}, ${lang(start.datum)}<b>${start.heim?`${wirKurz} – ${esc(start.gegner)}`:`${esc(start.gegner)} – ${wirKurz}`}</b></p><p>${esc(a.liga)} ${esc(a.saison)}<small>Stand im Spiel: ${esc(standText)}</small></p></div>
  </section>
  <section class="st-plan"><div class="section-wrap"><h2>Der Weg nach ${esc(W.startort)}</h2><ol tabindex="0" aria-label="Spiele bis zum ersten Heimspiel">${plan.map(karte).join('')}</ol></div></section>
  <section class="section-wrap st-wechsel">
    <div><h2>${gross(zahlwort(W.zugaenge.length))} Neue</h2><p>${esc(W.text)}</p><ul>${W.zugaenge.map(z=>wechsel(z)).join('')}</ul><a class="arrow-link" href="dossier.html">Die ganze Mannschaft →</a></div>
    <div class="st-weg"><h2>Nicht mehr dabei</h2><ul>${W.abgaenge.map(z=>wechsel(z,true)).join('')}</ul></div>
  </section>`;

  /* Der alte Kopf rückt darunter und stellt den Trainer vor */
  const held=document.querySelector('.club-hero'),st=S.stationen?.find(s=>!s.bis),meister=(K.titel||[]).at(-1);
  ort.after(held);
  held.querySelector('.kicker').textContent=st?.verein||'';
  const h=document.createElement('h2');h.textContent='Elias van der Meer';held.querySelector('h1').replaceWith(h);
  if(st)held.querySelector('[data-wert="heldText"]').textContent=`Seit dem ${st.von} ist er Cheftrainer bei ${st.verein}. ${st.siege} Siege, ${st.remis} Unentschieden und ${st.niederlagen} Niederlagen später geht er${meister?` als ${meister.name}`:''} in die ${a.liga}.`;
  document.getElementById('lagefelder').hidden=true;

  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const buehne=ort.querySelector('.st-buehne');let wartet=false,mx=0;
  const setze=()=>{wartet=false;buehne.style.setProperty('--mx',mx.toFixed(3));buehne.style.setProperty('--s',Math.min(1,scrollY/innerHeight).toFixed(3));};
  const bald=()=>{if(!wartet){wartet=true;requestAnimationFrame(setze);}};
  buehne.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth-.5;bald();}});
  addEventListener('scroll',bald,{passive:true});
})();
