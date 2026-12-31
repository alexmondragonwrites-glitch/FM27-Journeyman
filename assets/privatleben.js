window.FM_PRIVAT_RENDER = (k,{esc:e,tabelle}) => {
  const p=window.FM_PRIVAT;
  const set=(id,html)=>{document.getElementById(id).innerHTML=html;};
  const monate='Januar Februar März April Mai Juni Juli August September Oktober November Dezember'.split(' ');
  function iso(s=''){
    const m=/^(\d{1,2})\.\s*([A-Za-zä]+|\d{1,2})\.?\s*(\d{4})$/.exec(s);
    if(!m)return /^\d{4}-\d\d-\d\d$/.test(s)?s:'';
    return [m[3],String(+m[2]||monate.indexOf(m[2])+1).padStart(2,'0'),m[1].padStart(2,'0')].join('-');
  }
  function datum(s){
    const [j,m,t]=s.split('-');
    return t?[t,m,j].join('.'):m?monate[+m-1]+' '+j:j;
  }
  const heute=iso(k.stand);
  if(!heute){
    set('privat-fakten','<div>Für das Privatleben fehlt ein genaues Spieldatum.</div>');
    return;
  }
  const bisHeute=liste=>liste.filter(x=>x.ab<=heute).sort((a,b)=>a.ab.localeCompare(b.ab));
  const orte=bisHeute(p.wohnorte);
  const ort=orte.at(-1);
  const budget=bisHeute(p.budgets).at(-1);
  const geld=(w,n)=>n.toLocaleString('de-DE',{style:'currency',currency:w,minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2});
  const prozent=n=>n.toLocaleString('de-DE',{style:'percent',minimumFractionDigits:1,maximumFractionDigits:1});
  const kopf=(rubrik,titel)=>`<p class="kicker dark">${e(rubrik)}</p><h2>${e(titel)}</h2>`;
  const paare=rows=>`<dl class="pv-list">${rows.map(([a,b])=>`<div><dt>${e(a)}</dt><dd>${e(b)}</dd></div>`).join('')}</dl>`;
  const beziehungen=p.beziehungen.filter(r=>r.von<=heute).sort((a,b)=>b.von.localeCompare(a.von));
  const partner=beziehungen.find(r=>!r.bis||r.bis>heute);
  const status=partner?(partner.status||'In einer Beziehung'):'Single';
  const geb=iso(k.profil.angaben.Geburtsdatum);
  const alter=+heute.slice(0,4)-Number(geb.slice(0,4))-(heute.slice(5)<geb.slice(5));
  const start=p.start, wohnung=orte.find(w=>w.ab===start.wohnung);
  const punkte=[];
  if(wohnung){
    let bank=0,kaution=0;
    const buchung=(name,betrag,bindung=0,vermerk='–')=>{
      bank+=betrag;
      kaution+=bindung;
      punkte.push({...start,ab:wohnung.ab,waehrung:wohnung.waehrung,bank,kaution,name,betrag,vermerk});
    };
    buchung('Ersparnisse',start.erspart,0,'Startkapital aus Rotterdam');
    buchung('Jobsuche',-start.jobsuche,0,'Übergang vor erstem Vertrag');
    buchung('Mietkaution',-wohnung.kaution,wohnung.kaution,'Gebunden, bleibt Eigentum');
    buchung('Möbel und Einrichtung',-start.moebel,0,'Erstausstattung Wohnung');
    buchung('Umzug',-start.umzug,0,'Umzug nach Lohne');
  }
  for(const s of bisHeute(p.staende))punkte.push({...s,name:datum(s.ab),vermerk:s.hinweis||'–'});
  const wert=s=>s.bank+s.kaution+s.wertpapiere+s.immobilien-s.schulden;
  const stand=punkte.at(-1);
  /* Nach einem Umzug gilt der alte Monatsplan nicht mehr, bis ein neuer in budgets steht */
  const neuesZuhause=!!budget&&budget.wohnung!==ort?.ab;
  const bGeld=n=>geld(budget.waehrung,n);
  const fakten=[
    ['Wohnort',ort?[ort.ort,ort.land].join(', '):'–'],['Alter',alter+' Jahre'],['Beziehungsstatus',status],
    ['Finanzvermögen',stand?geld(stand.waehrung,wert(stand)):'–'],
    neuesZuhause&&k.stationen.at(-1)?.vertrag?.woche?['Gehalt',bGeld(k.stationen.at(-1).vertrag.woche)+' pro Woche']:['Monatliches Netto',budget?'ca. '+bGeld(budget.netto):'–']
  ];
  set('privat-fakten',fakten.map(([a,b])=>`<div><span>${a}</span><strong>${e(b)}</strong></div>`).join(''));
  set('wohnen',[...orte].reverse().map((w,i)=>{
    const g=n=>geld(w.waehrung,n);
    return kopf(i?'Früherer Wohnort':'Aktueller Wohnort',w.ort+' – '+w.land)+
      `<div class="pv-grid"><div><h3>${i?`${datum(w.ab)} bis ${datum(orte[orte.indexOf(w)+1].ab)}`:`Seit ${datum(w.ab)}`}</h3>${w.text.map(t=>`<p>${e(t)}</p>`).join('')}${w.seite?`<p><a href="${e(w.seite)}"><strong>${e(w.rundgang||'Rundgang durch die Wohnung')}</strong></a></p>`:''}</div>
      <aside class="pv-box"><h3>${e(w.art)}</h3>${paare([w.flaeche&&['Wohnfläche',w.flaeche+' m²'],['Zimmer',w.zimmer],w.kalt&&['Kaltmiete',g(w.kalt)],w.warm&&['Warmmiete',g(w.warm)],w.kaution&&['Mietkaution',g(w.kaution)],['Mobilität',w.mobil]].filter(Boolean))}</aside></div>`;
  }).join(''));
  const jobs=k.stationen.filter(s=>s.vertrag&&iso(s.von)&&iso(s.von)<=heute);
  const vertraege=jobs.reverse().map(s=>{
    const v=s.vertrag,g=n=>geld(v.waehrung,n);
    const ende=iso(s.bis)||v.ende;
    return `<aside class="pv-box"><p class="kicker dark">${ende<heute||s!==k.stationen.at(-1)?'Früherer Vertrag':'Aktueller Vertrag'}</p><h3>${e(s.verein)}</h3>
      <p>${datum(v.ab||iso(s.von))} – ${datum(ende)}</p>${paare([['Brutto pro Woche',g(v.woche)],['Brutto pro Monat',g(v.woche*52/12)],['Brutto pro Jahr¹',g(v.woche*52)]])}
      <small>¹ Hochrechnung auf 52 Wochen.</small>
      ${v.aufstieg!=null&&v.abstieg!=null?`<p>Bei Aufstieg steigt das Gehalt um ${e(v.aufstieg)} %, bei Abstieg sinkt es um ${e(v.abstieg)} %.</p>`:''}
      ${v.vorher?`<small>Erster Vertrag ab ${datum(iso(s.von))} · ursprünglich bis ${datum(v.vorher.ende)} · ${g(v.vorher.woche)} pro Woche</small>`:''}</aside>`;
  }).join('');
  if(budget){
    const b=budget,w=orte.find(o=>o.ab===b.wohnung);
    if(!w||w.waehrung!==b.waehrung)throw Error('Wohnung und Budget müssen dieselbe Währung haben.');
    const kosten=[['Warmmiete',w.warm],...b.kosten];
    const summe=kosten.reduce((s,[,n])=>s+n,0),rest=b.netto-summe;
    const quote=n=>b.netto?prozent(n/b.netto):'–';
    const anteil=b.netto?Math.min(100,summe/b.netto*100):100;
    const zeilen=kosten.map(([name,n])=>`<tr><th scope="row">${e(name)}</th><td><span class="pv-track"><i style="width:${summe?n/summe*100:0}%"></i></span></td><td>${bGeld(n)}</td><td>${summe?prozent(n/summe):'–'}</td></tr>`).join('');
    set('budget',kopf('Persönliche Finanzen · Rollenspielsimulation',neuesZuhause?`Was in ${w.ort.replace(/ \(.*/,'')} im Monat blieb`:'Was im Monat bleibt')+(neuesZuhause?`<p>Für ${e(ort.ort)} gibt es noch keinen Monatsplan. Er folgt, sobald Miete und Umzug feststehen.</p>`:'')+
      `<div class="pv-grid"><div><h3>Monatsplan ab ${datum(b.ab)}</h3>
      <div class="pv-netto">${bGeld(b.netto)} <small>netto geschätzt</small></div>
      <div class="pv-bar" aria-hidden="true"><i style="width:${anteil}%"></i></div>
      ${paare([['Lebenshaltung',bGeld(summe)],[rest<0?'Fehlbetrag':'Überschuss',bGeld(rest)],['Sparquote',quote(rest)],['Jahresnetto hochgerechnet',bGeld(b.netto*12)]])}
      <small>${e(b.annahmen)} Der Plan löst keine Buchungen aus.</small></div><div>${vertraege}</div></div>
      <h3>Wohin das Geld fließt</h3>
      <table class="pv-cost"><thead><tr><th scope="col" colspan="2">Ausgaben</th><th scope="col">Monat</th><th scope="col">Anteil</th></tr></thead><tbody>${zeilen}</tbody>
      <tfoot><tr><th scope="row" colspan="2">Gesamt</th><td>${bGeld(summe)}</td><td>${summe?'100 %':'–'}</td></tr></tfoot></table>`);
  }
  function kurve(liste){
    const zahlen=liste.map(wert);
    const min=Math.min(...zahlen),max=Math.max(...zahlen);
    const x=i=>24+552*i/Math.max(1,liste.length-1);
    const y=n=>max===min?92:156-128*(n-min)/(max-min);
    const pfad=zahlen.map((n,i)=>x(i)+','+y(n)).join(' ');
    return `<svg viewBox="0 0 600 196" role="img" aria-label="Finanzvermögen je Eintrag in ${e(liste[0].waehrung)}. Alle Werte folgen in der Tabelle.">
      ${[28,92,156].map(v=>`<path d="M24 ${v}H576" stroke="var(--line)"/>`).join('')}
      <polygon points="24,156 ${pfad} 576,156" fill="currentColor" opacity=".09"/>
      <polyline points="${pfad}" fill="none" stroke="currentColor" stroke-width="4"/>
      ${liste.map((s,i)=>`<circle cx="${x(i)}" cy="${y(wert(s))}" r="6" fill="var(--gold)" stroke="currentColor" stroke-width="2"><title>${e(s.name)} · ${geld(s.waehrung,wert(s))}</title></circle>`).join('')}
      ${[0,liste.length-1].map(i=>`<text x="${x(i)}" y="${y(zahlen[i])-12}" font-weight="bold" font-size="18" text-anchor="${i?'end':'start'}" fill="currentColor">${geld(liste[i].waehrung,zahlen[i])}</text>`).join('')}
      </svg>`;
  }
  if(stand){
    const g=n=>geld(stand.waehrung,n);
    const gruppen=[];
    for(const s of punkte){
      if(gruppen.at(-1)?.[0].waehrung!==s.waehrung)gruppen.push([]);
      gruppen.at(-1).push(s);
    }
    const fluss=(w,n)=>n==null?'–':(n>0?'+':'')+geld(w,n);
    const historie=gruppen.map(l=>`<h3>Finanzchronik · ${e(l[0].waehrung)}</h3>
      ${l.length>1?kurve(l):''}
      <div class="table-shell"><table class="career-table pv-hist"><thead><tr><th scope="col">Etappe</th><th scope="col">Kontofluss</th><th scope="col">Vermögen</th></tr></thead><tbody>${l.map(s=>`<tr><td><b>${e(s.name)}</b>${s.vermerk?`<small>${e(s.vermerk)}</small>`:''}</td><td>${e(fluss(s.waehrung,s.betrag))}</td><td><b>${e(geld(s.waehrung,wert(s)))}</b></td></tr>`).join('')}</tbody></table></div>`).join('');
    set('vermoegen',kopf('Dokumentierte Stände · Rollenspielsimulation','Vermögen und Finanzchronik')+
      `<div class="pv-grid"><div>${historie}</div><aside class="pv-box"><p class="kicker dark">Stand · ${datum(stand.ab)}</p>
      <h3>${e(stand.hinweis)}</h3>${paare([['Bankguthaben',g(stand.bank)],['Gebundene Mietkaution',g(stand.kaution)],['Wertpapiere',g(stand.wertpapiere)],['Immobilien',g(stand.immobilien)],['Schulden',g(stand.schulden)],['Finanzvermögen',g(wert(stand))]])}
      <small>Die Kaution bleibt Eigentum von Elias. Sie ist während der Mietzeit gebunden. Die Kurve zeigt einzelne Buchungen und erfasste Stände in ihrer Reihenfolge.</small></aside></div>`);
  }
  set('mensch',kopf('Persönlich','Der Mensch hinter dem Trainer')+
    `<div class="pv-stories">${p.portraet.map(([titel,text])=>`<article><h3>${e(titel)}</h3><p>${e(text)}</p></article>`).join('')}</div>`);
  const beziehungsNamen=new Set(beziehungen.map(r=>r.name));
  const begegnungen=bisHeute(p.begegnungen||[]).filter(b=>!beziehungsNamen.has(b.name)).reverse().map(b=>`
    <article id="${e(b.id)}"><p class="kicker dark">${e(b.titel)}</p>
    <h3>${e(b.name)}</h3><small>${e(b.bio)}</small>
    ${b.text.map(absatz=>`<p>${e(absatz)}</p>`).join('')}</article>`).join('');
  set('liebe',kopf('Beziehungen',status+' · '+p.orientierung)+begegnungen+beziehungen.map(r=>`
    <article${r.id?` id="${e(r.id)}"`:''}><p class="kicker dark">${e(r.titel)} · ${datum(r.von)} – ${r.bis&&r.bis<=heute?datum(r.bis):'heute'}</p>
    <h3>${e(r.name)}</h3><small>${e(r.bio)}</small>${(Array.isArray(r.text)?r.text:[r.text]).map(absatz=>`<p>${e(absatz)}</p>`).join('')}
    ${r.zitat&&r.bis&&r.bis<=heute?`<div class="dossier-banner"><div><blockquote class="dossier-quote">${e(r.zitat)}</blockquote></div></div>`:''}
    ${r.danach&&r.bis&&r.bis<=heute?`<p>${e(r.danach)}</p>`:''}</article>`).join(''));
  set('privat-chronik',kopf('Lebensweg','Persönliche Chronik')+
    `<div class="lebensweg">${p.ereignisse.filter(([d])=>d<=heute).sort(([a],[b])=>a.localeCompare(b))
      .map(([d,text,label])=>`<article><b>${e(label||datum(d))}</b><p>${e(text)}</p></article>`).join('')}</div>`);
};
