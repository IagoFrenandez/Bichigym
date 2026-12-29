/* ---------- bicho de la ficha (animación estándar) ---------- */
function demoFrame(c,e,T,v){
 const r=c.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1),w=r.width,h=r.height;if(!w)return;
 if(c.width!==Math.round(w*dpr)){c.width=w*dpr;c.height=h*dpr}
 withCtx(c.getContext('2d'),()=>{
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const sp=SP[e.sp]?e.sp:'rino',hab=SP[sp].hab,P=pal(sp,false,null,v),G=h*.8,bb=bboxOf(sp,v),bw=bb.x1-bb.x0,bh=bb.y1-bb.y0,k=Math.min(w*.48/bw,(hab==='a'?h*.6:hab==='t'?h*.86:G*.86)/(hab==='a'||hab==='t'?bh:Math.max(1,-bb.y0)));
  const bg=ctx.createLinearGradient(0,0,0,G);bg.addColorStop(0,'#dcefd6');bg.addColorStop(1,'#eef5df');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
  [[.08,.5,'#3d844a'],[.16,.65,'#4f9a52'],[.86,.55,'#2f6b3c'],[.93,.7,'#4f9a52']].forEach(([x,hh,col],i)=>{const sw=Math.sin(T*.9+i)*4,bx2=w*x;ctx.beginPath();ctx.moveTo(bx2-5,G+2);ctx.quadraticCurveTo(bx2,G-h*hh*.6,bx2+sw,G-h*hh);ctx.quadraticCurveTo(bx2+4,G-h*hh*.5,bx2+5,G+2);ctx.fillStyle=col;ctx.fill()});
  if(hab==='w'){ctx.fillStyle='#64aec8';ctx.fillRect(0,G,w,h-G)}else{ctx.fillStyle='#8a5c3b';ctx.fillRect(0,G,w,h-G)}
  const st={seed:1,roll:0,rolled:0,arms:(Math.sin(T*.8)+1)/2,swipe:0,hop:0,carry:sp==='hormiga'};
  const walk=Math.sin(T*.7),px=w/2+walk*w*.12,dir=Math.cos(T*.7)>0?1:-1;
  let py=hab==='a'?h*.48-(bb.y0+bb.y1)/2*k+Math.sin(T*2)*3:G;
  if(hab==='t'){const ty=h*.07-bb.y0*k+Math.sin(T*.8)*h*.02;L([w/2,0,w/2,ty],'rgba(255,255,255,.9)',1);ctx.save();ctx.translate(w/2-(bb.x0+bb.x1)/2*k,ty);ctx.scale(k,k);V=v||null;D[sp](P,T*4,st);V=null;ctx.restore();return}
  if(hab!=='a'){ctx.globalAlpha=.2;E(px,G+2,14*k*.6,3,'#000');ctx.globalAlpha=1}
  const hop=HOP[sp]?Math.max(0,Math.sin(T*3))*h*.12:0;st.hop=hop>2?1:0;
  ctx.save();ctx.translate(px-(bb.x0+bb.x1)/2*k*dir,py-hop);ctx.scale(k*dir,k);V=v||null;D[sp](P,hab==='a'?T*5:T*4,st);V=null;ctx.restore();
 });
}
let demoRAF=0,demoT0=0;
function startDemo(c,e,v){cancelAnimationFrame(demoRAF);demoT0=performance.now();const lp=now=>{if(!c.isConnected)return;demoFrame(c,e,(now-demoT0)/1000,v);demoRAF=requestAnimationFrame(lp)};demoRAF=requestAnimationFrame(lp)}
