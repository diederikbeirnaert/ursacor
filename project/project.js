{
const $=s=>document.querySelector(s),id=new URLSearchParams(location.search).get('p')||'',main=$('main');
let taal=kiesTaal(),project=null,klaar=false;const fotos={};
const maak=(t,tekst,kl)=>{const e=document.createElement(t);if(tekst)e.textContent=tekst;if(kl)e.className=kl;return e};
const BLOK={
  titel:b=>maak('h2',vertaal(b.tekst,taal)),
  tekst:b=>{const f=document.createDocumentFragment();for(const p of vertaal(b.tekst,taal).split(/\n\s*\n/))if(p.trim())f.append(maak('p',p.trim()));return f},
  link:b=>{const h=veiligeLink(b.link);if(!h)return null;const a=maak('a',vertaal(b.tekst,taal)||h,'knop');a.href=h;return a},
  foto:b=>{const f=maak('figure'),i=maak('img');i.alt=vertaal(b.tekst,taal);f.append(i);if(i.alt)f.append(maak('figcaption',i.alt));
    (fotos[b.foto]??=haal('fotos/'+b.foto).catch(()=>null)).then(d=>{if(d&&/^data:image\/(webp|jpeg|png);base64,/.test(d.data)){i.width=d.breedte;i.height=d.hoogte;i.src=d.data}else f.remove()});return f}
};
function toon(){
  document.documentElement.lang=taal;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=vertaal(TEKSTEN[e.dataset.t],taal));
  if(!klaar)return;
  const naam=project?vertaal(project.titel,taal):vertaal(TEKSTEN.nietklaar,taal);$('h1').textContent=naam;document.title=naam+' | Ursacor';
  const lap=LAPPEN.find(l=>project&&l.project===id)||{grond:'ecru',patroon:'vraag'},k=NAAM[lap.grond]??0,c=$('canvas'),d=new Doek(28,34);d.lapje(0,0,lap);
  document.body.style.setProperty('--grond',project?KLEUR[k]:KLEUR[0]);document.body.style.setProperty('--inkt',!project||[0,2,8].includes(k)?'#fff6ea':'#2b1410');c.hidden=false;tekenDoek(c,d);
  main.textContent='';for(const b of project?.blokken||[]){const e=BLOK[b.type]?.(b);if(e)main.append(e)}
}
$('#taal').onclick=()=>{taal=kiesTaal(taal==='nl'?'en':'nl');toon()};
addEventListener('resize',()=>klaar&&toon());toon();
Promise.all([/^[a-z0-9-]{1,60}$/.test(id)?haal('projecten/'+id).catch(()=>null):null,laadSite(toon)]).then(([p])=>{project=p?.gepubliceerd?p:null;klaar=true;toon()});
}
