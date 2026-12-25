/* Grafiken des Saisonrückblicks. Die Zahlen stehen in data/rueckblick-2026-27.js (geschrieben von monitor/saisonrueckblick.py). */
(()=>{
  const D=window.FM_RUECKBLICK;
  if(!D)return;
  const NS='http://www.w3.org/2000/svg';
  const s=(name,attr={},eltern,text)=>{
    const e=document.createElementNS(NS,name);
    for(const [k,v] of Object.entries(attr))if(v!=null)e.setAttribute(k,v);
    if(text!=null)e.textContent=text;
    eltern?.append(e);
    return e;
  };
  const h=(name,klasse,eltern,text)=>{
    const e=document.createElement(name);
    if(klasse)e.className=klasse;
    if(text!=null)e.textContent=text;
    eltern?.append(e);
    return e;
  };
  const MONATE=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  const tag=d=>{const [j,m,t]=d.split('-').map(Number);return `${t}. ${MONATE[m-1]} ${j}`;};
  const komma=(x,n=2)=>x==null?'–':x.toFixed(n).replace('.',',');
  const vorz=(x,n=2)=>(x>0?'+':x<0?'−':'±')+komma(Math.abs(x),n);
  const nach=n=>n.split(' ').at(-1);
  const minute=t=>`${t[1]}${t[2]?`+${t[2]}`:''}.`;

  /* Spiel: [Nr., Datum, heim, Gegner, Tore, Gegentore, xG, xG Gegner, Schüsse, Schüsse Gegner, Ballbesitz]
     Tor: [Nr., Minute, Nachspielzeit, für Lohne, Name, Vorlage, Art] */
  const spiele=D.spiele.map(a=>({nr:a[0],datum:a[1],heim:a[2],gegner:a[3],fuer:a[4],gegen:a[5],xg:a[6],xgg:a[7],elias:a[0]>=D.elias_ab}));
  const spiel=nr=>spiele[nr-1];
  const eliasSpiele=spiele.filter(x=>x.elias);
  const berichte=new Set((window.FM_KARRIERE?.presse||[]).map(p=>p.datum));
  const link=x=>berichte.has(x.datum)?`spielberichte.html#presse-${x.datum}`:null;
  const paarung=x=>`${x.heim?'Heim':'Auswärts'} gegen ${x.gegner}`;
  const ergebnis=x=>`${x.fuer}:${x.gegen}`;

  /* --- Hinweis beim Zeigen, Antippen oder Ansteuern mit der Tastatur --- */
  const hinweis=h('div','rb-hinweis',document.body);
  hinweis.hidden=true;
  hinweis.setAttribute('role','status');
  const zeig=(ziel,zeilen,x,y)=>{
    hinweis.replaceChildren();
    zeilen.filter(Boolean).forEach((z,i)=>{
      if(Array.isArray(z)){
        const p=h('p','reihe',hinweis);
        const k=h('i','',p);
        k.style.background=z[2]||'transparent';
        h('b','',p,z[0]);h('span','',p,z[1]);
      }else h(i?'p':'strong','',hinweis,z);
    });
    hinweis.hidden=false;
    if(x==null){const r=ziel.getBoundingClientRect();x=r.left+r.width/2;y=r.top;}
    const b=hinweis.offsetWidth,hh=hinweis.offsetHeight;
    hinweis.style.left=`${Math.max(8,Math.min(innerWidth-b-8,x-b/2))}px`;
    hinweis.style.top=`${y-hh-14<8?y+22:y-hh-14}px`;
  };
  const weg=()=>{hinweis.hidden=true;};
  addEventListener('scroll',weg,{passive:true});
  addEventListener('keydown',e=>{if(e.key==='Escape')weg();});
  const mitHinweis=(e,zeilen,titel)=>{
    const holen=()=>typeof zeilen==='function'?zeilen():zeilen;
    e.addEventListener('pointermove',ev=>zeig(e,holen(),ev.clientX,ev.clientY));
    e.addEventListener('pointerdown',ev=>zeig(e,holen(),ev.clientX,ev.clientY));
    e.addEventListener('pointerleave',weg);
    e.addEventListener('focus',()=>{if(e.matches(':focus-visible'))zeig(e,holen());});
    e.addEventListener('blur',weg);
    if(titel)e.setAttribute('aria-label',titel);
    return e;
  };

  /* --- Zeichnen, sobald die Breite bekannt ist, und neu, wenn sie sich ändert --- */
  const ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!ruhig&&'IntersectionObserver' in window)document.documentElement.classList.add('rb-bewegt');
  const blick='IntersectionObserver' in window&&new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('da');blick.unobserve(e.target);}}),{rootMargin:'0px 0px -12% 0px'});
  const grafik=(id,zeichne)=>{
    const el=document.getElementById(id);
    if(!el)return;
    let alt=0;
    const los=()=>{
      const b=Math.round(el.clientWidth);
      if(!b||b===alt)return;
      if(alt)el.classList.add('ruhe');
      alt=b;
      el.replaceChildren();
      zeichne(el,b);
    };
    los();
    new ResizeObserver(los).observe(el);
    if(blick)blick.observe(el);
  };
  const flaeche=(el,b,hoehe,name)=>s('svg',{viewBox:`0 0 ${b} ${hoehe}`,width:b,height:hoehe,role:'group','aria-label':name},el);
  const tabelle=(id,koepfe,zeilen)=>{
    const el=document.getElementById(id);
    if(!el)return;
    const d=h('details','rb-zahlen',el);
    h('summary','',d,'Zahlen als Tabelle');
    const r=h('div','rb-rolle',d);
    r.tabIndex=0;
    const t=h('table','',r),k=h('tr','',h('thead','',t)),b=h('tbody','',t);
    koepfe.forEach(x=>{h('th','',k,x).scope='col';});
    zeilen.forEach(z=>{const tr=h('tr','',b);z.forEach(x=>h('td','',tr,x));});
  };
  const verzug=(e,ms)=>{e.style.animationDelay=`${Math.round(ms)}ms`;return e;};

  /* --- 1. Das Saisonrad: ein Strahl je Spiel, ein Punkt je Tor --- */
  grafik('rad',(el,b)=>{
    const namen=b>=600,G=namen?1000:720,m=G/2,basis=namen?212:196,schritt=namen?27:28,r=namen?10:10.5;
    const svg=s('svg',{viewBox:`0 0 ${G} ${G}`,role:'group','aria-label':'Saisonrad: 30 Ligaspiele, Tore nach außen, Gegentore nach innen'},el);
    const verlauf=s('radialGradient',{id:'radLicht'},s('defs',{},svg));
    s('stop',{offset:'0','stop-color':'#2f6cc0','stop-opacity':.42},verlauf);
    s('stop',{offset:'1','stop-color':'#2f6cc0','stop-opacity':0},verlauf);
    s('circle',{cx:m,cy:m,r:m*.86,fill:'url(#radLicht)'},svg);
    for(let i=1;i<=5;i++)s('circle',{cx:m,cy:m,r:basis+18+(i-1)*schritt,class:'ring'},svg);
    const teil=360/31,winkel=nr=>-90+teil*nr;                                    // oben bleibt eine Lücke zwischen Ende und Anfang
    const punkt=(w,rad)=>[m+Math.cos(w*Math.PI/180)*rad,m+Math.sin(w*Math.PI/180)*rad];
    for(const x of spiele){
      const w=winkel(x.nr),ziel=link(x);
      const g=s(ziel?'a':'g',{class:`strahl${x.elias?'':' vorher'}`,...(ziel?{href:ziel}:{tabindex:0,role:'img'})},svg);
      const [a,c]=[punkt(w-teil/2,60),punkt(w+teil/2,60)],[d,f]=[punkt(w-teil/2,m-4),punkt(w+teil/2,m-4)];
      s('path',{class:'feld',d:`M${a}L${d}A${m-4} ${m-4} 0 0 1 ${f}L${c}Z`},g);
      const [p,q]=[punkt(w-teil*.36,basis),punkt(w+teil*.36,basis)];
      s('path',{class:'sockel',d:`M${p}A${basis} ${basis} 0 0 1 ${q}`},g);
      for(let i=0;i<x.fuer;i++){const [cx,cy]=punkt(w,basis+18+i*schritt);verzug(s('circle',{class:'wir pop',cx,cy,r},g),x.nr*45+i*60);}
      for(let i=0;i<x.gegen;i++){const [cx,cy]=punkt(w,basis-18-i*schritt);verzug(s('circle',{class:'sie pop',cx,cy,r},g),x.nr*45+i*60+120);}
      if(namen){
        const [tx,ty]=punkt(w,basis+18+5*schritt),links=w>90&&w<270;
        s('text',{class:'gegner',x:tx,y:ty,dy:'.35em','text-anchor':links?'end':'start',transform:`rotate(${links?w+180:w} ${tx} ${ty})`},g,x.gegner);
      }
      mitHinweis(g,[`${ergebnis(x)} · ${paarung(x)}`,`${x.nr}. Ligaspiel · ${tag(x.datum)}`,x.elias?null:'Vor Elias’ Amtsantritt',ziel?'Klick öffnet den Spielbericht':null],`${x.nr}. Ligaspiel, ${tag(x.datum)}, ${paarung(x)}, ${ergebnis(x)}`);
    }
    const mitte=s('g',{class:'mitte','text-anchor':'middle'},svg);
    s('text',{class:'gross',x:m,y:m+22},mitte,'73');
    s('text',{class:'klein',x:m,y:m+62},mitte,'Punkte');
  });
  tabelle('rad-zahlen',['Spiel','Datum','Ort','Gegner','Ergebnis'],spiele.map(x=>[x.nr,tag(x.datum),x.heim?'Heim':'Auswärts',x.gegner,ergebnis(x)]));

  /* --- 2. Titelrennen: Punkte der Verfolger im Vergleich zu Lohne --- */
  const lohne=D.rennen[0].je;
  const verfolger=D.rennen.slice(1).map(r=>({name:r.name,werte:Object.keys(lohne).map(Number).map(n=>[n,r.je[n][0]-lohne[n][0],r.je[n][0]])}));
  let gewaehlt='Rehden';
  const wahl=document.getElementById('rennen-wahl');
  const farbeRennen=()=>{
    document.querySelectorAll('#rennen [data-verein]').forEach(e=>e.classList.toggle('an',e.dataset.verein===gewaehlt));
    wahl?.querySelectorAll('button').forEach(k=>k.setAttribute('aria-pressed',String(k.dataset.name===gewaehlt)));
    const an=document.querySelector('#rennen .linie.an');
    an?.parentNode.append(an);
  };
  if(wahl)verfolger.forEach(v=>{const k=h('button','',wahl,v.name);k.type='button';k.dataset.name=v.name;k.addEventListener('click',()=>{gewaehlt=v.name;farbeRennen();});});
  grafik('rennen',(el,b)=>{
    const schmal=b<620,H=schmal?380:460,l=40,rr=schmal?20:176,o=44,u=40;
    const svg=flaeche(el,b,H,'Punktabstand der Verfolger zu Lohne nach jedem Spieltag');
    const X=n=>l+(n-4)/26*(b-l-rr),Y=v=>o+(5-v)/30*(H-o-u);
    for(const v of [5,-5,-10,-15,-20,-25]){s('line',{class:'gitter',x1:l,x2:b-rr,y1:Y(v),y2:Y(v)},svg);s('text',{class:'achse',x:l-9,y:Y(v),dy:'.35em','text-anchor':'end'},svg,v>0?`+${v}`:`−${-v}`);}
    s('text',{class:'achse',x:l-9,y:Y(0),dy:'.35em','text-anchor':'end'},svg,'0');
    for(const n of schmal?[4,10,15,20,25,30]:[4,8,12,16,20,24,30])s('text',{class:'achse',x:X(n),y:H-12,'text-anchor':'middle'},svg,n===4&&!schmal?'4. Spiel':n);
    for(const [n,t] of [[13,schmal?'ab hier Erster':'Ab hier durchgehend Erster'],[28,'Meister']]){
      s('line',{class:'marke',x1:X(n),x2:X(n),y1:o-14,y2:H-u},svg);
      s('text',{class:'notiz',x:X(n),y:o-22,'text-anchor':n===28?(schmal?'end':'middle'):'middle'},svg,t);
    }
    const linien=s('g',{},svg);
    for(const v of verfolger)s('path',{class:'linie zug','data-verein':v.name,pathLength:1,d:'M'+v.werte.map(([n,w])=>`${X(n)} ${Y(w)}`).join('L')},linien);
    s('line',{class:'lohne',x1:X(4),x2:X(30),y1:Y(0),y2:Y(0)},svg);
    s('circle',{class:'lohne-ende',cx:X(30),cy:Y(0),r:5},svg);
    if(!schmal){
      s('text',{class:'ende fett',x:X(30)+13,y:Y(0),dy:'.35em'},svg,'Lohne, 73 Punkte');
      const gruppen={};
      verfolger.forEach(v=>(gruppen[v.werte.at(-1)[1]]??=[]).push(v.name));
      const orte=[];
      for(const [w,n] of Object.entries(gruppen).sort((p,q)=>q[0]-p[0]))n.forEach(name=>{
        const y=Math.max(Y(+w)-(n.length-1)*9,(orte.at(-1)??-99)+18);
        orte.push(y);
        s('text',{class:'ende','data-verein':name,x:X(30)+13,y,dy:'.35em'},svg,`${name.replace('VfV 06 ','')} −${-w}`);
      });
    }
    const lot=s('line',{class:'lot',y1:o-6,y2:H-u,visibility:'hidden'},svg);
    const fang=s('rect',{class:'fang',x:l,y:0,width:b-l-rr,height:H,tabindex:0,role:'img'},svg);
    let bei=30;
    const lies=n=>{
      bei=n;lot.setAttribute('x1',X(n));lot.setAttribute('x2',X(n));lot.setAttribute('visibility','visible');
      return [`Nach ${n} Spielen`,[`${lohne[n][0]} Punkte`,'Lohne','#4d8fe0'],...verfolger.map(v=>[v,v.werte.find(z=>z[0]===n)]).sort((p,q)=>q[1][1]-p[1][1]).map(([v,z])=>[`${z[2]} Punkte`,v.name,v.name===gewaehlt?'#dd6b3a':'#8d9aa8'])];
    };
    const zeiger=e=>{const r=svg.getBoundingClientRect(),n=Math.max(4,Math.min(30,Math.round(4+((e.clientX-r.left)*b/r.width-l)/(b-l-rr)*26)));zeig(fang,lies(n),e.clientX,e.clientY);};
    fang.addEventListener('pointermove',zeiger);
    fang.addEventListener('pointerdown',zeiger);
    const aus=()=>{weg();lot.setAttribute('visibility','hidden');};
    fang.addEventListener('pointerleave',aus);
    fang.addEventListener('blur',aus);
    const taste=()=>{const z=lies(bei),r=lot.getBoundingClientRect();zeig(fang,z,r.left,r.top+60);};
    fang.addEventListener('focus',()=>{if(fang.matches(':focus-visible'))taste();});
    fang.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();bei=Math.max(4,Math.min(30,bei+d));taste();}});
    fang.setAttribute('aria-label','Punkte je Spieltag, mit den Pfeiltasten durchgehen');
    farbeRennen();
  });
  tabelle('rennen-zahlen',['Nach Spielen','Lohne',...verfolger.map(v=>v.name)],Object.keys(lohne).map((n,i)=>[n,lohne[n][0],...verfolger.map(v=>v.werte[i][2])]));

  /* --- 3. Völkerdings Tore --- */
  const VOELKI='Jakob Völkerding';
  const vTore=D.tore.filter(t=>t[3]&&t[4]===VOELKI).sort((p,q)=>p[0]-q[0]||p[1]-q[1]||p[2]-q[2]);
  const vorher=29-vTore.length;
  const beschreib=t=>[`${spiel(t[0]).gegner}, ${minute(t)} Minute`,t[6]||(t[5]?`Vorlage: ${t[5]}`:'Ohne Vorlage')];
  grafik('voelki',(el,b)=>{
    const schmal=b<620,H=schmal?400:500,l=34,rr=schmal?14:62,o=30,u=36,r=schmal?5.5:9;
    const svg=flaeche(el,b,H,'Völkerdings 29 Ligatore im Verlauf der Saison');
    const X=n=>l+(n-4)/26*(b-l-rr),Y=v=>o+(31-v)/31*(H-o-u);
    const ball=s('radialGradient',{id:'ball',cx:'.35',cy:'.3',r:'.8'},s('defs',{},svg));
    s('stop',{offset:'0','stop-color':'#5b94dc'},ball);s('stop',{offset:'.55','stop-color':'#1f55a5'},ball);s('stop',{offset:'1','stop-color':'#143b78'},ball);
    for(const v of [10,20,30]){s('line',{class:v===30?'ziel':'gitter',x1:l,x2:b-rr,y1:Y(v),y2:Y(v)},svg);s('text',{class:'achse',x:l-9,y:Y(v),dy:'.35em','text-anchor':'end'},svg,v);}
    s('line',{class:'gitter',x1:l,x2:b-rr,y1:Y(0),y2:Y(0)},svg);
    s('rect',{class:'pause',x:X(23.5),y:o,width:X(27.5)-X(23.5),height:Y(0)-o,rx:4},svg);
    const pm=X(25.5);
    ['Vier Spiele','verletzt'].forEach((t,i)=>s('text',{class:'notiz',x:pm,y:Y(schmal?7:9)+i*17,'text-anchor':'middle'},svg,schmal&&!i?'4 Spiele':t));
    const M=[['Aug.',5],['Okt.',10],['Dez.',17],['Feb.',21],['Mai',29]];
    M.forEach(([t,n])=>s('text',{class:'achse',x:X(n),y:H-10,'text-anchor':'middle'},svg,t));
    let stand=vorher,pfad=`M${X(4)} ${Y(0)}V${Y(stand)}`,linie=`M${X(4)} ${Y(stand)}`;
    const je={};
    vTore.forEach(t=>(je[t[0]]??=[]).push(t));
    for(let n=5;n<=30;n++){if(je[n])stand+=je[n].length;const z=`H${X(n)}V${Y(stand)}`;pfad+=z;linie+=z;}
    s('path',{class:'wasch',d:`${pfad}V${Y(0)}Z`},svg);
    s('path',{class:'spur zug',pathLength:1,d:linie},svg);
    s('text',{class:'notiz',x:X(4)+8,y:Y(vorher)+20},svg,`${vorher} Tore vor Elias`);
    vTore.forEach((t,i)=>{
      const g=s('g',{class:'tor',tabindex:0,role:'img'},svg),cx=X(t[0]),cy=Y(vorher+i+1);
      s('circle',{class:'fang',cx,cy,r:Math.max(r+3,11)},g);
      verzug(s('circle',{class:'ball pop',cx,cy,r,fill:'url(#ball)'},g),200+t[0]*50);
      const z=[`Tor Nummer ${vorher+i+1}`,...beschreib(t),tag(spiel(t[0]).datum)];
      mitHinweis(g,z,z.join(', '));
    });
    s('text',{class:'endwert',x:schmal?X(30)+6:X(30)+17,y:schmal?Y(24):Y(29),dy:'.35em','text-anchor':schmal?'end':'start'},svg,'29');
  });
  tabelle('voelki-zahlen',['Tor','Datum','Gegner','Minute','Vorlage'],vTore.map((t,i)=>[vorher+i+1,tag(spiel(t[0]).datum),spiel(t[0]).gegner,minute(t),t[6]||t[5]||'–']));

  /* --- 4. Wer legt für wen auf --- */
  const OHNE='Ohne Vorlage';
  const fluesse=new Map();
  D.tore.filter(t=>t[3]).forEach(t=>{const k=`${t[5]||OHNE}|${t[4]}`;fluesse.set(k,(fluesse.get(k)||0)+1);});
  const paare=[...fluesse].map(([k,n])=>[...k.split('|'),n]);
  const summe=i=>{const z={};paare.forEach(p=>{z[p[i]]=(z[p[i]]||0)+p[2];});return Object.entries(z).sort((p,q)=>(p[0]===OHNE)-(q[0]===OHNE)||q[1]-p[1]);};
  grafik('netz',(el,b)=>{
    const schmal=b<620,rand=schmal?104:190,o=34,einheit=9,luecke=11,dicke=schmal?8:12;
    const links=summe(0),rechts=summe(1),H=o+56*einheit+(links.length-1)*luecke+8;
    const svg=flaeche(el,b,H,'Vorlagengeber links, Torschützen rechts');
    s('text',{class:'kopf',x:rand+dicke,y:14,'text-anchor':'end'},svg,'Vorlage');
    s('text',{class:'kopf',x:b-rand-dicke,y:14},svg,'Tor');
    const baender=s('g',{},svg),knoten=s('g',{},svg);
    const setz=(liste,x,anker)=>{
      const frei=(H-o-8-56*einheit)/(liste.length-1),orte={};
      let y=o;
      for(const [name,n] of liste){
        orte[name]={y,n,weiter:y};
        const g=s('g',{class:`knoten${name===VOELKI&&anker==='start'?' stern':''}${name===OHNE?' ohne':''}`,tabindex:0,role:'img'},knoten);
        s('rect',{class:'fang',x:anker==='end'?0:x,y:y-4,width:rand+dicke,height:Math.max(n*einheit+8,18)},g);
        s('rect',{class:'balken',x,y,width:dicke,height:n*einheit-1,rx:Math.min(3,(n*einheit-1)/2)},g);
        const t=s('text',{x:anker==='end'?x-9:x+dicke+9,y:y+n*einheit/2,dy:'.35em','text-anchor':anker},g);
        s('tspan',{},t,name===OHNE?name:schmal?nach(name):name);
        s('tspan',{class:'zahl',dx:6},t,n);
        const eigene=paare.filter(p=>p[anker==='end'?0:1]===name).sort((p,q)=>q[2]-p[2]);
        mitHinweis(g,[name===OHNE?'Tore ohne Vorlage':name,...eigene.slice(0,7).map(p=>[String(p[2]),p[anker==='end'?1:0]]),eigene.length>7?`und ${eigene.length-7} weitere`:null],`${name}: ${n} ${anker==='end'?(name===OHNE?(n===1?'Tor':'Tore'):(n===1?'Vorlage':'Vorlagen')):(n===1?'Tor':'Tore')}`);
        const an=()=>svg.querySelectorAll('.band').forEach(q=>q.classList.toggle('blass',q.dataset[anker==='end'?'von':'an']!==name));
        const aus=()=>svg.querySelectorAll('.band').forEach(q=>q.classList.remove('blass'));
        g.addEventListener('pointerenter',an);g.addEventListener('pointerleave',aus);g.addEventListener('focus',an);g.addEventListener('blur',aus);
        y+=n*einheit+frei;
      }
      return orte;
    };
    const L=setz(links,rand,'end'),R=setz(rechts,b-rand-dicke,'start');
    const rang=l=>Object.fromEntries(l.map(([n],i)=>[n,i])),rl=rang(links),rr=rang(rechts);
    const start={};
    [...paare].sort((p,q)=>rl[p[0]]-rl[q[0]]||rr[p[1]]-rr[q[1]]).forEach(p=>{start[p[0]+p[1]]=L[p[0]].weiter;L[p[0]].weiter+=p[2]*einheit;});
    const x1=rand+dicke+2,x2=b-rand-dicke-2,mx=(x1+x2)/2;
    [...paare].sort((p,q)=>rr[p[1]]-rr[q[1]]||rl[p[0]]-rl[q[0]]).forEach((p,i)=>{
      const d=p[2]*einheit-1,y1=start[p[0]+p[1]],y2=R[p[1]].weiter;
      R[p[1]].weiter+=p[2]*einheit;
      const f=verzug(s('path',{class:`band auf${p[1]===VOELKI?' stern':''}${p[0]===OHNE?' ohne':''}`,'data-von':p[0],'data-an':p[1],d:`M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}V${y2+d}C${mx} ${y2+d} ${mx} ${y1+d} ${x1} ${y1+d}Z`},baender),i*22);
      mitHinweis(f,[`${p[2]} ${p[2]===1?'Tor':'Tore'}`,p[0]===OHNE?`${p[1]} ohne Vorlage`:`${p[0]} auf ${p[1]}`]);
    });
  });
  tabelle('netz-zahlen',['Vorlage','Tor','Anzahl'],[...paare].sort((p,q)=>q[2]-p[2]));

  /* --- 5. Tore nach Spielminute --- */
  const viertel=wir=>[0,1,2,3,4,5].map(i=>D.tore.filter(t=>!!t[3]===wir&&Math.min(5,Math.floor((t[1]-1)/15))===i).length);
  grafik('minuten',(el,b)=>{
    const schmal=b<620,l=schmal?6:12,rr=schmal?8:14,skala=(b-l-rr)/97;
    const takt=skala>=9?1:3,r=schmal?4.4:Math.min(5.6,takt*skala/2-.5),hoch=2*r+2;
    const X=m=>l+m*skala,stapel={},orte=[];
    D.tore.forEach(t=>{const m=t[1]+(t[1]===90?t[2]:0),f=Math.floor((m-1)/takt),k=f+(t[3]?'w':'s');stapel[k]=(stapel[k]||0)+1;orte.push([t,X((f+.5)*takt),stapel[k]]);});
    const oben=Math.max(...orte.filter(p=>p[0][3]).map(p=>p[2])),unten=Math.max(...orte.filter(p=>!p[0][3]).map(p=>p[2]));
    const kopf=52,band=30,y0=kopf+oben*hoch+6,H=y0+band+unten*hoch+54;
    const svg=flaeche(el,b,H,'Tore und Gegentore nach Spielminute');
    const vf=viertel(true),vg=viertel(false),beste=Math.max(...vf);
    for(let i=0;i<6;i++){
      const x=X(i*15),w=(i===5?X(97):X((i+1)*15))-x;
      s('rect',{class:`viertel${vf[i]===beste?' beste':''}`,x:x+1,y:0,width:w-2,height:H,rx:4},svg);
      s('text',{class:'summe',x:x+w/2,y:29,'text-anchor':'middle'},svg,vf[i]);
      s('text',{class:'summe gegen',x:x+w/2,y:H-13,'text-anchor':'middle'},svg,vg[i]);
    }
    s('rect',{class:'uhr',x:l,y:y0,width:X(97)-l,height:band},svg);
    for(const m of [0,15,30,45,60,75,90])s('text',{class:'uhrzeit',x:X(m)+(m?0:4),y:y0+band/2,dy:'.35em','text-anchor':m?'middle':'start'},svg,m===0?'0':m===45&&!schmal?'Pause':`${m}`);
    for(const [t,x,n] of orte){
      const y=t[3]?y0-6-(n-.5)*hoch:y0+band+6+(n-.5)*hoch;
      const g=s('g',{class:'tor',tabindex:0,role:'img'},svg);
      s('circle',{class:'fang',cx:x,cy:y,r:r+2},g);
      verzug(s('circle',{class:`${t[3]?'wir':'sie'} pop`,cx:x,cy:y,r},g),t[1]*13);
      const p=spiel(t[0]),z=[`${minute(t)} Minute: ${t[4]}`,t[3]?(t[6]||(t[5]?`Vorlage: ${t[5]}`:'Ohne Vorlage')):`Gegentor${t[6]?`, ${t[6]}`:''}`,`${ergebnis(p)} · ${paarung(p)}`];
      mitHinweis(g,z,z.join(', '));
    }
  });
  const spannen=['1. bis 15.','16. bis 30.','31. bis 45.','46. bis 60.','61. bis 75.','ab der 76.'];
  tabelle('minuten-zahlen',['Minute','Tore','Gegentore'],spannen.map((t,i)=>[t,viertel(true)[i],viertel(false)[i]]));

  /* --- 6. Chancen: Unterschied der erwarteten Tore je Spiel --- */
  grafik('chancen',(el,b)=>{
    const schmal=b<620,H=schmal?300:360,l=34,rr=4,o=16,u=34,n=eliasSpiele.length;
    const svg=flaeche(el,b,H,'Unterschied der erwarteten Tore je Ligaspiel');
    const platz=(b-l-rr)/n,w=Math.min(24,platz-(schmal?2:8)),Y=v=>o+(3.2-v)/5.2*(H-o-u);
    for(const v of [3,2,1,-1,-2]){s('line',{class:'gitter',x1:l,x2:b-rr,y1:Y(v),y2:Y(v)},svg);s('text',{class:'achse',x:l-9,y:Y(v),dy:'.35em','text-anchor':'end'},svg,v>0?`+${v}`:`−${-v}`);}
    let monat='';
    eliasSpiele.forEach((x,i)=>{
      const d=x.xg-x.xgg,mx=l+(i+.5)*platz,y=Y(Math.max(d,0)),hh=Math.max(2,Math.abs(Y(d)-Y(0))),q=Math.min(4,hh,w/2),a=mx-w/2;
      const ziel=link(x),g=s(ziel?'a':'g',{class:'spalte',...(ziel?{href:ziel}:{tabindex:0,role:'img'})},svg);
      s('rect',{class:'fang',x:mx-platz/2,y:o,width:platz,height:H-o-u},g);
      const f=d>=0?`M${a} ${y+hh}V${y+q}Q${a} ${y} ${a+q} ${y}H${a+w-q}Q${a+w} ${y} ${a+w} ${y+q}V${y+hh}Z`:`M${a} ${y}V${y+hh-q}Q${a} ${y+hh} ${a+q} ${y+hh}H${a+w-q}Q${a+w} ${y+hh} ${a+w} ${y+hh-q}V${y}Z`;
      const p=verzug(s('path',{class:`${d>=0?'wir':'sie'} wachs`,d:f},g),i*30);
      p.style.transformOrigin=`0 ${Y(0)}px`;
      const mo=MONATE[+x.datum.slice(5,7)-1];
      if(mo!==monat){monat=mo;s('text',{class:'achse',x:a,y:H-8},svg,schmal?mo[0]:mo.length>4?`${mo.slice(0,3)}.`:mo);}
      mitHinweis(g,[`${ergebnis(x)} · ${paarung(x)}`,[komma(x.xg),'erwartete Tore Lohne','#4d8fe0'],[komma(x.xgg),`erwartete Tore ${x.gegner}`,'#dd6b3a'],tag(x.datum)],`${paarung(x)}, ${ergebnis(x)}, Unterschied ${vorz(d)}`);
    });
    s('line',{class:'null',x1:l,x2:b-rr,y1:Y(0),y2:Y(0)},svg);
  });
  tabelle('chancen-zahlen',['Datum','Gegner','Ergebnis','xG Lohne','xG Gegner','Unterschied'],eliasSpiele.map(x=>[tag(x.datum),x.gegner,ergebnis(x),komma(x.xg),komma(x.xgg),vorz(x.xg-x.xgg)]));

  /* --- 7. Die Elf mit den meisten Minuten, im 4-3-3 mit defensivem Mittelfeldspieler --- */
  const ELF=[['Marko Dedović',50,86.5],['Luke Bodnar',14,67.5],['Nicolas Fenski',37,72],['Christian Düker',63,72],['Malte Wengerowski',84.5,67.5],['Jakub Westendorf',50,56],['Leonard Bredol',32,42],['Rilind Neziri',68,42],['Kai Westerhoff',15,25],[VOELKI,50,13],['Thorsten Tönnies',85,25]];
  const leute=Object.fromEntries(D.spieler.map(p=>[p.name,p]));
  grafik('elf',(el,b)=>{
    const W=Math.min(b,620),H=W*1.24,schmal=W<480,r=schmal?19:27;
    const svg=s('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,role:'group','aria-label':'Die elf Spieler mit den meisten Einsatzminuten'},el);
    const d=s('defs',{},svg),v=s('linearGradient',{id:'rasen',x1:0,y1:0,x2:0,y2:1},d);
    [['0','#1b5a34'],['1','#0f3d24']].forEach(([o,c])=>s('stop',{offset:o,'stop-color':c},v));
    const li=s('radialGradient',{id:'licht',cx:'.5',cy:'.1',r:'.95'},d);
    s('stop',{offset:'0','stop-color':'#fff','stop-opacity':.2},li);s('stop',{offset:'1','stop-color':'#fff','stop-opacity':0},li);
    const tr=s('linearGradient',{id:'trikot',x1:0,y1:0,x2:0,y2:1},d);
    s('stop',{offset:'0','stop-color':'#3f7fd0'},tr);s('stop',{offset:'1','stop-color':'#174485'},tr);
    s('rect',{width:W,height:H,rx:10,fill:'url(#rasen)'},svg);
    for(let i=0;i<10;i+=2)s('rect',{x:0,y:i*H/10,width:W,height:H/10,fill:'#fff','fill-opacity':.035},svg);
    s('rect',{width:W,height:H,rx:10,fill:'url(#licht)'},svg);
    const k=s('g',{class:'kreide'},svg),e=W*.045;
    s('rect',{x:e,y:e,width:W-2*e,height:H-2*e},k);
    s('line',{x1:e,x2:W-e,y1:H/2,y2:H/2},k);
    s('circle',{cx:W/2,cy:H/2,r:W*.12},k);
    for(const y of [0,1]){
      const sp=(t,br)=>s('rect',{x:W/2-br/2,y:y?H-e-t:e,width:br,height:t},k);
      sp(H*.135,W*.54);sp(H*.05,W*.25);
      const g=y?H-e-H*.135:e+H*.135;
      s('path',{d:`M${W/2-W*.09} ${g}Q${W/2} ${g+(y?-1:1)*H*.052} ${W/2+W*.09} ${g}`},k);
    }
    ELF.forEach(([name,x,y],i)=>{
      const p=leute[name],[sp,min,tore,vor,note]=p.liga,cx=W*x/100,cy=H*y/100;
      const g=s('g',{class:`mann${name===VOELKI?' stern':''}`,tabindex:0,role:'img'},svg),q=verzug(s('g',{class:'pop'},g),i*70);
      s('ellipse',{cx,cy:cy+r*1.02,rx:r*.8,ry:r*.2,fill:'#000','fill-opacity':.3},q);
      s('circle',{class:'scheibe',cx,cy,r},q);
      s('text',{class:'note',x:cx,y:cy,dy:'.36em','text-anchor':'middle','font-size':schmal?13:18},q,komma(note));
      s('text',{class:'name',x:cx,y:cy+r+(schmal?16:21),'text-anchor':'middle','font-size':schmal?12:15.5},q,nach(name));
      s('text',{class:'min',x:cx,y:cy+r+(schmal?29:38),'text-anchor':'middle','font-size':schmal?10.5:12.5},q,`${min.toLocaleString('de-DE')} Min.`);
      mitHinweis(g,[name,[komma(note),'Durchschnittsnote'],[String(sp),'Ligaspiele'],[min.toLocaleString('de-DE'),'Minuten'],tore?[String(tore),tore===1?'Tor':'Tore']:null,vor?[String(vor),vor===1?'Vorlage':'Vorlagen']:null],`${name}, Note ${komma(note)}, ${min} Minuten`);
    });
  });
  tabelle('elf-zahlen',['Spieler','Spiele','Minuten','Tore','Vorlagen','Note'],D.spieler.map(p=>[p.name,p.liga[0],p.liga[1].toLocaleString('de-DE'),p.liga[2],p.liga[3],komma(p.liga[4])]));

  /* --- 8. Jede Note: Spieler mal Spiel --- */
  const STUFEN=[[6.5,'unter 6,5'],[6.8,'6,5 bis 6,7'],[7.1,'6,8 bis 7,0'],[7.5,'7,1 bis 7,4'],[99,'ab 7,5']];
  const stufe=n=>n==null?0:STUFEN.findIndex(z=>n<z[0])+1;
  const skala=document.getElementById('noten-skala');
  if(skala){STUFEN.forEach((z,i)=>{const p=h('span','',skala);h('i',`s${i+1}`,p);p.append(z[1]);});const p=h('span','',skala);h('i','aus',p);p.append('kein Einsatz');const t=h('span','',skala);h('i','treffer',t);t.append('hat getroffen');}
  const raster=document.getElementById('noten');
  if(raster){
    const t=h('table','',raster),k=h('tr','',h('thead','',t)),b=h('tbody','',t);
    h('th','name',k,'Spieler').scope='col';
    let monat='';
    eliasSpiele.forEach(x=>{const m=x.datum.slice(0,7),c=h('th','',k,m===monat?'':MONATE[+m.slice(5)-1].slice(0,3));c.scope='col';if(m===monat)c.setAttribute('aria-label',tag(x.datum));monat=m;});
    D.spieler.forEach(p=>{
      const z=h('tr','',b);
      h('th','name',z,p.name).scope='row';
      eliasSpiele.forEach(x=>{
        const e=p.je[x.nr],c=h('td','',z);
        if(!e){h('i','aus',c);return;}
        const i=h('i',`s${stufe(e[0])}${e[2]?' treffer':''}`,c);
        if(e[2]>1)i.textContent=e[2];
        mitHinweis(i,[`${p.name}: ${komma(e[0],1)}`,`${ergebnis(x)} · ${paarung(x)}`,`${e[1]} ${e[1]===1?'Minute':'Minuten'}${e[2]?`, ${e[2]} ${e[2]===1?'Tor':'Tore'}`:''}${e[3]?`, ${e[3]} ${e[3]===1?'Vorlage':'Vorlagen'}`:''}`]);
        h('span','rb-nur-lesen',c,`Note ${komma(e[0],1)}`);
      });
    });
    if(blick)blick.observe(raster);
  }
  document.querySelectorAll('.rb-zeig').forEach(e=>blick?.observe(e));
})();
