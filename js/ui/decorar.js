/* ---- decorar ---- */
function enterEdit(){if(VISIT)return;EDIT={sel:null,drag:null};sel=null;$('#card').hidden=true;cv.style.touchAction='none';$('#edBar').hidden=false;$('#tAct').hidden=true;$('#hint').hidden=true;renderEd()}
function exitEdit(quiet){if(!EDIT)return;EDIT=null;cv.style.touchAction='';$('#edBar').hidden=true;$('#tAct').hidden=!!VISIT;$('#hint').hidden=false;DL=null}
function renderEd(){if(!EDIT)return;const ct=curT(),pl=placedIn(ct),av=DK.filter(k=>freeDeco(k)>0);
 $('#edBar').innerHTML=`<p class="edt"><b>Decorando ${esc(TER[ct].n)}</b> · ${pl.length}/${SLOTS} huecos · arrastra para mover</p>
 <div class="edl">${av.length?av.map(k=>`<button class="edi" data-pl="${k}" ${pl.length>=SLOTS?'disabled':''}><canvas class="dth" data-k="${k}"></canvas><span>${esc(DECO[k].n)}${freeDeco(k)>1?' ×'+freeDeco(k):''}</span></button>`).join(''):`<p class="small" style="margin:6px 0">No te quedan decoraciones sin poner. <button class="lnk" id="edShop">Ir a la tienda</button></p>`}</div>
 <div class="edb"><span class="small" style="flex:1;margin:0;align-self:center">Toca una decoración para elegirla y arrástrala, o toca donde la quieras. Su X la quita.</span><button class="go" id="edOk">Listo</button></div>`;
 requestAnimationFrame(()=>$('#edBar').querySelectorAll('.dth').forEach(c=>decoThumb(c,c.dataset.k)));
 $('#edBar').querySelectorAll('[data-pl]').forEach(b=>b.onclick=()=>placeDeco(b.dataset.pl));
 const es=$('#edShop');if(es)es.onclick=()=>openShop('deco');
 $('#edOk').onclick=()=>exitEdit();
}
function removeDeco(ref){const ct=curT();S.cfg.place[ct]=placedIn(ct).filter(d=>d!==ref);if(EDIT&&EDIT.sel===ref)EDIT.sel=null;saveCfg();invalidate();agents.forEach(g=>{if(g.task){g.task=null;g.hide=false;g.yOff=0;g.xOff=0;g.rot=0;g.tm=0;g.st='idle'}});toast(`${DECO[ref.k].n} vuelve a tu inventario`);renderEd()}
function placeDeco(k){const ct=curT();S.cfg.place=S.cfg.place||{};const l=S.cfg.place[ct]=placedIn(ct).slice();if(l.length>=SLOTS)return toast(`Caben ${SLOTS} decoraciones por terrario`);if(freeDeco(k)<1)return;
 const d=DECO[k].water?{k,x:rand(-.35,.35),y:rand(-.2,.2)}:{k,x:rand(.2,.8),y:rand(.3,.75)};if(k==='comedero')d.stock=0;l.push(d);EDIT.sel=d;saveCfg();invalidate();renderEd()}
function toFrac(d,px,py){const g=G();if(DECO[d.k].water){const p=g.pond;d.x=Math.max(-.7,Math.min(.7,(px-p.cx)/p.rx));d.y=Math.max(-.5,Math.min(.5,(py-p.cy)/p.ry))}else{d.x=Math.max(.04,Math.min(.96,px/W));d.y=Math.max(.04,Math.min(.97,(py-g.st)/(H-g.st)))}}
function edDown(e,x,y){const xh=decoList().slice().reverse().find(d=>{if(d.ref!==EDIT.sel)return false;const [cx,cy]=decoX(d);return Math.hypot(cx-x,cy-y)<20});if(xh)return removeDeco(xh.ref);
 let h=hitDeco(x,y,null,14);if(!h){let bd=46;decoList().forEach(d=>{const b=DECO[d.k].box,cx=d.px+(b[0]+b[2]/2)*d.u,cy=d.py+(b[1]+b[3]/2)*d.u,dd=Math.hypot(cx-x,cy-y);if(dd<bd){bd=dd;h=d}})}
 if(h){EDIT.sel=h.ref;EDIT.drag={d:h.ref,dx:h.px-x,dy:h.py-y,pos:{x:h.px,y:h.py},bad:null,moved:false,id:e.pointerId}}
 else if(EDIT.sel){const d=EDIT.sel,p={x,y:y+(DECO[d.k].water?0:8)},bad=badPos(d.k,p);if(bad){toast(bad);return renderEd()}EDIT.drag={d,dx:0,dy:p.y-y,pos:p,bad:null,moved:true,id:e.pointerId};DL=null}
 if(EDIT.drag){try{cv.setPointerCapture(e.pointerId)}catch(err){}e.preventDefault()}
 renderEd()}
const edMove=e=>{if(!EDIT||!EDIT.drag||e.pointerId!==EDIT.drag.id)return;const r=cv.getBoundingClientRect(),dr=EDIT.drag;dr.pos={x:e.clientX-r.left+dr.dx,y:e.clientY-r.top+dr.dy};dr.bad=badPos(dr.d.k,dr.pos);dr.moved=true;DL=null;e.preventDefault()};
window.addEventListener('pointermove',edMove,{passive:false});
const edUp=e=>{if(!EDIT||!EDIT.drag||(e&&e.pointerId!==EDIT.drag.id))return;const dr=EDIT.drag;EDIT.drag=null;
 if(dr.moved){if(dr.bad)toast(dr.bad+': vuelve a su sitio');else{toFrac(dr.d,dr.pos.x,dr.pos.y);saveCfg();agents.forEach(g=>{if(g.task){g.task=null;g.hide=false;g.yOff=0;g.xOff=0;g.rot=0;g.st='idle';g.tm=.5}})}}
 invalidate();renderEd()};
window.addEventListener('pointerup',edUp);window.addEventListener('pointercancel',edUp);
$('#decoB').onclick=()=>EDIT?exitEdit():enterEdit();
/* ---- mover un bicho ---- */
function moveBug(b,to){if(freeIn(to)<1)return toast('No hay hueco');const s=satOf(b);b.sat=Math.round(s);b.fedT=Date.now();b.ter=to;const {tipNow,...c}=b;put(b.id,{...c,kind:'bug'});sel=null;$('#card').hidden=true;syncAgents();renderTBar();renderFood();toast(`${b.name} se muda a ${TER[to].n}`)}
function openMove(b){const ds=owned().filter(k=>k!==terOf(b));
 shIn.innerHTML=`<div class="st"><div><h3>Mover a ${esc(b.name)}</h3><p>Elige su nuevo terrario. Mudarse es gratis.</p></div><button class="x" aria-label="Cerrar">×</button></div>
 ${ds.map(k=>{const f=freeIn(k);return `<button class="sec mv" data-to="${k}" ${f<1?'disabled':''}><b>${esc(TER[k].n)}</b> · ${inTer(k).length}/${capOf(k)}${FAV[b.sp]===k?' · su favorito':''}${f<1?' · lleno':''}</button>`}).join('')}`;
 sh.hidden=false;shIn.querySelectorAll('[data-to]').forEach(x=>x.onclick=()=>{closeSh();moveBug(b,x.dataset.to)})}
$('#moveB').onclick=()=>{if(!sel||sel.b.wild)return;const b=sel.b;openMove(b)};
