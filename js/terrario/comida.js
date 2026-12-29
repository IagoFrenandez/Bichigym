/* ---------- hambre y comida ---------- */
const DECAY=96*3600e3,FEED=35;
const DIET={rino:'fruta',herc:'fruta',ciervo:'fruta',tijereta:'fruta',pelo:'bolita',hormiga:'gota',pulga:'gota',mantis:'mosca',libe:'mosca',arana:'mosca',avispa:'mosca',escorpion:'mosca',ciempies:'mosca',mariquita:'mosca',zapa:'mosca',buceador:'mosca',salta:'hoja',oruga:'hoja',caracol:'hoja',cochi:'hoja',grillo:'hoja',abeja:'flor',mariposa:'flor',polilla:'flor',luciernaga:'flor'};
const FOODN={hoja:'hojas tiernas',flor:'néctar de flores',mosca:'mosquitos',fruta:'fruta madura',bolita:'bolitas de estiércol',gota:'gotitas de miel'};
const satOf=b=>b.wild?100:Math.max(0,Math.min(100,(b.sat??100)-((Date.now()-(b.fedT||b.t||Date.now()))/DECAY)*100*hmul(b)));
const GRACE=24*3600e3;
const zeroAt=b=>(b.fedT||b.t||Date.now())+((b.sat??100)/100)*DECAY/hmul(b);
const isDead=b=>!b.wild&&Date.now()>zeroAt(b)+GRACE;
const left=ms=>{const h=Math.max(0,Math.round(ms/36e5));return h>=1?plural(h,'hora','horas'):'menos de 1 hora'};
const hungerTxt=s=>s>=70?'Lleno':s>=40?'Con hambre':s>=15?'Muy hambriento':'Sin fuerzas';
const foodN=()=>S.cfg.food??5;
function setFood(n){S.cfg.food=Math.max(0,n);saveCfg();renderFood()}
function renderFood(){const n=foodN(),hungry=agents.filter(g=>!g.b.wild&&!isDead(g.b)&&satOf(g.b)<60).length,dead=agents.filter(g=>isDead(g.b)).length;$('#foodN').textContent=n;
 $('#deadMsg').hidden=!dead;$('#deadMsg').textContent=dead?`${plural(dead,'bicho ha muerto','bichos han muerto')} de hambre: tócalo para retirarlo.`:'';
 const fb=$('#feedAll');fb.hidden=!S.bugs.length||!!VISIT;fb.disabled=!hungry||!n;fb.textContent=hungry?`Dar de comer a ${plural(hungry,'hambriento','hambrientos')}`:'Todos están llenos';
 const ct=curT(),own=owned(),i=own.indexOf(ct),nt=own.length,need=own.filter(k=>k!==ct&&inTer(k).some(b=>isDead(b)||satOf(b)<40));let nx=[],pv=[];
 need.forEach(k=>{const j=own.indexOf(k),dn=(j-i+nt)%nt,dp=(i-j+nt)%nt;(dn<=dp?nx:pv).push(TER[k].n)});
 [['#tNext',nx,'Terrario siguiente'],['#tPrev',pv,'Terrario anterior']].forEach(([id,l,lab])=>{const b=$(id);if(!b)return;const on=!!l.length&&!VISIT;b.classList.toggle('tbad',on);const t=on?`${lab}: hay bichos con hambre en ${l.join(' y ')}`:lab;b.setAttribute('aria-label',t);b.title=on?t:''})}
const tradeVal=b=>3+(b.gold?3:0)+((b.size||1)>1.15?1:0);
function feedBug(b,amt){const s=Math.min(100,satOf(b)+amt);b.sat=Math.round(s);b.fedT=Date.now();const {tipNow,...c}=b;put(b.id,{...c,kind:'bug'})}
function drawFood(kind,x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 if(kind==='hoja'){E(0,0,7,3.6,'#7cc24a',-.4);L([-6,2.5,6,-2.5],'#4c8a2a',.9)}
 else if(kind==='flor'){for(let i=0;i<5;i++){const a=i*1.2566;E(Math.cos(a)*3.6,Math.sin(a)*3.6,3,3,'#ff8fb1')}E(0,0,2.4,2.4,'#ffd23f')}
 else if(kind==='mosca'){ctx.globalAlpha*=.7;E(-1.5,-3,3,1.6,'#dfefff',-.5);E(1.5,-3,3,1.6,'#dfefff',.5);ctx.globalAlpha/=.7;E(0,0,3.2,2.2,'#333');E(2.6,-.3,1.4,1.4,'#c33')}
 else if(kind==='fruta'){E(0,0,5.5,5,'#e8572e');E(-1.8,-1.8,1.6,1.2,'rgba(255,255,255,.5)');L([0,-5,1,-8],'#6b4a2e',1);E(2.6,-7.4,2.4,1.2,'#5fae43',.4)}
 else if(kind==='bolita'){E(0,0,5,5,'#7a5230');L([-3,-1,2,-3],'#5a3a1e',.8);L([-2,2,3,1],'#5a3a1e',.8)}
 else{ctx.beginPath();ctx.moveTo(0,-6);ctx.quadraticCurveTo(5,1,0,5);ctx.quadraticCurveTo(-5,1,0,-6);ctx.fillStyle='#f2b134';ctx.fill();E(-1.2,0,1,1.6,'rgba(255,255,255,.55)')}
 ctx.restore()}
const feeds=[];
function startFeed(g,silent){
 if(g.b.wild||g.lock||isDead(g.b))return false;if(foodN()<1){if(!silent)toast('No te queda comida: entrena o cambia un bicho por comida');return false}
 setFood(foodN()-1);const [cx,cy]=center(g),hab=SP[g.b.sp].hab,fx=hab==='t'?g.x:cx+(hab==='a'?4:7)*g.s*g.dir,fy=hab==='g'||hab==='w'?g.y-4*g.s:cy+2*g.s;
 g.lock=true;g.st='idle';feeds.push({g,kind:DIET[g.b.sp]||'hoja',x:fx,y:fy,drop:fy+20,t:0,sway:rand(0,6)});return true}
function updFeeds(dt){
 for(let i=feeds.length-1;i>=0;i--){const f=feeds[i],g=f.g;f.t+=dt;
  if(f.t<.75){const u=f.t/.75;f.z=(1-u*u)*f.drop;f.dx=Math.sin(f.t*9+f.sway)*6*(1-u)}
  else{f.z=0;f.dx=0;g.ph+=dt*9;if(Math.random()<dt*7)puff(f.x+rand(-4,4),f.y-2,'crumb');
   if(f.t>=2.3){feeds.splice(i,1);g.lock=false;g.tm=rand(.5,1.5);feedBug(g.b,FEED);const [cx,cy]=center(g);puff(cx,cy-16*g.s,'heart',4);puff(cx,cy-10*g.s,'spark',5);renderFood();if(sel===g)showCard(g)}}}
}
function drawFeeds(){feeds.forEach(f=>{const s=f.t<.75?1.25:Math.max(.15,1.25*(1-(f.t-.75)/1.55));drawFood(f.kind,f.x+(f.dx||0),f.y-f.z,s*Math.max(1,K*.8))})}
$('#feedAll').addEventListener('click',()=>{const l=agents.filter(g=>!g.b.wild&&!g.lock&&!isDead(g.b)&&satOf(g.b)<60).sort((a,b)=>satOf(a.b)-satOf(b.b));let n=0;
 l.forEach((g,i)=>setTimeout(()=>{if(startFeed(g,true))n++;if(i===l.length-1){renderFood();if(foodN()<1&&n<l.length)toast('Se acabó la comida')}},i*320));
 $('#tw').scrollIntoView({behavior:'smooth',block:'start'})});
setInterval(()=>{if(W)renderFood()},30000);
