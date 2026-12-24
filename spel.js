// Spelletjes die in een lap gebreid worden. Een lap met spel:'snake' speelt vanzelf, tot iemand erop klikt.
// Elk spel heeft: nieuw(auto), stap(), stuur([x,y]), teken(doek,a,b,lap) en de velden af en punten.
{
const BR=9,HO=11,KANT=[[1,0],[0,1],[-1,0],[0,-1]],zelfde=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const STREEP=[7,9,3,2,8,6,5,0,7,5];
function snake(){
  let auto,lijf,staart,kant,rij,eten,fase,na,honger;
  const vrij=(p,l)=>p[0]>=0&&p[1]>=0&&p[0]<BR&&p[1]<HO&&!l.some((q,i)=>i&&zelfde(p,q));
  // kortste weg van de kop naar een vakje, langs vakjes die vrij zijn
  const weg=(l,doel)=>{const kop=l[l.length-1],van=new Map([[kop+'',null]]),q=[kop];for(const p of q){if(zelfde(p,doel)){const r=[];for(let s=p;van.get(s+'');s=van.get(s+''))r.unshift(s);return r}for(const[x,y]of KANT){const n=[p[0]+x,p[1]+y];if(!van.has(n+'')&&vrij(n,l)){van.set(n+'',p);q.push(n)}}}return null};
  const veilig=l=>{const w=weg(l,l[0]);return!!w&&w.length>0};
  function denk(){
    const kop=lijf[lijf.length-1],naar=p=>[p[0]-kop[0],p[1]-kop[1]],w=weg(lijf,eten);
    if(w){let l=[...lijf];w.forEach((p,i)=>{l=i===w.length-1?[...l,p]:[...l.slice(1),p]});if(veilig(l)||l.length>=BR*HO-1)return naar(w[0])}
    const kan=KANT.map(([x,y])=>[kop[0]+x,kop[1]+y]).filter(p=>vrij(p,lijf)),ver=p=>Math.abs(p[0]-eten[0])+Math.abs(p[1]-eten[1]);
    const goed=kan.filter(p=>veilig([...lijf.slice(1),p])).sort((a,b)=>ver(b)-ver(a));
    return goed[0]?naar(goed[0]):kan[0]?naar(kan[0]):kant;
  }
  function leg(){const v=[];for(let y=0;y<HO;y++)for(let x=0;x<BR;x++)if(!lijf.some(p=>zelfde(p,[x,y])))v.push([x,y]);eten=v.length?v[Math.floor(Math.random()*v.length)]:null}
  const z={
    af:false,punten:0,
    nieuw(a=true){auto=a;lijf=[[1,6],[2,6],[3,6],[4,6]];staart=null;kant=[1,0];rij=[];eten=[6,3];fase=2;na=0;honger=0;z.af=false;z.punten=0},
    stuur(k){const v=rij[rij.length-1]||kant;if(rij.length<2&&(k[0]!==0)!==(v[0]!==0))rij.push(k)},
    stap(){
      if(z.af){na++;if(auto&&na>18)z.nieuw();return}
      if(fase<2){fase++;return}
      kant=auto?denk():rij.shift()||kant;
      const kop=lijf[lijf.length-1],n=[kop[0]+kant[0],kop[1]+kant[1]],hap=eten&&zelfde(n,eten);
      if(!vrij(n,lijf)||(hap&&zelfde(n,lijf[0]))){z.af=true;return}
      lijf.push(n);fase=0;honger++;
      if(hap){staart=null;z.punten++;honger=0;leg();if(!eten)z.af=true}else{staart=lijf.shift();if(auto&&honger>400)z.nieuw()}
    },
    // elk vakje is drie steken: de slang is er twee breed en schuift steek per steek
    teken(d,a,b,l){
      const gr=NAAM[l.grond]??0,kies=(k,...r)=>[NAAM[k],...r].find(v=>v!==undefined&&v!==gr),huid=kies(l.kleur,5,0),fruit=kies(l.kleur2,2,1),streep=STREEP[huid]===gr?huid:STREEP[huid];
      const X=p=>a+2+p[0]*3,Y=p=>b+2+p[1]*3,blok=(x,y,k)=>d.vul(x,y,2,2,k);
      d.vul(a+1,b+1,27,33,gr);
      if(eten){blok(X(eten),Y(eten),fruit);d.zet(X(eten)+1,Y(eten)-1,gr===7||fruit===7?0:7)}
      const cellen=staart?[staart,...lijf]:lijf;let pad=[[X(cellen[0]),Y(cellen[0])]];
      for(let i=1;i<cellen.length;i++){const p=cellen[i-1],q=cellen[i];for(let s=1;s<=3;s++)pad.push([X(p)+(q[0]-p[0])*s,Y(p)+(q[1]-p[1])*s])}
      pad=pad.slice(staart?fase+1:0,pad.length-(2-fase));
      const flits=z.af&&na<12&&na%4<2;
      pad.forEach(([x,y],i)=>blok(x,y,flits?(gr===1?4:1):(pad.length-1-i)%9>5?streep:huid));
      const[x,y]=pad[pad.length-1],[kx,ky]=kant,tx=x+(kx>0?2:kx<0?-1:0),ty=y+(ky>0?2:ky<0?-1:0);
      blok(x,y,flits?1:huid);d.zet(x+(kx<0?1:0),y+(ky<0?1:0),huid===4?1:4);
      if(!z.af&&fase===2&&tx>a&&tx<a+28&&ty>b&&ty<b+34&&d.g[(ty%d.h)*d.w+tx%d.w]===gr)d.zet(tx,ty,gr===2?1:2);
    }
  };
  z.nieuw();return z;
}
window.SPELLEN={snake:{naam:'Snake',maak:snake}};
}
// Besturing, puntentelling en het formulier bij het afgaan. Gedeeld door de trui en /snake.
// o: laag (vangt vegen op), paneel (leeg element), T(sleutel), teken(), toon(tekst), binnen(e), stop(), lijst (adres) of bewaard()
window.maakSpeler=o=>{
  const el=(t,e,...k)=>{const x=Object.assign(document.createElement(t),e);x.append(...k);return x},NAAMSLOT='ursacor-speler',{laag,paneel,T}=o;
  let s=null,gestart=false,raak=false,wacht,veeg=null;
  const tekst=()=>s&&o.toon(gestart?T('punten')+': '+s.punten:T(raak?'spelveeg':'spelstart'));
  const opnieuw=()=>{clearTimeout(wacht);paneel.hidden=true;gestart=false;s.nieuw(false);o.teken();tekst()};
  function vraag(){
    if(!s?.af)return;const n=s.punten,weer=el('button',{type:'button',className:'weer',textContent:T('nogeens'),onclick:opnieuw}),meld=el('p',{className:'meld'});meld.setAttribute('role','status');
    paneel.replaceChildren(el('b',{textContent:T('spelaf')+' '+T('punten')+': '+n}));paneel.hidden=false;
    if(n){
      let naam='';try{naam=localStorage.getItem(NAAMSLOT)||''}catch{}
      const inv=el('input',{type:'text',maxLength:16,required:true,value:naam,autocomplete:'nickname',enterKeyHint:'done'}),knop=el('button',{textContent:T('bewaarscore')}),f=el('form',{},el('label',{},T('jenaam'),inv),knop);
      f.onsubmit=async e=>{e.preventDefault();const w=inv.value.replace(/\s+/g,' ').trim();if(!w){inv.value='';inv.focus();return}knop.disabled=true;meld.textContent='';
        try{await scores.bewaar(w,n);try{localStorage.setItem(NAAMSLOT,w)}catch{}f.remove();meld.textContent=T('scorebewaard');o.bewaard?.();weer.focus()}catch{knop.disabled=false;meld.textContent=T('scoremislukt')}};
      paneel.append(f);
    }
    paneel.append(meld,el('div',{className:'onder'},weer,...o.lijst?[el('a',{href:o.lijst,textContent:T('scorelijst')})]:[]));
    o.teken();if(!raak)(paneel.querySelector('input')||weer).focus({preventScroll:true});
  }
  function stuur(k){if(s.af)return;if(!gestart){gestart=true;o.begin?.()}s.stuur(k);tekst()}
  const P={
    get aan(){return!!s},get gestart(){return gestart},
    start(spel,r){s=spel;raak=!!r;laag.hidden=false;opnieuw()},
    einde(){if(!s)return;clearTimeout(wacht);s.nieuw();s=null;gestart=false;paneel.hidden=true;if(o.verberg)laag.hidden=true},
    stap(){const n=s.punten;s.stap();if(n!==s.punten)tekst();if(s.af){gestart=false;o.toon(T('punten')+': '+s.punten);const z=s;for(let i=1;i<=12;i++)setTimeout(()=>{if(s===z&&z.af){z.stap();o.teken()}},i*50);wacht=setTimeout(vraag,650)}},
    tempo:()=>Math.max(34,58-s.punten*.8),tekst
  };
  // pijltjes, of de letters op de plek van WASD (op azerty dus ZQSD)
  addEventListener('keydown',e=>{
    if(!s||e.ctrlKey||e.metaKey||e.altKey)return;
    if(e.code==='Escape'){o.stop();e.preventDefault();e.stopPropagation();return}
    if(!paneel.hidden)return;
    const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],KeyA:[-1,0],KeyD:[1,0],KeyW:[0,-1],KeyS:[0,1]}[e.code];
    if(k)stuur(k);else if(e.code!=='Space'&&e.code!=='Enter')return;e.preventDefault();e.stopPropagation()},true);
  laag.onpointerdown=e=>{if(veeg||!s)return;laag.setPointerCapture(e.pointerId);veeg={id:e.pointerId,x:e.clientX,y:e.clientY}};
  laag.onpointermove=e=>{if(veeg?.id!==e.pointerId||!s)return;const dx=e.clientX-veeg.x,dy=e.clientY-veeg.y;if(Math.max(Math.abs(dx),Math.abs(dy))<18)return;stuur(Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)]);veeg.weg=1;veeg.x=e.clientX;veeg.y=e.clientY};
  laag.onpointerup=laag.onpointercancel=e=>{if(veeg?.id!==e.pointerId)return;const tik=!veeg.weg&&e.type==='pointerup';veeg=null;if(tik&&s&&!o.binnen(e))o.stop()};
  return P;
};
