/* Suche über Spieler, Spiele, Berichte, Notizen und Chronik. app.js setzt den Knopf in den Kopf und lädt diese Datei beim ersten Öffnen. */
(()=>{
  const esc=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const MONATE=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  const lade=(datei,da)=>da()?Promise.resolve():new Promise((ok,weg)=>{const s=document.createElement('script');s.src=datei;s.onload=ok;s.onerror=()=>weg(new Error(datei));document.head.append(s);});

  /* Vereinfacht Text zum Vergleichen: Völkerding, Voelkerding und volkerding sind dasselbe. ort[i] = Stelle im Original. */
  function einfach(text){
    let s='';const ort=[];
    for(let i=0;i<text.length;i++){
      const z=text[i].toLowerCase().replace('ß','ss').replace('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'');
      for(const b of z){
        if(b==='e'&&/[aou]$/.test(s)&&!/[aeou][aou]$/.test(s))continue;
        s+=/[a-z0-9:]/.test(b)?b:' ';ort.push(i);
      }
    }
    return {s,ort};
  }
  const wortanfang=(s,w,ab=0)=>{for(let i=s.indexOf(w,ab);i>=0;i=s.indexOf(w,i+1))if(!i||s[i-1]===' ')return i;return -1;};

  let eintraege,woerter;
  function sammle(){
    const K=window.FM_KARRIERE||{},T=window.FM_SPIELER_TEXTE||{},X=window.FM_SPIELTEXTE||{},liste=[];
    const tag=d=>{const [j,m,t]=d.split('-');return t?`${+t}. ${MONATE[m-1]} ${j}`:m?`${MONATE[m-1]} ${j}`:j;};
    const zahlen=d=>{const [j,m,t]=d.split('-');return t?`${t}.${m}.${j} ${+t}.${+m}.${j}`:'';};
    const dazu=(art,titel,neben,absaetze,link,datum='',bild='')=>{
      const text=absaetze.filter(Boolean).map(String);
      liste.push({art,titel,neben,link,datum,bild,text,t:einfach(titel),n:einfach(`${neben} ${zahlen(datum)}`).s,k:text.map(einfach)});
    };
    for(const [k,s] of Object.entries(T))dazu('Spieler',`${s.vorname} ${s.nachname}`.trim(),s.rolle,[s.zeile,...(s.text||[]),...Object.values(s.worte||{}),...(s.momente||[]).map(m=>`${m[1]}. ${m[2]}`)],`dossier.html?name=${k}`,'',`assets/bilder/spieler/${k}.webp`);
    for(const [d,heim,gegner,wir,sie,,elf,verein='Lohne'] of window.FM_SPIELE||[]){
      const x=X[d]||{};
      dazu('Spiele',heim?`${verein} – ${gegner} ${wir}:${sie}`:`${gegner} – ${verein} ${sie}:${wir}`,`${tag(d)}${elf?', Elfmeterschießen':''}`,[x.kopf,x.unterzeile,...Object.values(x.titel||{}),...Object.values(x.texte||{}),x.schluss&&`${x.schluss.titel}. ${x.schluss.text}`],`spiel.html?tag=${d}`,d);
    }
    for(const p of K.presse||[])dazu('Berichte',p.titel,`${p.blatt}, ${tag(p.datum)}`,[p.unterzeile,...p.text,p.daten],`spielberichte.html#presse-${p.datum}`,p.datum);
    for(const n of K.notizen||[])dazu('Notizen',n.titel,`${n.ort}, ${n.datumText}`,n.text,`notizen.html#notiz-${n.datum}`,n.datum);
    for(const c of K.chronik||[])if(!/#(presse|notiz)-/.test(c.link||''))dazu('Chronik',c.titel,`${c.kategorie}, ${c.datumText||tag(c.datum)}`,[c.text],c.link||'karriere.html#chronik-titel',c.datum);
    for(const [titel,neben,link,worte] of [
      ['Trophäenschrank und Rekorde','Titel und Bestwerte','trophaeen.html','Meisterschale Rekordtafel Pokal Rekord Trophäe Auszeichnung'],
      ['Saisonrückblick 2026/27','Meistersaison','rueckblick-2026-27.html','Meister Titelrennen Noten Rückblick'],
      ['Kaikante','Stimmen der Fans und Meldungen des Vereins','kurve.html','Kaikante Social Media Fans Beiträge Reaktionen Kommentare Netzwerk'],
      ['Lohner Archiv','TuS Blau-Weiß Lohne, 2026 bis 2027','lohne.html','Lohne Blau-Weiß Archiv Meister Saisons Berichte Mannschaft früher'],
      ['Saison 2027/28 in Lohne','Tabelle, Spiele und Kader','saison.html?saison=2027-28','Tabelle Torjäger Ergebnisse Regionalliga Nord Lohne'],
      ['Saison 2026/27 in Lohne','Tabelle, Spiele und Kader','saison.html?saison=2026-27','Tabelle Torjäger Ergebnisse Niedersachsenliga Oberliga'],
      ['Laufende Saison','Spielplan, Tabelle und Kader','saison.html','Spielplan Tabelle Kader 2. Bundesliga Rostock Hansa nächste Spiele'],
      ['Mannschaft','Hansa Rostock, alle Dossiers','dossier.html','Kader Spieler Aufstellung Rostock Hansa'],
      ['Lohner Mannschaft','Blau-Weiß Lohne, alle Dossiers','dossier.html?verein=lohne','Kader Spieler Aufstellung Lohne'],
      ['Trainerdossier','Elias van der Meer','trainer.html','Elias Trainer Taktik Spielidee Attribute Lebenslauf'],
      ['Karriere','Stationen, Bewerbungen und Lizenzen','karriere.html','Vertrag Gehalt Lizenz Bewerbung Träume Titel Karte Europakarte Auswärtsfahrten Kilometer'],
      ['Rostock','Stadtporträt: Ostseestadion, Hotel, Stadthafen','stadt.html?ort=rostock','Rostock Stadt Einwohner Ostseestadion Warnemünde Warnow Hafen Bahnhof Altstadt'],
      ['Das Hotelzimmer','Erste Zeit in Rostock','hotel.html','Hotel Zimmer Rostock Stadthafen Koffer Nele Wohnungssuche'],
      ['Lohne','Stadtporträt: Stadion, Wohnung, Einwohner','stadt.html?ort=lohne','Lohne Stadt Einwohner Stadtteile Stadion Bahnhof Museum Wohnung'],
      ['Elias’ Wohnung','Rundgang durch die Wohnung in Lohne','wohnung.html','Wohnung Zuhause Küche Schreibtisch Balkon Gitarre Alltag Donnerstag Nele'],
      ['Rotterdam','Stadtporträt: Het Kasteel, Hafen, Einwohner','stadt.html?ort=rotterdam','Rotterdam Stadt Einwohner Sparta Kasteel Spangen Hafen Euromast'],
      ['Privatleben','Wohnung und Budget','privatleben.html','Wohnung Miete Budget Ersparnisse Nele'],
      ['Die Wintertransfers','Telefonate im Winter','wintertelefonate.html','Fonseca Reis Splinter Transfer'],
      ['Drei Anrufe im Winter, sechs Tore im Frühling','Artikel','wintertransfers.html','Fonseca Reis Splinter Transfer'],
      ['Thorsten Tönnies beendet Karriere','Abschied','toennies-abschied.html','Interview Kapitän Abschied']
    ]){dazu('Seiten',titel,neben,[],link);liste.at(-1).w=einfach(worte).s;}
    eintraege=liste;
    woerter=new Map();
    for(const e of liste)for(const s of [e.t.s,e.n,...e.k.map(x=>x.s)])for(const w of s.split(' '))if(w.length>3)woerter.set(w,(woerter.get(w)||0)+1);
  }

  /* Alle Wörter müssen vorkommen. Titel zählt mehr als Beschreibung, Beschreibung mehr als Text. */
  function finde(worte){
    const treffer=[];
    for(const e of eintraege){
      let punkte=0,stelle=null,imTitel=true;
      for(const w of worte){
        const lang=w.length>2;
        let p=0;
        const t=wortanfang(e.t.s,w);
        if(t>=0)p=100+(e.t.s[t+w.length]===' '||t+w.length===e.t.s.length?30:0);
        else if(lang&&e.t.s.includes(w))p=60;
        else{imTitel=false;if(wortanfang(e.n,w)>=0)p=40;else if(e.w&&wortanfang(e.w,w)>=0)p=5;}
        e.k.forEach((k,i)=>{
          let o=wortanfang(k.s,w);const vorn=o>=0;
          if(!vorn&&lang)o=k.s.indexOf(w);
          if(o<0)return;
          p+=vorn?6:2;
          const mit=worte.filter(x=>k.s.includes(x)).length*2+(vorn?1:0);
          if(!stelle||mit>stelle.mit)stelle={i,o,mit};
        });
        if(!p){punkte=0;break;}
        punkte+=Math.min(p,170);
      }
      if(punkte)treffer.push({e,punkte,stelle,imTitel});
    }
    return treffer.sort((a,b)=>b.punkte-a.punkte||b.e.datum.localeCompare(a.e.datum));
  }
  /* 13.12.2026, 13. Dezember oder 13. Dez 2026: zuerst alles von diesem Tag, dann Texte, die ihn nennen */
  function datumssuche(eingabe){
    const z=/^(\d{1,2})\.\s*(\d{1,2})\.?\s*(\d{4})?$/.exec(eingabe),w=/^(\d{1,2})\.?\s*([a-zä]{3,})\.?\s*(\d{4})?$/i.exec(eingabe),m=z||w;
    if(!m)return null;
    const monat=z?+m[2]:MONATE.findIndex(x=>x.toLowerCase().startsWith(m[2].toLowerCase()))+1;
    if(monat<1||monat>12||+m[1]<1||+m[1]>31)return null;
    const kurz=`-${String(monat).padStart(2,'0')}-${m[1].padStart(2,'0')}`,satz=`${+m[1]}  ${einfach(MONATE[monat-1]).s}`;      // Punkt und Leerzeichen werden je ein Leerzeichen
    const treffer=eintraege.flatMap(e=>{
      const tag=e.datum.endsWith(kurz)&&(!m[3]||e.datum.startsWith(m[3]));
      let i=-1,o=-1;
      if(!m[3]||tag)e.k.some((k,n)=>{const p=wortanfang(k.s,satz);if(p>=0){i=n;o=p;}return p>=0;});
      return tag||i>=0?[{e,punkte:tag?(e.art==='Spiele'?300:200):10,stelle:i>=0?{i,o}:null,imTitel:false}]:[];
    }).sort((a,b)=>b.punkte-a.punkte||b.e.datum.localeCompare(a.e.datum));
    return {treffer,worte:[satz]};
  }
  function abstand(a,b,max){
    if(Math.abs(a.length-b.length)>max)return 9;
    let vor=Array.from({length:b.length+1},(_,i)=>i),vorvor;
    for(let i=1;i<=a.length;i++){
      const z=[i];
      for(let j=1;j<=b.length;j++){
        z[j]=Math.min(vor[j]+1,z[j-1]+1,vor[j-1]+(a[i-1]!==b[j-1]));
        if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])z[j]=Math.min(z[j],vorvor[j-2]+1);
      }
      vorvor=vor;vor=z;
    }
    return vor[b.length];
  }
  const naechstes=w=>{
    if(w.length<4||/\d/.test(w))return w;
    const max=w.length>6?2:1;let beste=w,wert=99;
    for(const [k,n] of woerter){if(k.startsWith(w))return w;const d=abstand(w,k,max)-Math.min(n,50)/100;if(d<=max&&d<wert){wert=d;beste=k;}}
    return beste;
  };

  /* Text mit hervorgehobenen Suchwörtern, auf Wunsch nur ein Ausschnitt um die Fundstelle */
  function markiere(text,norm,worte,um=null){
    let von=0,bis=text.length;
    if(um!==null){
      const mitte=norm.ort[um];
      if(mitte>70)von=text.indexOf(' ',mitte-60)+1;
      if(bis-von>190)bis=Math.max(text.lastIndexOf(' ',von+180),mitte+20);
    }
    const an=new Uint8Array(text.length);
    for(const w of worte)for(let i=norm.s.indexOf(w);i>=0;i=norm.s.indexOf(w,i+1))if(w.length>2||!i||norm.s[i-1]===' ')an.fill(1,norm.ort[i],norm.ort[i+w.length-1]+1);
    let aus='',offen=false;
    for(let i=von;i<bis;i++){
      if(!!an[i]!==offen){aus+=offen?'</mark>':'<mark>';offen=!offen;}
      aus+=esc(text[i]);
    }
    return (von?'… ':'')+aus+(offen?'</mark>':'')+(bis<text.length?' …':'');
  }

  const fenster=document.createElement('dialog');
  fenster.className='suche';
  fenster.setAttribute('aria-label','Suche');
  fenster.innerHTML=`<div class="suche-kopf"><input type="search" id="suchfeld" placeholder="Name, Gegner, Datum" aria-label="Suchbegriff" autocomplete="off" spellcheck="false" enterkeyhint="search"><button type="button" class="suche-zu">Schließen</button></div><p class="suche-lage" role="status"></p><div class="suche-treffer"></div>`;
  document.body.append(fenster);
  const feld=fenster.querySelector('input'),lage=fenster.querySelector('.suche-lage'),aus=fenster.querySelector('.suche-treffer');
  const BEISPIELE=['Völkerding','Elfmeterschießen','Schnee','Nele','Hildesheim'];
  const ganz=new Set();

  function zeige(){
    const eingabe=feld.value.trim();
    let worte=[...new Set(einfach(eingabe).s.split(' ').filter(Boolean))];
    if(!eintraege)return;
    if(!worte.length){
      lage.textContent='';
      aus.innerHTML=`<div class="suche-beispiele"><p>Zum Beispiel</p>${BEISPIELE.map(b=>`<button type="button" data-wort="${b}">${b}</button>`).join('')}</div>`;
      return;
    }
    const tag=datumssuche(eingabe);
    let treffer=tag?.treffer||finde(worte),statt='';
    if(tag)worte=tag.worte;
    if(!treffer.length){
      const neu=worte.map(naechstes);
      if(neu.join()!==worte.join()){treffer=finde(neu);if(treffer.length){worte=neu;statt=` für „${eingabe}“. Ähnlich geschrieben:`;}}
    }
    if(!treffer.length){lage.textContent=`Nichts gefunden zu „${eingabe}“. Versuch es mit einem Namen, einem Gegner oder einem Datum wie 25. April.`;aus.innerHTML='';return;}
    lage.textContent=statt?`Keine Treffer${statt}`:`${treffer.length} Treffer`;
    const karten=treffer.filter(t=>t.e.art==='Spieler'&&t.imTitel).slice(0,8),rest=treffer.filter(t=>!karten.includes(t));
    const gruppen=Object.entries(Object.groupBy(rest,t=>t.e.art==='Spieler'?'Aus den Dossiers':t.e.art));
    aus.innerHTML=(karten.length?`<ul class="suche-spieler">${karten.map(({e})=>`<li><a href="${esc(e.link)}"><img src="${e.bild}" alt=""><strong>${markiere(e.titel,e.t,worte)}</strong><span>${esc(e.neben)}</span></a></li>`).join('')}</ul>`:'')
      +gruppen.map(([art,alle])=>{
        const zahl=ganz.has(art)?alle.length:4;
        return `<section><h2>${art}</h2><ul>${alle.slice(0,zahl).map(({e,stelle})=>`<li><a href="${esc(e.link)}"><strong>${markiere(e.titel,e.t,worte)}</strong><span>${esc(e.neben)}</span>${stelle?`<p>${markiere(e.text[stelle.i],e.k[stelle.i],worte,stelle.o)}</p>`:''}</a></li>`).join('')}</ul>${alle.length>zahl?`<button type="button" data-mehr="${art}">Alle ${alle.length} zeigen</button>`:''}</section>`;
      }).join('');
  }

  feld.addEventListener('input',()=>{ganz.clear();zeige();fenster.scrollTop=0;});
  fenster.addEventListener('click',e=>{
    if(e.target===fenster||e.target.closest('.suche-zu')){fenster.close();return;}
    const b=e.target.closest('button');
    if(b?.dataset.wort){feld.value=b.dataset.wort;zeige();feld.focus();}
    if(b?.dataset.mehr){const art=b.dataset.mehr,nr=[...aus.querySelectorAll('a')].indexOf([...b.closest('section').querySelectorAll('a')].at(-1));ganz.add(art);zeige();aus.querySelectorAll('a')[nr+1]?.focus();}
    if(e.target.closest('a')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey)fenster.close();
  });
  fenster.addEventListener('keydown',e=>{
    e.stopPropagation();   // sonst blättert die 3D-Szene dahinter mit
    const ziele=[...aus.querySelectorAll('a')],i=ziele.indexOf(document.activeElement);
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();
      const n=i+(e.key==='ArrowDown'?1:-1);
      (n<0?feld:ziele[Math.min(n,ziele.length-1)]??feld).focus();
    }else if(e.key==='Enter'&&document.activeElement===feld){e.preventDefault();ziele[0]?.click();}
    else if(i>=0&&e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key!==' ')feld.focus();
  });
  fenster.addEventListener('close',()=>document.documentElement.classList.remove('suche-offen'));

  window.FM_SUCHE=async()=>{
    if(!fenster.open){fenster.showModal();document.documentElement.classList.add('suche-offen');}
    feld.focus();feld.select();
    if(eintraege){zeige();return;}
    lage.textContent='Lädt …';
    try{
      await Promise.all([lade('data/spieler/texte.js',()=>window.FM_SPIELER_TEXTE).then(()=>lade('data/spieler/kader.js',()=>window.FM_KADER)),lade('data/spiele/liste.js',()=>window.FM_SPIELE),lade('data/spiele/texte.js',()=>window.FM_SPIELTEXTE)]);
      lage.textContent='';
      sammle();zeige();
    }catch(fehler){lage.textContent='Die Suche konnte ihre Daten nicht laden. Lade die Seite neu und versuch es noch einmal.';}
  };
})();
