/* ---- postal ---- */
function starBug(l){return l.slice().sort((a,b)=>(b.gold-a.gold)||((rarity(b.sp,b.v)==='Rara')-(rarity(a.sp,a.v)==='Rara'))||((b.size||1)-(a.size||1)))[0]}
function makePostal(){const c=document.createElement('canvas'),Wp=1280,Hp=800;c.width=Wp;c.height=Hp;const x=c.getContext('2d');
 withCtx(x,()=>{ctx.fillStyle='#f7f1e3';ctx.fillRect(0,0,Wp,Hp);rrect(20,20,Wp-40,Hp-40,30);ctx.setLineDash([12,10]);ctx.strokeStyle='#d9ccb0';ctx.lineWidth=4;ctx.stroke();ctx.setLineDash([]);
  const ar=cv.width/cv.height,bw=ar>=1?620:620*ar,bh=bw/ar,bx=56,by=(Hp-bh)/2;ctx.save();rrect(bx,by,bw,bh,32);ctx.clip();ctx.drawImage(cv,bx,by,bw,bh);ctx.restore();rrect(bx,by,bw,bh,32);ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=8;ctx.stroke();
  const x0=bx+bw+48,T=(s,y,sz,col,w,xx)=>{ctx.font=`${w||700} ${sz}px 'Baloo 2',Nunito,sans-serif`;ctx.fillStyle=col;ctx.fillText(s,xx||x0,y);return ctx.measureText(s).width};
  const ct=curT(),l=inTer(ct).filter(b=>!isDead(b)),sk=streak();
  T('Bichigym',118,68,'#2f6b46',800);T('Postal del terrario',160,30,'#8a7a5a',600);T(TER[ct].n,236,46,'#22342a',800);
  [[l.length,l.length===1?'bicho':'bichos'],[seenSet().size,'especies vistas'],[l.filter(b=>b.gold).length,'dorados'],[sk,sk===1?'día de racha':'días de racha']].forEach(([n,t2],i)=>{const y=318+i*78,w=T(String(n),y,64,'#2f6b46',800);T(t2,y,36,'#4a5a50',700,x0+w+16)});
  T(new Date().toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'}),648,30,'#8a7a5a',600);
  const sb=starBug(l);if(sb){const sx=Wp-200,sy=Hp-210,f=fitIn(sb.sp,sb.v,110,110,.9);rrect(sx,sy,130,150,12);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#d9ccb0';ctx.lineWidth=3;ctx.stroke();
   ctx.save();ctx.translate(sx+10+f.tx,sy+10+f.ty);ctx.scale(f.k,f.k);V=sb.v||null;D[sb.sp](pal(sb.sp,sb.gold,null,sb.v),.8,{seed:1});V=null;ctx.restore();
   T('Estrella: '+sb.name,710,30,'#4a5a50',700)}});
 return c}
async function openShare(){const c=makePostal(),url=c.toDataURL('image/png');let dl=null;try{dl=await claude.use('downloads')}catch(e){}
 const vis=S.cfg.vis||{};
 shIn.innerHTML=`<div class="st"><div><h3>Compartir</h3><p>Una postal de ${esc(TER[curT()].n.toLowerCase())} tal como está ahora.</p></div><button class="x" aria-label="Cerrar">×</button></div>
 <img class="postal" src="${url}" alt="Postal del terrario">
 ${dl?'<button class="cta" id="psave">Guardar o compartir la postal</button><p class="small">En el móvil se abre el menú para mandarla o guardarla.</p>':'<p class="small">Mantén pulsada la imagen para guardarla o compartirla.</p>'}
 <h4 class="sh4">Visitas</h4>
 ${DB?`<label class="chk"><input type="checkbox" id="visOn" ${vis.on?'checked':''}> Dejar que otros vean el terrario que tengo abierto</label>
 <label class="nm">Nombre que verán<input id="visNick" maxlength="24" value="${esc(vis.nick||'')}" placeholder="Por ejemplo: Laura"></label>
 <p class="small">Solo se comparten los bichos de este terrario (nombre, especie y aspecto) y sus decoraciones. Tus entrenamientos y datos de salud no. Para que alguien te visite, pásale el enlace de Bichigym: cuando entre con su cuenta de Google, te verá en «Visitar terrarios».</p>
 <button class="sec" id="visGo">Visitar terrarios de otros</button>`:'<p class="small">Para las visitas tienes que entrar con tu cuenta de Google (botón de arriba a la derecha).</p>'}`;
 sh.hidden=false;
 const ps=$('#psave');if(ps)ps.onclick=()=>c.toBlob(async b=>{try{await dl.save({filename:'bichigym-'+curT()+'.png',data:b});}catch(err){const code=err&&err.code;if(code==='declined')return;toast(code==='host_unavailable'?'Esta app no puede guardar archivos: mantén pulsada la imagen':'No se pudo guardar; mantén pulsada la imagen')}},'image/png');
 const vo=$('#visOn');if(vo){const upd=()=>{S.cfg.vis={on:vo.checked,nick:$('#visNick').value.trim().slice(0,24)};saveCfg();if(vo.checked){lastVis='';pubVisit()}else unpubVisit()};vo.onchange=upd;$('#visNick').onchange=upd;$('#visGo').onclick=openVisits}}
$('#shareB').onclick=()=>openShare();
/* ---- visitas ---- */
let lastVis='',visT=0;
function visData(){const ct=curT();return{kind:'vis',nick:(S.cfg.vis&&S.cfg.vis.nick)||'',ter:ct,bugs:inTer(ct).filter(b=>!isDead(b)).slice(0,25).map(b=>({id:b.id,sp:b.sp,v:b.v||null,gold:!!b.gold,size:b.size||1,name:b.name})),decos:placedIn(ct).map(d=>({k:d.k,x:d.x,y:d.y})),t:Date.now()}}
function pubVisit(){if(!DB||!DB.uid||!(S.cfg.vis&&S.cfg.vis.on))return;const d=visData(),sig=JSON.stringify({...d,t:0});if(sig===lastVis)return;lastVis=sig;try{const p=DB.db.doc('visitas/'+DB.uid).set(d);if(p&&p.catch)p.catch(()=>{lastVis=''})}catch(e){}}
function unpubVisit(){lastVis='';if(!DB||!DB.uid)return;try{const p=DB.db.doc('visitas/'+DB.uid).delete();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
const schedVis=()=>{clearTimeout(visT);visT=setTimeout(pubVisit,2500)};
const _render=render;render=function(){_render();if(!VISIT)renderTBar();schedVis()};
async function openVisits(){shIn.innerHTML=`<div class="st"><div><h3>Visitar terrarios</h3><p>Terrarios que otras personas comparten.</p></div><button class="x" aria-label="Cerrar">×</button></div><div id="vlist"><p class="small">Cargando…</p></div>`;sh.hidden=false;
 let docs=[];try{const s=await DB.db.collection('visitas').get();docs=(s.docs||[]).map(d=>({id:d.id,v:d.data&&d.data()})).filter(d=>d.v&&d.id!==DB.uid&&Array.isArray(d.v.bugs))}catch(e){$('#vlist').innerHTML='<p class="small">No se pudieron cargar las visitas.</p>';return}
 const L=$('#vlist');if(!L)return;L.innerHTML='';if(!docs.length){L.innerHTML='<p class="small">Todavía no hay terrarios compartidos por otras personas.</p>';return}
 docs.sort((a,b)=>(b.v.t||0)-(a.v.t||0)).forEach(d=>{const b=document.createElement('button');b.className='sec mv';const nm=document.createElement('b');nm.textContent=String(d.v.nick||'Alguien').slice(0,24);b.appendChild(nm);b.appendChild(document.createTextNode(` · ${TER[d.v.ter]?TER[d.v.ter].n:'Terrario'} · ${plural(Math.min(25,d.v.bugs.filter(x=>x&&SP[x.sp]).length),'bicho','bichos')}`));b.onclick=()=>{closeSh();startVisit(d.v)};L.appendChild(b)})}
function startVisit(v){const num=(x,a,b,d)=>{x=+x;return isFinite(x)?Math.max(a,Math.min(b,x)):d};
 const bugs=(v.bugs||[]).slice(0,25).filter(b=>b&&SP[b.sp]).map((b,i)=>({id:'v'+i,sp:b.sp,v:b.v&&typeof b.v==='object'?{m:num(b.v.m,0,9,0)|0,s:b.v.s&&typeof b.v.s==='object'?Object.fromEntries(Object.entries(b.v.s).slice(0,4).map(([k,x])=>[String(k).slice(0,12),num(x,0,12,1)])):{},p:TRAITS[b.v.p]?b.v.p:undefined}:null,gold:!!b.gold,size:num(b.size,.8,1.35,1),name:String(b.name||SP[b.sp].n).slice(0,20),wild:true,visit:true}));
 bugs.forEach(b=>{if(b.v&&MORPH[b.sp]&&!MORPH[b.sp][b.v.m])b.v.m=0});
 exitEdit(true);VISIT={nick:String(v.nick||'').slice(0,24),ter:TER[v.ter]?v.ter:'tarro',bugs,decos:(v.decos||[]).slice(0,SLOTS).filter(d=>d&&DECO[d.k]).map(d=>({k:d.k,x:num(d.x,-1,1,.5),y:num(d.y,-1,1,.5),stock:0}))};
 sel=null;$('#card').hidden=true;foods=[];agents=[];buildScene();syncAgents();renderTBar();renderFood();$('#tw').scrollIntoView({block:'start'})}
function endVisit(){VISIT=null;sel=null;$('#card').hidden=true;agents=[];buildScene();syncAgents();renderTBar();renderFood()}
$('#visX').onclick=endVisit;
setInterval(()=>{if(!document.hidden)renderFood()},30000);
