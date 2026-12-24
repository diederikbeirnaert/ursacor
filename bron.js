// Leest de inhoud uit Firestore, zonder de zware Firebase-bibliotheek.
// Op localhost zonder Firebase (of met localStorage 'ursacor-modus' = 'lokaal') komt alles uit de browser zelf.
{
const sleutel='ursacor-inhoud',thuis=['localhost','127.0.0.1'].includes(location.hostname);
const lees=(k)=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const schrijf=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let modus=null;try{modus=localStorage.getItem('ursacor-modus')}catch{}
window.LOKAAL=thuis&&(!window.FIREBASE||modus==='lokaal');
const waarde=v=>'stringValue'in v?v.stringValue:'integerValue'in v?+v.integerValue:'doubleValue'in v?v.doubleValue:'booleanValue'in v?v.booleanValue:'arrayValue'in v?(v.arrayValue.values||[]).map(waarde):'mapValue'in v?velden(v.mapValue.fields):null;
const velden=f=>Object.fromEntries(Object.entries(f||{}).map(([k,v])=>[k,waarde(v)]));
window.haal=async pad=>{
  if(window.LOKAAL)return (lees('ursacor-lokaal')||{})[pad]??null;
  if(!window.FIREBASE)return null;
  const r=await fetch(`https://firestore.googleapis.com/v1/projects/${FIREBASE.projectId}/databases/(default)/documents/${pad.split('/').map(encodeURIComponent).join('/')}`);
  if(r.status===404||r.status===403)return null;
  if(!r.ok)throw new Error('Database antwoordt met '+r.status);
  return velden((await r.json()).fields);
};
// scorelijst van Snake: iedereen mag lezen en een score toevoegen, alleen de beheerder mag wissen
const db=()=>`https://firestore.googleapis.com/v1/projects/${FIREBASE.projectId}/databases/(default)/documents`,post=async(u,b)=>{const r=await fetch(db()+u,{method:'POST',body:JSON.stringify(b)});if(!r.ok)throw new Error('Database antwoordt met '+r.status);return r.json()};
const orden=l=>l.sort((a,b)=>b.punten-a.punten||(a.tijd<b.tijd?-1:1));
window.scores={
  async top(n){
    if(window.LOKAAL)return orden(Object.entries(lees('ursacor-lokaal')||{}).filter(([k])=>k.startsWith('scores/')).map(([,v])=>v)).slice(0,n);
    const r=await post(':runQuery',{structuredQuery:{from:[{collectionId:'scores'}],orderBy:[{field:{fieldPath:'punten'},direction:'DESCENDING'}],limit:n}});
    return orden(r.filter(d=>d.document).map(d=>({naam:d.document.fields.naam.stringValue,punten:+d.document.fields.punten.integerValue,tijd:d.document.fields.tijd.timestampValue})));
  },
  async bewaar(naam,punten){
    const id=[...crypto.getRandomValues(new Uint8Array(10))].map(b=>b.toString(16).padStart(2,'0')).join('');
    if(window.LOKAAL){schrijf('ursacor-lokaal',{...lees('ursacor-lokaal'),['scores/'+id]:{naam,punten,tijd:new Date().toISOString()}});return}
    await post(':commit',{writes:[{update:{name:db().split('/v1/')[1]+'/scores/'+id,fields:{naam:{stringValue:naam},punten:{integerValue:String(punten)}}},updateTransforms:[{fieldPath:'tijd',setToServerValue:'REQUEST_TIME'}],currentDocument:{exists:false}}]});
  }
};
window.veiligeLink=l=>typeof l==='string'&&/^(https?:\/\/|mailto:|\/(?![\/\\]))/i.test(l)?l:'';
window.lapLink=(l,basis='')=>l.project?basis+'project/?p='+encodeURIComponent(l.project):veiligeLink(l.link);
window.vertaal=(t,taal)=>t?(typeof t==='string'?t:t[taal]||t.nl||''):'';
window.gebruikInhoud=i=>{
  if(i?.teksten)for(const k in TEKSTEN){const n=i.teksten[k];if(n&&typeof n.nl==='string')TEKSTEN[k]={nl:n.nl,en:typeof n.en==='string'?n.en:''}}
  if(Array.isArray(i?.deken?.lappen))window.LAPPEN=i.deken.lappen.filter(l=>Array.isArray(l?.plek)&&l.plek.length===2);
  if(typeof i?.deken?.beer==='string')window.BEER=i.deken.beer;
};
// Toont meteen de vorige versie en roept nieuw() op als er intussen iets veranderd is.
window.laadSite=async nieuw=>{
  if(!window.LOKAAL&&!window.FIREBASE)return;
  const oud=window.LOKAAL?null:lees(sleutel);if(oud)gebruikInhoud(oud);
  const vers=Promise.all([haal('site/teksten'),haal('site/deken')]).then(([teksten,deken])=>{const i={teksten,deken};if(JSON.stringify(i)===JSON.stringify(oud))return false;if(!window.LOKAAL)schrijf(sleutel,i);gebruikInhoud(i);return true}).catch(()=>false);
  if(oud){vers.then(v=>v&&nieuw());return}
  let klaar=false;await Promise.race([vers.then(()=>klaar=true),new Promise(r=>setTimeout(r,1500))]);if(!klaar)vers.then(v=>v&&nieuw());
};
window.kiesTaal=t=>{if(t)try{localStorage.setItem('ursacor-taal',t)}catch{}let g=null;try{g=localStorage.getItem('ursacor-taal')}catch{}return g==='en'?'en':'nl'};
}
