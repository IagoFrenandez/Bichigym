/* ---------- terrario ---------- */
let W=0,H=0,DPR=1,scene={},agents=[],parts=[],foods=[],sel=null,night=false,K=1;
const soilTop=()=>G().st;
const pond=()=>G().pond;
const branchY=x=>H*.11+Math.sin(x/Math.max(1,W)*3)*5;
const moon=()=>({x:W*.86,y:H*.16});
const inPond=(x,y,m)=>{const p=pond();return((x-p.cx)/(p.rx+m))**2+((y-p.cy)/(p.ry+m*.5))**2<1};
function randGround(){for(let i=0;i<12;i++){const x=rand(18,W-18),y=rand(soilTop()+8,H-10);if(!inPond(x,y,14))return{x,y}}return{x:W*.25,y:H*.85}}
function buildScene(){invalidate();scene=sceneFor(curT(),W,H);scene._id=curT()}
function resize(){const r=cv.getBoundingClientRect();if(!r.width)return;DPR=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;K=Math.max(1.25,Math.min(2.2,W/280));buildScene();agents.forEach(clampAgent)}
new ResizeObserver(resize).observe(cv);
const scl=b=>(b.size||1)*K*(SP[b.sp].sc||1);
function makeAgent(b,drop){
 const sp=SP[b.sp],g={b,id:b.id,s:scl(b),dir:Math.random()<.5?-1:1,ph:rand(0,6),st:'idle',tm:night?rand(3,9):rand(.3,2),cd:rand(2,5),z:0,roll:0,rolled:0,arms:0,swipe:0,hop:0,pv:0,seed:rand(0,9),carry:b.sp==='hormiga'&&Math.random()<.3};
 if(sp.hab==='t'){g.ax=rand(W*.08,W*.52);g.ay=branchY(g.ax);g.len=drop?4:rand(20,60);g.tlen=g.len;g.x=g.ax;g.y=g.ay+g.len}
 else if(sp.hab==='a'){g.x=rand(30,W-30);g.y=drop?-20:rand(H*.15,H*.5);g.tx=g.x;g.ty=H*.3}
 else if(sp.hab==='w'){const p=pond();g.x=p.cx+rand(-p.rx*.5,p.rx*.5);g.y=p.cy;g.tx=g.x;g.ty=g.y}
 else{const p=randGround();g.x=p.x;g.y=p.y;g.tx=p.x;g.ty=p.y}
 if(drop&&(sp.hab==='g'||sp.hab==='w'))g.z=H*.7;
 return g;
}
function clampAgent(g){const h=SP[g.b.sp].hab;g.s=scl(g.b);
 if(h==='t'){g.ax=Math.min(g.ax,W*.55);g.ay=branchY(g.ax);g.tlen=Math.min(g.tlen,soilTop()-g.ay-20)}
 else if(h==='w'){const p=pond();g.x=p.cx;g.y=p.cy;g.tx=g.x;g.ty=g.y}
 else if(h==='g'){g.x=Math.max(14,Math.min(W-14,g.x));g.y=Math.max(soilTop()+6,Math.min(H-8,g.y));g.tx=g.x;g.ty=g.y}
 else{g.x=Math.max(20,Math.min(W-20,g.x));g.y=Math.max(20,Math.min(H*.5,g.y))}}
const WILD=[{id:'w1',sp:'rino',size:1,wild:true},{id:'w2',sp:'salta',size:.95,wild:true},{id:'w3',sp:'mariposa',size:1,wild:true},{id:'w4',sp:'cochi',size:1,wild:true},{id:'w5',sp:'luciernaga',size:1,wild:true}];
function syncAgents(dropId){
 if(!W)return;
 if(scene._id!==curT()){buildScene();agents=[];foods=[];if(sel){sel=null;$('#card').hidden=true}}
 invalidate();
 const ct=curT(),list=VISIT?VISIT.bugs:S.bugs.length?inTer(ct):ct==='tarro'?WILD:[],ids=new Set(list.map(b=>b.id));
 agents=agents.filter(a=>ids.has(a.id));
 list.forEach(b=>{if(!SP[b.sp])return;const a=agents.find(x=>x.id===b.id);if(a)a.b=b;else agents.push(makeAgent(b,b.id===dropId))});
 $('#note').hidden=!!S.bugs.length||!!VISIT;if(typeof renderTBar==='function')renderTBar();
 if(sel&&!ids.has(sel.id)){sel=null;$('#card').hidden=true}
}
function puff(x,y,k,n){const j=k==="z"?.2:1;for(let i=0;i<(n||1);i++)parts.push({x:x+rand(-5,5)*j,y:y+rand(-3,3)*j,vx:k==='z'?rand(-2,7):rand(-8,8),vy:-rand(12,24),life:k==='ring'?1:1.6,max:k==='ring'?1:1.6,k,r:rand(.8,1.2)})}
function heart(x,y,r,col){ctx.beginPath();ctx.moveTo(x,y+r*.9);ctx.bezierCurveTo(x-r*1.6,y-r*.3,x-r*.7,y-r*1.5,x,y-r*.5);ctx.bezierCurveTo(x+r*.7,y-r*1.5,x+r*1.6,y-r*.3,x,y+r*.9);ctx.fillStyle=col;ctx.fill()}
function star(x,y,r,col){ctx.beginPath();ctx.moveTo(x,y-r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.quadraticCurveTo(x,y,x,y+r);ctx.quadraticCurveTo(x,y,x-r,y);ctx.quadraticCurveTo(x,y,x,y-r);ctx.fillStyle=col;ctx.fill()}
function nearestFood(g){if(g.b.wild||(g.sat??satOf(g.b))>=70)return null;let b=null,bd=1e9;foods.forEach(f=>{if(f.z>0)return;const d=Math.hypot(f.x-g.x,f.y-g.y);if(d<bd&&d<W*.7){bd=d;b=f}});return b}
function party(){agents.forEach(g=>{const [x,y]=center(g);puff(x,y-12*g.s,pick(['heart','star','note']),2);if(SP[g.b.sp].hab==='g'&&HOP[g.b.sp]){g.tm=0;g.st='idle'}})}

function pickTarget(g){
 const sp=SP[g.b.sp],hp=HOP[g.b.sp];
 if(sp.hab==='w'){const nf=g.b.sp==='zapa'&&decoOf('nenufar')[0];if(nf&&Math.random()<.35){const q=spotOf(nf);g.tx=q.x;g.ty=q.y;g.st='walk';return}const p=pond(),a=rand(0,6.28),r=Math.sqrt(Math.random())*.72;g.tx=p.cx+Math.cos(a)*p.rx*r;g.ty=p.cy+Math.sin(a)*p.ry*r;g.st='walk';return}
 if(g.yOff||g.hide)puff(g.x+(g.xOff||0),g.y-4,'dust',2);g.task=null;g.yOff=0;g.xOff=0;g.rot=0;g.hide=false;
 if(!hp){const tk=decoTask(g);if(tk){g.task=tk;g.tx=Math.max(14,Math.min(W-14,tk.x));g.ty=Math.max(soilTop()+6,Math.min(H-8,tk.y));g.st='walk';return}}
 const f=nearestFood(g);
 if(f&&Math.random()<.85&&!hp){g.tx=f.x+rand(-9,9);g.ty=f.y+rand(-3,3);g.st='walk';return}
 if(g.b.sp==='hormiga'&&Math.random()<.6){const o=agents.find(a=>a!==g&&a.b.sp==='hormiga');if(o){g.tx=Math.max(14,Math.min(W-14,o.x-o.dir*16*o.s));g.ty=o.y;g.st='walk';return}}
 if(hp){let tx,ty,i=0;const tgt=f&&Math.random()<.7?f:null,R=hp[0];
  do{tx=tgt?g.x+Math.max(-R,Math.min(R,tgt.x-g.x)):g.x+rand(-R,R);ty=g.y+rand(-18,18);tx=Math.max(16,Math.min(W-16,tx));ty=Math.max(soilTop()+8,Math.min(H-10,ty))}while(inPond(tx,ty,12)&&++i<8);
  if(inPond(tx,ty,12)){g.tm=1;return}
  g.hx0=g.x;g.hy0=g.y;g.tx=tx;g.ty=ty;g.ht=0;g.st='hop';g.dir=tx>g.x?1:-1;return}
 const p=randGround();g.tx=p.x;g.ty=p.y;g.st='walk';
}
function upd(g,dt,t){
 if(g.dead||(!g.b.wild&&isDead(g.b))){if(!g.dead){g.dead=true;g.lock=false;g.dir=g.dir||1;const h=SP[g.b.sp].hab;if(h==='a'||h==='t'){const p=randGround();g.x=Math.max(16,Math.min(W-16,g.x));g.y=p.y}g.z=0;if(sel===g){sel=null;$('#card').hidden=true}renderFood()}g.cd=99;return}
 if(g.lock){g.cd=2;return}
 g.ht2=(g.ht2||0)-dt;if(g.ht2<=0){g.ht2=2;g.sat=satOf(g.b)}
 const sp=SP[g.b.sp],tr=g.b.wild?{}:trait(g.b),hf=g.sat<15?.35:g.sat<40?.7:1,k=(night?.45:1)*hf*(tr.spd||1),hp=HOP[g.b.sp];
 if(tr.shine&&Math.random()<dt*.5){const [cx,cy]=center(g);puff(cx+rand(-8,8),cy-rand(6,16)*g.s,'spark')}
 if(!VISIT&&isFav(g.b)&&Math.random()<dt*.02){const [cx,cy]=center(g);puff(cx,cy-14*g.s,'heart')}
 g.cd-=dt;g.tm-=dt;g.swipe=Math.max(0,g.swipe-dt*2.2);
 if(!g.b.wild&&g.sat<50&&Math.random()<dt*.12){const [cx,cy]=center(g);parts.push({x:cx+8*g.s,y:cy-18*g.s,vx:0,vy:-6,life:2.2,max:2.2,k:'want',food:DIET[g.b.sp],r:1})}
 if(g.b.gold&&Math.random()<dt*1.6)puff(g.x+rand(-10,10)*g.s,g.y-g.z-rand(4,22)*g.s,'spark');
 if(sp.hab==='t'){
  if(g.tm<=0){g.tlen=rand(12,Math.max(20,soilTop()-g.ay-24));g.tm=rand(3,8)/k}
  const d=g.tlen-g.len;if(Math.abs(d)>1){g.len+=Math.sign(d)*Math.min(Math.abs(d),sp.v*k*dt);g.ph+=dt*9}
  g.x=g.ax+Math.sin(t*.6+g.seed)*3;g.y=g.ay+g.len;return}
 if(sp.hab==='a'){
  const noct=g.b.sp==='luciernaga'||g.b.sp==='polilla';
  if(tr.zz){if(g.nap>0)g.nap-=dt;else if(Math.random()<dt*.025)g.nap=rand(15,35)}
  const wantSleep=(noct?!night:night)||(g.nap>0);
  if(wantSleep&&!g.lock){if(!g.rest){const p=flyRest(g)||randGround();g.rest={x:p.x,y:p.y,high:!!p.high}}
   const tx=g.rest.x,ty=g.rest.y-5*g.s,dx=tx-g.x,dy=ty-g.y,d=Math.hypot(dx,dy);
   if(d>2&&!g.landed){const v=Math.min(sp.v*.6,d*2);g.x+=dx/d*v*dt;g.y+=dy/d*v*dt;if(Math.abs(dx)>3)g.dir=dx>0?1:-1;g.ph+=dt*4;g.z=0;g.asleep=false;return}
   g.landed=true;g.x=tx;g.y=ty;g.z=0;g.asleep=true;if(Math.random()<dt*.3)zzz(g);return}
  if(g.rest){g.rest=null;g.landed=false;g.asleep=false;g.tm=0}
  const fly=noct?(night?1:.6):k;
  if(g.tm<=0){g.perch=0;const o=agents.filter(a=>a!==g&&SP[a.b.sp].hab!=='a'),fl=['abeja','mariposa','polilla','luciernaga'].includes(g.b.sp)?decoOf('flor'):[],fa=decoOf('farol')[0];
   if(fl.length&&Math.random()<.3){const q=spotOf(pick(fl));g.tx=q.x;g.ty=q.y-2;g.perch=rand(3,6)}
   else if(g.b.sp==='polilla'&&night&&Math.random()<.7){const m=fa?spotOf(fa):moon();g.tx=m.x+rand(-30,30);g.ty=m.y+rand(-18,26)}
   else if(o.length&&Math.random()<.35){const a=pick(o);g.tx=a.x;g.ty=Math.max(H*.1,a.y-a.z-38*a.s)}
   else{g.tx=rand(30,W-30);g.ty=rand(H*.12,H*.5)}
   g.tm=g.perch?99:(g.b.sp==='avispa'?rand(.6,1.8):rand(2,5))/fly}
  const dx=g.tx-g.x,dy=g.ty-g.y,d=Math.hypot(dx,dy);
  if(d>3){const v=Math.min(sp.v*fly,d*2.2);g.x+=dx/d*v*dt;g.y+=dy/d*v*dt;if(Math.abs(dx)>3)g.dir=dx>0?1:-1}
  else if(g.perch>0){g.perch-=dt;g.z=0;g.ph+=dt*.8;if(g.perch<=0)g.tm=0;return}
  g.ph+=dt*(fly<1?1.5:4);g.z=Math.sin(t*(g.b.sp==='mariposa'?3:2)+g.seed)*(g.b.sp==='mariposa'?7:3);return}
 if(g.z>0&&g.st!=='hop'){g.z=Math.max(0,g.z-dt*260);if(g.z===0){puff(g.x,g.y-6,'spark',6);puff(g.x,g.y-20*g.s,'heart')}return}
 if(g.pv){g.x=Math.max(14,Math.min(W-14,g.x+g.pv*dt));g.pv*=Math.pow(.02,dt);if(Math.abs(g.pv)<3)g.pv=0}
 if(g.rolled>0){g.rolled-=dt;const m=g.dir*10*dt;if(!inPond(g.x+m,g.y,10))g.x=Math.max(14,Math.min(W-14,g.x+m));g.roll+=m/7;if(g.rolled<=0){g.st='idle';g.tm=rand(.5,1.5)}return}
 if(g.st==='meet'){if(g.tm<=0){g.st='idle';g.tm=rand(.3,1.2)}return}
 if(g.st==='eat'){const f=g.food,done=()=>{g.st='idle';g.tm=rand(1,2);if(g.gain>0&&!g.b.wild){feedBug(g.b,g.gain);g.sat=satOf(g.b);g.gain=0;renderFood();if(sel===g)showCard(g)}};if(!f||f.amt<=0)return done();
  const c=Math.min(f.amt,dt*.22);f.amt-=c;g.gain=(g.gain||0)+c*45;g.ph+=dt*6;if(Math.random()<dt*2)puff(f.x+rand(-4,4),f.y-3,'crumb');if(Math.random()<dt*.8)puff(g.x,g.y-22*g.s,'heart');if(g.tm<=0){if(g.b.sp==='hormiga')g.carry=true;done()}return}
 if(g.st==='hop'){g.ht+=dt/.6;const u=Math.min(1,g.ht);g.x=g.hx0+(g.tx-g.hx0)*u;g.y=g.hy0+(g.ty-g.hy0)*u;g.z=Math.sin(Math.PI*u)*hp[1]*g.s;g.hop=1;
  if(u>=1){g.st='idle';g.z=0;g.hop=0;g.tm=rand(1,3)/k;const f=nearestFood(g);if(f&&Math.hypot(f.x-g.x,f.y-g.y)<16){g.st='eat';g.food=f;g.tm=2.5}}return}
 g.asleep=false;
 if(g.st==='climb'){const u=dU(),up=g.tm>0,c0=g.climb;g.climb=Math.max(0,Math.min(1,g.climb+(up?dt*.5:-dt*.6)));if(g.climb!==c0)g.ph+=dt*5;
  if(g.b.sp==='mantis'){g.xOff=g.climb*34*u;g.yOff=g.climb*72*u;g.arms=Math.min(1,g.arms+dt)}else{g.xOff=g.climb*8*u;g.yOff=g.climb*58*u;g.rot=-1.35*Math.min(1,g.climb*3)}
  if(!up&&g.climb<=0){g.st='idle';g.tm=rand(1,2);g.task=null;g.rot=0;g.xOff=0;g.yOff=0}return}
 if(g.task&&g.st==='idle'){const tk=g.task;if(tk.k==='hide'&&Math.random()<dt*.3){const q=spotOf(tk.d);puff(q.x-8*dU(),q.y-26*dU(),'z')}if(tk.k==='sun'&&Math.random()<dt*.5)puff(g.x+rand(-6,6),g.y-16*g.s,'spark')}
 if(g.st==='idle'){g.asleep=(night||!!tr.zz)&&g.tm>.6||!!(g.task&&g.task.k==='bed');if(g.b.sp==='mantis')g.arms=Math.min(1,g.arms+dt);
  if(g.b.sp==='grillo'&&Math.random()<dt*(night?.9:.15))puff(g.x,g.y-26*g.s,'note');
  else if((night||tr.zz)&&Math.random()<dt*.35)zzz(g);
  if(g.tm<=0)pickTarget(g);return}
 g.arms=Math.max(0,g.arms-dt*2);
 const dx=g.tx-g.x,dy=g.ty-g.y,d=Math.hypot(dx,dy);
 if(d<2){if(g.task&&arrive(g))return;const f=nearestFood(g);
  if(f&&Math.hypot(f.x-g.x,f.y-g.y)<18){g.st='eat';g.food=f;g.tm=rand(2,3.5)}
  else{g.st='idle';g.tm=rand(1,3.5)*(g.b.sp==='mantis'||g.b.sp==='caracol'?2:1)*(tr.idle||1)*(night?3:1)/k;if(sp.hab==='w')puff(g.x,g.y,'ring')}return}
 const v=sp.v*k*(.8+(g.b.size||1)*.3),m=Math.min(d,v*dt);
 g.x+=dx/d*m;g.y+=dy/d*m;g.ph+=m*.45;g.roll+=m/8*(dx>0?1:-1);if(Math.abs(dx)>1)g.dir=dx>0?1:-1;
 if(sp.hab==='g'&&inPond(g.x,g.y,10)){const p=pond(),a=Math.atan2((g.y-p.cy)/p.ry,(g.x-p.cx)/p.rx);g.x=p.cx+Math.cos(a)*(p.rx+11);g.y=p.cy+Math.sin(a)*(p.ry+6);pickTarget(g)}
}
function center(g){const h=SP[g.b.sp].hab,ox=g.xOff||0,oy=g.yOff||0;return h==='t'?[g.x,g.y+6*g.s]:h==='a'?[g.x-4*g.s*g.dir,g.y-g.z-3*g.s]:[g.x+ox,g.y-g.z-8*g.s-oy]}
function meet(a,b){
 a.cd=rand(5,9)*(a.b.wild?1:trait(a.b).meet||1);b.cd=rand(5,9)*(b.b.wild?1:trait(b.b).meet||1);
 const [ax,ay]=center(a),[bx,by]=center(b),mx=(ax+bx)/2,my=Math.min(ay,by)-16*a.s;
 puff(mx,my,a.b.sp===b.b.sp?'heart':pick(['star','note','star','heart']),a.b.sp===b.b.sp?3:1);
 for(const [g,o] of[[a,b],[b,a]]){const h=SP[g.b.sp].hab;
  if((h==='g'||h==='w')&&g.st!=='hop'&&g.z===0){g.st='meet';g.tm=1.4;g.dir=o.x>g.x?1:-1}
  if(['rino','herc','ciervo'].includes(g.b.sp)&&SP[o.b.sp].hab==='g'&&o.st!=='hop'){o.pv=(o.x>g.x?1:-1)*75;puff(mx,my+8,'star')}
  if(g.b.sp==='cochi'&&h==='g'){g.rolled=2.6;g.st='idle'}
  if(g.b.sp==='mantis'||g.b.sp==='escorpion')g.swipe=1;
  if(HOP[g.b.sp]&&g.st!=='hop'){g.st='idle';g.tm=.5}}
}
function zzz(g){if(g.lock||g.st==='eat')return;const h=g.head;if(h)puff(g.x+h.dx+g.dir*2*g.s,g.y+h.dy-2*g.s,'z');else puff(g.x+6*g.s,g.y-20*g.s,'z')}
function drawAgent(g,t){if(g.hide&&!g.dead)return;
 const sp=SP[g.b.sp],P=pal(g.b.sp,g.b.gold,null,g.b.v),s=g.s;
 if(g.dead){const oy=sp.hab==='a'?6:sp.hab==='t'?10:Math.max(10,-2*BB[g.b.sp][1]);ctx.globalAlpha=.25;E(g.x,g.y+1,12*s,2.6*s,'#000');ctx.globalAlpha=1;
  ctx.save();if('filter' in ctx)ctx.filter='grayscale(.65) brightness(.95)';ctx.translate(g.x,g.y-oy*s);ctx.scale(s*g.dir,-s);V=g.b.v||null;EYE='x';D[g.b.sp](P,0,{...g,hop:0,rolled:0,swipe:0,arms:0});EYE=null;V=null;ctx.restore();
  if(Math.random()<.01)puff(g.x+rand(-6,6)*s,g.y-oy*s*2,'stink');return}
 if(sp.hab==='t'){ctx.strokeStyle=night?'rgba(220,230,255,.45)':'rgba(255,255,255,.75)';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(g.x,g.ay);ctx.lineTo(g.x,g.y);ctx.stroke()}
 if(sp.hab==='g'){ctx.globalAlpha=.22;E(g.x,g.y+1,11*s*Math.max(.3,1-g.z/90),2.8*s,'#000');ctx.globalAlpha=1}
 if(sp.hab==='a'){if(g.landed&&g.rest){if(!g.rest.high){ctx.globalAlpha=.22;E(g.x,g.rest.y+1,9*s,2.4*s,'#000')}}else{ctx.globalAlpha=.1;E(g.x-4*s,Math.min(H-8,Math.max(soilTop()+10,g.y+H*.3)),8*s,2*s,'#000')}ctx.globalAlpha=1}
 const Mi=ctx.getTransform().inverse();ctx.save();if(!g.b.wild&&g.sat<15)ctx.globalAlpha=.6;ctx.translate(g.x+(g.xOff||0),g.y-g.z-(g.yOff||0));if(g.rot)ctx.rotate(g.rot*g.dir);
 if(g===sel){ctx.globalAlpha=.3+.15*Math.sin(t*5);const [cx,cy]=center(g);E(cx-g.x,cy-g.y+g.z,20*s,16*s,'#fff');ctx.globalAlpha=1}
 ctx.scale(sp.hab==='t'?s:s*g.dir,s);
 if(g.b.gold){ctx.shadowColor='rgba(255,215,80,.9)';ctx.shadowBlur=10}
 const eating=g.lock||g.st==='eat';V=g.b.v||null;EYE=g.asleep&&!eating?'closed':null;HEADREC=[];
 try{D[g.b.sp](P,g.asleep&&!eating?0:g.ph,g)}finally{const hr=HEADREC;HEADREC=null;EYE=null;V=null;ctx.restore();
  // posición de la cabeza (ojo más alto) en coordenadas del terrario, para que los zzz salgan de ahí
  if(hr.length){let y=Infinity,xs=0,r=0;hr.forEach(h=>{const q=Mi.transformPoint({x:h[0],y:h[1]});if(q.y<y)y=q.y;xs+=q.x;r=Math.max(r,h[2]*Math.hypot(Mi.a,Mi.b)||0)});g.head={dx:xs/hr.length-g.x,dy:y-r-g.y}}}
}
function drawBg(t){
 paintBg(curT(),W,H,scene,t,night,decoList(),dU(),G());
 if(EDIT)decoList().forEach(d=>{const b=DECO[d.k].box,u=d.u,bad=EDIT.drag&&EDIT.drag.d===d.ref&&EDIT.drag.bad;ctx.save();if(bad){ctx.fillStyle='rgba(224,80,58,.28)';rrect(d.px+b[0]*u,d.py+b[1]*u,b[2]*u,b[3]*u,8);ctx.fill()}ctx.setLineDash([5,4]);ctx.strokeStyle=bad?'#e0503a':EDIT.sel===d.ref?'#ffd23f':'rgba(255,255,255,.85)';ctx.lineWidth=bad||EDIT.sel===d.ref?2.5:1.5;rrect(d.px+b[0]*u,d.py+b[1]*u,b[2]*u,b[3]*u,8);ctx.stroke();ctx.setLineDash([]);if(EDIT.sel!==d.ref||EDIT.drag){ctx.restore();return}const [cx,cy]=decoX(d);ctx.beginPath();ctx.arc(cx,cy,11,0,6.3);ctx.fillStyle='#e0503a';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();L([cx-4,cy-4,cx+4,cy+4],'#fff',2.4);L([cx+4,cy-4,cx-4,cy+4],'#fff',2.4);ctx.restore()});
 foods.forEach(f=>{const s=Math.max(.3,f.amt)*K*.9,y=f.y-(f.z||0),sw=f.z>0?Math.sin(f.z*.08)*3:0;if(f.z>0){ctx.globalAlpha=.18;E(f.x,f.y,8*s,2*s,'#000');ctx.globalAlpha=1}drawFood('hoja',f.x-5*s+sw,y-3,s);drawFood('fruta',f.x+4*s+sw,y-4,s*.8);drawFood('flor',f.x+sw,y-7*s,s*.7)});
}
function drawFront(t){
 scene.front.forEach(b=>{const sw=Math.sin(t*1.1+b.ph)*3;L([b.x,H+2,b.x+sw,H-b.h],'#3f8a4a',3)});
 ctx.fillStyle='rgba(255,255,255,.11)';ctx.beginPath();ctx.moveTo(W*.05,0);ctx.lineTo(W*.1,0);ctx.lineTo(W*.04,H);ctx.lineTo(-W*.01,H);ctx.fill();
 ctx.beginPath();ctx.moveTo(W*.12,0);ctx.lineTo(W*.135,0);ctx.lineTo(W*.075,H);ctx.lineTo(W*.06,H);ctx.fill();
 if(night){ctx.fillStyle='rgba(8,16,40,.25)';ctx.fillRect(0,0,W,H);
  decoOf('farol').forEach(d=>{const x=d.px,y=d.py-50*d.u,r=90*d.u*(1+.04*Math.sin(t*5));const gr=ctx.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,214,120,.5)');gr.addColorStop(1,'rgba(255,214,120,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(x,y,r,0,6.3);ctx.fill()});
  agents.forEach(g=>{if(g.b.sp!=='luciernaga')return;const x=g.x-8*g.s*g.dir,y=g.y-g.z+1*g.s,r=18*g.s*(.7+.3*Math.sin(t*2+g.seed));const gr=ctx.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(230,255,120,.55)');gr.addColorStop(1,'rgba(230,255,120,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(x,y,r,0,6.3);ctx.fill()})}
}
function drawParts(dt){
 for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.life-=dt;if(p.life<=0){parts.splice(i,1);continue}
  ctx.globalAlpha=Math.min(1,p.life/p.max*1.6);
  if(p.k==='ring'){ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(p.x,p.y,(1-p.life)*18+2,(1-p.life)*5+1,0,0,6.3);ctx.stroke()}
  else{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.98;
   if(p.k==='heart')heart(p.x,p.y,4.5*p.r,'#ff5d7a');
   else if(p.k==='star')star(p.x,p.y,5*p.r,'#ffd23f');
   else if(p.k==='spark')star(p.x,p.y,3*p.r,'#fff2a8');
   else if(p.k==='crumb'){p.vy+=60*dt;E(p.x,p.y,1.4,1.4,'#c9a36b')}
   else if(p.k==='dust'){E(p.x,p.y,4+(1-p.life/p.max)*8,3+(1-p.life/p.max)*5,'rgba(190,170,140,.55)')}
   else if(p.k==='stink'){ctx.strokeStyle='rgba(120,140,90,.6)';ctx.lineWidth=1.2;ctx.beginPath();for(let i=0;i<8;i++)ctx.lineTo(p.x+Math.sin(i*.9+p.life*4)*2,p.y-i*2);ctx.stroke()}
   else if(p.k==='want'){E(p.x-7,p.y+9,1.6,1.6,'#fff');E(p.x-4,p.y+5,2.4,2.4,'#fff');E(p.x,p.y-2,9,8,'#fff');drawFood(p.food,p.x,p.y-2,.8)}
   else{ctx.fillStyle=p.k==='z'?'#dfe8ff':night?'#cfe0ff':'#2d4a8a';ctx.font=`800 ${p.k==='z'?11:15}px Nunito,sans-serif`;ctx.fillText(p.k==='z'?'z':'♪',p.x,p.y)}}
 }ctx.globalAlpha=1;
}
let last=0,LAYER=null;
function loop(now){
 const t=now/1000,dt=Math.min(.05,last?t-last:.016);last=t;
 if(W){
  ctx.setTransform(DPR,0,0,DPR,0,0);drawBg(t);
  agents.forEach(g=>upd(g,dt,t));
  for(let i=0;i<agents.length;i++)for(let j=i+1;j<agents.length;j++){const a=agents[i],b=agents[j];if(a.cd>0||b.cd>0||a.dead||b.dead)continue;
   const [ax,ay]=center(a),[bx,by]=center(b);if(Math.hypot(ax-bx,ay-by)<15*(a.s+b.s))meet(a,b)}
  for(let i=foods.length-1;i>=0;i--){const f=foods[i];if(f.amt<=0){foods.splice(i,1);continue}if(f.z>0){f.vz+=520*dt;f.z=Math.max(0,f.z-f.vz*dt);if(f.z===0){puff(f.x,f.y-4,'crumb',4);puff(f.x,f.y-8,'spark',2)}}}
  updFeeds(dt);
  const drawAll=()=>{agents.slice().sort((a,b)=>{const ra=SP[a.b.sp].hab==='a'&&!a.landed&&!a.dead?1e5:(a.rest?a.rest.y:a.y),rb=SP[b.b.sp].hab==='a'&&!b.landed&&!b.dead?1e5:(b.rest?b.rest.y:b.y);return ra-rb}).forEach(g=>drawAgent(g,t));drawFeeds()};
  if(EDIT){if(!LAYER)LAYER=document.createElement('canvas');if(LAYER.width!==cv.width||LAYER.height!==cv.height){LAYER.width=cv.width;LAYER.height=cv.height}const lc=LAYER.getContext('2d');lc.setTransform(1,0,0,1,0,0);lc.clearRect(0,0,LAYER.width,LAYER.height);lc.setTransform(DPR,0,0,DPR,0,0);withCtx(lc,drawAll);ctx.globalAlpha=EDIT.drag?.3:.55;ctx.drawImage(LAYER,0,0,W,H);ctx.globalAlpha=1}
  else drawAll();
  drawParts(dt);drawFront(t);
 }
 requestAnimationFrame(loop);
}
const checkNight=()=>{const h=new Date().getHours();night=h>=21||h<7};
checkNight();setInterval(checkNight,60000);

cv.addEventListener('pointerdown',e=>{
 if(performance.now()-cardOpenAt<500)return;
 const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 if(EDIT)return edDown(e,x,y);
 let best=null,bd=1e9;agents.forEach(g=>{if(g.hide)return;const [cx,cy]=center(g),d=Math.hypot(cx-x,cy-y);if(d<Math.max(26,24*g.s)&&d<bd){bd=d;best=g}});
 if(best&&best.dead){const bug=best.b,[cx,cy]=center(best);puff(cx,cy,'dust',8);puff(cx,cy-8,'spark',4);S.bugs=S.bugs.filter(x=>x.id!==bug.id);saveLocal();if(DB){try{const p=DB.db.doc(DB.base+'/'+bug.id).delete();if(p&&p.catch)p.catch(()=>{})}catch(err){}}syncAgents();render();toast(`Has retirado a ${bug.name}. Murió de hambre.`);return}
 if(best){cardOpenAt=performance.now();const cd=$('#card');cd.style.pointerEvents='none';clearTimeout(cd._pe);cd._pe=setTimeout(()=>cd.style.pointerEvents='',500);sel=best;best.tip=tipOf(best.b.sp);const [cx,cy]=center(best);puff(cx,cy-14*best.s,'heart',3);if(best.b.sp==='cochi')best.rolled=2;showCard(best);return}
 if(sel||!$('#card').hidden){sel=null;$('#card').hidden=true;return}
 if(VISIT)return;
 const fe=hitDeco(x,y,'comedero');if(fe){const d=fe.ref;if((d.stock||0)>=3){toast('El comedero ya está lleno (3/3)');return}if(foodN()<1){toast('No te queda comida');return}d.stock=(d.stock||0)+1;setFood(foodN()-1);DL=null;toast(`Comedero: ${d.stock}/3`);puff(fe.px,fe.py-50*fe.u,'spark',3);return}
 if(!S.bugs.length){toast('Primero captura algún bicho');return}if(foodN()<1){toast('No te queda comida: entrena o cambia un bicho por comida');return}
 let lx=Math.max(12,Math.min(W-12,x)),ly=y>soilTop()+4?y:soilTop()+rand(10,(H-soilTop())*.55);
 if(inPond(lx,ly,8)){const p=pond();lx=lx<p.cx?p.cx-p.rx-14:Math.min(W-12,p.cx+p.rx+14)}
 setFood(foodN()-1);if(foods.length>=3)foods.shift();foods.push({x:lx,y:ly,amt:1,z:Math.max(0,ly-y),vz:0});if(ly<=y)puff(lx,ly-8,'spark',3);
 agents.forEach(g=>{if(SP[g.b.sp].hab==='g'&&(g.st==='idle'||g.st==='walk')&&g.z===0&&(g.sat??100)<70){g.tm=rand(.3,.9);g.st='idle'}})
});
let cardT=0;
function showCard(g){
 const b=g.b;$('#card').hidden=false;clearTimeout(cardT);cardT=setTimeout(()=>{$('#card').hidden=true;sel=null},12000);
 $('#cardN').textContent=b.visit?b.name:b.wild?SP[b.sp].n:b.name;
 if(b.gold){const s=document.createElement('span');s.className='tag';s.textContent='Dorado';$('#cardN').appendChild(s)}
 const ex=BASE.find(e=>e.sp===b.sp);
 $('#cardS').textContent=b.visit?SP[b.sp].n+(b.v&&!b.gold?' · '+morphOf(b.sp,b.v).n:''):b.wild?`Salvaje · cúmplelo en ${ex?ex.n:'su ejercicio'} para capturarlo`:SP[b.sp].n+(b.v?`${b.gold?'':' · '+morphOf(b.sp,b.v).n} · ${rarity(b.sp,b.v)}`:' · básico');
 const vl=b.wild?'':varFeatures(b.sp,b.v).join(' · '),tr=b.wild?null:trait(b);$('#cardV').textContent=b.wild?'':`${vl?vl+' · ':''}Personalidad: ${tr.n} (${tr.d})`;
 $('#cardE').textContent=b.visit?`Vive en el terrario de ${VISIT&&VISIT.nick||'otra persona'}`:b.wild?SP[b.sp].why:`${b.exn} · ${txt(b.m,b.val)} · ${dstr(b.t)}`;
 if(!g.tip)g.tip=tipOf(b.sp);$('#cardT').innerHTML='<b>¿Sabías que…?</b> '+esc(g.tip);
 $('#renB').hidden=!!b.wild;$('#moveB').hidden=!!b.wild||owned().length<2;const hs=$('#cardHung');hs.hidden=!!b.wild;if(!b.wild){const s=satOf(b);$('#cardBar').style.width=s+'%';$('#cardBar').className=s>=70?'':s>=40?'m':'l';$('#cardH').textContent=s<=0?`¡Se está muriendo! Dale de comer en ${left(zeroAt(b)+GRACE-Date.now())}`:`${hungerTxt(s)} · come ${FOODN[DIET[b.sp]]}`;
  const fb=$('#feedB');fb.disabled=!!g.lock||s>=98;fb.textContent=g.lock?'Comiendo…':s>=98?'Está lleno':'Dar de comer (1)';const tb=$('#tradeB');tb.dataset.armed='';tb.textContent=`Cambiar por ${tradeVal(b)} de comida`}
 drawStatic($('#cardcv'),b.sp,pal(b.sp,b.gold,null,b.v),null,b.v);
}
$('#cardX').onclick=()=>{sel=null;$('#card').hidden=true};
let cardOpenAt=0;
// en táctil, el mismo toque que abre la ficha no debe pulsar un botón de la ficha
$('#card').addEventListener('click',e=>{if(performance.now()-cardOpenAt<500){e.stopPropagation();e.preventDefault()}},true);
$('#renB').onclick=()=>{if(!sel||sel.b.wild)return;const g=sel,b=g.b;clearTimeout(cardT);$('#renB').hidden=true;
 $('#cardN').innerHTML=`<span class="ren"><input id="renI" maxlength="20" value="${esc(b.name)}" aria-label="Nombre"><button class="go" id="renOk">Guardar</button></span>`;const i=$('#renI');i.focus();i.select();
 const save=()=>{const n=i.value.trim().replace(/\s+/g,' ').slice(0,20);if(n&&n!==b.name){b.name=n;const {tipNow,...c}=b;put(b.id,{...c,kind:'bug'});toast(`Ahora se llama ${n}`);render()}showCard(g)};
 $('#renOk').onclick=save;i.onkeydown=e=>{if(e.key==='Enter')save();if(e.key==='Escape')showCard(g)}};
$('#feedB').onclick=()=>{if(sel&&startFeed(sel)){clearTimeout(cardT);$('#card').hidden=true}};
$('#tradeB').onclick=e=>{const b=e.currentTarget;if(!sel||sel.b.wild)return;clearTimeout(cardT);cardT=setTimeout(()=>{$('#card').hidden=true;sel=null},12000);
 if(!b.dataset.armed){b.dataset.armed='1';b.textContent=`¿Seguro? Toca otra vez (+${tradeVal(sel.b)})`;return}
 const bug=sel.b,v=tradeVal(bug);S.bugs=S.bugs.filter(x=>x.id!==bug.id);saveLocal();if(DB){try{const p=DB.db.doc(DB.base+'/'+bug.id).delete();if(p&&p.catch)p.catch(()=>{})}catch(err){}}
 S.cfg.seen=[...new Set((S.cfg.seen||[]).concat(bug.sp))];setFood(foodN()+v);sel=null;$('#card').hidden=true;syncAgents();render();toast(`${bug.name} cambiado por ${v} de comida`)};


function decoTask(g){if(g.b.wild||VISIT)return null;const tr=trait(g.b),sp=g.b.sp,R=Math.random(),busy=d=>agents.some(a=>a!==g&&a.task&&a.task.d&&a.task.d.ref===d.ref);
 const fe=decoOf('comedero').find(d=>(d.ref.stock||0)>0);if(fe&&(g.sat??100)<60){const p=spotOf(fe);return{k:'feed',d:fe,x:p.x+rand(-6,6),y:p.y}}
 const tb=decoOf('tronco').find(d=>!busy(d));if(tb&&night&&(tr===TRAITS.timido||sp==='cochi')&&R<.7){const p=spotOf(tb);return{k:'hide',d:tb,x:p.x,y:p.y}}
 const hm=decoOf('hamaca').find(d=>!busy(d));if(hm&&(night||tr.zz)&&R<.45)return{k:'bed',d:hm,x:hm.px,y:hm.py+2};
 const rm=decoOf('ramita').find(d=>!busy(d));if(rm&&(sp==='mariquita'||sp==='mantis')&&R<.35){const p=spotOf(rm);return{k:'climb',d:rm,x:p.x,y:p.y}}
 const pd=decoOf('piedra')[0];if(pd&&!night&&R<.2)return{k:'sun',d:pd,x:pd.px+rand(-34,34)*pd.u,y:pd.py-3*pd.u};
 const gt=decoOf('gotero')[0];if(gt&&R<.12){const p=drinkSpot(gt);return{k:'drink',d:gt,x:p.x,y:p.y}}
 return null}
function arrive(g){const tk=g.task,u=dU();
 if(tk.k==='feed'){const d=tk.d.ref;g.task=null;if((d.stock||0)>0){d.stock--;saveCfg();DL=null;g.st='eat';g.food={x:g.x+g.dir*6*g.s,y:g.y,amt:1,z:0};g.tm=rand(2.5,3.5);return true}return false}
 if(tk.k==='hide'){g.hide=true;g.st='idle';g.tm=rand(20,40);if(sel===g){sel=null;$('#card').hidden=true}return true}
 if(tk.k==='bed'){g.st='idle';g.yOff=30*u;g.tm=rand(14,28);return true}
 if(tk.k==='climb'){g.st='climb';g.climb=0;g.tm=rand(5,9);g.dir=1;return true}
 if(tk.k==='sun'){g.st='idle';g.tm=rand(6,10);return true}
 if(tk.k==='drink'){g.st='idle';g.tm=rand(2,3);const p=pond(),a=Math.atan2(p.cy-g.y,p.cx-g.x);g.dir=Math.cos(a)>0?1:-1;puff(g.x+Math.cos(a)*14,g.y+Math.sin(a)*6,'ring');return true}
 return false}
function flyRest(g){const sp=g.b.sp,c=[];
 if(sp==='luciernaga')decoOf('seta').forEach(d=>c.push(spotOf(d)));
 if(['abeja','mariposa','polilla','luciernaga'].includes(sp))decoOf('flor').forEach(d=>c.push(spotOf(d)));
 const free=c.filter(p=>!agents.some(a=>a!==g&&a.rest&&Math.hypot(a.rest.x-p.x,a.rest.y-p.y-5*a.s)<14));
 if(!free.length||Math.random()<.2)return null;const p=pick(free);return{x:p.x,y:p.y+5*g.s,high:true}}
function hitDeco(x,y,k,pad){pad=pad||0;const l=decoList().filter(d=>!k||d.k===k);for(let i=l.length-1;i>=0;i--){const d=l[i],b=DECO[d.k].box,u=d.u;if(x>=d.px+b[0]*u-pad&&x<=d.px+(b[0]+b[2])*u+pad&&y>=d.py+b[1]*u-pad&&y<=d.py+(b[1]+b[3])*u+pad)return d}return null}

function decoX(d){const b=DECO[d.k].box,u=d.u;return[Math.min(W-13,d.px+(b[0]+b[2])*u),Math.max(13,d.py+b[1]*u)]}
