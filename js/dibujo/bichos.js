/* ---------- dibujo de bichos ---------- */
const cv=$('#terra');let ctx=cv.getContext('2d');
function E(x,y,rx,ry,col,rot){ctx.beginPath();ctx.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),rot||0,0,6.2832);ctx.fillStyle=col;ctx.fill()}
function L(p,col,w){ctx.beginPath();ctx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke()}
let V=null;const vs=k=>V&&V.s&&V.s[k]!=null?V.s[k]:1;
function part(k,x,y,f,ax){const m=vs(k);if(m===1)return f();ctx.save();ctx.translate(x,y);ax==='x'?ctx.scale(m,1):ax==='y'?ctx.scale(1,m):ctx.scale(m,m);ctx.translate(-x,-y);f();ctx.restore()}
const hexA=(h,a)=>{const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
let EYE=null;
let HEADREC=null;
function headAt(x,y,r){if(HEADREC){const m=ctx.getTransform(),p=m.transformPoint({x,y});HEADREC.push([p.x,p.y,r*Math.hypot(m.a,m.b)])}}
function eye(x,y,r,P){if(P.sil)return;if(HEADREC){const m=ctx.getTransform(),p=m.transformPoint({x,y});HEADREC.push([p.x,p.y,r*Math.hypot(m.a,m.b)])}if(V&&V.eye)r*=V.eye;
 if(EYE==='closed'){ctx.beginPath();ctx.arc(x,y-r*.2,r*.8,.15*Math.PI,.85*Math.PI);ctx.strokeStyle='#111';ctx.lineWidth=Math.max(.5,r*.4);ctx.lineCap='round';ctx.stroke();return}
 if(EYE==='x'){E(x,y,r,r,'#fff');const q=r*.6;L([x-q,y-q,x+q,y+q],'#111',Math.max(.5,r*.38));L([x+q,y-q,x-q,y+q],'#111',Math.max(.5,r*.38));return}
E(x,y,r,r,'#fff');E(x+r*.25,y,r*.62,r*.62,'#111');E(x+r*.05,y-r*.35,r*.24,r*.24,'#fff')}
function shine(x,y,rx,ry,P){if(P.sil)return;const a=ctx.globalAlpha;ctx.globalAlpha=a*.35;E(x,y,rx,ry,'#fff',-.3);ctx.globalAlpha=a}
function legs3(xs,y0,ph,col){xs.forEach((x,i)=>{const o=Math.sin(ph+i*2.1)*2.5;L([x,y0,x+o*.5+(i-1)*2,y0*.45,x+o+(i-1)*3,0],col,1.6)})}
function fillPath(f,col){ctx.beginPath();f();ctx.fillStyle=col;ctx.fill()}
function wing(P,ax,ay,len,wid,a,veins){const cx=ax+Math.cos(a)*len/2,cy=ay+Math.sin(a)*len/2;ctx.fillStyle=P.sil?P.a:'rgba(222,240,255,.62)';ctx.strokeStyle=P.sil?P.a:'rgba(110,150,190,.85)';ctx.lineWidth=.55;
 ctx.beginPath();ctx.ellipse(cx,cy,len/2,wid,a,0,6.3);ctx.fill();ctx.stroke();if(veins&&!P.sil){L([ax,ay,ax+Math.cos(a)*len*.92,ay+Math.sin(a)*len*.92],'rgba(110,150,190,.55)',.4)}}
function wings(P,list){const a=ctx.globalAlpha;ctx.fillStyle=P.sil?P.a:'rgba(215,238,255,.6)';ctx.strokeStyle=P.sil?P.a:'rgba(110,160,200,.8)';ctx.lineWidth=.6;
 list.forEach(([x,y,rx,ry,r])=>{ctx.beginPath();ctx.ellipse(x,y,rx,Math.max(.3,ry),r,0,6.3);ctx.fill();ctx.stroke()});ctx.globalAlpha=a}
function hopper(P,ph,g,o){const h=g.hop||0;L([4,-7,6,-3,7+Math.sin(ph)*1.5,0],P.b,1.2);L([0,-7,0,-3,1-Math.sin(ph)*1.5,0],P.b,1.2);
 const kx=h?-15:-11,ky=h?-10:-19,fx=h?-24:-5,fy=h?-3:0;part('legs',-2,-10,()=>{L([-2,-10,kx,ky],P.a,o.th);L([kx,ky,fx,fy],P.b,1.4)});
 E(0,-10,11,o.ry,P.a,-.08);if(!P.sil)L([-9,-11.5,7,-13.5],P.c,1);E(11,-11,4.5,5,P.a);part('ant',12,-15,()=>L([12,-15,6,-24,o.ant,-27],P.b,.8));eye(12.5,-12,1.8,P)}
const D={
 rino(P,ph){legs3([-6,0,6],-6,ph,P.b);E(-1,-11,12,8,P.a);E(11,-9,5,4.5,P.b);
  part('horn',13,-10,()=>fillPath(()=>{ctx.moveTo(11,-12);ctx.quadraticCurveTo(17,-14,19,-25);ctx.quadraticCurveTo(20,-14,15,-8)},P.b));
  if(!P.sil)L([-2,-18.5,0,-4],P.b,.9);shine(-5,-15,5,2.2,P);eye(13,-9,1.8,P)},
 herc(P,ph){legs3([-7,-1,5],-6,ph,P.c);E(-3,-11,13,8,P.a);
  if(!P.sil)[[-8,-13],[-2,-9],[-11,-8],[3,-14],[-5,-6],[-13,-12],[1,-6]].slice(0,V&&V.s&&V.s.spots!=null?V.s.spots:5).forEach(([x,y])=>E(x,y,1.7,1.3,P.b));
  E(8,-13,5.5,5.5,P.c);
  part('horn',8,-16,()=>fillPath(()=>{ctx.moveTo(7,-18);ctx.quadraticCurveTo(20,-23,28,-15);ctx.quadraticCurveTo(20,-18,9,-14)},P.c));
  E(13,-9,3.6,3,P.c);
  part('horn',14,-9,()=>fillPath(()=>{ctx.moveTo(14,-11);ctx.quadraticCurveTo(21,-11,25,-17);ctx.quadraticCurveTo(21,-8,14,-7)},P.c));
  shine(-6,-15,5,2.2,P);eye(13,-9.5,1.5,P)},
 pelo(P,ph,g){const bm=vs('ball');ctx.save();ctx.translate(17+(bm-1)*8,-8*bm);ctx.rotate(g.roll||0);ctx.scale(bm,bm);E(0,0,8,8,P.c);
  if(!P.sil){L([-5,-2,4,-5],'#5a3a1e',1);L([-3,4,5,2],'#5a3a1e',1);L([-6,3,-2,6],'#5a3a1e',1)}ctx.restore();
  legs3([-6,0,5],-5,ph,P.b);E(-1,-9,9,7.5,P.a);E(8,-8,4,3.5,P.b);shine(-3,-12,4,2,P);eye(9,-9,1.4,P)},
 arana(P,ph){const lm=vs('legs'),am=vs('abd');for(const s of[-1,1])for(let i=0;i<4;i++){const w=Math.sin(ph+i*1.3)*1.6;L([s*3,-1+i*1.3,s*(9+i)*lm,(-7+i*4+w)*lm,s*(13+i*1.5)*lm,(2+i*4.5)*lm],P.b,1.4)}
  E(0,9*am,8*am,8.5*am,P.a);if(!P.sil){L([0,4,0,14],P.c,1.5);L([-4,9,4,9],P.c,1.5)}E(0,0,5,4.5,P.b);eye(-2,1,1.5,P);eye(2,1,1.5,P);shine(-3,6,3,1.6,P)},
 zapa(P,ph){if(!P.sil){ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=.8;for(const x of[-20,18]){ctx.beginPath();ctx.ellipse(x,0,3.5+Math.sin(ph)*.5,1.1,0,0,6.3);ctx.stroke()}}
  part('legs',0,-2,()=>{L([-2,-4,-10,-9,-20,0],P.b,1.1);L([2,-4,8,-10,18,0],P.b,1.1)},'x');L([5,-4,9,-2,12,-1],P.b,1.1);E(0,-4,10,2.3,P.a);E(11,-4.5,2.5,2.1,P.a);eye(12,-5.2,1.1,P)},
 hormiga(P,ph,g){const hm=vs('head');legs3([-3,0,3],-8,ph,P.b);E(-9,-9,6,5,P.d||P.a);E(-1,-8,3.6,2.8,P.a);E(5+hm,-10,4.2*hm,4*hm,P.a);
  part('ant',7,-13,()=>{L([8,-13,11,-19,15,-20],P.b,1);L([6,-13,8,-19,11,-21],P.b,1)});
  if(g.carry&&!P.sil)E(8,-17,5,2.4,'#6fbf4a',-.4);shine(-10,-11,3,1.5,P);eye(8,-11,1.5,P)},
 mantis(P,ph,g){const sw=g.swipe||0,up=g.arms||0,w=Math.sin(ph)*1.5;
  L([-3,-11,-8,-17,-12+w,0],P.b,1.1);L([1,-12,3,-17,4-w,0],P.b,1.1);
  E(-10,-11,11,3.6,P.a,-.15);if(!P.sil)E(-8,-13,9,2.4,P.c,-.15);
  L([0,-12,6,-22],P.a,3.2);
  part('arms',5,-19,()=>{for(const [dx,col] of[[-1.2,P.b],[0,P.a]]){const bx=5+dx,by=-19,fa=-1.05-up*.3+sw*.55,kx=bx+Math.cos(fa)*7.5,ky=by+Math.sin(fa)*7.5,ta=fa+2.55-sw*2.1,tx=kx+Math.cos(ta)*6,ty=ky+Math.sin(ta)*6;
   L([bx,by,kx,ky],col,2.4);L([kx,ky,tx,ty],col,1.3);if(!P.sil)for(let i=1;i<=3;i++){const px=bx+(kx-bx)*i/4,py=by+(ky-by)*i/4,n=fa+Math.PI/2;L([px,py,px+Math.cos(n)*1.3,py+Math.sin(n)*1.3],col,.55)}}});
  fillPath(()=>{ctx.moveTo(4.5,-25.5);ctx.lineTo(11.5,-26.5);ctx.lineTo(8,-20.5)},P.a);
  L([9,-26,14,-33],P.b,.7);L([8,-26,11,-33],P.b,.7);eye(9.2,-24.6,1.5,P)},
 cochi(P,ph,g){if(g.rolled>0){ctx.save();ctx.translate(0,-7);ctx.rotate(g.roll||0);E(0,0,7,7,P.a);
   if(!P.sil)for(let i=-2;i<=2;i++)L([i*2.6,-6.4+Math.abs(i)*.7,i*2.6,6.4-Math.abs(i)*.7],P.b,.8);shine(-2,-3,2.5,1.5,P);ctx.restore();return}
  part('body',0,0,()=>{for(let i=0;i<6;i++)L([-7+i*2.8,-2,-7+i*2.8+Math.sin(ph+i)*1.2,0],P.b,1);
  fillPath(()=>ctx.ellipse(0,-2,11,8,0,Math.PI,0),P.a);
  if(!P.sil)for(let i=-2;i<=2;i++){const x=i*3.6;L([x,-2,x+.8,-2-8*Math.sqrt(1-(x/11)**2)],P.b,.8)}},'x');
  E(10.5,-2.6,2.6,2,P.b);L([12,-3,16,-7],P.b,.7);shine(-3,-7,4,1.8,P);eye(11,-3.2,.9,P)},
 libe(P,ph){const fl=Math.sin(ph*6)*.12;
  part('tail',-2,0,()=>{L([-2,0,-26,1],P.a,2.6);if(!P.sil)for(let i=0;i<5;i++)E(-7-i*4,.4,.6,1.4,P.b)},'x');
  part('wings',1,-1,()=>{wing(P,1,-1.5,21,2.6,Math.PI+.2+fl,1);wing(P,-.5,-1.2,19,2.4,Math.PI+.34+fl*.8,1)});
  L([0,2,-1,6],P.b,.8);L([2,2,3,6],P.b,.8);E(1,0,4.5,3.2,P.b);E(6,-.5,3.6,3.4,P.c);
  if(!P.sil){if(EYE)eye(7,-1.5,2,P);else{E(7,-1.5,2,2,'#111');E(6.4,-2.2,.7,.7,'#fff')}}},
 salta(P,ph,g){hopper(P,ph,g,{th:3.2,ry:4.5,ant:-2})},
 grillo(P,ph,g){if(!P.sil){L([-6,-13,-16,-6],P.b,.8)}hopper(P,ph,g,{th:3.6,ry:5.4,ant:-12})},
 oruga(P,ph){const ar=Math.sin(ph)*.5+.5,n=V&&V.s&&V.s.segs||6;
  for(let i=n-1;i>=0;i--){const u=i/(n-1),x=10-i*5*(1-ar*.35),y=-4.5-ar*Math.sin(Math.PI*u)*9;E(x,y,4.6,4.6,i%2?P.b:P.a);if(!P.sil&&i%2)E(x,y-2,1,.8,P.c)}
  L([10,-8,9,-12],P.b,1);eye(11.6,-5.6,1.5,P)},
 ciempies(P,ph){const n=V&&V.s&&V.s.segs||11;for(let i=n-1;i>=0;i--){const x=8-i*4.3,y=-4+Math.sin(ph*1.3+i*.7)*1.2;
   L([x,y+1,x-1+Math.sin(ph*2+i)*1.5,0],P.b,.9);E(x,y,3.4,3.1,i%2?P.a:P.c)}
  E(10,-4.5,3,2.8,P.b);L([11,-6,16,-10],P.b,.8);L([10,-6,13,-11],P.b,.8);eye(11,-5,1,P)},
 abeja(P,ph){const fl=Math.sin(ph*9)*.14;
  part('body',0,1,()=>{L([-9,0,-12.5,1],P.b,1.2);E(0,0,9,6.5,P.a);if(!P.sil){E(-3,0,1.7,6.2,P.b);E(2,0,1.7,6.4,P.b)}},'y');
  E(9,-1,4,4,P.b);wing(P,4,-5,12,3.4,Math.PI+.42+fl,1);wing(P,3,-4.5,9,2.8,Math.PI+.22+fl*.8);
  L([10,-4,13,-9],P.b,.8);L([2,5,1,9],P.b,.9);L([5,5,6,9],P.b,.9);shine(-1,-3,3,1.4,P);eye(10,-2,1.5,P)},
 luciernaga(P,ph,g){const fl=Math.sin(ph*6)*.1;
  if(!P.sil){const r=11*vs('glow')*(.75+.25*Math.sin(ph*.7+(g.seed||0)));const gr=ctx.createRadialGradient(-8,1,0,-8,1,r);gr.addColorStop(0,hexA(P.c,.9));gr.addColorStop(1,hexA(P.c,0));ctx.fillStyle=gr;ctx.beginPath();ctx.arc(-8,1,r,0,6.3);ctx.fill()}
  E(-8,1,4.2,3,P.c);E(-1,0,7,3.6,P.a);wing(P,4,-2.4,12,2.2,Math.PI+.12+fl);
  fillPath(()=>{ctx.moveTo(5,-2.6);ctx.quadraticCurveTo(-3,-5.2,-8,-1.6);ctx.quadraticCurveTo(-2,-1.2,5,-1);ctx.closePath()},P.a);
  E(6,-1,3.6,3.2,P.b);E(9,-.5,2.4,2.2,P.a);
  L([10,-2,14,-7],P.a,.7);L([0,3,-1,6],P.a,.8);L([3,3,4,6],P.a,.8);eye(10,-1,1.1,P)},
 mariposa(P,ph){const o=.82+.18*Math.sin(ph*3);
  part('wings',1,-1,()=>{
   fillPath(()=>{ctx.moveTo(1,-1);ctx.quadraticCurveTo(4,-14*o,-1,-18*o);ctx.quadraticCurveTo(-8,-17*o,-9,-9*o);ctx.quadraticCurveTo(-8,-3,-3,-.5);ctx.closePath()},P.a);
   fillPath(()=>{ctx.moveTo(0,-.5);ctx.quadraticCurveTo(-5,-9*o,-10,-6*o);ctx.quadraticCurveTo(-11,-1,-4,.5);ctx.closePath()},P.a);
   if(!P.sil){ctx.strokeStyle=P.b;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(1,-1);ctx.quadraticCurveTo(4,-14*o,-1,-18*o);ctx.quadraticCurveTo(-8,-17*o,-9,-9*o);ctx.quadraticCurveTo(-8,-3,-3,-.5);ctx.stroke();
    L([0,-1,-3,-12*o],P.b,.5);L([-1,-1,-6,-9*o],P.b,.5);
    [[-3,-15,1.3],[0,-13,1.1],[-7,-11,1],[-7,-4,1]].slice(0,V&&V.s&&V.s.spots!=null?V.s.spots:3).forEach(([x,y,r])=>E(x,y*o,r,r,P.c))}});
  L([-7,0,6,0],P.b,2.4);E(7,-.5,2.2,2.2,P.b);L([8,-2,12,-8],P.b,.7);L([7,-2,9,-8],P.b,.7);eye(7.6,-.8,.9,P)},
 buceador(P,ph){if(!P.sil){ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(0,0,15,2,0,0,6.3);ctx.stroke()}
  const w=Math.sin(ph)*3;L([-3,-1,-11,1+w*.3,-15,2],P.b,1.6);E(-15,2,3.2,1.2,P.b,.3);L([3,-1,7,2],P.b,1.2);
  part('body',0,-3,()=>{E(0,-3,11,4.6,P.c);E(0,-3.4,10,4,P.a)});if(!P.sil)L([-9,-3.4,6,-3.4],P.b,.8);E(10,-3,3,2.6,P.a);shine(-3,-5.5,4,1.2,P);eye(11,-3.6,1.1,P)},
 caracol(P,ph){const s=Math.sin(ph*.5)*1;E(1,-3,14+s,3.2,P.b);E(11+s,-6,3,4,P.b);L([11+s,-9,13+s,-17],P.b,1.4);L([10+s,-9,10+s,-15],P.b,1.2);
  if(!P.sil){E(13+s,-17,1.4,1.4,'#222');E(10+s,-15,1.2,1.2,'#222')}headAt(12+s,-8,2);
  part('shell',-2,-3,()=>{E(-2,-11,9,9,P.a);if(!P.sil){ctx.beginPath();for(let a=0;a<12.5;a+=.2){const r=8*(1-a/13.5);ctx.lineTo(-2+Math.cos(a)*r,-11+Math.sin(a)*r)}ctx.strokeStyle=P.c;ctx.lineWidth=1.3;ctx.stroke()}shine(-5,-15,3,1.6,P)})},
 mariquita(P,ph){legs3([-5,0,5],-4,ph,P.b);fillPath(()=>ctx.ellipse(0,-2,10,8.5,0,Math.PI,0),P.a);
  if(!P.sil){[[-5,-6],[-1,-8],[4,-6],[-7,-3.5],[6,-3],[1,-4],[-3,-3],[3,-9],[-6,-8.5]].slice(0,V&&V.s&&V.s.spots!=null?V.s.spots:5).forEach(([x,y])=>E(x,y,1.7,1.6,P.d||P.b));L([1,-10.5,0,-2],P.b,.8)}
  E(10,-3,3.6,3.2,P.b);if(!P.sil){E(9,-4.6,.9,.7,P.c);E(11.2,-4.4,.8,.7,P.c)}L([12,-5,15,-8],P.b,.7);shine(-3,-7,3.6,1.6,P);eye(11.6,-2.6,1,P)},
 avispa(P,ph){const fl=Math.sin(ph*9)*.12;
  part('abd',-1,1,()=>{L([-13,2,-16,3],P.b,1.1);E(-7,1,7,4,P.a,.1);if(!P.sil){E(-9,1.2,1.3,3.8,P.b,.1);E(-5,1,1.3,3.9,P.b,.1)}},'x');
  E(2,0,4,3.4,P.b);E(7,-.5,3,3,P.a);wing(P,3,-2.6,13,2.5,Math.PI+.22+fl,1);wing(P,2,-2.2,10,2.1,Math.PI+.36+fl*.8);
  L([1,3,-1,8],P.b,.8);L([3,3,4,8],P.b,.8);L([8,-3,12,-7],P.b,.7);shine(-8,-1.5,3,1.2,P);eye(8,-1,1.3,P)},
 escorpion(P,ph,g){const sw=g.swipe||0;for(let i=0;i<4;i++){const x=-5+i*3.5,o=Math.sin(ph+i*1.7)*1.5;L([x,-4,x-1+o,-1,x+o-2,0],P.b,1)}
  E(0,-5,9,3.5,P.a);if(!P.sil)for(let i=-2;i<=2;i++)L([i*3,-8,i*3,-2],P.b,.6);
  part('claws',7,-5,()=>{L([7,-5,13,-7],P.a,2);E(15.5,-7.5,3.4,2.2,P.a,-.2);L([16,-9,19,-10],P.a,1.2)});
  const pts=[[-9,-6],[-13,-9],[-15,-14],[-13.5,-19],[-9.5,-22],[-5.5-sw*4,-20+sw*3]];part('tail',-8,-5,()=>{pts.forEach(([x,y],i)=>E(x,y,2.6-i*.15,2.3-i*.15,P.a));
  L([pts[5][0],pts[5][1],pts[5][0]+3,pts[5][1]+2],P.c,1.4)});eye(8,-6.5,1,P)},
 tijereta(P,ph){legs3([-3,2,7],-4,ph,P.b);part('pinc',-11,-5,()=>{L([-11,-5,-17,-8,-20,-5],P.b,1.4);L([-11,-4,-17,-2,-20,-5],P.b,1.4)});
  E(0,-5,11,3.2,P.a);if(!P.sil)for(let i=0;i<5;i++)L([-9+i*3,-7.5,-9+i*3,-2.5],P.b,.5);E(4,-6,4,2.6,P.c);E(11,-5,3,2.6,P.b);L([13,-7,18,-11],P.b,.7);L([12,-7,15,-12],P.b,.7);shine(-3,-6.5,4,1.1,P);eye(12,-5.6,1,P)},
 ciervo(P,ph){legs3([-8,-2,4],-6,ph,P.b);E(-3,-9,11,7,P.a);if(!P.sil)L([-4,-15.5,-3,-3],P.b,.8);E(7,-10,4,4.5,P.b);E(11,-10,3.5,3,P.b);
  part('mand',13,-10,()=>{L([13,-11,19,-16,24,-14],P.c,2.2);L([13,-9,19,-7,24,-10],P.c,2.2);L([18,-15,19,-12],P.c,1.2);L([18,-7.5,19,-10],P.c,1.2)});shine(-6,-12,4.5,2,P);eye(12,-11,1.3,P)},
 polilla(P,ph){const o=1+.25*Math.sin(ph*4);
  E(0,0,7,3.2,P.c);
  part('wings',5,-1,()=>{
   fillPath(()=>{ctx.moveTo(5,-1.5);ctx.quadraticCurveTo(-3,-7*o,-13,-2.5);ctx.lineTo(-12,.8);ctx.quadraticCurveTo(-3,.6,5,-.5);ctx.closePath()},P.a);
   if(!P.sil){fillPath(()=>{ctx.moveTo(3,-1.8);ctx.quadraticCurveTo(-4,-5.5*o,-11,-2.2);ctx.quadraticCurveTo(-4,-2.8,3,-1.2);ctx.closePath()},P.b);E(-4,-3.3*o,1.5,1.1,P.c);E(-8,-2.4*o,1.1,.9,P.c)}});
  E(7,-.5,2.6,2.6,P.b);
  part('ant',8,-2,()=>{ctx.strokeStyle=P.b;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(8,-2);ctx.quadraticCurveTo(10,-8,14,-9);ctx.stroke();if(!P.sil)for(let i=0;i<4;i++)L([9+i*1.2,-4-i*1.3,10+i*1.2,-6-i*1.3],P.b,.4)});eye(8,-1,1,P)},
 pulga(P,ph,g){const h=g.hop||0;L([2,-4,3,0],P.b,1);L([-1,-4,-1,0],P.b,1);
  const kx=h?-9:-6,ky=h?-6:-11,fx=h?-14:-2,fy=h?-2:0;part('legs',-2,-6,()=>{L([-2,-6,kx,ky],P.a,2.4);L([kx,ky,fx,fy],P.b,1.2)});
  E(-1,-7,6.5,5,P.a,-.35);if(!P.sil)for(let i=0;i<3;i++)L([-5+i*3,-11+i*.6,-4+i*3,-3.5],P.b,.5);E(5,-7,2.8,2.6,P.a);L([6,-8,9,-11],P.b,.6);shine(-3,-10,2.6,1.2,P);eye(6,-7.6,1,P)}
};
function withCtx(c,f){const o=ctx;ctx=c;try{f()}finally{ctx=o}}
const BBC={};
// mide el tamaño real del bicho (con su variante) dibujándolo fuera de pantalla en varias poses
function bboxOf(sp,v){const key=sp+'|'+(v?JSON.stringify([v.m,v.s,v.eye]):'');if(BBC[key])return BBC[key];
 const S2=3,W2=330,OY=W2*.62,c=document.createElement('canvas');c.width=c.height=W2;const x=c.getContext('2d');
 withCtx(x,()=>{const P=pal(sp,false,null,v);V=v||null;[0,1.6,3.2,4.7].forEach(ph=>{ctx.setTransform(S2,0,0,S2,W2/2,OY);(D[sp]||D.rino)(P,ph,{seed:1,roll:0,rolled:0,arms:ph>3?1:0,swipe:0,hop:0,carry:sp==='hormiga'})});V=null;ctx.setTransform(1,0,0,1,0,0)});
 let d;try{d=x.getImageData(0,0,W2,W2).data}catch(e){const[cx,cy,sp2]=BB[sp]||BB.rino;return BBC[key]={x0:cx-sp2/2,x1:cx+sp2/2,y0:cy-sp2/3,y1:cy+sp2/3}}
 let x0=W2,y0=W2,x1=0,y1=0;for(let yy=0;yy<W2;yy++)for(let xx=0;xx<W2;xx++)if(d[(yy*W2+xx)*4+3]>24){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(yy<y0)y0=yy;if(yy>y1)y1=yy}
 if(x1<x0){x0=0;x1=W2;y0=0;y1=W2}
 return BBC[key]={x0:(x0-W2/2)/S2,x1:(x1-W2/2)/S2,y0:(y0-OY)/S2,y1:(y1-OY)/S2}}
function fitIn(sp,v,w,h,m){const b=bboxOf(sp,v),k=Math.min(w*m/(b.x1-b.x0),h*m/(b.y1-b.y0));return{k,tx:w/2-(b.x0+b.x1)/2*k,ty:h/2-(b.y0+b.y1)/2*k}}
function drawStatic(c,sp,P,st,v){
 const r=c.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1),w=r.width||52,h=r.height||52;
 c.width=w*dpr;c.height=h*dpr;const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,w,h);
 const f=fitIn(sp,v,w,h,.86);
 withCtx(x,()=>{ctx.save();ctx.translate(f.tx,f.ty);ctx.scale(f.k,f.k);V=v||null;(D[sp]||D.rino)(P,.8,st||{seed:1});V=null;ctx.restore()});
}
const TC={};
function thumb(sp,gold,sil){const key=sp+'|'+(gold?1:0)+'|'+(sil||'');if(TC[key])return TC[key];const c=document.createElement('canvas'),s=64;c.width=c.height=s*2;const x=c.getContext('2d');x.setTransform(2,0,0,2,0,0);
 const f=fitIn(sp,null,s,s,.86);withCtx(x,()=>{ctx.save();ctx.translate(f.tx,f.ty);ctx.scale(f.k,f.k);(D[sp]||D.rino)(pal(sp,gold,sil),.8,{seed:1});ctx.restore()});return TC[key]=c}
function paintThumbs(root){root.querySelectorAll('canvas[data-sp]').forEach(c=>{const sp=SP[c.dataset.sp]?c.dataset.sp:'rino',r=c.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1),w=Math.round((r.width||52)*dpr);if(c.width!==w){c.width=w;c.height=Math.round((r.height||52)*dpr)}const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.drawImage(thumb(sp,c.dataset.gold==='1',c.dataset.sil||null),0,0,c.width,c.height)})}
