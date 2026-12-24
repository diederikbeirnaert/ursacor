{
const $=s=>document.querySelector(s),stil=matchMedia('(prefers-reduced-motion:reduce)').matches;
const K=KLEUR;
const c=$('#brei'),x=c.getContext('2d');
let taal=kiesTaal(),W,H,D,cw,ch,C,R,TW,TH,g,sp,camx=0,camy=0,vx=0,vy=0,home=[0,0],tool=-1,mx=-9999,my=-9999,kr=0,doel=0,u=0,sleep=null,vorig=null,tik=null,vingers=new Map(),streek=[],bezig=0,t0=0;
const T=k=>vertaal(TEKSTEN[k],taal),SLOT='ursacor-breiwerk-1';
// eigen steken van de bezoeker, bewaard in de browser
let eigen={};try{eigen=JSON.parse(localStorage.getItem(SLOT))||{}}catch{}
const bewaar=()=>{try{localStorage.setItem(SLOT,JSON.stringify(eigen))}catch{}};
let doek,spellen=[],speelt=null,klok;
function patroon(){const d=doek=deken(T('gebreid'),LAPPEN,window.BEER||'muts');g=d.g;TW=d.w;TH=d.h;for(const i in eigen)if(i<g.length&&K[eigen[i]])g[i]=eigen[i];home=[112,102];zetSpellen()}
function maat(eerst){W=innerWidth;H=innerHeight;D=Math.min(2,devicePixelRatio||1);c.width=W*D;c.height=H*D;cw=W<700?W/47:Math.max(5,Math.min(20,W/100,H/68));ch=cw*.84;C=Math.ceil(W/cw)+1;R=Math.ceil(H/ch)+1;sp=steken(cw,D);if(groot&&spGcw!==cw){spG=steken(cw*(1+REK),D);spGcw=cw}if(eerst===true||!g)patroon();if(!sleep){camx=home[0]+.5-W/cw/2;camy=home[1]-(W<700?Math.max(H*.3,(H-290)/2+8):H*.5)/ch}if(eerst===true)u=stil?0:C*R;else u=0;wek()}
function teken(vak){x.setTransform(1,0,0,1,0,0);if(!vak)x.clearRect(0,0,c.width,c.height);const n=Math.floor(u),weg=Math.floor(n/C),re=n%C,ra=R-1-weg,fx=camx-Math.floor(camx),fy=camy-Math.floor(camy),X0=Math.floor(camx),Y0=Math.floor(camy),rr=Math.max(70,cw*8),cW=cw*D,cH=ch*D;
const strook=k=>{x.fillRect(0,k,c.width,Math.max(0,(ra-fy)*cH));if(ra>=0){const br=(C-re-fx)*cW;weg%2?x.fillRect((re-fx)*cW,(ra-fy)*cH+k,c.width,cH):x.fillRect(0,(ra-fy)*cH+k,br,cH)}};
if(vak){const l=Math.round((vak[0]-fx)*cW),t=Math.round((vak[1]-fy)*cH);x.save();x.beginPath();x.rect(l,t,Math.round(29*cW),Math.round(35*cH));x.clip()}
x.fillStyle='#07281f';strook(0);
const V=u>0?[]:velden(),ma=V.length?13:0,mb=V.length?15:0;
for(let b=vak?Math.max(0,vak[1]-1):-mb,be=vak?Math.min(ra,vak[1]+35):ra+mb;b<=be;b++){const rij=mod(Y0+b,TH)*TW;for(let a=vak?Math.max(0,vak[0]-1):-ma,ae=vak?Math.min(C,vak[0]+30):C+ma;a<ae;a++){if(b===ra&&re&&(weg%2?a<re:a>=C-re))continue;let X=(a+.5-fx)*cw,Y=(b+.5-fy)*ch,s=1,sx=1,sy=1,donker=0;const x0=X,y0=Y;if(kr>.01){const dx=X-mx,dy=Y-my,d=dx*dx+dy*dy;if(d<rr*rr){const q=1-Math.sqrt(d)/rr,e=q*q*kr;X+=dx*e*.5;Y+=dy*e*.5;s=1+e*.5}}for(const v of V){const dx=x0-v.cx,dy=y0-v.cy,nx=Math.abs(dx)/v.hw,ny=Math.abs(dy)/v.hh;if(nx>=BEREIK||ny>=BEREIK)continue;const q=nx**8,w=ny**8,r=(q+w)**.125;if(r<=1){X+=dx*v.m+v.ox;Y+=dy*v.m+v.oy;sx*=1+v.m;sy*=1+v.m}else if(r<BEREIK){const t=1-(r-1)/(BEREIK-1),e=t*t,z=1+v.m*e/r,k=1-2*v.m*t/(BEREIK-1),h=q/(q+w);X+=dx*(z-1)+v.ox*e;Y+=dy*(z-1)+v.oy*e;sx*=k*h+z*(1-h);sy*=k*(1-h)+z*h;donker+=v.t.p*t**2.2*(.14+.42*Math.max(0,(dx/v.hw+dy/v.hh)/r/1.6))}}
if(ma&&(X<-cw||Y<-ch*2||X>W+cw||Y>H+ch*2))continue;
const wa=mod(X0+a,TW),gr=sx*sy>1.2&&spG,o=(gr||sp)[g[rij+wa]][(wa*7+(Y0+b)*13+(wa*wa>>3))%3+0]||(gr||sp)[g[rij+wa]][0],w=o.width*s*sx/(gr?1+REK:1),h=o.height*s*sy/(gr?1+REK:1);x.drawImage(o,X*D-w/2,Y*D-h/2,w,h);if(donker>.02){x.globalAlpha=Math.min(.6,donker);x.drawImage(sp[4][0],X*D-w/2,Y*D-h/2,w,h);x.globalAlpha=1}}}
if(vak)x.restore()}
// stoffen naamplaatje op elke lap met een link
let plaatjes=[];
// Een lap met een link wordt uit de trui getrokken als je hem aanwijst. Hij blijft vastzitten: de steken eromheen rekken mee.
const BEREIK=2.8,REK=.35;let groot=null,nieuw=false,trekken=[],spG,spGcw;
function toonGroot(l,raak){if(speelt&&l!==speelt.l){speelt=null;speler.einde()}if(l===groot)return;groot=l;nieuw=false;const G=$('#groot');G.className='';c.style.cursor=l?'pointer':'';if(l){if(spGcw!==cw){spG=steken(cw*(1+REK),D);spGcw=cw}if(!trekken.some(t=>t.l===l))trekken.push({l,p:0,v:0});G.firstChild.textContent=lapNaam(l);G.className=raak?'aan raak':'aan'}wek()}
// waar elke uitgetrokken lap zit, hoe ver hij uitrekt (m) en hoeveel hij opschuift om in beeld te blijven
function velden(){if(!trekken.length)return[];const bov=($('#beheer')?.offsetHeight||0)+(speelt?46:0),ond=W<=900&&H>500?$('.label').offsetTop:H,hw=14.5*cw,hh=17.5*ch,bx=W/cw,by=H/ch;
return trekken.map(t=>{const cx=(mod(t.l.plek[0]*28+14.5-camx-bx/2+TW/2,TW)-TW/2+bx/2)*cw,cy=(mod(t.l.plek[1]*34+17.5-camy-by/2+TH/2,TH)-TH/2+by/2)*ch,m=Math.max(.1,Math.min(REK,(ond-bov-24)/2/hh-1,(W-20)/2/hw-1)),
schuif=(v,h,a,b)=>2*h+16>b-a?(a+b)/2-v:Math.max(a+h+8,Math.min(b-h-8,v))-v,wx=schuif(cx,hw*(1+m),0,W),wy=schuif(cy,hh*(1+m),bov,ond),ox=Math.max(-.4*hw,Math.min(.4*hw,wx)),oy=Math.max(-.4*hh,Math.min(.4*hh,wy));
return{t,cx,cy,hw,hh,m:m*t.p,vol:m,ox:ox*t.p,oy:oy*t.p,restx:wx-ox,resty:wy-oy}})}
const opGroot=e=>{const v=groot&&velden().find(v=>v.t.l===groot);return v&&Math.abs(e.clientX-v.cx-v.ox)<v.hw*(1+v.m)&&Math.abs(e.clientY-v.cy-v.oy)<v.hh*(1+v.m)};
const lapNaam=l=>vertaal(l.naam,taal)||SPELLEN[l.spel]?.naam||l.project||l.link;
// op een aanraakscherm: eerste tik maakt groot, tweede tik opent, ernaast tikken of slepen sluit
// de browser stuurt na de eerste tik nog een klik na: alleen een nieuwe aanraking op de grote lap telt
$('#groot').onpointerdown=()=>{nieuw=true};$('#groot').onclick=()=>{if(groot&&nieuw)location.href=lapLink(groot)};
$('#namen').addEventListener('click',e=>{const p=plaatjes.find(q=>q.e===e.target);if(p&&!SPELLEN[p.l.spel]&&e.pointerType&&e.pointerType!=='mouse'&&groot!==p.l){e.preventDefault();toonGroot(p.l,1)}});
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||speelt)return;const l=tool<0&&!sleep&&u<=0&&(e.target===c||e.target.closest?.('#namen'))?(opGroot(e)?groot:lapOp(e)):null;toonGroot(l&&lapLink(l)?l:null);c.style.cursor=groot||(l&&SPELLEN[l.spel])?'pointer':'';if(groot)doel=0});
document.documentElement.addEventListener('pointerleave',e=>e.pointerType==='mouse'&&!speelt&&toonGroot(null));
$('#namen').addEventListener('focusin',e=>{const p=plaatjes.find(q=>q.e===e.target);if(p&&!speelt&&!SPELLEN[p.l.spel]&&e.target.matches(':focus-visible'))toonGroot(p.l)});$('#namen').addEventListener('focusout',()=>speelt||toonGroot(null));
function namen(){toonGroot(null);const n=$('#namen');n.textContent='';plaatjes=LAPPEN.filter(l=>lapLink(l)||SPELLEN[l.spel]).map(l=>{const s=SPELLEN[l.spel],e=document.createElement(s?'button':'a');if(s)e.onclick=ev=>speel(l,ev.pointerType==='touch');else e.href=lapLink(l);e.textContent=lapNaam(l);e.draggable=false;n.append(e);return{e,l,x:l.plek[0]*28+14.5,y:l.plek[1]*34+(s?.5:30.5)}})}
function schikNamen(){const bx=W/cw,by=H/ch;for(const p of plaatjes){const X=(mod(p.x-camx-bx/2+TW/2,TW)-TW/2+bx/2)*cw,Y=(mod(p.y-camy-by/2+TH/2,TH)-TH/2+by/2)*ch;p.e.style.transform=`translate(${X.toFixed(1)}px,${Y.toFixed(1)}px) translate(-50%,-50%)`;p.e.style.visibility=u>0?'hidden':'visible';p.e.style.opacity=p.l===groot?0:1}
const v=groot&&velden().find(v=>v.t.l===groot);if(v){const G=$('#groot'),w=v.hw*(1+v.m),h=v.hh*(1+v.m);G.style.width=2*w+'px';G.style.height=2*h+'px';G.style.transform=`translate(${(v.cx+v.ox-w).toFixed(1)}px,${(v.cy+v.oy-h).toFixed(1)}px)`;if(speelt){const A=$('.af'),a=A.offsetWidth/2,b=A.offsetHeight/2;A.style.transform=`translate(${Math.round(Math.max(8,Math.min(W-2*a-8,v.cx+v.ox-a)))}px,${Math.round(Math.max(8,Math.min(H-2*b-8,v.cy+v.oy-b)))}px)`}}}
function lus(t){const d=Math.min(1200,t0?t-t0:16);t0=t;let door=0;
if(u>0){u=Math.max(0,u-d/1500*C*R);door=1}
if(!sleep&&Math.hypot(vx,vy)>.02){const f=Math.min(d,40)/16;camx+=vx*f;camy+=vy*f;vx*=.94**f;vy*=.94**f;door=1}
if(Math.abs(doel-kr)>.01){kr+=(doel-kr)*Math.min(1,d/95);door=1}
for(const q of trekken){const naar=q.l===groot?1:0;if(stil){q.p=naar;q.v=0}else for(let n=Math.min(d,48);n>0;n-=8){const f=Math.min(n,8)/16;q.v+=(naar-q.p)*.1*f;q.v*=.74**f;q.p+=q.v*f}if(Math.abs(naar-q.p)<.003&&Math.abs(q.v)<.003){q.p=naar;q.v=0}else door=1}
trekken=trekken.filter(q=>q.l===groot||q.p||q.v);
if(groot&&$('#groot').classList.contains('raak')&&!sleep){const v=velden().find(v=>v.t.l===groot);if(v&&Math.hypot(v.restx,v.resty)>1){const f=stil?1:1-.86**(Math.min(d,48)/16);camx-=v.restx*f/cw;camy-=v.resty*f/ch;door=1}}
teken();schikNamen();if(door)requestAnimationFrame(lus);else{bezig=0;t0=0}}
const wek=()=>{if(!bezig){bezig=1;t0=0;requestAnimationFrame(lus)}};
const cel=e=>[Math.floor(e.clientX/cw+camx),Math.floor(e.clientY/ch+camy)];
function brei(e){const[a,b]=cel(e),v=vorig||[a,b],n=Math.max(Math.abs(a-v[0]),Math.abs(b-v[1]),1);for(let i=0;i<=n;i++)for(const[p,q]of[[0,0],[1,0],[0,1],[1,1]]){const s=mod(Math.round(v[1]+(b-v[1])*i/n)+q,TH)*TW+mod(Math.round(v[0]+(a-v[0])*i/n)+p,TW);if(inSpel(s))continue;streek.push(s,g[s],eigen[s]);g[s]=eigen[s]=tool};vorig=[a,b]}
// een vinger breit of sleept, twee vingers slepen altijd
const lapOp=e=>{const[a,b]=cel(e),i=Math.floor(mod(a,TW)/28),j=Math.floor(mod(b,TH)/34);return LAPPEN.find(l=>l.plek[0]===i&&l.plek[1]===j)};
const midden=()=>{let a=0,b=0;for(const v of vingers.values()){a+=v[0];b+=v[1]}return[a/vingers.size,b/vingers.size]};
let druklap=null;
c.onpointerdown=e=>{druklap=opGroot(e)?groot:lapOp(e);if(e.pointerType==='mouse')toonGroot(null);c.setPointerCapture(e.pointerId);vingers.set(e.pointerId,[e.clientX,e.clientY]);if(vingers.size>1){if(tool>=0)while(streek.length){const o=streek.pop(),k=streek.pop(),s=streek.pop();g[s]=k;o===undefined?delete eigen[s]:eigen[s]=o}const[a,b]=midden();tik=null;sleep={x:a,y:b,t:performance.now(),twee:1};doel=0;wek();return}streek=[];mx=e.clientX;my=e.clientY;vx=vy=0;sleep={x:mx,y:my,t:performance.now()};tik=[mx,my];if(tool>=0){vorig=null;brei(e);doel=stil?0:1}else{doel=0;c.classList.add('sleept')}wek()};
c.onpointermove=e=>{if(groot&&e.pointerType!=='mouse'&&(!tik||Math.hypot(e.clientX-tik[0],e.clientY-tik[1])>=7))toonGroot(null);if(vingers.has(e.pointerId))vingers.set(e.pointerId,[e.clientX,e.clientY]);if(sleep&&sleep.twee){if(vingers.size>1){const[a,b]=midden();camx+=(sleep.x-a)/cw;camy+=(sleep.y-b)/ch;sleep.x=a;sleep.y=b;wek()}return}if(sleep&&tool>=0)brei(e);else if(sleep){const dx=(sleep.x-e.clientX)/cw,dy=(sleep.y-e.clientY)/ch;camx+=dx;camy+=dy;vx=vx*.5+dx*.5;vy=vy*.5+dy*.5;sleep={x:e.clientX,y:e.clientY,t:performance.now()}}mx=e.clientX;my=e.clientY;doel=stil||(sleep&&tool<0)?0:1;wek()};
c.onpointerup=c.onpointercancel=e=>{vingers.delete(e.pointerId);if(vingers.size)return;if(tool>=0)bewaar();else if(tik&&e.type==='pointerup'&&Math.hypot(e.clientX-tik[0],e.clientY-tik[1])<7){const l=druklap,h=l&&lapLink(l);if(l&&SPELLEN[l.spel])speel(l,e.pointerType!=='mouse');else if(e.pointerType==='mouse'){if(h)location.href=h}else toonGroot(h?l:null,1)}if(sleep&&(stil||performance.now()-sleep.t>80))vx=vy=0;sleep=null;c.classList.remove('sleept');wek()};c.onpointerleave=()=>{doel=0;wek()};
c.onwheel=e=>{e.preventDefault();toonGroot(null);camx+=e.deltaX/cw;camy+=e.deltaY/ch;wek()};
c.onkeydown=e=>{const q={ArrowLeft:[-4,0],ArrowRight:[4,0],ArrowUp:[0,-4],ArrowDown:[0,4]}[e.key];if(q){e.preventDefault();camx+=q[0];camy+=q[1];wek()}};

/* ---------- spelletjes in een lap ---------- */
const inSpel=s=>spellen.some(({l})=>{const i=s%TW-l.plek[0]*28,j=Math.floor(s/TW)-l.plek[1]*34;return i>0&&j>0&&i<28&&j<34});
function zetSpellen(){spellen=LAPPEN.filter(l=>SPELLEN[l.spel]).map(l=>({l,s:SPELLEN[l.spel].maak(),volg:0}));for(const z of spellen)z.s.teken(doek,z.l.plek[0]*28,z.l.plek[1]*34,z.l);clearTimeout(klok);if(spellen.length)klok=setTimeout(speelronde,80)}
// linkerbovenhoek van een lap in steken op het scherm, of niets als hij buiten beeld ligt
function inBeeld(l){const i=mod(l.plek[0]*28-Math.floor(camx),TW),j=mod(l.plek[1]*34-Math.floor(camy),TH),a=i<C?i:i-TW,b=j<R?j:j-TH;return a>-29&&b>-35?[a,b]:null}
function speelronde(){const nu=performance.now();let straks=nu+250;for(const z of spellen){const zelf=speelt===z,vak=inBeeld(z.l);if(u<=0&&!document.hidden&&(zelf?speler.gestart:vak&&!stil)){if(nu>=z.volg){zelf?speler.stap():z.s.stap();z.s.teken(doek,z.l.plek[0]*28,z.l.plek[1]*34,z.l);z.volg=nu+(zelf?speler.tempo():80);if(bezig||trekken.length||kr>.01)wek();else teken(vak)}straks=Math.min(straks,z.volg)}}klok=setTimeout(speelronde,Math.max(4,straks-performance.now()))}
const speler=maakSpeler({laag:$('#spel'),paneel:$('.af'),T,verberg:true,lijst:'snake/',toon:t=>$('#groot').firstChild.textContent=t,teken:()=>{const z=speelt;if(z)z.s.teken(doek,z.l.plek[0]*28,z.l.plek[1]*34,z.l);wek()},binnen:e=>opGroot(e),stop:()=>toonGroot(null),begin:()=>{speelt.volg=0;clearTimeout(klok);klok=setTimeout(speelronde,0)}});
function speel(l,raak){const z=spellen.find(z=>z.l===l);if(!z)return;vx=vy=0;toonGroot(l,1);speelt=z;$('#groot').classList.add('spel');speler.start(z.s,raak)}
$('#spel').onwheel=e=>{e.preventDefault();toonGroot(null)};
const wol=[2,1,5,3,7],naam={2:'Rood',1:'Ecru',5:'Geel',3:'Roze',7:'Groen'},w=$('.wol');
w.innerHTML=`<button data-k="-1" aria-pressed="true"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="25" fill="#fffaf0" stroke="#2b1410" stroke-width="2.5"/><path d="M30 13v34M13 30h34M25 18l5-5 5 5M25 42l5 5 5-5M18 25l-5 5 5 5M42 25l5 5-5 5" fill="none" stroke="#2b1410" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`+wol.map(k=>`<button data-k="${k}" aria-label="${naam[k]}" aria-pressed="false"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="25" fill="${K[k]}" stroke="#2b1410" stroke-width="2.5"/><g fill="none" stroke="#2b141066" stroke-width="2.5"><path d="M9 23q20-18 42 1M7 32q22-20 46-1M12 42q18-18 38 0M22 7q-10 24 4 47M33 5q-10 24 4 49"/></g></svg></button>`).join('')+`<button id="weg"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="25" fill="#fffaf0" stroke="#2b1410" stroke-width="2.5"/><path d="M43 24a14 14 0 1 0 1 10M44 15v10H34" fill="none" stroke="#2b1410" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
w.onclick=e=>{toonGroot(null);const b=e.target.closest('button');if(!b)return;if(b.id==='weg'){eigen={};bewaar();maat(true);return}tool=+b.dataset.k;c.classList.toggle('breit',tool>=0);w.querySelectorAll('[data-k]').forEach(q=>q.setAttribute('aria-pressed',q===b))};
function tekst(){document.documentElement.lang=taal;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T(e.dataset.t));for(const[s,k]of[['[data-k="-1"]','slepen'],['#weg','opnieuw']]){w.querySelector(s).title=T(k);w.querySelector(s).setAttribute('aria-label',T(k))}}
$('#taal').onclick=()=>{taal=kiesTaal(taal==='nl'?'en':'nl');tekst();namen();wek();if(TEKSTEN.gebreid.nl!==TEKSTEN.gebreid.en){patroon();wek()}};
const begin=()=>{tekst();namen()};
laadSite(()=>{begin();patroon();wek()}).then(()=>{begin();addEventListener('resize',maat);maat(true)});
}
