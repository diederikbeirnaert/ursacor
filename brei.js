// Breicode: kleuren, letters, beer en lapjes. Gedeeld door de site en het stijlboek.
const KLEUR=['#125240','#fbeedd','#d12a35','#ff9db0','#2b1410','#ffc93c','#e39a1c','#2f8a65','#0a3a2d','#ffe7a3'];
const LETTERS={A:'0E11111F111111',B:'1E11111E11111E',C:'0F10101010100F',D:'1E11111111111E',E:'1F10101E10101F',F:'1F10101E101010',G:'0E11101711110F',H:'1111111F111111',I:'0E04040404040E',J:'0702020202120C',K:'11121418141211',L:'1010101010101F',M:'111B1515111111',N:'11191513111111',O:'0E11111111110E',P:'1E11111E101010',Q:'0E11111115120D',R:'1E11111E141211',S:'0F10100E01011E',T:'1F040404040404',U:'1111111111110E',V:'11111111110A04',W:'11111115151B11',X:'11110A040A1111',Y:'11110A04040404',Z:'1F01020408101F','!':'04040404040004','?':'0E110102040004','-':'0000001F000000',0:'0E11131519110E',1:'040C040404040E',2:'0E11010204081F',3:'1F02040201110E',4:'02060A121F0202',5:'1F101E0101110E',6:'0608101E11110E',7:'1F010204080808',8:'0E11110E11110E',9:'0E11110F01020C'};
const TEKENING={hart:['.xx.xx.','xxxxxxx','xxxxxxx','.xxxxx.','..xxx..','...x...'],vlok:['.....x.....','...x.x.x...','.x..xxx..x.','..x..x..x..','.x.x.x.x.x.','xxxxx.xxxxx','.x.x.x.x.x.','..x..x..x..','.x..xxx..x.','...x.x.x...','.....x.....'],ster:['.....x.....','.....x.....','....xxx....','xxxxxxxxxxx','.xxxxxxxxx.','..xxxxxxx..','...xxxxx...','..xxxxxxx..','..xxx.xxx..','.xx.....xx.'],neus:['xx.xx','xxxxx','.xxx.','..x..'],oog:['.xx.','xxxx','xxxx','xxxx','.xx.']};
const mod=(a,n)=>((a%n)+n)%n;
class Doek{
constructor(w,h,k=0){this.w=w;this.h=h;this.g=new Uint8Array(w*h).fill(k)}
zet(a,b,k){this.g[mod(b,this.h)*this.w+mod(a,this.w)]=k}
vul(a,b,w,h,k){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.zet(a+i,b+j,k)}
plak(m,a,b,k,s=1){m.forEach((r,j)=>[...r].forEach((v,i)=>{if(v==='x')this.vul(a+i*s,b+j*s,s,s,k)}))}
woord(t,mid,b,k,s=1){t=[...t.toUpperCase()];let a=mid-((t.reduce((n,l)=>n+(l===' '?3:6),-1)*s)>>1);for(const l of t){if(l===' '){a+=3*s;continue}const f=LETTERS[l]||LETTERS['?'];for(let r=0;r<7;r++){const v=parseInt(f.substr(r*2,2),16);for(let i=0;i<5;i++)if(v>>(4-i)&1)this.vul(a+i*s,b+r*s,s,s,k)}a+=6*s}}
// ellips in steekbreedtes, gecorrigeerd omdat steken platter zijn dan breed
el(a,b,cx,cy,rx,ry,k,rot=0){const m=Math.ceil(Math.max(rx,ry))+1,co=Math.cos(rot),si=Math.sin(rot);for(let j=Math.floor((cy-m)/.84);j<=(cy+m)/.84;j++)for(let i=Math.floor(cx-m);i<=cx+m;i++){const p=i-cx,q=j*.84-cy,X=p*co+q*si,Y=-p*si+q*co;if(X*X/rx/rx+Y*Y/ry/ry<=1)this.zet(a+i,b+j,k)}}
kop(a,b,wat){const e=(...q)=>this.el(a,b,...q),z=f=>{f(-1);f(1)};
z(s=>{e(s*9.2,3.6,4.2,4.1,5);e(s*9.2,3.7,2.2,2.1,3)});if(wat!=='los')e(0,12.8,12.2,9.8,6);e(0,11.9,12.6,9.5,5);
if(wat==='sjaal'){e(0,20.6,9.4,1.9,2);e(4.6,24.6,2.1,4.4,2,-.12);for(const q of[-6,-2,2,6])this.vul(a+q,b+24,1,2,1);this.vul(a+4,b+33,1,2,1);this.vul(a+6,b+33,1,2,1)}
e(0,14.4,5.4,4,9);z(s=>e(s*8.9,14,1.9,1.5,3));for(const q of[-8,5]){this.plak(TEKENING.oog,a+q,b+10,4);this.zet(a+q+1,b+11,1)}
this.plak(TEKENING.neus,a-2,b+14,4);for(const[p,q]of[[0,18],[-1,19],[1,19],[-2,19],[2,19],[-3,18],[3,18]])this.zet(a+p,b+q,4);
if(wat==='muts'){for(let j=0;j<8;j++){const w=10-j*1.15;for(let i=-Math.round(w*.75);i<=w*.75;i++)this.zet(a+i+Math.round(j*j*.12),b+3-j,2)}e(0,3.6,8.6,1.7,1);e(7.5,-3.4,2.1,2,1)}
if(wat==='bril'){this.vul(a-10,b+10,21,1,4);this.vul(a-9,b+11,7,4,4);this.vul(a+3,b+11,7,4,4);this.vul(a-8,b+15,5,1,4);this.vul(a+4,b+15,5,1,4);for(const q of[-8,4]){this.vul(a+q,b+11,2,1,1);this.zet(a+q,b+12,1)}}
if(wat==='bloem')for(const[p,q,k]of[[-6,3.4,3],[0,2,1],[6,3.4,2]]){for(const[u,v]of[[-1.6,0],[1.6,0],[0,-1.6],[0,1.6]])e(p+u,q+v,1.2,1.2,k);e(p,q,.8,.8,6)}}
// zittende beer: midden op kolom a, 47 steken hoog vanaf rij b. wat: muts, sjaal, bril, bloem of niets
beer(a,b,wat){const e=(...q)=>this.el(a,b,...q),z=f=>{f(-1);f(1)};e(0,26.5,11.2,11,5);e(0,28.2,7,7.6,9);
z(s=>{e(s*10.4,25.2,4.1,7.4,6,s*-.42);e(s*10.9,24.8,3.7,7,5,s*-.42)});
z(s=>{e(s*9.6,33.6,5.9,5.5,6);e(s*9.9,33.6,5.3,5,5);e(s*9.9,34.4,2.6,2.2,3);for(const t of[-2.7,0,2.7])e(s*9.9+t,31.1-(t?0:.7),.9,.9,3)});this.kop(a,b,wat)}
motief(n,a,b,gr,k1,k2){let[l,m]={0:[1,2],1:[2,0],2:[1,0],3:[2,1],5:[2,0],7:[1,2],8:[5,2]}[gr]||[1,2];l=k1??l;m=k2??m;const v=(...q)=>this.vul(...q),e=(...q)=>this.el(a,b,...q),T=TEKENING;
if(n==='hart')this.plak(T.hart,a-10,b-9,l,3);
if(n==='vlok')this.plak(T.vlok,a-11,b-11,gr===8?1:l,2);
if(n==='ster')this.plak(T.ster,a-11,b-10,gr===5||gr===1?2:5,2);
if(n==='vraag')this.woord('?',a+1,b-10,l,3);
if(n==='boom'){const k=[1,3,5].includes(gr)?0:1;for(let j=0;j<24;j++){const w=Math.floor((j%8)*.5+j*.26)+(j>1?1:0);v(a-w,b-14+j,2*w+1,1,k)}v(a-1,b+10,3,3,gr===8?6:4);v(a-1,b-15,3,2,gr===5?2:5)}
if(n==='pak'){v(a-8,b-5,17,14,l);v(a-9,b-7,19,4,l);v(a-1,b-7,3,16,m);v(a-8,b+1,17,2,m);e(-3.4,-8,2.9,1.9,m,.4);e(3.4,-8,2.9,1.9,m,-.4)}
if(n==='poten')for(const[p,q]of[[-6,-6],[6,7]]){this.el(a+p,b+q,0,3.4,4.6,3.7,l);for(const[s,t]of[[-5,-1.2],[-1.9,-3.6],[1.9,-3.6],[5,-1.2]])this.el(a+p,b+q,s,t,1.6,2,l)}
if(n==='bal'){const k=gr===2?0:2;v(a-1,b-10,3,3,gr===5?4:5);e(0,2.5,8.4,8.4,k);for(let i=-8;i<=8;i++)for(let q=0;q<2;q++)this.zet(a+i,b+2+q+Math.abs(mod(i,6)-3),1);v(a-4,b-4,3,1,9)}
if(n==='zigzag')for(let q=0;q<34;q++)for(let p=0;p<28;p++){const d=Math.abs(mod(p,14)-7);if(mod(q+d,9)<3)this.zet(a-14+p,b-17+q,mod(q+d,18)<9?l:m)}
if(n==='honing'){const k=gr===5?2:6;e(0,3,8.6,8.4,k);v(a-7,b-8,15,3,k===2?0:9);v(a-6,b-5,13,1,4);v(a-6,b+1,13,7,1);this.plak(['.x.x.','xxxxx','.xxx.','..x..'],a-2,b+3,2);v(a+4,b-5,2,5,k===2?0:9)}
if(n==='sok'){const k=gr===2?1:2,r=gr===2?0:1;v(a-6,b-7,9,16,k);e(2.6,7.6,6.6,4,k);v(a-7,b-11,11,5,r);e(7.4,7.8,2.4,3.2,gr===5?0:5);v(a-6,b-2,9,2,gr===2?0:1);v(a-6,b+2,9,2,gr===2?0:1)}
if(n==='huis'){const k=gr===2?1:2,d=gr===8?6:4;v(a-8,b,17,12,k);v(a+3,b-10,3,7,d);for(let j=0;j<9;j++)v(a-10+j,b-j,21-2*j,1,j>5||j<2?(gr===1?7:1):d);v(a-6,b+3,4,5,5);v(a+1,b+3,5,9,4);this.zet(a+4,b+8,5)}
if(n==='beer')this.kop(a,b-13,'los')}
// lap van 28 bij 34 steken: een kant-en-klaar patroon of een eigen tekening
lapje(i,j,l){const a=i*28,b=j*34,gr=NAAM[l.grond]??0;this.vul(a,b,28,34,gr);if(l.tekening){const t=l.tekening,x=a+14-(t[0].length>>1),y=b+17-(t.length>>1);t.forEach((r,q)=>[...r].forEach((v,p)=>{if(v>='0'&&v<='9')this.zet(x+p,y+q,+v)}))}else this.motief(l.patroon,a+14,b+17,gr,NAAM[l.kleur],NAAM[l.kleur2])}
}
const MOTIEVEN=['hart','vlok','boom','pak','poten','bal','zigzag','honing','sok','huis','beer','ster','vraag'];
const NAAM={groen:0,ecru:1,rood:2,roze:3,donker:4,geel:5,oker:6,lichtgroen:7,nachtgroen:8,lichtgeel:9};
// de hele deken: 8 x 6 lapjes, met de beer in het midden. Loopt eindeloos door.
function deken(woord,lappen=[],wat='muts'){const d=new Doek(224,204,0);for(const l of lappen)d.lapje(l.plek[0],l.plek[1],l);
d.vul(84,68,56,68,0);for(let q=4;q<68;q+=6)for(let p=4;p<54;p+=6)d.zet(84+p+(q/6&1?3:0),68+q,7);d.vul(89,73,47,11,0);d.woord(woord,112,75,1);d.el(112,87,0,18,18,21,0);d.beer(112,89,wat);
for(let j=0;j<204;j++)for(let i=0;i<224;i++){const in_=i>84&&i<140&&j>68&&j<136;if(!in_&&(i%28===0||j%34===0))d.zet(i,j,(i+j)%4<2?4:1)}return d}
function steken(cw,D){const ch=cw*.84;return KLEUR.map(k=>['#0000','#ffffff12','#00000012'].map(l=>{const o=document.createElement('canvas');o.width=Math.ceil(cw*D*1.2);o.height=Math.ceil(ch*D*1.9);const q=o.getContext('2d'),w=o.width,h=o.height;for(const z of[-1,1]){q.save();q.translate(w/2+z*w*.215,h/2);q.rotate(z*.48);q.beginPath();q.ellipse(0,0,w*.225,h*.44,0,0,7);q.fillStyle=k;q.fill();q.fillStyle=l;q.fill();q.lineWidth=Math.max(1,w*.05);q.strokeStyle='#0004';q.stroke();q.beginPath();q.ellipse(-w*.05,-h*.02,w*.04,h*.27,0,0,7);q.fillStyle='#fff3';q.fill();q.restore()}return o}))}
// tekent een doek op de volle breedte van een canvas
function tekenDoek(c,d){const w=c.clientWidth;if(!w)return;const q=Math.min(2,devicePixelRatio||1),cw=w/d.w,ch=cw*.84,s=steken(cw,q),x=c.getContext('2d');c.width=w*q;c.height=d.h*ch*q;x.fillStyle='#07281f';x.fillRect(0,0,c.width,c.height);for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++){const o=s[d.g[j*d.w+i]][(i*7+j*13+(i*i>>3))%3];x.drawImage(o,(i+.5)*cw*q-o.width/2,(j+.5)*ch*q-o.height/2)}}
if(typeof module!=='undefined')module.exports={Doek,deken,KLEUR};
