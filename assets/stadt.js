/* Stadtporträt: Modell mit Orten, Zahlen und Texten aus data/staedte.js. Aufruf stadt.html?ort=rostock|lohne|rotterdam */
(()=>{
  const ALLE=window.FM_STAEDTE,k=new URLSearchParams(location.search).get('ort'),ort=ALLE[k]?k:Object.keys(ALLE)[0],D=ALLE[ort];
  const esc=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const p=t=>`<p>${esc(t)}</p>`,lage=([x,y])=>{const [X,Y,W]=D.bild.map(z=>z[0]*x+z[1]*y+z[2]);return `left:${(50+50*X/W).toFixed(2)}%;top:${(50-50*Y/W).toFixed(2)}%`;};
  document.title=`${D.name} | Elias van der Meer`;
  const karte=document.getElementById('weltkarte'),bild=karte.querySelector('.wk-bild'),tafel=karte.querySelector('.wk-tafel');
  karte.classList.add(ort);
  karte.querySelector('h1').textContent=D.name;
  karte.querySelector('.wk-wahl').innerHTML=Object.entries(ALLE).map(([s,d])=>`<a href="stadt.html?ort=${s}"${s===ort?' aria-current="page"':''}>${esc(d.name)}</a>`).join('')+'<a href="karriere.html">Zur Europakarte</a>';
  bild.innerHTML=`<div class="wk-ebene stadt"><img src="assets/bilder/stadt/${ort}-2400.webp" srcset="assets/bilder/stadt/${ort}-1200.webp 1200w,assets/bilder/stadt/${ort}-2400.webp 2400w" sizes="(max-width:1000px) 150vw,100vw" width="2400" height="1350" alt="Stadtmodell von ${esc(D.name)} bei Nacht, von Süden gesehen">
${D.orte.map((o,i)=>`<button type="button" class="wk-punkt${o.haupt?' jetzt':''}${o.ungefaehr?' ungefaehr':''}" data-nr="${i}" style="${o.ecke?`left:${o.ecke[0]}%;top:${o.ecke[1]}%`:lage(o.punkt)}"><i></i><span>${esc(o.name)}</span></button>`).join('')}</div>`;
  const waehle=n=>{
    const o=D.orte[n];
    tafel.innerHTML=o?`<h2>${esc(o.name)}</h2><p class="wk-zeit">${esc(o.zeile)}</p>${o.text.map(p).join('')}${o.link?`<p><a href="${esc(o.link[0])}">${esc(o.link[1])}</a></p>`:''}`:`<p class="wk-zeit">${esc(D.land)}</p>${p(D.einleitung)}`;
    bild.querySelectorAll('.wk-punkt').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.nr===n)));
  };
  bild.addEventListener('click',e=>{const b=e.target.closest('button');if(b)waehle(+b.dataset.nr);});
  waehle(-1);
  const ordne=()=>window.FM_KARTE_BESCHRIFTE(karte,bild.querySelector('.wk-ebene'));
  addEventListener('resize',ordne);ordne();document.fonts?.ready.then(ordne);

  /* Ein Feld sind so viele Menschen, wie in Lohne wohnen (rund 28.000): Rostock 204.929, Rotterdam 674.485 */
  const GROSS={Rostock:[7.3,'gut sieben Mal'],Rotterdam:[24,'24 Mal']},titel=ort==='rostock'?'Rostock ist gut sieben Mal Lohne':'Rotterdam ist 24 Mal Lohne';
  const felder=n=>'<i></i>'.repeat(Math.floor(n))+(n%1?`<i class="rest" style="--teil:${(n%1).toFixed(2)}"></i>`:'');
  document.getElementById('stadttext').innerHTML=`
  <section class="sd-zahlen"><dl class="section-wrap">${D.zahlen.map(([z,t])=>`<div><dt>${esc(t)}</dt><dd>${esc(z)}</dd></div>`).join('')}</dl></section>
  <section class="section-wrap sd-aufbau"><div><h2>${esc(D.aufbau.titel)}</h2>${D.aufbau.text.map(p).join('')}</div>
    <aside><h3>${D.teile.length} ${ort==='lohne'?'Stadtteile':ort==='rostock'?'der 31 Ortsteile':'Bezirke und Viertel'}</h3><p>${D.teile.map(esc).join(', ')}</p></aside></section>
  <section class="sd-leben"><div class="section-wrap"><h2>${esc(D.leben.titel)}</h2><div>${D.leben.text.map(p).join('')}<p class="sd-links">${D.leben.links.map(([h,t])=>`<a href="${h}">${esc(t)}</a>`).join('')}</p></div></div></section>
  <section class="section-wrap sd-vergleich"><h2>${titel}</h2><p>Jedes Feld steht für so viele Menschen, wie in Lohne wohnen.</p><div class="sd-felder" role="img" aria-label="Ein Feld für Lohne, gut sieben für Rostock, 24 für Rotterdam"><div><b>Lohne</b><span><i class="gold"></i></span></div>${Object.entries(GROSS).map(([n,[z]])=>`<div><b>${n}</b><span>${felder(z)}</span></div>`).join('')}</div>
    <p class="sd-quellen">Die Stadtdaten sind echt und beschreiben die Wirklichkeit um 2026, Elias’ Leben darin ist erfunden. Quellen: ${D.quellen.map(([t,h])=>`<a href="${esc(h)}">${esc(t)}</a>`).join(', ')}. Lage der Häuser und Straßen im Modell: <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap-Mitwirkende</a>, ODbL. Licht und viele Gebäudehöhen sind gestaltet.</p></section>`;
})();
