/* Elias' Wohnung: Rundgang durch das Modell, Woche und Jahr aus data/wohnung.js, Zahlen aus data/privatleben.js */
(()=>{
  const D=window.FM_WOHNUNG,P=window.FM_PRIVAT,W=P.wohnorte.find(w=>w.ort.startsWith('Lohne'));
  const esc=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const p=t=>`<p>${esc(t)}</p>`,titel=d=>window.FM_KARRIERE.notizen.find(n=>n.datum===d)?.titel;
  const zu=d=>titel(d)?`<a href="notizen.html#notiz-${d}">Notiz „${esc(titel(d))}“</a>`:'';
  const buehne=document.getElementById('buehne'),raum=buehne.querySelector('.wo-raum'),tafel=document.getElementById('tafel'),N=D.plaetze.length;
  raum.insertAdjacentHTML('beforeend',D.plaetze.map((o,i)=>`<button type="button" class="wo-punkt${o.rechts?' rechts':''}" data-nr="${i}" style="left:${o.punkt[0]}%;top:${o.punkt[1]}%"><i></i><span>${esc(o.name)}</span></button>`).join(''));
  let jetzt=-1;
  function fahre(){
    const b=buehne.clientWidth,h=buehne.clientHeight,rb=raum.offsetWidth,rh=raum.offsetHeight,o=D.plaetze[jetzt];
    const z=o?(b<700?2.7:2.35):1,mitte=(ziel,sicht,ganz)=>Math.min(0,Math.max(sicht-ganz,sicht/2-ziel));
    const x=o?mitte(o.punkt[0]/100*rb*z,b,rb*z):(b-rb)/2,y=o?mitte(o.punkt[1]/100*rh*z,h,rh*z):0;
    raum.style.transform=`translate(${x}px,${y}px) scale(${z})`;raum.style.setProperty('--z',z);
  }
  function waehle(n){
    jetzt=n;const o=D.plaetze[n];
    buehne.classList.toggle('nah',!!o);
    raum.querySelectorAll('.wo-punkt').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.nr===n)));
    tafel.innerHTML=o?`<h2>${esc(o.name)}</h2><p class="wo-zeile">${esc(o.zeile)}</p>${o.text.map(p).join('')}${o.link?`<p>${zu(o.link[0])}</p>`:''}`:p(D.einleitung);
    document.getElementById('weiter').textContent=o?'Weiter':'Rundgang beginnen';
    document.getElementById('ganz').hidden=!o;document.getElementById('zurueck').hidden=!o;
    fahre();
  }
  raum.addEventListener('click',e=>{const b=e.target.closest('button');if(b)waehle(+b.dataset.nr===jetzt?-1:+b.dataset.nr);});
  document.getElementById('weiter').onclick=()=>waehle((jetzt+1)%N);
  document.getElementById('zurueck').onclick=()=>waehle((jetzt-1+N)%N);
  document.getElementById('ganz').onclick=()=>{waehle(-1);document.getElementById('weiter').focus({preventScroll:true});};
  addEventListener('keydown',e=>{if(e.key==='Escape'&&jetzt>=0&&!document.querySelector('dialog[open]'))waehle(-1);});
  addEventListener('resize',fahre);waehle(-1);requestAnimationFrame(()=>requestAnimationFrame(()=>raum.classList.add('bereit')));

  /* Hotelzimmer (data/hotel.js): Zahlen und Wohnungssuche statt Woche und Jahr */
  if(D.suche){
    document.getElementById('wohntext').innerHTML=`
  <section class="sd-zahlen"><dl class="section-wrap">${D.zahlen.map(([z,t])=>`<div><dt>${esc(t)}</dt><dd>${esc(z)}</dd></div>`).join('')}</dl></section>
  <section class="section-wrap wo-suche"><h2>${esc(D.suche.titel)}</h2><div>${D.suche.text.map(p).join('')}<p class="wo-wege">${D.suche.links.map(([h,t])=>`<a href="${esc(h)}">${esc(t)}</a>`).join('')}</p></div>
    <p class="wo-hinweis">${esc(D.hinweis)} Möbelmodelle und Oberflächen: <a href="https://polyhaven.com">Poly Haven</a> (CC0).</p></section>`;
    return;
  }
  const B=P.budgets.filter(b=>b.wohnung===W.ab).at(-1),anteil=Math.round(W.warm/B.netto*100);
  document.getElementById('wohntext').innerHTML=`
  <section class="sd-zahlen"><dl class="section-wrap">${[[W.flaeche+' m²',W.zimmer+' Zimmer mit Balkon'],[W.warm+' €',`Warmmiete, ${anteil} % seines Nettogehalts`],['14','Stufen bis zu Neles Tür'],['19 Uhr','jeden Donnerstag Deutsch und Niederländisch']].map(([z,t])=>`<div><dt>${esc(t)}</dt><dd>${esc(z)}</dd></div>`).join('')}</dl></section>
  <section class="section-wrap wo-donnerstag"><figure><img src="assets/bilder/nele-tasse.webp" width="768" height="512" loading="lazy" alt="Eine blaue und eine sandfarbene Tasse auf einem Holztisch, daneben Karteikarten mit Spielskizzen"><figcaption>KI-generierte Szene</figcaption></figure>
    <div><h2>Der Donnerstag gehörte Nele</h2><p>Die erste halbe Stunde Deutsch, die zweite Niederländisch. Wer ins Englische wechselt, spült ab. Am ersten Abend hielt Elias zwölf Minuten durch, eine Woche später fast vierzig.</p><p>Am Anfang saß er schon um halb sieben mit Vokabelheft und zwei Stiften bereit. Wo das Heft heute ist, weiß er nicht mehr. Der Donnerstag ist geblieben.</p><p>${zu('2027-01-27')}</p></div></section>
  <section class="sd-leben wo-woche"><div class="section-wrap"><h2>Der Rest der Woche</h2><div>${D.woche.map(([t,z,x,d])=>`<article><h3>${esc(t)}</h3><div><p class="wo-zeile">${esc(z)}</p>${p(x)}<p>${zu(d)}</p></div></article>`).join('')}</div></div></section>
  <section class="section-wrap wo-jahr"><h2>Sechzehn Monate in diesem Haus</h2><ol>${D.jahr.map(([w,t,d])=>`<li><h3>${esc(w)}</h3>${p(t)}${d?`<p>${zu(d)}</p>`:''}</li>`).join('')}</ol>
    <p class="wo-hinweis">Zimmer, Balkon, Holzboden und die Dinge aus den Notizen sind belegt. Grundriss, Farben und die übrigen Möbel sind gestaltet. Möbelmodelle und Oberflächen: <a href="https://polyhaven.com">Poly Haven</a> (CC0). Mehr zu <a href="privatleben.html#budget">Miete und Budget</a> und zur <a href="stadt.html?ort=lohne">Stadt Lohne</a>.</p></section>`;
})();
