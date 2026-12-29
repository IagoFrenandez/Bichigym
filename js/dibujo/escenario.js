/* ---------- pintado del escenario ---------- */
function sceneFor(id,w,h){
 let sd=11+id.length*7;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 const t=TER[id],g=geo(id,w,h),st=g.st,ip=(x,y,m)=>((x-g.pond.cx)/(g.pond.rx+m))**2+((y-g.pond.cy)/(g.pond.ry+m*.5))**2<1;
 const sc={};
 sc.blades=Array.from({length:t.blades},(_,i)=>({x:R()*w,h:(.22+R()*.3)*h*(id==='pradera'?1.15:1),w:7+R()*10,c:t.grass[i%t.grass.length],ph:R()*6,lean:(R()-.5)*.7}));
 sc.stones=Array.from({length:id==='arena'?10:16},(_,i)=>({x:R()*w,y:st+6+R()*(h-st-8),r:2+R()*5,c:t.stones[i%t.stones.length]})).filter(s=>!ip(s.x,s.y,6)).sort((a,b)=>a.y-b.y);
 sc.stars=Array.from({length:34},()=>({x:R()*w,y:R()*h*.45,r:.5+R()*1.2,p:R()*6}));
 sc.front=Array.from({length:id==='arena'?4:12},()=>({x:R()*w,h:16+R()*30,ph:R()*6}));
 sc.leaves=Array.from({length:7},()=>({x:R()*w*.55,r:R()*6}));
 if(id==='pradera')sc.flowers=Array.from({length:7},(_,i)=>({x:(.06+i*.14+R()*.05)*w,h:(.16+R()*.14)*h,pc:['#f5a3c0','#ffffff','#f2c94c','#b9a0e6','#ff8a7a'][i%5],cc:i%5==2?'#c77a2a':'#f2c94c',n:5+(i%4),r:4+R()*2.5,ph:R()*6}));
 if(id==='charca')sc.reeds=Array.from({length:9},(_,i)=>({x:w*.04+i*w*.025+R()*6,h:(.22+R()*.14)*h,c:i%3==0,ph:R()*6}));
 if(id==='tronco'){sc.litter=Array.from({length:16},(_,i)=>({x:R()*w,y:st+10+R()*(h-st-14),c:['#c9772f','#a8582a','#d9a441'][i%3],a:R()*3})).filter(s=>!ip(s.x,s.y,6));sc.shrooms=[[.08,.06,1.3],[.14,.12,.9],[.5,.07,1]].map(([x,y,s])=>({x:x*w,y:st+y*(h-st),s}));sc.blobs=Array.from({length:5},()=>({x:R()*w,y:R()*st*.8,rx:30+R()*30,ry:18+R()*16}))}
 if(id==='arena')sc.specks=Array.from({length:60},()=>({x:R()*w,y:st+6+R()*(h-st-8)}));
 return sc;
}
function mush(x,base,s,cap){fillPath(()=>{ctx.moveTo(x-3*s,base);ctx.quadraticCurveTo(x-2.4*s,base-7*s,x-2*s,base-9*s);ctx.lineTo(x+2*s,base-9*s);ctx.quadraticCurveTo(x+2.4*s,base-7*s,x+3*s,base);ctx.closePath()},'#f3e6cf');
 fillPath(()=>{ctx.ellipse(x,base-9*s,9*s,7*s,0,Math.PI,0);ctx.closePath()},cap);if(cap==='#d6452f')[[-4,-12],[1,-14],[5,-11],[-1,-10.5]].forEach(([a,b])=>E(x+a*s,base+b*s,1.3*s,1*s,'#fff7ea'));E(x-3*s,base-13*s,2.2*s,1*s,'rgba(255,255,255,.35)',-.4)}
function flw(x,base,h,petal,center,n,r,sw){const tx=x+h*.08+(sw||0);L([x,base,tx,base-h],'#4f8a3a',2);E(x+h*.04+(sw||0)*.5,base-h*.5,6,2.4,'#5f9a44',-.5);
 for(let i=0;i<n;i++){const a=i/n*Math.PI*2;E(tx+Math.cos(a)*r,base-h+Math.sin(a)*r,r*.85,r*.5,petal,a)}E(tx,base-h,r*.6,r*.6,center)}
function rrect(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function paintBg(id,w,h,sc,t,nt,decos,u,g){
 const T=TER[id],st=g.st,br=x=>h*.11+Math.sin(x/Math.max(1,w)*3)*5,gr=ctx.createLinearGradient(0,0,0,st);
 if(nt){gr.addColorStop(0,'#0f1f33');gr.addColorStop(1,'#1d3440')}else{gr.addColorStop(0,T.sky[0]);gr.addColorStop(1,T.sky[1])}
 ctx.fillStyle=gr;ctx.fillRect(0,0,w,h);
 const m={x:w*.86,y:h*.16};
 if(nt){sc.stars.forEach(s=>{ctx.globalAlpha=.4+.6*Math.abs(Math.sin(t*.8+s.p));E(s.x,s.y,s.r,s.r,'#fff')});ctx.globalAlpha=1;E(m.x,m.y,14,14,'#f4f1d0');E(m.x+5,m.y-3,12,12,'#1a2e3c')}
 else{const rg=ctx.createRadialGradient(m.x,h*.08,4,m.x,h*.08,h*.5);rg.addColorStop(0,'rgba(255,244,190,.85)');rg.addColorStop(1,'rgba(255,244,190,0)');ctx.fillStyle=rg;ctx.fillRect(0,0,w,h)}
 if(sc.blobs&&!nt)sc.blobs.forEach(b=>E(b.x,b.y,b.rx,b.ry,'rgba(80,130,80,.16)'));
 sc.blades.forEach(b=>{const sw=Math.sin(t*.8+b.ph)*6,base=st+8,tx=b.x+b.lean*b.h+sw,ty=st-b.h;
  ctx.beginPath();ctx.moveTo(b.x-b.w/2,base);ctx.quadraticCurveTo(b.x+b.lean*b.h*.4,base-b.h*.6,tx,ty);ctx.quadraticCurveTo(b.x+b.lean*b.h*.4+b.w*.35,base-b.h*.5,b.x+b.w/2,base);ctx.fillStyle=b.c;ctx.fill()});
 if(sc.flowers)sc.flowers.forEach(f=>flw(f.x,st+6,f.h,f.pc,f.cc,f.n,f.r,Math.sin(t*.7+f.ph)*2));
 if(sc.reeds)sc.reeds.forEach(r=>{const sw=Math.sin(t*.6+r.ph)*2;L([r.x,st+8,r.x+sw,st+8-r.h],'#5b8a3a',2.2);if(r.c)E(r.x+sw*.95,st+8-r.h*.9,3,9,'#7a4a24')});
 ctx.beginPath();ctx.moveTo(-10,br(-10));for(let x=0;x<=w*.6;x+=10)ctx.lineTo(x,br(x));ctx.strokeStyle='#6b4a2e';ctx.lineWidth=7;ctx.lineCap='round';ctx.stroke();
 L([w*.3,br(w*.3),w*.36,br(w*.3)-16],'#6b4a2e',3);
 sc.leaves.forEach(l=>E(l.x,br(l.x)+5,7,3,'#4f9a52',.5+Math.sin(t+l.r)*.15));
 const sg=ctx.createLinearGradient(0,st,0,h);sg.addColorStop(0,T.soilC[0]);sg.addColorStop(1,T.soilC[1]);
 ctx.beginPath();ctx.moveTo(0,st);for(let x=0;x<=w+20;x+=20)ctx.lineTo(x,st+Math.sin(x*.05)*3);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.fillStyle=sg;ctx.fill();
 if(id!=='arena')[[.12,1],[.42,.8],[.58,.6]].forEach(([x,wd])=>E(w*x,st+4,34*wd,5,id==='tronco'?'#4f7a3a':'#5f8f3f'));
 for(let i=0;i<3;i++){const y=st+(h-st)*(.3+i*.25);ctx.globalAlpha=.08;ctx.fillStyle='#000';ctx.fillRect(0,y,w,1.5);ctx.globalAlpha=1}
 if(sc.specks)sc.specks.forEach(s=>E(s.x,s.y,1,1,'rgba(120,80,40,.25)'));
 if(sc.litter)sc.litter.forEach(s=>E(s.x,s.y,5,2.6,s.c,s.a));
 sc.stones.forEach(s=>{E(s.x,s.y,s.r*1.3,s.r,s.c);E(s.x-s.r*.3,s.y-s.r*.35,s.r*.5,s.r*.25,'rgba(255,255,255,.3)')});
 if(id==='tronco'){ctx.save();ctx.translate(w*.3,st+4);const k=Math.min(1.2,w/360);ctx.scale(k,k);rrect(-110,-30,190,48,22);const lg=ctx.createLinearGradient(0,-30,0,18);lg.addColorStop(0,'#8a5e38');lg.addColorStop(1,'#5a3a20');ctx.fillStyle=lg;ctx.fill();
  for(let i=0;i<5;i++)L([-96+i*32,-22,-80+i*32,-18],'#4a2e18',2);E(80,-6,16,24,'#c79a62');E(80,-6,11,17,'#a97a46');E(-30,-28,40,6,'#6fa84a');ctx.restore();
  sc.shrooms.forEach((m2,i)=>mush(m2.x,m2.y,m2.s*Math.min(1.3,w/300),i==2?'#c9a46a':'#d6452f'))}
 if(id==='arena'){const cx=w*.88,k=Math.min(1.2,w/340);ctx.save();ctx.translate(cx,st+6);ctx.scale(k,k);fillPath(()=>rrect(-10,-76,20,80,10),'#5f9a56');fillPath(()=>rrect(-30,-52,14,34,7),'#5f9a56');fillPath(()=>rrect(16,-64,14,30,7),'#5f9a56');L([-23,-20,-10,-20],'#5f9a56',8);L([23,-36,10,-36],'#5f9a56',8);for(let i=0;i<6;i++)L([-2,-70+i*12,2,-70+i*12],'#e9f3d6',1);E(0,-78,6,4,'#f28aa0');E(0,4,22,6,'#c79a5a');ctx.restore()}
 const p=g.pond;
 E(p.cx,p.cy,p.rx+5,p.ry+3,T.pond.dish?'#b98a52':'#6d5a48');
 const pg=ctx.createLinearGradient(0,p.cy-p.ry,0,p.cy+p.ry);pg.addColorStop(0,'#64aec8');pg.addColorStop(1,'#2f6f8c');E(p.cx,p.cy,p.rx,p.ry,pg);
 E(p.cx-p.rx*.3,p.cy-p.ry*.35,p.rx*.33,p.ry*.16,'rgba(255,255,255,.35)');
 if(id==='charca')[[-.45,.25,.12],[.35,-.3,.1],[.55,.35,.08]].forEach(([a,b,r])=>{const x=p.cx+a*p.rx,y=p.cy+b*p.ry,rr=r*p.rx;fillPath(()=>{ctx.ellipse(x,y,rr,rr*.36,0,.35,Math.PI*2);ctx.lineTo(x,y)},'#4f9a52')});
 (decos||[]).forEach(d=>{const lift=typeof EDIT!=='undefined'&&EDIT&&EDIT.drag&&EDIT.drag.d===d.ref;ctx.save();ctx.translate(d.px,d.py);if(lift){ctx.globalAlpha=.25;E(0,6,40*u,8*u,'#000');ctx.globalAlpha=1;ctx.translate(0,-6)}ctx.scale(u*(lift?1.08:1),u*(lift?1.08:1));if(d.k==='gotero'&&d.x>0)ctx.scale(-1,1);try{DD[d.k](t,nt,d)}catch(e){}ctx.restore()});
}
/* dibujo de cada decoración (origen = punto de apoyo en el suelo) */
const DD={
 musgo(){const r=(a,b,s)=>{let x=Math.sin(s*999.7)*43758.5453;return a+(b-a)*(x-Math.floor(x))};for(let i=0;i<22;i++)E(r(-40,40,i),r(-8,4,i*2),r(7,12,i*3),r(4,8,i*4),['#5f9a3e','#6fae4a','#4f8a36','#82bf5a'][i%4]);for(let i=0;i<8;i++){const x=r(-36,36,i*5);L([x,-4,x+1,-14],'#7aa64a',1);E(x+1,-15,1.8,1.4,'#c8a24a')}},
 seta(){mush(-10,4,2.6,'#d6452f');mush(18,6,1.5,'#d6452f')},
 flor(t){flw(0,2,90,'#f5a3c0','#f2c94c',7,10,Math.sin(t*.7)*1.5);E(-12,-34,10,4,'#5f9a44',.6)},
 piedra(){E(0,6,60,16,'#a9a193');E(0,-1,58,12,'#bdb6a8');E(-12,-5,22,4,'rgba(255,255,255,.35)')},
 tronco(){rrect(-64,-36,128,60,28);const lg=ctx.createLinearGradient(0,-36,0,24);lg.addColorStop(0,'#8a5e38');lg.addColorStop(1,'#5a3a20');ctx.fillStyle=lg;ctx.fill();for(let i=0;i<4;i++)L([-50+i*30,-28,-36+i*30,-24],'#4a2e18',2);E(60,-6,20,30,'#c79a62');E(60,-6,15,24,'#2a1a10');E(-20,-34,36,6,'#6fa84a')},
 hamaca(t){L([-58,10,-58,-70],'#6b4a2e',4);L([58,10,58,-70],'#6b4a2e',4);const sw=Math.sin(t*1.2)*2;L([-58,-62,-40,-44+sw],'#d8c9a8',1.2);L([58,-62,40,-44+sw],'#d8c9a8',1.2);
  fillPath(()=>{ctx.moveTo(-40,-46+sw);ctx.quadraticCurveTo(0,-8+sw,40,-46+sw);ctx.quadraticCurveTo(0,-26+sw,-40,-46+sw)},'#6fae4a');L([-38,-44+sw,38,-44+sw],'#4f8a36',1.2)},
 comedero(t,nt,d){L([0,8,0,-40],'#7a5432',5);fillPath(()=>{ctx.moveTo(-47,-40);ctx.lineTo(47,-40);ctx.lineTo(36,-22);ctx.lineTo(-36,-22);ctx.closePath()},'#b8873e');rrect(-47,-44,94,6,3);ctx.fillStyle='#d7a65a';ctx.fill();
  const n=d&&d.ref?d.ref.stock||0:(d&&d.stock)||0;if(n>0){E(-22,-48,9,7,'#e0503a');E(-24,-52,3,2,'rgba(255,255,255,.4)')}if(n>1)E(6,-47,8,4,'#7cc242',.3);if(n>2)E(24,-48,5,5,'#f2c94c');
  fillPath(()=>{ctx.moveTo(-54,-82);ctx.lineTo(0,-102);ctx.lineTo(54,-82);ctx.closePath()},'#8a5e38');L([-43,-82,-43,-44],'#7a5432',2);L([43,-82,43,-44],'#7a5432',2)},
 farol(t,nt){L([0,8,0,-30],'#3a2a1a',3);rrect(-16,-70,32,40,8);ctx.fillStyle=nt?'rgba(255,230,150,.95)':'rgba(255,240,200,.75)';ctx.fill();ctx.strokeStyle='#7a5432';ctx.lineWidth=2.5;ctx.stroke();if(nt)E(0,-50,5+Math.sin(t*6)*.6,8,'#ffb43a');fillPath(()=>{ctx.moveTo(-20,-70);ctx.lineTo(0,-84);ctx.lineTo(20,-70);ctx.closePath()},'#7a5432')},
 nenufar(){fillPath(()=>{ctx.ellipse(0,0,48,17,0,.3,Math.PI*2);ctx.lineTo(0,0)},'#4f9a52');E(-8,-2,14,3,'rgba(255,255,255,.25)');flw(18,2,16,'#ffd1e0','#f2c94c',8,7)},
 ramita(){L([-10,8,0,-60,-7,-100],'#7a5432',5);L([-1,-44,29,-70],'#7a5432',3);L([-3,-80,-32,-96],'#7a5432',3);E(32,-72,9,4,'#5f9a44',.4);E(-34,-98,8,4,'#5f9a44',-.4)},
 gotero(t){E(0,3,26,9,'#7f7a6e');E(-2,0,22,7,'#9a9486');E(-8,-2,8,2.5,'rgba(255,255,255,.3)');E(12,1,8,3,'#5f9a3e');
  const bam='#8db45a',ring='#5f8a36';ctx.lineCap='round';L([-12,-1,-12,-72],bam,7);[-20,-40,-60].forEach(y=>L([-15.5,y,-8.5,y],ring,1.6));L([-12,-70,28,-62],bam,6);L([20,-64.5,20,-59.5],ring,1.4);E(-12,-73,3.5,2,'#a9cc74');
  for(let i=0;i<3;i++){const f=(t*1.1+i/3)%1;E(29,-58+f*64,2.2,3.2,'rgba(120,190,225,'+(1-f*.4)+')')}
  for(let i=0;i<2;i++){const f=(t*.9+i*.5)%1;ctx.globalAlpha=(1-f)*.8;ctx.strokeStyle='#e8f6ff';ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(29,8,4+f*18,1.5+f*6,0,0,6.3);ctx.stroke();ctx.globalAlpha=1}}};
/* sitios donde interactúan los bichos (en unidades locales de la decoración) */
const SPOT={seta:[-10,-44],flor:[7,-92],tronco:[62,4],hamaca:[0,-30],comedero:[20,6],farol:[30,-80],nenufar:[-8,-3],ramita:[-8,6],gotero:[29,8]};
function drinkSpot(d){const p=G().pond,a=Math.atan2((d.py-p.cy)/p.ry,(d.px-p.cx)/p.rx)+rand(-.5,.5);return{x:p.cx+Math.cos(a)*(p.rx+14),y:p.cy+Math.sin(a)*(p.ry+8)}}
const spotOf=(d,k)=>{const s=SPOT[k||d.k];return{x:d.px+s[0]*d.u,y:d.py+s[1]*d.u}};
function decoThumb(c,k){const r=c.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1),w=r.width||96,h=r.height||80;c.width=w*dpr;c.height=h*dpr;const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
 withCtx(x,()=>{const st=h*.7,g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#e6f2e1');g.addColorStop(1,'#f4f8e8');
  if(DECO[k].water){ctx.fillStyle=g;ctx.fillRect(0,0,w,h);const pg=ctx.createLinearGradient(0,h*.4,0,h);pg.addColorStop(0,'#64aec8');pg.addColorStop(1,'#2f6f8c');ctx.fillStyle=pg;ctx.fillRect(0,h*.45,w,h)}
  else{ctx.fillStyle=g;ctx.fillRect(0,0,w,h);const sg=ctx.createLinearGradient(0,st,0,h);sg.addColorStop(0,'#8a5c3b');sg.addColorStop(1,'#5a3a22');ctx.fillStyle=sg;ctx.fillRect(0,st,w,h-st)}
  const b=DECO[k].box,s=Math.min(w*.84/b[2],h*.84/b[3]);ctx.save();ctx.translate(w/2-(b[0]+b[2]/2)*s,DECO[k].water?h*.7:h/2-(b[1]+b[3]/2)*s);ctx.scale(s,s);DD[k](1.2,false,{stock:3});ctx.restore()})}
function terThumb(c,id){const r=c.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1),w=r.width||160,h=r.height||100;c.width=w*dpr;c.height=h*dpr;const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
 withCtx(x,()=>paintBg(id,w,h,sceneFor(id,w,h),1,false,[],1,geo(id,w,h)))}

function dropBug(b){S.bugs=S.bugs.filter(x=>x.id!==b.id);saveLocal();if(DB){try{const p=DB.db.doc(DB.base+'/'+b.id).delete();if(p&&p.catch)p.catch(()=>{})}catch(err){}}}

function badPos(k,p){const g=G(),q=g.pond,inP=((p.x-q.cx)/q.rx)**2+((p.y-q.cy)/q.ry)**2;
 if(p.x<6||p.x>W-6||p.y>H-2||p.y<0)return 'Fuera del terrario';
 if(DECO[k].water)return inP<=.6?null:`${DECO[k].n} tiene que ir sobre el agua`;
 if(p.y<g.st+4)return 'Tiene que ir sobre la tierra';
 if(((p.x-q.cx)/(q.rx+10))**2+((p.y-q.cy)/(q.ry+6))**2<1)return 'Ahí hay agua';
 return null}
