// Schrijven en inloggen. Lokaal gaat alles naar localStorage, online naar Firestore.
const V='https://www.gstatic.com/firebasejs/13.5.1/firebase-',SLOT='ursacor-lokaal';
export const lokaal=window.LOKAAL;
let A,F,auth,db;
const alles=()=>{try{return JSON.parse(localStorage.getItem(SLOT))||{}}catch{return{}}};
const zet=o=>localStorage.setItem(SLOT,JSON.stringify(o));
const ref=pad=>F.doc(db,...pad.split('/'));
export async function start(bij){
  if(lokaal){bij({uid:'lokaal'},true);return}
  if(!window.isSecureContext){bij(null,false,'De beveiligde verbinding (https) is nog niet klaar. Probeer het later opnieuw.');return}
  if(!window.FIREBASE){bij(null,false,'De database is nog niet gekoppeld.');return}
  const [app,a,f]=await Promise.all(['app','auth','firestore'].map(m=>import(V+m+'.js')));
  A=a;F=f;const p=app.initializeApp(window.FIREBASE);auth=A.getAuth(p);db=F.getFirestore(p);
  A.onAuthStateChanged(auth,async u=>{
    if(!u){bij(null,false);return}
    try{bij(u,(await F.getDoc(ref('beheerders/'+u.uid))).exists())}catch(e){bij(u,false,e.message)}
  });
}
export const login=()=>{const g=new A.GoogleAuthProvider();g.setCustomParameters({prompt:'select_account'});return A.signInWithPopup(auth,g)};
export const logout=()=>lokaal?location.assign('../'):A.signOut(auth);
export async function lees(pad){if(lokaal)return alles()[pad]??null;const s=await F.getDoc(ref(pad));return s.exists()?s.data():null}
export async function schrijf(pad,data){data=JSON.parse(JSON.stringify(data));if(lokaal){const o=alles();o[pad]=data;zet(o);return}await F.setDoc(ref(pad),data)}
export async function wis(pad){if(lokaal){const o=alles();delete o[pad];zet(o);return}await F.deleteDoc(ref(pad))}
export async function lijst(map){if(lokaal)return Object.entries(alles()).filter(([k])=>k.startsWith(map+'/')).map(([k,v])=>({id:k.slice(map.length+1),...v}));return (await F.getDocs(F.collection(db,map))).docs.map(d=>({id:d.id,...d.data()}))}
