// De seizoenen. Een klik in /admin wisselt de versieringslappen en wat de beer draagt.
// Lappen met een link blijven in elk seizoen liggen. Zes rijen van acht lappen: patroon en grondkleur, een streepje is de beer.
// Kerst staat in lappen.js.
window.SEIZOENEN={
  kerst:{naam:'Kerst',beer:'muts'},
  winter:{naam:'Winter',beer:'sjaal',deken:[
    'vlok roze, beer lichtgroen, vraag groen, sok rood, huis nachtgroen, boom ecru, poten roze, sneeuwman nachtgroen',
    'zigzag groen, ster ecru, want roze, vlok lichtgroen, beer rood, want nachtgroen, ster lichtgroen, sok ecru',
    'huis rood, vraag groen, sneeuwman lichtgroen, -, -, zigzag ecru, poten rood, boom groen',
    'vlok nachtgroen, ster roze, sok rood, -, -, boom lichtgroen, want roze, beer ecru',
    'zigzag groen, vraag nachtgroen, huis roze, poten ecru, sneeuwman nachtgroen, huis rood, vlok lichtgroen, sneeuwman rood',
    'boom lichtgroen, poten groen, ster nachtgroen, want groen, sok ecru, beer roze, ster groen, huis roze',
  ]},
  lente:{naam:'Lente',beer:'bloem',deken:[
    'vlinder groen, zigzag ecru, bij roze, vraag lichtgroen, tulp geel, honing lichtgroen, ei groen, poten ecru',
    'hart geel, beer lichtgroen, tulp geel, beer roze, ei ecru, poten roze, vlinder ecru, bij groen',
    'honing roze, zigzag geel, vraag lichtgroen, -, -, hart ecru, honing groen, poten lichtgroen',
    'bij groen, vlinder roze, ei ecru, -, -, vraag geel, zigzag roze, hart ecru',
    'tulp geel, beer lichtgroen, honing groen, vlinder geel, poten roze, ei lichtgroen, bij groen, beer lichtgroen',
    'hart roze, poten groen, tulp geel, ei ecru, honing groen, tulp geel, hart roze, vlinder geel',
  ]},
  zomer:{naam:'Zomer',beer:'bril',deken:[
    'zon lichtgroen, beer ecru, vraag rood, meloen groen, ijsje geel, ster roze, vlinder lichtgroen, parasol groen',
    'hart roze, zigzag geel, vlinder ecru, zigzag rood, parasol roze, zon ecru, vraag rood, ster geel',
    'ijsje lichtgroen, beer groen, hart lichtgroen, -, -, meloen geel, hart ecru, parasol roze',
    'vraag rood, zon lichtgroen, ijsje rood, -, -, ster ecru, beer roze, meloen groen',
    'zigzag groen, vlinder ecru, meloen geel, vlinder lichtgroen, beer roze, hart groen, ijsje rood, ster roze',
    'parasol ecru, zon rood, beer lichtgroen, ijsje geel, zon groen, parasol geel, meloen groen, vlinder lichtgroen',
  ]},
  herfst:{naam:'Herfst',beer:'bladeren',deken:[
    'eikel geel, zigzag nachtgroen, vraag rood, pompoen ecru, paddenstoel groen, sok lichtgroen, huis rood, honing lichtgroen',
    'blad ecru, beer groen, honing geel, zigzag nachtgroen, vraag rood, blad groen, eikel ecru, paddenstoel geel',
    'huis lichtgroen, sok ecru, pompoen nachtgroen, -, -, beer rood, honing groen, beer nachtgroen',
    'eikel geel, blad lichtgroen, vraag geel, -, -, huis lichtgroen, pompoen nachtgroen, zigzag ecru',
    'sok rood, paddenstoel groen, huis ecru, paddenstoel lichtgroen, eikel geel, honing rood, blad groen, beer nachtgroen',
    'pompoen groen, blad ecru, sok nachtgroen, honing geel, beer lichtgroen, huis geel, paddenstoel lichtgroen, eikel rood',
  ]},
};
window.seizoenLappen=(id,kerst)=>id==='kerst'||!SEIZOENEN[id]?kerst:SEIZOENEN[id].deken.flatMap((r,j)=>r.split(', ').flatMap((v,i)=>{const[patroon,grond]=v.split(' ');return grond?[{plek:[i,j],patroon,grond,naam:{nl:'',en:''},link:''}]:[]}));
