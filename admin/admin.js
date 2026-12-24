import {start,login,logout,lees,schrijf,wis,lijst,lokaal} from './opslag.js?v=202612241703';
const app=document.querySelector('#app');
// kleine hulp om elementen te maken; tekst gaat nooit als html de pagina in
function h(tag,eig,...kids){const e=document.createElement(tag);for(const[k,v]of Object.entries(eig||{})){if(v===undefined||v===null||v===false)continue;if(k.startsWith('on'))e[k]=v;else if(k==='value'||k==='checked'||k==='disabled')e[k]=v;else e.setAttribute(k,v===true?'':v)}for(const k of kids.flat())if(k!==null&&k!==undefined&&k!==false)e.append(k);return e}
const vulIn=(e,...k)=>e.replaceChildren(...k.flat(3).filter(x=>x!==null&&x!==undefined&&x!==false));
const kopie=o=>JSON.parse(JSON.stringify(o));
let klok;function meld(t,fout){const m=document.querySelector('#melding');m.textContent=t;m.className='aan'+(fout?' fout':'');clearTimeout(klok);klok=setTimeout(()=>m.className='',fout?7000:2600)}
const druk=v=>({'aria-pressed':String(!!v)});

const KNAAM={groen:'Dennengroen',ecru:'Ecru',rood:'Kerstrood',roze:'Blosroze',donker:'Drop',geel:'Beergeel',oker:'Oker',lichtgroen:'Mosgroen',nachtgroen:'Nachtgroen',lichtgeel:'Buikgeel'};
const GROND=['groen','rood','ecru','geel','roze','lichtgroen','nachtgroen'];
const PNAAM={hart:'Hart',vlok:'Vlok',boom:'Den',pak:'Cadeau',poten:'Poten',bal:'Kerstbal',zigzag:'Zigzag',honing:'Honing',sok:'Kous',huis:'Huis',beer:'Beer',ster:'Ster',vraag:'Komt nog',sneeuwman:'Sneeuwman',want:'Want',tulp:'Tulp',vlinder:'Vlinder',bij:'Bij',ei:'Paasei',zon:'Zon',ijsje:'IJsje',meloen:'Meloen',parasol:'Parasol',blad:'Blad',paddenstoel:'Paddenstoel',pompoen:'Pompoen',eikel:'Eikel'};
const BEREN={muts:'Kerstmuts',sjaal:'Sjaal',bloem:'Bloemen',bril:'Zonnebril',bladeren:'Bladerkrans',niets:'Niets'};
const TNAAM={gebreid:['Gebreid woord','Hoogstens 7 letters of cijfers, dat past op een gsm.'],titel:['Titel op het label'],intro:['Tekst onder de titel'],uitleg:['Uitleg over slepen en breien'],slepen:['Naam van de sleepknop','Verschijnt als je de knop aanwijst.'],opnieuw:['Naam van de knop om opnieuw te breien','Verschijnt als je de knop aanwijst.'],spelstart:['Spelletje: uitleg op een computer'],spelveeg:['Spelletje: uitleg op een gsm'],spelen:['Snake: startknop'],spelaf:['Spelletje: als je af bent','Daarna komen je punten.'],nogeens:['Spelletje: opnieuw spelen'],punten:['Spelletje: woord voor de punten'],jenaam:['Score: vraag naar je naam'],bewaarscore:['Score: bewaarknop'],scorebewaard:['Score: als het bewaren gelukt is'],scoremislukt:['Score: als het bewaren mislukt'],scorelijst:['Titel van de scorelijst'],scoreleeg:['Scorelijst zonder scores'],terug:['Link terug, op projectpagina’s'],nietklaar:['Melding als een project nog niet bestaat'],taalknop:['Taalknop','Hier staat de naam van de andere taal.']};
const KERST=kopie(LAPPEN);
const S={tab:'lappen',seizoenen:{},plek:null,teksten:null,deken:null,projecten:[],project:null,vuil:new Set(),wegFotos:[],nieuweFotos:[],pen:{tool:'pen',kleur:5,spiegel:false,terug:[]}};
const vuil=w=>{S.vuil.add(w);balk()};
addEventListener('beforeunload',e=>{if(S.vuil.size)e.preventDefault()});

/* ---------- toegang ---------- */
const poort=(...k)=>vulIn(app,h('div',{class:'poort'},h('img',{src:'../favicon.svg',alt:''}),...k));
start(async(u,mag,fout)=>{
  try{mag?localStorage.setItem('ursacor-beheer','1'):localStorage.removeItem('ursacor-beheer')}catch{}
  if(!u){poort(h('h1',{},'Ursacor editor'),fout?h('p',{},fout):h('button',{class:'knop licht',onclick:async e=>{e.target.disabled=true;try{await login()}catch(x){meld(x.code==='auth/popup-closed-by-user'?'Het inlogvenster is gesloten.':'Inloggen lukt niet: '+x.message,1)}e.target.disabled=false}},'Inloggen met Google'));return}
  if(!mag){poort(h('h1',{},'Je bent geen beheerder'),h('p',{},'Dit account mag de site niet aanpassen. Voeg deze gebruikers-id toe aan de beheerders in Firebase:'),h('code',{},u.uid),fout?h('p',{},fout):null,h('div',{class:'rij'},h('button',{class:'knop licht',onclick:()=>location.reload()},'Opnieuw proberen'),h('button',{class:'knop licht',onclick:logout},'Uitloggen')));return}
  try{
    const[t,d,p,z]=await Promise.all([lees('site/teksten'),lees('site/deken'),lijst('projecten'),lees('site/seizoenen')]);S.seizoenen=z||{};
    gebruikInhoud({teksten:t,deken:d});S.teksten=kopie(TEKSTEN);S.deken={lappen:kopie(LAPPEN),beer:window.BEER||'muts',seizoen:SEIZOENEN[d?.seizoen]?d.seizoen:'kerst'};S.projecten=p;naarAdres();toon();
  }catch(x){poort(h('h1',{},'Laden is mislukt'),h('p',{},x.message),h('button',{class:'knop licht',onclick:()=>location.reload()},'Opnieuw proberen'))}
}).catch(x=>poort(h('h1',{},'De editor start niet'),h('p',{},x.message)));

/* ---------- raamwerk ---------- */
let bar,hoofd;
// #lappen, #teksten, #projecten of #project=naam opent meteen het juiste deel
function naarAdres(){const[w,id]=location.hash.slice(1).split('=');if(w==='project'){S.tab='projecten';if(!S.vuil.has('project')){const p=S.projecten.find(q=>q.id===id);S.project=p?kopie(p):null}}else if(['lappen','teksten','projecten','scores'].includes(w)){S.tab=w;if(!S.vuil.has('project'))S.project=null}}
addEventListener('hashchange',()=>{if(S.deken){naarAdres();toon()}});
function toon(){
  const tab=(id,n)=>h('button',{'aria-current':S.tab===id?'page':null,onclick:()=>{S.tab=id;history.replaceState(null,'','#'+id);S.project=S.vuil.has('project')?S.project:null;toon()}},n);
  hoofd=h('main');bar=h('div',{class:'bewaar'});
  vulIn(app,h('header',{},h('img',{src:'../favicon.svg',alt:''}),h('nav',{'aria-label':'Onderdelen'},h('a',{href:'../'},'Trui'),tab('lappen','Lappen'),tab('teksten','Teksten'),tab('projecten','Projecten'),tab('scores','Scores')),h('div',{class:'rechts'},lokaal?h('span',{style:'align-self:center;font-weight:700'},'Lokale test'):null,h('button',{onclick:()=>{if(S.vuil.size)return meld('Bewaar eerst je wijzigingen.',1);try{localStorage.removeItem('ursacor-beheer')}catch{}logout()}},lokaal?'Sluiten':'Uitloggen'))),hoofd,bar);
  ({lappen:toonLappen,teksten:toonTeksten,projecten:toonProjecten,scores:toonScores})[S.tab]();balk();
}
function balk(){bar.hidden=!S.vuil.size;bar.style.display=S.vuil.size?'':'none';bar.replaceChildren(h('span',{},'Nog niet bewaard'),h('button',{class:'knop',onclick:bewaar},'Bewaar'))}
async function bewaar(e){
  const k=e?.target;if(k)k.disabled=true;const concept=S.vuil.size===1&&S.vuil.has('project')&&!S.project.gepubliceerd;
  try{
    if(S.vuil.has('project')){const f=keurProject();if(f)throw new Error(f)}
    if(S.vuil.has('teksten')){const f=keurTeksten();if(f)throw new Error(f)}
    if(S.vuil.has('deken'))keurDeken();
    if(S.vuil.has('teksten')){await schrijf('site/teksten',S.teksten);S.vuil.delete('teksten')}
    if(S.vuil.has('deken')){await schrijf('site/deken',dekenGegevens(S.deken));S.vuil.delete('deken')}
    if(S.vuil.has('project')){const{id,...p}=S.project;p.bijgewerkt=new Date().toISOString();delete p.nieuw;await schrijf('projecten/'+id,p);S.vuil.delete('project');const i=S.projecten.findIndex(q=>q.id===id),n=kopie({id,...p});i<0?S.projecten.push(n):S.projecten[i]=n;S.project.nieuw=undefined;S.nieuweFotos=[];const blijft=new Set(p.blokken.map(b=>b.foto));for(const f of S.wegFotos.splice(0))if(!blijft.has(f))await wis('fotos/'+f).catch(()=>{})}
    meld(concept?'Bewaard als concept, alleen jij ziet het.':'Bewaard, het staat op de site.');balk();if(S.tab==='projecten')toonProjecten();
  }catch(x){meld(x.code==='permission-denied'?'Dit account mag niet bewaren.':x.message,1);if(k)k.disabled=false}
}
const tweeTalig=(obj,sleutel,naam,bij,groot,max)=>{obj[sleutel]??={nl:'',en:''};const t=obj[sleutel];return h('div',{class:'twee'},['nl','en'].map(l=>h('label',{},naam+(l==='nl'?' (Nederlands)':' (Engels)'),h(groot?'textarea':'input',{type:groot?null:'text',maxlength:max,value:t[l]||'',oninput:e=>{t[l]=e.target.value;bij()}}))))};

/* ---------- lappen ---------- */
const lapVan=()=>S.deken.lappen.find(l=>l.plek[0]===S.plek[0]&&l.plek[1]===S.plek[1]);
function tekenDeken(c,z=S.deken){const d=deken(vertaal(S.teksten.gebreid,'nl'),z.lappen,z.beer);c.width=d.w*3;c.height=Math.round(d.h*3*.84);const x=c.getContext('2d');for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++){x.fillStyle=KLEUR[d.g[j*d.w+i]];x.fillRect(i*3,Math.floor(j*2.52),3,3)}}
let dekenC,paneel;
const schoon=l=>l.map(({soort,bewaard,...r})=>r),dekenGegevens=d=>({seizoen:d.seizoen,beer:d.beer,lappen:schoon(d.lappen)});
const keurDeken=()=>{const f=S.deken.lappen.find(l=>l.soort==='adres'&&l.link&&!veiligeLink(l.link));if(f)throw new Error('Het adres bij “'+(f.naam?.nl||PNAAM[f.patroon])+'” moet met https:// of / beginnen.')};

/* ---------- seizoenen ---------- */
// Lappen met een link blijven liggen. De rest komt uit wat je eerder voor dat seizoen bewaarde, of uit de beginversie.
const opPlek=(l,p)=>l.find(q=>q.plek[0]===p[0]&&q.plek[1]===p[1]);
function voorSeizoen(id){
  if(id===S.deken.seizoen)return S.deken;
  const eerder=S.seizoenen[id],vast=S.deken.lappen.filter(l=>lapLink(l)||l.spel),los=(eerder?.lappen||[]).filter(l=>!lapLink(l)&&!l.spel),begin=seizoenLappen(id,KERST);
  return{seizoen:id,beer:eerder?.beer||SEIZOENEN[id].beer,lappen:kopie(begin.map(l=>opPlek(vast,l.plek)||opPlek(los,l.plek)||l))};
}
let wisselt=false;
async function kiesSeizoen(id){
  if(wisselt||id===S.deken.seizoen)return;wisselt=true;
  const oud=S.deken;
  try{
    keurDeken();const nieuw=voorSeizoen(id),bewaard={...S.seizoenen,[oud.seizoen]:{beer:oud.beer,lappen:schoon(oud.lappen)}};
    await schrijf('site/seizoenen',bewaard);await schrijf('site/deken',dekenGegevens(nieuw));
    S.seizoenen=bewaard;S.deken=nieuw;S.plek=null;S.pen.terug=[];S.vuil.delete('deken');meld(SEIZOENEN[id].naam+' staat op de site.');
  }catch(x){meld(x.code==='permission-denied'?'Dit account mag niet bewaren.':x.message,1)}
  wisselt=false;if(S.tab==='lappen')toonLappen();balk();
}
const seizoenKeuze=()=>h('section',{class:'seizoenen'},h('h1',{},'Seizoen'),h('p',{class:'hulp'},'Een klik en de site verandert meteen. Lappen met een link of spelletje blijven liggen, en je eigen aanpassingen per seizoen worden onthouden.'),h('div',{class:'rijtje'},Object.entries(SEIZOENEN).map(([id,z])=>{const c=h('canvas',{'aria-hidden':'true'}),aan=S.deken.seizoen===id;tekenDeken(c,voorSeizoen(id));return h('button',{...druk(aan),onclick:()=>kiesSeizoen(id)},c,h('span',{},z.naam,aan?h('small',{},'Nu op de site'):null))})));
function toonLappen(){
  dekenC=h('canvas',{'aria-hidden':'true'});const knoppen=[];
  for(let j=0;j<6;j++)for(let i=0;i<8;i++){
    const mid=(i===3||i===4)&&(j===2||j===3);if(mid&&!(i===3&&j===2))continue;
    const l=mid?null:S.deken.lappen.find(q=>q.plek[0]===i&&q.plek[1]===j),aan=S.plek&&S.plek[0]===i&&S.plek[1]===j;
    knoppen.push(h('button',{...druk(aan),class:l&&(lapLink(l)||l.spel)?'link':null,style:`grid-area:${j+1}/${i+1}/span ${mid?2:1}/span ${mid?2:1}`,'aria-label':mid?'De beer':(l?.naam?.nl||SPELLEN[l?.spel]?.naam||PNAAM[l?.patroon]||'Lege lap')+`, rij ${j+1}, kolom ${i+1}`,onclick:()=>{S.plek=[i,j];S.pen.terug=[];if(!mid&&!l)S.deken.lappen.push({plek:[i,j],patroon:'vraag',grond:'ecru',naam:{nl:'',en:''},link:''});toonLappen();if(innerWidth<=860)paneel.scrollIntoView()}}));
  }
  paneel=h('section',{style:'scroll-margin-top:110px'});
  vulIn(hoofd,seizoenKeuze(),h('div',{class:'deel'},h('section',{class:'vast'},h('h1',{},'De deken'),h('p',{class:'hulp',style:'margin-top:8px'},'Kies een lap om aan te passen. Een wit bolletje betekent dat de lap een link of spelletje heeft.'),h('div',{class:'deken'},dekenC,h('div',{},knoppen))),paneel));
  tekenDeken(dekenC);toonLap();
}
const buren=l=>[[1,0],[0,1],[-1,0],[0,-1]].map(([p,q])=>[mod(l.plek[0]+p,8),mod(l.plek[1]+q,6)]).map(([i,j])=>(i===3||i===4)&&(j===2||j===3)?{grond:'groen'}:S.deken.lappen.find(q=>q.plek[0]===i&&q.plek[1]===j)).filter(Boolean);
function lapDoek(l){const d=new Doek(28,34);d.lapje(0,0,l);return d}
function toonLap(){
  if(!S.plek){vulIn(paneel,h('h2',{},'Nog geen lap gekozen'),h('p',{},'Klik links op een lap, of op de beer om zijn kledij te kiezen.'));return}
  const l=lapVan(),her=()=>{vuil('deken');tekenDeken(dekenC);toonLap()};
  if(!l){vulIn(paneel,h('h2',{},'De beer'),h('p',{class:'hulp'},'Wat draagt hij dit seizoen?'),h('div',{class:'keuze'},Object.entries(BEREN).map(([k,n])=>h('button',{...druk(S.deken.beer===k),onclick:()=>{S.deken.beer=k;her()}},n))));return}
  l.naam??={nl:'',en:''};l.soort??=l.spel?'spel':l.project?'project':l.link?'adres':'geen';
  const eigen=!!l.tekening,kleurRij=(veld,lijst,auto)=>h('div',{class:'kleuren'},auto?h('button',{...druk(!l[veld]),'aria-label':'Automatisch',title:'Automatisch',style:'background:#fffaf0',onclick:()=>{delete l[veld];her()}},'auto'):null,lijst.map(k=>h('button',{...druk(l[veld]===k),'aria-label':KNAAM[k],title:KNAAM[k],style:'background:'+KLEUR[NAAM[k]],onclick:()=>{l[veld]=k;her()}})));
  const patronen=()=>h('div',{class:'patronen'},MOTIEVEN.map(m=>{const c=h('canvas',{'aria-hidden':'true'});const b=h('button',{...druk(l.patroon===m),onclick:()=>{l.patroon=m;her()}},c,PNAAM[m]);requestAnimationFrame(()=>tekenDoek(c,lapDoek({...l,tekening:null,patroon:m})));return b}));
  const koppel=()=>l.soort==='project'?h('label',{},'Project',h('select',{onchange:e=>{l.project=e.target.value;const p=S.projecten.find(q=>q.id===l.project);if(p&&!l.naam.nl)l.naam=kopie(p.titel);her()}},h('option',{value:''},'Kies een project'),S.projecten.map(p=>h('option',{value:p.id,selected:p.id===l.project},(p.titel?.nl||p.id)+(p.gepubliceerd?'':' (concept)'))))):l.soort==='adres'?h('label',{},'Adres',h('input',{type:'url',placeholder:'https://',value:l.link||'',oninput:e=>{l.link=e.target.value.trim();vuil('deken')}})):null;
  vulIn(paneel,h('h2',{},l.naam.nl||SPELLEN[l.spel]?.naam||(eigen?'Eigen tekening':PNAAM[l.patroon])),
    h('h3',{},'Wat doet de lap?'),h('div',{class:'keuze'},[['geen','Niets'],['project','Opent een project'],['adres','Opent een adres'],['spel','Snake']].map(([k,n])=>h('button',{...druk(l.soort===k),onclick:()=>{if(l.soort===k)return;if(k==='spel'||l.spel)l.naam={nl:'',en:''};l.soort=k;if(k==='spel'){l.voor=kopie({grond:l.grond,kleur:l.kleur,kleur2:l.kleur2});delete l.kleur;delete l.kleur2;l.spel='snake'}else if(l.spel){delete l.spel;delete l.kleur;delete l.kleur2;Object.assign(l,l.voor);delete l.voor}if(k!=='project')delete l.project;if(k!=='adres')l.link='';her()}},n))),koppel(),
    l.soort==='project'&&l.project&&!S.projecten.find(p=>p.id===l.project)?.gepubliceerd?h('p',{class:'waarschuwing'},'Dit project is nog een concept. Bezoekers zien “nog niet klaar”.'):null,
    l.spel?h('p',{class:'hulp',style:'margin-top:12px'},'De slang speelt vanzelf. Wie op de lap klikt, stuurt zelf met de pijltjes of door te vegen. Kies “Niets” om het spel weg te halen, dan komt je vorige tekening terug.'):null,
    l.soort!=='geen'?tweeTalig(l,'naam',l.spel?'Naam op de lap, leeg is Snake':'Naam op de lap',()=>vuil('deken'),false,40):null,
    h('h3',{},'Grondkleur'),kleurRij('grond',GROND),
    buren(l).some(b=>b.grond===l.grond)?h('p',{class:'waarschuwing',style:'margin-top:12px'},'Een lap ernaast heeft dezelfde kleur. Dat mag, maar ze lopen in elkaar over.'):null,
    ...l.spel?[h('h3',{},'Kleur van de slang'),kleurRij('kleur',Object.keys(NAAM),true),h('h3',{},'Kleur van het appeltje'),kleurRij('kleur2',Object.keys(NAAM),true)]:[h('h3',{},'Tekening'),h('div',{class:'keuze'},h('button',{...druk(!eigen),onclick:()=>{if(eigen){l.bewaard=l.tekening;delete l.tekening;her()}}},'Patroon kiezen'),h('button',{...druk(eigen),onclick:()=>{if(!eigen){l.tekening=l.bewaard||leeg();delete l.bewaard;S.pen.terug=[];her()}}},'Zelf tekenen')),
    eigen?tekenscherm(l):[patronen(),h('h3',{},'Eerste kleur'),kleurRij('kleur',Object.keys(NAAM),true),h('h3',{},'Tweede kleur'),kleurRij('kleur2',Object.keys(NAAM),true)]]);
}

/* ---------- zelf tekenen ---------- */
const leeg=()=>Array(34).fill('.'.repeat(28));
// kleinere tekeningen in het midden van het volledige raster leggen
const volledig=t=>{if(t.length===34&&t[0].length===28)return t;const r=leeg(),a=14-(t[0].length>>1),b=17-(t.length>>1);return r.map((v,j)=>[...v].map((c,i)=>t[j-b]?.[i-a]??'.').join(''))};
function tekenscherm(l){
  l.tekening=volledig(l.tekening);const P=S.pen,c=h('canvas',{class:'teken','aria-label':'Tekenraster van 27 bij 33 steken'});let grid,bezig=false,vorig,st,cw,ch,q;
  const laad=()=>grid=l.tekening.map(r=>[...r]),bewaarGrid=()=>{l.tekening=grid.map(r=>r.join(''));vuil('deken');tekenDeken(dekenC)};laad();
  const kl=(i,j)=>i===0||j===0?((i+j)%4<2?4:1):grid[j][i]==='.'?NAAM[l.grond]:+grid[j][i];
  const schilder=()=>{if(!c.clientWidth)return;const w=c.clientWidth;q=Math.min(2,devicePixelRatio||1);if(!st||cw!==w/28){cw=w/28;ch=cw*.84;st=steken(cw,q);c.width=w*q;c.height=34*ch*q}const x=c.getContext('2d');x.fillStyle='#07281f';x.fillRect(0,0,c.width,c.height);for(let j=0;j<34;j++)for(let i=0;i<28;i++){const o=st[kl(i,j)][(i*7+j*13)%3];x.drawImage(o,(i+.5)*cw*q-o.width/2,(j+.5)*ch*q-o.height/2)}};
  const stip=(i,j,v)=>{for(const a of P.spiegel?[i,28-i]:[i])if(a>0&&a<28&&j>0&&j<34)grid[j][a]=v};
  const emmer=(i,j,v)=>{const van=grid[j]?.[i];if(i<1||j<1||van===undefined||van===v)return;const s=[[i,j]];while(s.length){const[a,b]=s.pop();if(a<1||b<1||a>27||b>33||grid[b][a]!==van)continue;grid[b][a]=v;s.push([a+1,b],[a-1,b],[a,b+1],[a,b-1])}};
  const bij=()=>{P.terug.push(l.tekening);if(P.terug.length>60)P.terug.shift()};
  const punt=e=>{const r=c.getBoundingClientRect();return[Math.floor((e.clientX-r.left)/r.width*28),Math.floor((e.clientY-r.top)/r.height*34)]};
  const trek=e=>{const[i,j]=punt(e),[a,b]=vorig||[i,j],n=Math.max(Math.abs(i-a),Math.abs(j-b),1);for(let s=0;s<=n;s++)stip(Math.round(a+(i-a)*s/n),Math.round(b+(j-b)*s/n),P.tool==='gum'?'.':String(P.kleur));vorig=[i,j];schilder()};
  c.onpointerdown=e=>{if(e.button>0||bezig)return;try{c.setPointerCapture(e.pointerId)}catch{}bij();if(P.tool==='emmer'){const[i,j]=punt(e);emmer(i,j,String(P.kleur));if(P.spiegel)emmer(28-i,j,String(P.kleur));schilder();bewaarGrid();knoppen();return}bezig=e.pointerId;vorig=null;trek(e)};
  c.onpointermove=e=>{if(bezig===e.pointerId)trek(e)};c.onpointerup=c.onpointercancel=e=>{if(bezig!==e.pointerId)return;bezig=false;bewaarGrid();knoppen()};
  const zet=t=>{bij();l.tekening=t;laad();bewaarGrid();schilder();knoppen()};
  const kleuren=h('div',{class:'kleuren'}),tools=h('div',{class:'gereedschap'});
  const knoppen=()=>{
    kleuren.replaceChildren(...Object.keys(NAAM).map(k=>h('button',{...druk(P.kleur===NAAM[k]&&P.tool!=='gum'),'aria-label':KNAAM[k],title:KNAAM[k],style:'background:'+KLEUR[NAAM[k]],onclick:()=>{P.kleur=NAAM[k];if(P.tool==='gum')P.tool='pen';knoppen()}})));
    const t=(id,n)=>h('button',{class:'knop licht',...druk(P.tool===id),onclick:()=>{P.tool=id;knoppen()}},n);
    tools.replaceChildren(t('pen','Breien'),t('emmer','Vlak vullen'),t('gum','Uithalen'),h('button',{class:'knop licht',...druk(P.spiegel),onclick:()=>{P.spiegel=!P.spiegel;knoppen()}},'Spiegelen'),h('button',{class:'knop licht',disabled:!P.terug.length,onclick:()=>{l.tekening=P.terug.pop();laad();bewaarGrid();schilder();knoppen()}},'Ongedaan maken'),h('button',{class:'knop licht',onclick:()=>zet(leeg())},'Leegmaken'));
  };
  const vanPatroon=h('select',{onchange:e=>{if(!e.target.value)return;const d=lapDoek({grond:l.grond,patroon:e.target.value}),g=NAAM[l.grond];zet(Array.from({length:34},(_,j)=>Array.from({length:28},(_,i)=>d.g[j*28+i]===g?'.':d.g[j*28+i]).join('')));e.target.value=''}},h('option',{value:''},'Kies een patroon'),MOTIEVEN.map(m=>h('option',{value:m},PNAAM[m])));
  knoppen();requestAnimationFrame(schilder);new ResizeObserver(schilder).observe(c);
  return h('div',{},kleuren,tools,c,h('label',{},'Vertrek van een patroon',vanPatroon));
}

/* ---------- teksten ---------- */
const keurTeksten=()=>{for(const l of['nl','en']){const w=(S.teksten.gebreid[l]||'').trim();if(l==='nl'&&!w)return'Het gebreide woord mag niet leeg zijn.';if([...w].length>7)return'Het gebreide woord mag hoogstens 7 tekens hebben.';if(/[^A-Z0-9!?\- ]/i.test(w))return'In het gebreide woord kunnen alleen letters zonder accent, cijfers, ! ? en -.'}return null};
function toonTeksten(){vulIn(hoofd,h('h1',{},'Teksten'),h('p',{class:'hulp',style:'margin:8px 0 22px'},'Laat het Engels leeg om daar de Nederlandse tekst te tonen.'),...Object.entries(TNAAM).map(([k,[n,u]])=>h('section',{class:'tekstrij'},u?h('p',{class:'hulp'},u):null,tweeTalig(S.teksten,k,n,()=>vuil('teksten'),k==='intro'||k==='uitleg',k==='gebreid'?7:null))))}

/* ---------- scores van Snake ---------- */
async function toonScores(){
  const lijstje=h('div',{},h('p',{},'Scores laden…'));vulIn(hoofd,h('h1',{},'Scores'),h('p',{class:'hulp',style:'margin:8px 0 22px'},'Alles wat spelers bij Snake bewaarden, hoogste eerst. ',h('a',{href:'../snake/'},'Bekijk de scorelijst')),lijstje);
  const dag=t=>{const d=t?.toDate?t.toDate():new Date(t);return isNaN(d)?'':d.toLocaleDateString('nl-BE',{day:'numeric',month:'short',year:'numeric'})};
  try{
    const l=(await lijst('scores')).sort((a,b)=>b.punten-a.punten);
    const rij=s=>{const li=h('li'),gewoon=()=>vulIn(li,h('b',{class:'punten'},String(s.punten)),h('b',{class:'wie'},s.naam),h('span',{},dag(s.tijd)),h('button',{class:'knop licht','aria-label':'Verwijder de score van '+s.naam,onclick:()=>{const ja=h('button',{class:'knop rood',onclick:async()=>{ja.disabled=true;try{await wis('scores/'+s.id);li.remove();meld('Score van '+s.naam+' is verwijderd.');if(!lijstje.querySelector('li'))vulIn(lijstje,h('p',{},'Nog geen scores.'))}catch(x){meld(x.code==='permission-denied'?'Dit account mag geen scores verwijderen.':x.message,1);gewoon()}}},'Verwijder');vulIn(li,h('b',{class:'wie'},'Score van '+s.naam+' verwijderen?'),ja,h('button',{class:'knop licht',onclick:gewoon},'Toch niet'));ja.focus()}},'Verwijder'));gewoon();return li};
    vulIn(lijstje,l.length?h('ul',{class:'scorelijst'},l.map(rij)):h('p',{},'Nog geen scores.'));
  }catch(x){vulIn(lijstje,h('p',{class:'waarschuwing'},x.code==='permission-denied'?'De databaseregels laten dit nog niet toe.':x.message))}
}

/* ---------- projecten ---------- */
const BNAAM={titel:'Tussentitel',tekst:'Tekst',foto:'Foto',link:'Knop met link'};
const slug=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,50).replace(/-+$/,'');
const keurProject=()=>{const p=S.project;if(!p.titel.nl.trim())return'Geef het project een Nederlandse titel.';if(p.nieuw){let id=slug(p.titel.nl)||'project',n=1;const b=id;while(S.projecten.some(q=>q.id===id))id=b+'-'+ ++n;p.id=id}const f=p.blokken.find(b=>b.type==='link'&&!veiligeLink(b.link));if(f)return'Een knop heeft nog geen geldig adres. Begin met https:// of /.';if(p.blokken.some(b=>b.type==='foto'&&!b.foto))return'Er staat een fotoblok zonder foto.';return null};
function toonProjecten(){
  if(!S.project){
    const l=[...S.projecten].sort((a,b)=>(b.bijgewerkt||'').localeCompare(a.bijgewerkt||''));
    vulIn(hoofd,h('h1',{},'Projecten'),h('div',{class:'rij'},h('button',{class:'knop',onclick:()=>{S.project={nieuw:true,titel:{nl:'',en:''},gepubliceerd:false,blokken:[{type:'tekst',tekst:{nl:'',en:''}}]};toonProjecten()}},'Nieuw project')),l.length?h('ul',{class:'lijst'},l.map(p=>h('li',{},h('button',{onclick:()=>{S.project=kopie(p);S.wegFotos=[];toonProjecten()}},p.titel?.nl||p.id,h('span',{},p.gepubliceerd?'Staat online':'Concept'))))):h('p',{},'Nog geen projecten. Maak je eerste en hang het daarna aan een lap.'));return;
  }
  const p=S.project,v=()=>vuil('project'),her=()=>{v();toonProjecten()};p.blokken??=[];
  const schuif=(i,n)=>{const[b]=p.blokken.splice(i,1);p.blokken.splice(n,0,b);her()};
  const blok=(b,i)=>{b.tekst??={nl:'',en:''};let in_;
    if(b.type==='foto'){const im=h('img',{alt:''});if(b.foto)lees('fotos/'+b.foto).then(d=>{if(d)im.src=d.data});in_=[b.foto?im:null,h('label',{},b.foto?'Andere foto kiezen':'Foto kiezen',h('input',{type:'file',accept:'image/*',onchange:async e=>{const f=e.target.files[0];if(!f)return;meld('Foto wordt klaargemaakt…');try{const d=await verklein(f),id=crypto.randomUUID();await schrijf('fotos/'+id,d);S.nieuweFotos.push(id);if(b.foto)S.wegFotos.push(b.foto);b.foto=id;her();meld('Foto toegevoegd. Bewaar nog het project.')}catch(x){meld(x.message,1)}}})),tweeTalig(b,'tekst','Beschrijving',v)]}
    else if(b.type==='link')in_=[tweeTalig(b,'tekst','Tekst op de knop',v),h('label',{},'Adres',h('input',{type:'url',placeholder:'https://',value:b.link||'',oninput:e=>{b.link=e.target.value.trim();v()}}))];
    else in_=tweeTalig(b,'tekst',BNAAM[b.type],v,b.type==='tekst');
    return h('section',{class:'blok'},h('div',{class:'titel'},h('b',{},BNAAM[b.type]||b.type),i>0?h('button',{'aria-label':'Blok omhoog',onclick:()=>schuif(i,i-1)},'Omhoog'):null,i<p.blokken.length-1?h('button',{'aria-label':'Blok omlaag',onclick:()=>schuif(i,i+1)},'Omlaag'):null,h('button',{'aria-label':'Blok verwijderen',onclick:()=>{if(b.foto)S.wegFotos.push(b.foto);p.blokken.splice(i,1);her()}},'Weg')),in_)};
  const weg=h('button',{class:'knop licht',onclick:()=>{weg.replaceWith(h('span',{class:'rij',style:'margin:0'},'Zeker weten? Dit kan je niet terugdraaien.',h('button',{class:'knop rood',onclick:verwijder},'Verwijder definitief'),h('button',{class:'knop licht',onclick:toonProjecten},'Toch niet')))}},'Project verwijderen');
  const lap=S.deken.lappen.find(l=>l.project===p.id&&p.id);
  vulIn(hoofd,h('div',{class:'rij',style:'margin-top:0'},h('button',{class:'knop licht',onclick:()=>{if(S.vuil.has('project'))return hoofd.querySelector('.stop')||hoofd.prepend(h('div',{class:'waarschuwing rij stop'},'Je wijzigingen zijn nog niet bewaard.',h('button',{class:'knop',onclick:()=>{for(const f of S.nieuweFotos.splice(0))wis('fotos/'+f).catch(()=>{});S.vuil.delete('project');S.project=null;S.wegFotos=[];toonProjecten();balk()}},'Weggooien')));S.project=null;toonProjecten()}},'Alle projecten'),!p.nieuw&&p.gepubliceerd?h('a',{class:'knop licht',href:'../project/?p='+encodeURIComponent(p.id),target:'_blank',rel:'noopener'},'Bekijk pagina'):null),
    h('h1',{style:'margin:18px 0'},p.titel.nl||'Nieuw project'),tweeTalig(p,'titel','Titel',v,false,80),h('label',{class:'vink'},h('input',{type:'checkbox',checked:!!p.gepubliceerd,onchange:e=>{p.gepubliceerd=e.target.checked;v()}}),'Zichtbaar voor iedereen'),
    p.nieuw?null:h('p',{class:'hulp'},lap?'Hangt aan een lap op de trui.':'Hangt nog niet aan een lap. Kies bij Lappen een lap en koppel dit project.'),
    h('h3',{},'Inhoud'),...p.blokken.map(blok),h('div',{class:'rij'},'Blok toevoegen:',Object.entries(BNAAM).map(([t,n])=>h('button',{class:'knop licht',onclick:()=>{p.blokken.push({type:t,tekst:{nl:'',en:''}});her()}},n))),p.nieuw?null:h('div',{class:'rij',style:'margin-top:50px'},weg));
}
async function verwijder(){
  const p=S.project;try{await wis('projecten/'+p.id);for(const b of p.blokken)if(b.foto)await wis('fotos/'+b.foto).catch(()=>{});
    let los=false;for(const l of S.deken.lappen)if(l.project===p.id){delete l.project;l.soort='geen';los=true}S.projecten=S.projecten.filter(q=>q.id!==p.id);S.project=null;S.wegFotos=[];S.vuil.delete('project');if(los)vuil('deken');balk();toonProjecten();meld(los?'Verwijderd. Bewaar nog de deken, want er hing een lap aan.':'Project verwijderd.')}catch(x){meld(x.message,1)}
}
// foto's worden verkleind zodat ze gratis in de database passen (grens per document: 1 MB)
async function verklein(f){
  let b;try{b=await createImageBitmap(f)}catch{throw new Error('Deze foto kan ik niet lezen. Probeer jpg, png of webp.')}
  for(const[max,kw]of[[1600,.82],[1400,.75],[1200,.7],[900,.65],[700,.6]]){
    const s=Math.min(1,max/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(b.width*s));c.height=Math.max(1,Math.round(b.height*s));const x=c.getContext('2d');
    x.drawImage(b,0,0,c.width,c.height);let d=c.toDataURL('image/webp',kw);
    if(!d.startsWith('data:image/webp')){x.globalCompositeOperation='destination-over';x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);d=c.toDataURL('image/jpeg',kw)}
    if(d.length<900000)return{data:d,breedte:c.width,hoogte:c.height};
  }
  throw new Error('Deze foto blijft te groot.');
}
