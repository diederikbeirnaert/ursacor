{
const $=s=>document.querySelector(s),c=$('canvas'),x=c.getContext('2d'),stil=matchMedia('(prefers-reduced-motion:reduce)').matches,spel=SPELLEN.snake.maak(),d=new Doek(29,35);
let taal=kiesTaal(),lap,cw=0,st,q,rijen=null,volg=0;
const T=k=>vertaal(TEKSTEN[k],taal);
// de lap zoals ze op de trui hangt, of een groene als er geen is
function kader(){lap=LAPPEN.find(l=>l.spel==='snake')||{grond:'groen'};d.vul(0,0,29,35,NAAM[lap.grond]??0);for(let j=0;j<35;j++)for(let i=0;i<29;i++)if(i%28===0||j%34===0)d.zet(i,j,(i+j)%4<2?4:1);teken()}
function teken(){
  spel.teken(d,0,0,lap);const w=c.clientWidth;if(!w)return;const dpr=Math.min(2,devicePixelRatio||1);
  if(cw!==w/29||q!==dpr){cw=w/29;q=dpr;st=steken(cw,q);c.width=Math.round(w*q);c.height=Math.round(35*cw*.84*q)}
  x.fillStyle='#07281f';x.fillRect(0,0,c.width,c.height);const ch=cw*.84;
  for(let j=0;j<35;j++)for(let i=0;i<29;i++){const o=st[d.g[j*29+i]][(i*7+j*13+(i*i>>3))%3];x.drawImage(o,(i+.5)*cw*q-o.width/2,(j+.5)*ch*q-o.height/2)}
}
const speler=maakSpeler({laag:$('#laag'),paneel:$('.af'),T,teken,verberg:true,toon:t=>$('.stand p').textContent=t,binnen:()=>true,stop:()=>{speler.einde();$('#speel').hidden=false;$('.stand p').textContent='';teken()},bewaard:laadScores});
$('#speel').onclick=e=>{$('#speel').hidden=true;speler.start(spel,e.pointerType==='touch')};
function ronde(){const nu=performance.now();if(!document.hidden&&(speler.aan?speler.gestart:!stil)&&nu>=volg){const zelf=speler.aan;zelf?speler.stap():spel.stap();teken();volg=nu+(zelf?speler.tempo():80)}setTimeout(ronde,Math.max(8,Math.min(40,volg-performance.now())))}
function toonScores(){const o=$('ol'),p=$('.scores p');o.textContent='';p.hidden=!!rijen?.length;p.textContent=rijen?T('scoreleeg'):'';(rijen||[]).forEach((r,i)=>{const l=document.createElement('li');for(const[t,v]of[['span',i+1+'.'],['b',r.naam],['span',r.punten]]){const e=document.createElement(t);e.textContent=v;l.append(e)}o.append(l)})}
async function laadScores(){try{rijen=await scores.top(20)}catch{rijen??=[]}toonScores()}
function tekst(){document.documentElement.lang=taal;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T(e.dataset.t));if(speler.aan)speler.tekst();toonScores()}
$('#taal').onclick=()=>{taal=kiesTaal(taal==='nl'?'en':'nl');tekst()};
addEventListener('resize',teken);
const begin=()=>{kader();tekst()};laadSite(begin).then(()=>{begin();ronde();laadScores()});
}
