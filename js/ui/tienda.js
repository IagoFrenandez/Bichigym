/* ---------- barra de terrarios, tienda, decorar, mover, compartir y visitas ---------- */
let EDIT=null;
function setTer(id){if(!TER[id]||VISIT)return;S.cfg.ter=S.cfg.ter||{own:['tarro'],cur:'tarro'};S.cfg.ter.cur=id;saveCfg();exitEdit(true);sel=null;$('#card').hidden=true;foods=[];agents=[];buildScene();syncAgents();renderFood();renderTBar()}
function renderTBar(){const ct=curT(),own=owned(),n=VISIT?VISIT.bugs.length:inTer(ct).length,cap=capOf(ct);
 $('#tName').textContent=VISIT?`${VISIT.nick||'Alguien'} · ${TER[ct].n}`:TER[ct].n;
 const c=$('#tCap');c.textContent=`${n}/${cap}`;c.className=n>cap?'over':n>=cap?'full':'';c.hidden=!!VISIT;
 $('#tPrev').hidden=$('#tNext').hidden=own.length<2||!!VISIT;
 $('#tAct').hidden=!!VISIT||!!EDIT;$('#visBar').hidden=!VISIT;$('#feedRow').hidden=!!VISIT;$('#hint').textContent=VISIT?'Toca un bicho para ver quién es':'Toca un bicho para verlo y darle de comer · toca la tierra para echar comida (1)';
 const ov=$('#overMsg');if(ov){const x=n-cap;ov.hidden=VISIT||x<=0;ov.textContent=x>0?`Este terrario tiene ${plural(x,'bicho','bichos')} de más: muévelos a otro terrario o cámbialos por comida. No entran capturas nuevas hasta que haya hueco.`:''}
 const st=decoList().length;$('#decoB').textContent='Decorar';}
$('#tPrev').onclick=()=>{const o=owned(),i=o.indexOf(curT());setTer(o[(i-1+o.length)%o.length])};
$('#tNext').onclick=()=>{const o=owned(),i=o.indexOf(curT());setTer(o[(i+1)%o.length])};
/* ---- tienda ---- */
let shopTab='deco';
function buyBtn(id,p,ok){return ok?`<button class="go buy" data-buy="${id}" data-p="${p}">Comprar · ${p}</button>`:`<button class="sm" disabled>Te faltan ${p-foodN()}</button>`}
function openShop(tab){if(tab)shopTab=tab;const f=foodN();
 const favs=id=>{const l=Object.keys(FAV).filter(k=>FAV[k]===id).map(k=>SP[k].n);return l.length>4?l.slice(0,4).join(', ')+` y ${l.length-4} más`:l.join(', ')};
 shIn.innerHTML=`<div class="st"><div><h3>Tienda</h3><p>Se paga con comida. Tienes <b id="shF">${f}</b>.</p></div><button class="x" aria-label="Cerrar">×</button></div>
 <div class="seg" role="tablist"><button role="tab" data-st="deco" aria-selected="${shopTab==='deco'}">Decoraciones</button><button role="tab" data-st="ter" aria-selected="${shopTab==='ter'}">Terrarios</button></div>
 <div class="shop">${shopTab==='deco'?DK.map(k=>{const d=DECO[k],have=(S.cfg.inv||{})[k]||0,pl=placedCount(k);return `<div class="it"><canvas class="dth" data-k="${k}"></canvas><div class="itx"><b>${esc(d.n)}</b><small>${esc(d.d)}</small>${have?`<small class="own">Tienes ${have}${pl?` · ${pl} puesta${pl>1?'s':''}`:''}</small>`:''}${buyBtn(k,d.p,f>=d.p)}</div></div>`}).join('')
 :TK2.map(k=>{const t=TER[k],o=owned().includes(k);return `<div class="it ter"><canvas class="tth" data-t="${k}"></canvas><div class="itx"><b>${esc(t.n)}</b><small>${t.cap} plazas${favs(k)?' · A gusto: '+esc(favs(k)):''}</small>${o?(curT()===k?'<small class="own">Lo estás viendo</small>':`<button class="sm go2" data-go="${k}">Ir a este terrario</button>`):buyBtn(k,t.price,f>=t.price)}</div></div>`}).join('')}</div>
 <p class="small">Lo que compras no se pierde y no se puede vender. Las decoraciones se ponen con «Decorar».</p>`;
 sh.hidden=false;requestAnimationFrame(()=>{shIn.querySelectorAll('.dth').forEach(c=>decoThumb(c,c.dataset.k));shIn.querySelectorAll('.tth').forEach(c=>terThumb(c,c.dataset.t))});
 shIn.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>openShop(b.dataset.st));
 shIn.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{closeSh();setTer(b.dataset.go)});
 shIn.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const id=b.dataset.buy,p=+b.dataset.p;
  if(!b.dataset.armed){shIn.querySelectorAll('[data-armed]').forEach(x=>{x.dataset.armed='';x.textContent='Comprar · '+x.dataset.p});b.dataset.armed='1';b.textContent=`¿Seguro? −${p}`;return}
  if(foodN()<p)return toast('No te llega la comida');
  if(TER[id]){S.cfg.ter=S.cfg.ter||{own:['tarro'],cur:'tarro'};if(!S.cfg.ter.own.includes(id))S.cfg.ter.own.push(id);setFood(foodN()-p);toast(`¡${TER[id].n} es tuyo! Muévete con las flechas`);renderTBar()}
  else{S.cfg.inv=S.cfg.inv||{};S.cfg.inv[id]=(S.cfg.inv[id]||0)+1;setFood(foodN()-p);toast(`${DECO[id].n} comprado. Ponlo con «Decorar»`)}
  openShop()})}
$('#shopB').onclick=()=>openShop();
