// Navigatiebalk voor wie als beheerder is ingelogd. De editor zet en wist 'ursacor-beheer'.
// Dit is alleen gemak: wat iemand echt mag, bepaalt firestore.rules.
{
let aan=null;try{aan=localStorage.getItem('ursacor-beheer')}catch{}
if(aan){
  const basis=new URL('.',document.currentScript.src).pathname,id=new URLSearchParams(location.search).get('p'),opProject=/^(project|snake)/.test(location.pathname.slice(basis.length));
  const s=document.createElement('style');s.textContent=`#beheer{position:fixed;z-index:9;top:0;left:0;right:0;display:flex;align-items:stretch;background:#2b1410;color:#fff;font:700 15px/1.2 "Familjen Grotesk",system-ui,sans-serif;padding:0 max(6px,env(safe-area-inset-left));overflow-x:auto;overflow-y:hidden;scrollbar-width:none;will-change:transform;contain:paint}#beheer a{display:flex;align-items:center;min-height:46px;padding:0 12px;color:inherit;text-decoration:none;white-space:nowrap;border-bottom:4px solid transparent;border-top:4px solid transparent}#beheer a:hover{border-bottom-color:#ff9db0}#beheer a:focus-visible{outline:3px solid #ffc93c;outline-offset:-3px}#beheer [aria-current],#beheer [aria-current]:hover{border-bottom-color:#ffc93c}#beheer .bewerk{margin-left:auto;background:#ffc93c;color:#2b1410}#beheer .bewerk:hover{background:#fff;border-bottom-color:transparent}body.beheer-project{padding-top:46px}@media(max-width:420px){#beheer{font-size:14px}#beheer a{padding:0 9px}}`;
  const n=document.createElement('nav');n.id='beheer';n.setAttribute('aria-label','Beheer');
  const link=(t,h,k)=>{const a=document.createElement('a');a.href=basis+h;a.textContent=t;if(k)a.className=k;n.append(a);return a};
  const trui=link('Trui','');link('Lappen','admin/#lappen');link('Teksten','admin/#teksten');link('Projecten','admin/#projecten');link('Scores','admin/#scores');
  if(opProject){document.body.classList.add('beheer-project');if(/^[a-z0-9-]{1,60}$/.test(id||''))link('Bewerk','admin/#project='+id,'bewerk')}else trui.setAttribute('aria-current','page');
  document.head.append(s);document.body.prepend(n);
}
}
