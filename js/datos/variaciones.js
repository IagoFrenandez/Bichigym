/* ---------- variaciones y personalidad ---------- */
const MORPH={
 rino:[{n:'Castaño'},{n:'Caoba',a:'#4a2614',b:'#2a140a',c:'#7a4a2a'},{n:'Rojizo',a:'#8a4a26',b:'#55290f',c:'#b8743f'},{n:'Azabache',r:1,a:'#2c2622',b:'#141110',c:'#55483e'}],
 herc:[{n:'Oliva'},{n:'Ocre',a:'#d2a246'},{n:'Caqui',a:'#a89c6a',b:'#4a4228'},{n:'Mojado',r:1,a:'#45412f',b:'#1f1c14'}],
 pelo:[{n:'Azul noche'},{n:'Verde metálico',a:'#2f5a3a',b:'#17301d'},{n:'Bronce',a:'#6a4a2a',b:'#3a2412'},{n:'Violeta metálico',r:1,a:'#4a3a6a',b:'#241a3a'}],
 arana:[{n:'Violácea'},{n:'Parda',a:'#8a6a4a',b:'#3a2a1a',c:'#efe3c8'},{n:'Naranja',a:'#d9822b',b:'#4a2a12',c:'#fff1c2'},{n:'Avispa',r:1,a:'#f2c230',b:'#1f1a14',c:'#1f1a14'}],
 zapa:[{n:'Parda'},{n:'Gris',a:'#5c5c58',b:'#2a2a28'},{n:'Rojiza',a:'#6a3e2a',b:'#2e1a10'}],
 hormiga:[{n:'Roja'},{n:'Negra',a:'#2c2624',b:'#111'},{n:'Parda',a:'#7a4a2a',b:'#3a200e'},{n:'Melífera',r:1,d:'#f2b134'}],
 mantis:[{n:'Verde'},{n:'Parda',a:'#9a7a4a',b:'#5a4626',c:'#c2a070'},{n:'Pajiza',a:'#c9b46a',b:'#8a7a3a',c:'#e6d79a'},{n:'Verde oscura',a:'#4f8a2a',b:'#2f5a14',c:'#7cc242'}],
 cochi:[{n:'Gris'},{n:'Pizarra',a:'#5a6472',b:'#343a44'},{n:'Parda',a:'#8a7a6a',b:'#54483c'},{n:'Anaranjada',r:1,a:'#cf8a4c',b:'#8a5226'}],
 libe:[{n:'Azul'},{n:'Roja',a:'#c8362b',b:'#7a1f18',c:'#e86a5a'},{n:'Verde',a:'#3f9a5a',b:'#2a6a3a',c:'#7cd28a'},{n:'Ámbar',a:'#d99a2b',b:'#8a5a14',c:'#f2c46a'}],
 salta:[{n:'Verde'},{n:'Parda',a:'#9a7a4a',b:'#5a4626',c:'#c2a070'},{n:'Oliva',a:'#7a8a3a',b:'#4a5a1a',c:'#a8b86a'}],
 oruga:[{n:'Verde'},{n:'Parda (ramita)',a:'#8a6a4a',b:'#6a4e34',c:'#b0906a'},{n:'Amarillenta',a:'#c2cf5a',b:'#a2b23a',c:'#e2ea9a'}],
 ciempies:[{n:'Anaranjado'},{n:'Rojo oscuro',a:'#9a2f1f',b:'#4a140c',c:'#c25a3a'},{n:'Amarillento',a:'#c9a03a',b:'#6a4a14',c:'#e6c46a'}],
 abeja:[{n:'Dorada'},{n:'Oscura',a:'#c99a1f',b:'#1a140a'},{n:'Clara',a:'#f7d04a',b:'#4a3a1a'}],
 luciernaga:[{n:'Verdosa'},{n:'Verde intensa',c:'#8aff7a'},{n:'Ámbar',c:'#ffc94a'}],
 mariposa:[{n:'Monarca'},{n:'Limonera',a:'#f2dc4a',b:'#6a5a14',c:'#fff7c2'},{n:'Blanca',a:'#f4f1e6',b:'#5a5a5a',c:'#2a2a2a'},{n:'Azul',r:1,a:'#3a7fd6',b:'#1a2a4a',c:'#bfe0ff'}],
 buceador:[{n:'Oliva'},{n:'Pardo',a:'#5a4a2a',c:'#c28a3a'},{n:'Negro',a:'#26281e',c:'#e0b84a'}],
 caracol:[{n:'Canela'},{n:'Castaño rayado',a:'#9a5a2a',c:'#4a2a12'},{n:'Crema',a:'#e6d2a8',c:'#a8865a'},{n:'Oscuro',a:'#6a4a2a',b:'#c9b49a',c:'#3a2412'}],
 mariquita:[{n:'Roja'},{n:'Naranja',a:'#f07a2a'},{n:'Amarilla',a:'#f2d03a'},{n:'Negra de manchas rojas',r:1,a:'#1a1a1a',d:'#e0302a'}],
 avispa:[{n:'Común'},{n:'Avispón',a:'#e0a53a',b:'#6a2a14'},{n:'Oscura',a:'#e6b82a',b:'#0e0e0e'}],
 escorpion:[{n:'Tostado'},{n:'Amarillo',a:'#d9b65a',b:'#8a6a2a'},{n:'Negro',r:1,a:'#3a302a',b:'#1a1612',c:'#0e0b08'}],
 grillo:[{n:'Pardo oscuro'},{n:'Negro',a:'#1f1a16',b:'#0e0b08',c:'#4a3a2a'},{n:'Castaño claro',a:'#8a6a4a',b:'#4a3620',c:'#b0906a'}],
 tijereta:[{n:'Castaña'},{n:'Rojiza',a:'#9a3a1a'},{n:'Oscura',a:'#4a2414',b:'#22100a'}],
 ciervo:[{n:'Pardo'},{n:'Rojizo',a:'#7a2a14',c:'#b0522a'},{n:'Negro',r:1,a:'#2a1a12',b:'#140b06',c:'#4a2a1a'}],
 polilla:[{n:'Beis'},{n:'Gris',a:'#9a9a94',b:'#6a6a64',c:'#d8d8d2'},{n:'Parda',a:'#8a6a4a',b:'#5a4026',c:'#c8b08a'}],
 pulga:[{n:'Parda'},{n:'Rojiza',a:'#7a3a1a'},{n:'Oscura',a:'#3a2414'}]};
// [clave, parte, si grande, si pequeño, mín, máx, entero]
const VP={rino:[['horn','cuerno','largo','corto',.7,1.5]],herc:[['horn','cuerno','largo','corto',.75,1.4],['spots','manchas','muchas','pocas',2,7,1]],pelo:[['ball','bola','enorme','pequeña',.7,1.45]],
 arana:[['legs','patas','largas','cortas',.8,1.3],['abd','abdomen','grande','pequeño',.85,1.25]],zapa:[['legs','patas','larguísimas','cortas',.8,1.35]],hormiga:[['head','cabeza','grande','pequeña',.85,1.5],['ant','antenas','largas','cortas',.8,1.3]],
 mantis:[['arms','patas cazadoras','grandes','pequeñas',.8,1.3]],cochi:[['body','cuerpo','alargado','rechoncho',.85,1.2]],libe:[['wings','alas','largas','cortas',.85,1.25],['tail','cola','larga','corta',.85,1.2]],
 salta:[['legs','patas saltadoras','grandes','pequeñas',.85,1.3],['ant','antenas','largas','cortas',.8,1.4]],grillo:[['legs','patas saltadoras','grandes','pequeñas',.85,1.3],['ant','antenas','larguísimas','cortas',.8,1.5]],
 oruga:[['segs','cuerpo','largo','corto',5,8,1]],ciempies:[['segs','cuerpo','larguísimo','corto',8,14,1]],abeja:[['body','cuerpo','rechoncho','esbelto',.9,1.25]],luciernaga:[['glow','luz','muy potente','tenue',.7,1.5]],
 mariposa:[['wings','alas','grandes','pequeñas',.85,1.25],['spots','puntos','muchos','pocos',0,4,1]],buceador:[['body','cuerpo','grande','pequeño',.9,1.15]],caracol:[['shell','concha','grande','pequeña',.8,1.35]],
 mariquita:[['spots','puntos','muchos','pocos',2,9,1]],avispa:[['abd','abdomen','largo','corto',.85,1.25]],escorpion:[['tail','cola','larga','corta',.8,1.3],['claws','pinzas','grandes','pequeñas',.8,1.4]],
 tijereta:[['pinc','pinzas','largas','cortas',.7,1.5]],ciervo:[['mand','mandíbulas','enormes','cortas',.6,1.5]],polilla:[['ant','antenas','plumosas','finas',.7,1.5],['wings','alas','grandes','pequeñas',.85,1.2]],pulga:[['legs','patas','potentes','cortas',.85,1.3]]};
const TRAITS={curioso:{n:'curioso',d:'se acerca a todo',spd:1.15,idle:.8,meet:.6},timido:{n:'tímido',d:'prefiere ir a su aire',spd:.85,idle:1.3,meet:2.2},gloton:{n:'glotón',d:'siempre tiene hambre',hunger:1.35},
 dormilon:{n:'dormilón',d:'se pasa el día echando la siesta',spd:.8,idle:2.2,zz:1},jugueton:{n:'juguetón',d:'no para quieto',spd:1.25,idle:.6,meet:.5},tranquilo:{n:'tranquilo',d:'va a su ritmo',spd:.75,idle:1.4},presumido:{n:'presumido',d:'le encanta que lo miren',shine:1}};
const TK=Object.keys(TRAITS);
const hashS=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const trait=b=>TRAITS[(b&&b.v&&b.v.p)||TK[hashS(b&&b.id)%TK.length]];
const morphOf=(sp,v)=>(MORPH[sp]||[{}])[v&&v.m||0]||{};
function genVar(sp){const ms=MORPH[sp]||[{}],w=ms.map((m,i)=>i===0?4:m.r?.6:2),tot=w.reduce((a,b)=>a+b,0);let r=Math.random()*tot,m=0;for(let i=0;i<w.length;i++){r-=w[i];if(r<0){m=i;break}}
 const s={};(VP[sp]||[]).forEach(([k,,,,lo,hi,int])=>{const u=(Math.random()+Math.random())/2,val=lo+(hi-lo)*u;s[k]=int?Math.round(val):Math.round(val*100)/100});
 return{m,s,eye:Math.round((.85+Math.random()*.35)*100)/100,p:TK[Math.floor(Math.random()*TK.length)]}}
function varFeatures(sp,v){if(!v)return[];const out=[];(VP[sp]||[]).forEach(([k,lab,big,small,lo,hi,int])=>{const x=v.s&&v.s[k];if(x==null)return;
  if(int){if(x>=hi-1)out.push(`${lab} ${big}`.replace(/^(\w+) (muchas|muchos)$/,'$2 $1'));else if(x<=lo+1)out.push(`${lab} ${small}`.replace(/^(\w+) (pocas|pocos)$/,'$2 $1'))}
  else if(x>=1.2)out.push(`${lab} ${x>=1.35?'muy ':''}${big}`);else if(x<=.86)out.push(`${lab} ${x<=.76?'muy ':''}${small}`)});
 if(v.eye>=1.12)out.push('ojos grandes');else if(v.eye<=.9)out.push('ojos pequeños');return out}
function rarity(sp,v){if(!v)return'Básico';let sc=(morphOf(sp,v).r?2:v.m?1:0);(VP[sp]||[]).forEach(([k,,,,lo,hi,int])=>{const x=v.s&&v.s[k];if(x==null)return;if(int?(x>=hi||x<=lo):(x>=1.35||x<=.76))sc++});return sc>=3?'Rara':sc>=1?'Poco común':'Común'}
const varLine=(sp,v)=>{const m=morphOf(sp,v),f=varFeatures(sp,v);return[v&&v.m?m.n:null].concat(f).filter(Boolean).join(' · ')};
