/* ---------- captura ---------- */
function attempt(e,v,d){
 const r=judge(e.m,e.g,v),t=d===todayK()?Date.now():(()=>{const x=kDate(d);x.setHours(12);return x.getTime()})();
 const prev=prevDay(e.id,d),before=S.atts.filter(a=>a.ex===e.id),bestB=bestOf(before),rec=bestB&&score(e.m,v)>score(bestB.m,bestB.val);
 const cmp=prev?{d:diff(e.m,v,prev.val),k:dstr(prev.t)}:null;
 const pd=pendingFor(e),att={kind:'att',id:'a'+uid(),ex:e.id,exn:e.n,m:e.m,sp:e.sp,val:v,g:e.g,ok:r.ok,t},vr=pd.v;
 S.atts.unshift(att);S.atts.sort((a,b)=>b.t-a.t);put(att.id,att);
 let bug=null;
 if(r.ok){const used=new Set(S.bugs.map(b=>b.name)),free=NAMES.filter(n=>!used.has(n));
  bug={kind:'bug',id:'b'+uid(),sp:e.sp,ex:e.id,exn:e.n,m:e.m,val:v,name:pd.name,gold:r.gold,v:vr,size:Math.round(Math.max(.85,Math.min(1.3,.88+(r.ratio-1)*1.4+Math.random()*.12))*100)/100,t};
  delete S.cfg.pend[e.id];saveCfg();
  }
 setFood(foodN()+1);
 closeSh();render();capture(e,r,bug,d,cmp,rec,vr);
}
let capRAF=0;
function jarBody(jw,jh,gold){
 // tarro en coordenadas locales: centro (0,0), boca abierta arriba (y=-jh/2), fondo cerrado abajo (y=+jh/2)
 const t=-jh/2,bt=jh/2,nw=jw*.38,r=16;
 const g=ctx.createLinearGradient(-jw/2,0,jw/2,0);g.addColorStop(0,'rgba(225,246,255,.55)');g.addColorStop(.45,'rgba(205,236,255,.16)');g.addColorStop(1,'rgba(185,222,246,.42)');
 ctx.beginPath();ctx.moveTo(-nw,t);ctx.lineTo(-nw,t+jh*.07);ctx.quadraticCurveTo(-jw/2,t+jh*.1,-jw/2,t+jh*.24);ctx.lineTo(-jw/2,bt-r);ctx.quadraticCurveTo(-jw/2,bt,-jw/2+r,bt);ctx.lineTo(jw/2-r,bt);ctx.quadraticCurveTo(jw/2,bt,jw/2,bt-r);ctx.lineTo(jw/2,t+jh*.24);ctx.quadraticCurveTo(jw/2,t+jh*.1,nw,t+jh*.07);ctx.lineTo(nw,t);
 ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='rgba(255,255,255,.95)';ctx.lineWidth=3;ctx.lineJoin='round';ctx.stroke();
 // borde de la boca (rosca) y fondo grueso de cristal
 ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=2;for(let i=0;i<2;i++){ctx.beginPath();ctx.moveTo(-nw,t+4+i*5);ctx.lineTo(nw,t+2+i*5);ctx.stroke()}
 ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.roundRect(-jw/2+5,bt-9,jw-10,6,3);ctx.fill();
 // reflejos
 ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.roundRect(-jw*.36,t+jh*.3,jw*.07,jh*.48,6);ctx.fill();E(-jw*.25,t+jh*.86,jw*.03,jh*.03,'rgba(255,255,255,.6)');
}
function lidDraw(jw,gold){ctx.fillStyle=gold?'#e3a91c':'#d3542e';ctx.beginPath();ctx.roundRect(-jw*.44,-8,jw*.88,15,6);ctx.fill();
 ctx.strokeStyle='rgba(0,0,0,.18)';ctx.lineWidth=1.5;for(let i=-4;i<=4;i++){ctx.beginPath();ctx.moveTo(i*jw*.09,-6);ctx.lineTo(i*jw*.09,5);ctx.stroke()}
 for(let i=-1;i<=1;i++)E(i*jw*.14,-9,2,1.2,'rgba(0,0,0,.35)')}
function capture(e,r,bug,d,cmp,rec,vr){
 const ov=$('#cap'),c=$('#capcv');ov.hidden=false;$('#capT').textContent='';$('#capP').textContent='';$('#capTip').hidden=true;$('#capB').innerHTML='';$('#capC').innerHTML='';
 const rc=c.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1),w=rc.width,h=rc.height;c.width=w*dpr;c.height=h*dpr;
 const x=c.getContext('2d'),sp=e.sp,P=pal(sp,bug&&bug.gold,null,vr),bb=bboxOf(sp,vr),k=Math.min(w*.34/(bb.x1-bb.x0),h*.34/(bb.y1-bb.y0)),hab=SP[sp].hab,gy=h*.88,jw=w*.42,jh=h*.58,gold=bug&&bug.gold;
 const st={roll:0,rolled:0,arms:0,swipe:0,hop:0,carry:false,seed:1},t0=performance.now();let shown=false,landed=false,clicked=false;const fx=[];
 const cl=t=>Math.max(0,Math.min(1,t)),eio=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,ok=r.ok,TEND=ok?3.05:2.1;
 // dibuja el bicho con los pies en (px,py), siempre derecho
 const bugAt=(px,py,dir)=>{const dd=hab==='t'?1:dir;ctx.save();ctx.translate(px-(bb.x0+bb.x1)/2*k*dd,py-bb.y1*k);ctx.scale(k*dd,k);if(gold&&T>1.2){ctx.shadowColor='rgba(255,215,80,.95)';ctx.shadowBlur=16}V=vr;D[sp](P,T*7,st);V=null;ctx.restore()};
 let T=0;cancelAnimationFrame(capRAF);
 const frame=now=>{T=(now-t0)/1000;
  withCtx(x,()=>{ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
   const bg=ctx.createLinearGradient(0,0,0,h);bg.addColorStop(0,gold&&T>2.8?'#fff3c4':'#e9f3dc');bg.addColorStop(1,'#cfe2b8');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
   ctx.fillStyle='#b99b72';ctx.fillRect(0,gy,w,h-gy);for(let i=0;i<7;i++)E(w*(i+.5)/7,gy+4,8,2.5,'rgba(90,60,30,.15)');
   if(ok&&T>2.85){ctx.save();ctx.translate(w/2,gy-jh/2);ctx.rotate(T*.6);ctx.globalAlpha=gold?.35:.18;for(let i=0;i<12;i++){ctx.rotate(Math.PI/6);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(w,-w*.12);ctx.lineTo(w,w*.12);ctx.closePath();ctx.fillStyle=gold?'#ffd23f':'#fff';ctx.fill()}ctx.restore();ctx.globalAlpha=1}
   // 1) el tarro baja boca abajo  2) rebota  3) se levanta un poco y entra la tapa  4) se le da la vuelta
   const tf=cl((T-.55)/.4),fall=-(1-tf*tf)*(h+jh);
   if(tf>=1&&!landed){landed=true;for(let i=0;i<10;i++)fx.push({k:'d',x:w/2+(i<5?-1:1)*(jw/2+rand(-4,8)),y:gy-4,vx:(i<5?-1:1)*rand(20,60),vy:-rand(10,40),l:.8})}
   const tl=T-.95,sq=tl>0&&tl<.6?1-.12*Math.exp(-tl*8)*Math.cos(tl*26):1;
   const lift=ok?(T>1.7&&T<2.05?cl((T-1.7)/.15)*7:0)+(T>=2.05?7:0):0;
   const lidIn=ok?eio(cl((T-1.75)/.3)):0;
   const fp=ok?eio(cl((T-2.1)/.65)):0,ang=Math.PI*(1-fp),arc=Math.sin(Math.PI*fp)*h*.12;
   let cx=w/2,cy=gy-jh/2-lift-arc+fall,wob=0;
   if(tl>.1&&T<1.75)wob=Math.sin(tl*14)*(ok?.05:.03)*Math.exp(-(tl-.1)*2);
   if(fp>=1){cy=gy-jh/2;wob=T<3.2?Math.sin((T-2.75)*20)*.03*Math.exp(-(T-2.75)*4):0}
   // sombra
   ctx.globalAlpha=.22*tf;E(w/2,gy+2,jw*.55*(.4+.6*tf),6,'#000');ctx.globalAlpha=1;
   // posición del bicho
   let dir=Math.cos(T*4.5)>0?1:-1,px=w/2,py=gy,show=true;
   if(T<.9){px=w/2+Math.sin(T*4.5)*w*.07}
   if(!ok){st.hop=0;if(T>.7&&T<1.3){const q=(T-.7)/.6;px=w/2+q*w*.62;py=gy-Math.sin(Math.PI*q)*h*.35;dir=1;st.hop=1}else if(T>=1.3&&T<1.6)show=false;else if(T>=1.6){const q=cl((T-1.6)/.35),q2=cl((T-2.5)/.5);px=w+30-q*58*(1-q2)+q2*80;dir=-1;st.hop=q2>0?1:0;py=gy-(q2>0?Math.sin(Math.PI*q2)*h*.2:0);if(T>1.9&&T<2.5){ctx.fillStyle='#d3542e';ctx.font='900 26px Nunito,sans-serif';ctx.fillText('!',px-34,gy-48)}}}
   if(ok&&tf>=1){dir=Math.sin(T*3)>0?1:-1;
    // dentro: sobre el suelo, luego sobre la tapa, luego cae al fondo al girar
    const yl=-jh/2+fp*(jh-16),A=ang+wob;px=cx-yl*Math.sin(A);py=cy+yl*Math.cos(A);
    if(T<1.7)py=gy-Math.abs(Math.sin((T-.95)*10))*h*.05*Math.max(0,1.7-T)}
   if(show)bugAt(px,py,dir);
   // tarro
   ctx.save();ctx.translate(cx,cy+jh/2);ctx.scale(2-sq,sq);ctx.translate(0,-jh/2);ctx.rotate(ang+wob);
   if(ok&&lidIn>0){ctx.save();ctx.translate((1-lidIn)*w*.9,-jh/2-8);lidDraw(jw,gold);ctx.restore()}
   jarBody(jw,jh,gold);
   if(ok&&T>2.95){const a=cl((T-2.95)/.3);ctx.globalAlpha=a;ctx.fillStyle='#fffaf0';ctx.strokeStyle='#e3d6b8';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(-jw*.3,-jh*.3,jw*.6,jh*.17,6);ctx.fill();ctx.stroke();
    ctx.fillStyle='#3a2a10';ctx.font=`800 ${Math.max(12,jh*.1)}px 'Baloo 2',Nunito,sans-serif`;ctx.textAlign='center';ctx.fillText(bug.name,0,-jh*.185);ctx.textAlign='left';ctx.globalAlpha=1}
   ctx.restore();
   if(ok&&T>2.8&&!clicked){clicked=true;for(let i=0;i<14;i++){const a=i/14*6.28;fx.push({k:'s',x:w/2,y:gy-jh-8,vx:Math.cos(a)*rand(60,120),vy:Math.sin(a)*rand(60,120)-30,l:1})}}
   if(ok&&T>2.95&&Math.random()<.25)fx.push({k:'s',x:w/2+rand(-jw*.6,jw*.6),y:gy-rand(10,jh),vx:0,vy:-15,l:1});
   for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.l-=.016;if(f.l<=0){fx.splice(i,1);continue}f.x+=f.vx*.016;f.y+=f.vy*.016;f.vy+=f.k==='d'?60*.016:20*.016;ctx.globalAlpha=Math.min(1,f.l*1.5);
    if(f.k==='d')E(f.x,f.y,6*(1.2-f.l),4*(1.2-f.l),'rgba(150,120,90,.5)');else star(f.x,f.y,5,gold?'#ffd23f':'#fff8c8');ctx.globalAlpha=1}
  });
  if(!shown&&T>TEND){shown=true;showCapText(e,r,bug,d,cmp,rec)}
  capRAF=requestAnimationFrame(frame)};
 capRAF=requestAnimationFrame(frame);
}
function showCapText(e,r,bug,d,cmp,rec){
 const B=$('#capB');$('#capP').className='';
 $('#capC').innerHTML=(rec?'<span class="pill gold">¡Nuevo récord personal!</span> ':'')+(cmp?`${arrow(cmp.d)} <span class="small">respecto al ${esc(cmp.k)}</span>`:'');
 $('#capTip').hidden=!r.ok;
 if(r.ok){$('#capT').textContent=bug.gold?'¡Dorado capturado!':'¡Capturado!';bug.tipNow=bug.tipNow||tipOf(e.sp);$('#capTip').innerHTML='<b>¿Sabías que…?</b> '+esc(bug.tipNow);$('#capTip').hidden=true;
  const v=tradeVal(bug),tr=trait(bug),rr=rarity(e.sp,bug.v),cmpHTML=$('#capC').innerHTML;
  $('#capC').innerHTML=`<span class="pill ${rr==='Rara'?'gold':rr==='Poco común'?'ok':'pe'}">${rr}</span>`;
  $('#capP').className='capl';$('#capP').innerHTML=`${esc(SP[e.sp].n)}${bug.gold?'':' · '+esc(morphOf(e.sp,bug.v).n.toLowerCase())} · ${esc(tr.n)}`;
  const own=owned(),ct=myT(),free=own.filter(k=>freeIn(k)>0);let dest=bug.ter&&freeIn(bug.ter)>0?bug.ter:free.includes(ct)?ct:free[0];
  B.innerHTML=`<label class="nm">Nombre<input id="capName" maxlength="20" value="${esc(bug.name)}"></label>
  ${own.length>1?`<div class="dest"><span>Guardar en</span><div class="dch">${own.map(k=>`<button data-d="${k}" aria-pressed="${k===dest}" ${freeIn(k)>0?'':'disabled'}>${esc(TER[k].n)} ${inTer(k).length}/${capOf(k)}</button>`).join('')}</div></div>`:''}
  ${dest?'':`<p class="small" style="margin:0">${own.length>1?'Tus terrarios están llenos':'El terrario está lleno'}: para quedártelo, suelta a uno de los tuyos.</p>`}
  <div class="row"><button class="cta" id="keepB" style="font-size:16px">${dest?'Quedármelo':'Hacer hueco'}</button><button class="sec" id="foodB" style="margin:0">Cambiar por ${v} de comida</button></div>`;
  B.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{dest=b.dataset.d;B.querySelectorAll('[data-d]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  const nameNow=()=>{const nn=($('#capName')||{}).value;if(nn&&nn.trim())bug.name=nn.trim().replace(/\s+/g,' ').slice(0,20)};
  const goalStep=kept=>{S.cfg.seen=[...new Set((S.cfg.seen||[]).concat(e.sp))];nameNow();
  if(kept){bug.ter=bug.ter||dest||'tarro';bug.sat=100;bug.fedT=Date.now();S.bugs.push(bug);put(bug.id,(({tipNow,...c})=>c)(bug));$('#capP').innerHTML=`${esc(bug.name)} se va a ${esc(TER[bug.ter].n)}.`;if(VISIT)endVisit();if(bug.ter!==curT())setTer(bug.ter)}
  else{setFood(foodN()+v);$('#capP').innerHTML=`Has cambiado a ${esc(bug.name)} por ${v} de comida.`;bug=null;saveCfg()}
  $('#capP').innerHTML+=' <span class="small">+1 de comida por entrenar.</span>';$('#capC').innerHTML=cmpHTML;$('#capTip').hidden=false;
  renderStats();
  const st=steps(e.m,e.g);
  B.innerHTML=`<p style="margin:0;font-weight:800">¿Subimos la meta para la próxima?</p><div class="row">${st.map((s,i)=>`<button class="sec" data-i="${i}" style="margin:0">${esc(s.l)}</button>`).join('')}${st.length<2?'<span></span>':''}</div><button class="cta" id="capOk">Mantener meta y seguir</button>`;
  B.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{S.cfg.goals[e.id]=st[+b.dataset.i].g;saveCfg();finishCap(bug,d)});
  $('#capOk').onclick=()=>finishCap(bug,d);};
  const swap=()=>{nameNow();
   const l=owned().flatMap(k=>inTer(k));B.innerHTML=`<p style="margin:0;font-weight:800">¿A quién sueltas para hacer hueco a ${esc(bug.name)}?</p><div class="swl">${l.map(b=>`<button class="sec mv" data-sw="${esc(b.id)}"><b>${esc(b.name)}</b> · ${esc(SP[b.sp].n)} · ${esc(TER[terOf(b)].n)} · ${isDead(b)?'muerto':'+'+tradeVal(b)+' comida'}</button>`).join('')}</div><button class="sec" id="swBack">Volver</button>`;
   $('#swBack').onclick=()=>{$('#capC').innerHTML=cmpHTML;showCapText(e,r,bug,d,cmp,rec)};
   B.querySelectorAll('[data-sw]').forEach(x=>x.onclick=()=>{if(!x.dataset.armed){B.querySelectorAll('[data-armed]').forEach(y=>y.dataset.armed='');x.dataset.armed='1';x.firstChild.textContent='¿Seguro? Suelta a '+x.querySelector('b').textContent;return}
    const o=S.bugs.find(b=>b.id===x.dataset.sw);if(!o)return;const val=isDead(o)?0:tradeVal(o);dropBug(o);if(val)setFood(foodN()+val);bug.ter=terOf(o);toast(`${o.name} liberado${val?` (+${val} de comida)`:''}`);syncAgents();goalStep(true)})};
  $('#keepB').onclick=()=>dest?goalStep(true):swap();$('#foodB').onclick=()=>goalStep(false);
 }else{$('#capT').textContent='¡Se escapó!';
  $('#capP').textContent=`Te faltó ${r.miss}. Está cerca: la próxima vez es tuyo. Ganas 1 de comida por entrenar.`;
  B.innerHTML=`<button class="cta" id="capOk">Seguir</button><button class="sec" id="capLow">Ajustar la meta</button>`;
  $('#capOk').onclick=()=>finishCap(null,d);$('#capLow').onclick=()=>{finishCap(null,d);openEx(e.id);$('#ge').hidden=false};
 }
}
function finishCap(bug,d){
 cancelAnimationFrame(capRAF);$('#cap').hidden=true;
 syncAgents(bug&&bug.id);render();
 const done=bug&&S.cfg.routines.some(r=>(rView===r.id||(r.days||[]).includes(wd(d)))&&r.ex.includes(bug.ex)&&(([a,n])=>n&&a>=n)(rProg(r,d)));
 if(bug){const g=agents.find(a=>a.id===bug.id);if(g){sel=g;g.tip=bug.tipNow;showCard(g)}if(done)setTimeout(party,900);if(!rView||done)$('#tw').scrollIntoView({behavior:'smooth',block:'start'})}
}
