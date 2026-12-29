/* ---------- terrarios y decoraciones ---------- */
const TER={
 tarro:{n:'Tarro de cristal',price:0,cap:25,soil:.56,sky:['#cfe7d0','#f0f6dc'],soilC:['#8a5c3b','#4b2f1c'],grass:['#2f6b3c','#3d844a','#4f9a52','#285c35'],blades:18,stones:['#a0958a','#7d746b','#b8ad9f'],pond:{x:.76,y:.8,rx:.16,ry:.08}},
 pradera:{n:'Pradera de flores',price:60,cap:25,soil:.6,sky:['#d7ecff','#f5f9e6'],soilC:['#93683f','#5a3a22'],grass:['#7fbf55','#6aac48','#93cf66','#5d9e40'],blades:30,stones:['#a7a294','#bdb6a8'],pond:{x:.85,y:.86,rx:.11,ry:.055}},
 charca:{n:'Charca',price:60,cap:25,soil:.5,sky:['#cdeaf0','#e9f6f2'],soilC:['#7a5a3a','#3f2a18'],grass:['#4f8a3a','#5f9a44','#3f7a34'],blades:10,stones:['#8a8a80','#a09a8c'],pond:{x:.62,y:.75,rx:.36,ry:.17,max:240}},
 tronco:{n:'Tronco del bosque',price:80,cap:25,soil:.56,sky:['#bfd8c0','#dfe9cf'],soilC:['#6e4a2c','#3a2414'],grass:['#2f5e34','#3a6e3c','#4a7e44'],blades:12,stones:['#7d746b','#8f8578'],pond:{x:.88,y:.85,rx:.09,ry:.045}},
 arena:{n:'Rincón de arena',price:80,cap:25,soil:.56,sky:['#f7e7c4','#fbf3df'],soilC:['#e2c38a','#c79a5a'],grass:['#9aa86a','#b0b878'],blades:5,stones:['#c9b79a','#b9a78a','#d3c2a5'],pond:{x:.7,y:.85,rx:.11,ry:.04,dish:1}}};
const TK2=Object.keys(TER);
const FAV={abeja:'pradera',mariposa:'pradera',salta:'pradera',grillo:'pradera',mariquita:'pradera',oruga:'pradera',
 zapa:'charca',buceador:'charca',libe:'charca',avispa:'charca',
 rino:'tronco',herc:'tronco',pelo:'tronco',ciervo:'tronco',cochi:'tronco',ciempies:'tronco',tijereta:'tronco',caracol:'tronco',arana:'tronco',luciernaga:'tronco',polilla:'tronco',
 escorpion:'arena',hormiga:'arena',pulga:'arena',mantis:'arena'};
const terOf=b=>b.ter&&TER[b.ter]?b.ter:'tarro';
const isFav=b=>!b.wild&&FAV[b.sp]===terOf(b);
const hmul=b=>(trait(b).hunger||1)*(isFav(b)?.85:1);
const owned=()=>{const t=S.cfg.ter||{};return(t.own&&t.own.length?t.own:['tarro']).filter(k=>TER[k])};
let VISIT=null;
const myT=()=>owned().includes(S.cfg.ter&&S.cfg.ter.cur)?S.cfg.ter.cur:'tarro';
const curT=()=>VISIT?VISIT.ter:myT();
const inTer=id=>S.bugs.filter(b=>terOf(b)===id);
const capOf=id=>TER[id].cap;
const freeIn=id=>capOf(id)-inTer(id).length;
/* decoraciones */
const DECO={
 musgo:{n:'Musgo',p:5,d:'Suelo verde y blandito.',box:[-48,-18,96,28]},
 seta:{n:'Seta roja',p:8,d:'Las luciérnagas duermen encima.',box:[-40,-46,74,52]},
 ramita:{n:'Ramita para trepar',p:8,d:'Mariquitas y mantis trepan por ella.',box:[-38,-110,74,120]},
 piedra:{n:'Piedra para el sol',p:10,d:'De día, los bichos toman el sol encima.',box:[-62,-18,124,36]},
 flor:{n:'Flor de néctar',p:12,d:'Abejas, mariposas y polillas se posan a libar.',box:[-16,-106,38,110]},
 nenufar:{n:'Nenúfar',p:12,d:'Va sobre el agua; el zapatero descansa encima.',box:[-50,-18,100,36],water:1},
 tronco:{n:'Tronco hueco',p:15,d:'Los tímidos y las cochinillas duermen dentro.',box:[-66,-38,148,64]},
 hamaca:{n:'Hamaca de hoja',p:15,d:'Cama favorita de los dormilones.',box:[-62,-74,124,86]},
 farol:{n:'Farolillo',p:20,d:'Luz cálida de noche; atrae a las polillas.',box:[-24,-88,48,98]},
 gotero:{n:'Gotero de bambú',p:20,d:'Va sobre el agua: gotea, agranda el charco y los bichos van a beber.',box:[-42,-84,84,100],water:1},
 comedero:{n:'Comedero',p:25,d:'Guarda 3 comidas y alimenta a los hambrientos. Tócalo para llenarlo.',box:[-56,-104,112,112]}};
const DK=Object.keys(DECO),SLOTS=6;
const placedIn=id=>((S.cfg.place||{})[id]||[]);
const placedCount=k=>Object.values(S.cfg.place||{}).reduce((s,l)=>s+l.filter(d=>d.k===k).length,0);
const freeDeco=k=>((S.cfg.inv||{})[k]||0)-placedCount(k);
const decosNow=()=>VISIT?VISIT.decos:placedIn(curT());
let GEO=null,DL=null;
function geo(id,w,h,big){const t=TER[id]||TER.tarro,p=t.pond,m=big?1.22:1;return{st:h*t.soil,pond:{cx:w*p.x,cy:h*p.y,rx:Math.min(w*p.rx,p.max||140)*m,ry:h*p.ry*m}}}
const G=()=>GEO||(GEO=geo(curT(),W,H,decosNow().some(d=>d.k==='gotero')));
const dU=()=>K*.9;
function decoPos(d,g,w,h){g=g||G();w=w||W;h=h||H;if(DECO[d.k]&&DECO[d.k].water){const p=g.pond,cx=Math.max(-.7,Math.min(.7,d.x)),cy=Math.max(-.5,Math.min(.5,d.y));return{x:p.cx+cx*p.rx,y:p.cy+cy*p.ry}}return{x:d.x*w,y:g.st+d.y*(h-g.st)}}
function decoList(){if(DL)return DL;const g=G(),u=dU();const dg=typeof EDIT!=='undefined'&&EDIT&&EDIT.drag;DL=decosNow().filter(d=>DECO[d.k]).map(d=>{const p=dg&&dg.d===d&&dg.pos?dg.pos:decoPos(d,g);return{...d,ref:d,px:p.x,py:p.y,u}}).sort((a,b)=>a.py-b.py);return DL}
function invalidate(){GEO=null;DL=null}
const decoOf=k=>decoList().filter(d=>d.k===k);
