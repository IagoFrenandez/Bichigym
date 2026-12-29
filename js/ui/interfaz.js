/* ---------- estado de la interfaz ---------- */
let tab='train',cat='all',eqf='',spf='',tyf='',ordf='',mine=false,q='',rView=null,regDate=todayK(),selDay=todayK(),calM=(()=>{const d=new Date();return[d.getFullYear(),d.getMonth()]})();
function setTab(t){tab=t;document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));
 $('#pTrain').hidden=t!=='train';$('#pRut').hidden=t!=='rut';$('#pDays').hidden=t!=='days';$('#pDex').hidden=t!=='dex';render()}
document.querySelector('.tabs').addEventListener('click',e=>{const b=e.target.closest('button[data-t]');if(b){if(b.dataset.t==='rut'&&tab==='rut')rView=null;setTab(b.dataset.t)}});
const seenSet=()=>new Set((S.cfg.seen||[]).concat(S.bugs.map(b=>b.sp)));
function renderStats(){const spp=seenSet().size,gd=S.bugs.filter(b=>b.gold).length,sk=streak();
 $('#cBugs').textContent=plural(S.bugs.filter(b=>!isDead(b)).length,'bicho','bichos');$('#cSp').textContent=`${spp}/${NSP} especies`;$('#cGold').textContent=plural(gd,'dorado','dorados');
 $('#cStreak').textContent=`Racha ${plural(sk,'día','días')}`;renderFood()}
const exRow=(e,k)=>{const st=exStatus(e.id,k),n=S.bugs.filter(b=>b.ex===e.id).length;
 const nf=hasAcc()&&!fitsMe(e);return `<li class="ex${nf?' nf':''}"><canvas class="th" data-sp="${esc(e.sp)}"></canvas><div class="exi"><b>${esc(e.n)}</b>${nf?'<small class="warn">No adaptado a tu perfil</small>':''}<small>Meta: ${esc(txt(e.m,e.g))} · ${esc(EQN[e.eq]||'')}</small><small>${esc(SP[e.sp].n)} · ${plural(n,'capturado','capturados')}</small>${st!=='pe'?`<span class="tags">${st==='ok'?'<span class="pill ok">Capturado</span>':'<span class="pill no">Se escapó</span>'}</span>`:''}</div><button class="go" data-ex="${esc(e.id)}">Registrar</button></li>`};
const hasAcc=()=>{const p=prof();return!!((p.acc||[]).length||(p.les||[]).length)};
const rProg=(r,k)=>{const ids=r.ex.filter(id=>exById(id));return[ids.filter(id=>exStatus(id,k)==='ok').length,ids.length]};

/* Entrenar */
$('#cats').innerHTML=GR.map(([k,l])=>`<button data-c="${k}" aria-pressed="${k==='all'}">${l}</button>`).join('');
const opts=(l)=>l.map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join('');
$('#eqf').innerHTML=opts([['','Todo el material'],['mio','Solo mi material (perfil)']].concat(EQ.slice(1)));
$('#spf').innerHTML=opts([['','Todos los bichos']].concat(SPK.map(k=>[k,SP[k].n])));
$('#tyf').innerHTML=opts([['','Todos los tipos']].concat(Object.entries(TYPEN)));
$('#ordf').innerHTML=opts([['','Por músculo'],['az','De la A a la Z'],['uso','Más usados'],['rec','Recientes']]);
const matOk=e=>{const m=MAT[prof().mat||'gym'];return!m||m.includes(e.eq)};
function filt(list,f){
 const nq=norm((f.q||'').trim());
 let l=list.filter(e=>(!f.cat||f.cat==='all'||(f.cat==='mios'?e.mine:e.cat===f.cat))&&(!f.eq||(f.eq==='mio'?matOk(e):e.eq===f.eq))&&(!f.sp||e.sp===f.sp)&&(!f.ty||TYPE(e)===f.ty));
 if(nq)l=l.filter(e=>norm([e.n,SP[e.sp].n,GRN[e.cat],EQN[e.eq],EN[e.id]||'',needs(e).join(' '),TYPEN[TYPE(e)]].join(' ')).includes(nq));
 if(f.ord==='az')l=l.slice().sort((a,b)=>a.n.localeCompare(b.n,'es'));
 else if(f.ord==='uso'){const c={};S.atts.forEach(a=>c[a.ex]=(c[a.ex]||0)+1);l=l.slice().sort((a,b)=>(c[b.id]||0)-(c[a.id]||0))}
 else if(f.ord==='rec'){const c={};S.atts.forEach(a=>c[a.ex]=Math.max(c[a.ex]||0,a.t));l=l.slice().sort((a,b)=>(c[b.id]||0)-(c[a.id]||0))}
 return l;
}
['eqf','spf','tyf','ordf'].forEach(id=>$('#'+id).addEventListener('change',e=>{({eqf,spf,tyf,ordf}=Object.assign({eqf,spf,tyf,ordf},{[id]:e.target.value}));e.target.classList.toggle('on',!!e.target.value);renderList()}));
$('#mineB').addEventListener('click',()=>{const p=prof();if(!(p.acc||[]).length&&!(p.les||[]).length){openReco(true);return}mine=!mine;renderList()});
$('#clrF').addEventListener('click',()=>{eqf=spf=tyf=ordf='';mine=false;q='';cat='all';['eqf','spf','tyf','ordf'].forEach(id=>{$('#'+id).value='';$('#'+id).classList.remove('on')});$('#q').value='';$('#cats').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.c==='all'));renderList()});
$('#cats').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;$('#cats').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderList()});
$('#q').addEventListener('input',e=>{q=e.target.value;renderList()});
function renderToday(){
 const k=regDate,isT=k===todayK();let h='';
 if(!isT)h+=`<div class="banner"><div><b>Registrando el ${esc(dlong(k))}</b><small>Lo que apuntes se guardará en ese día.</small></div><button class="sm" id="toToday">Volver a hoy</button></div>`;
 S.cfg.routines.filter(r=>(r.days||[]).includes(wd(k))).forEach(r=>{const [d,n]=rProg(r,k);
  h+=`<div class="banner"><div style="flex:1 1 160px"><b>Rutina de ${isT?'hoy':'ese día'}: ${esc(r.n)}</b><div class="bar"><i style="width:${n?d/n*100:0}%"></i></div><small>${d} de ${n} capturados · ≈ ${mins(rMin(r))}</small></div><button class="go" data-run="${esc(r.id)}">${d>=n&&n?'Ver':'Empezar'}</button></div>`});
 $('#today').innerHTML=h;
}
function renderList(){
 const nq=norm(q.trim()),list=filt(exs(),{q,cat,eq:eqf,sp:spf,ty:tyf,ord:ordf}).filter(e=>!mine||fitsMe(e)),active=nq||cat!=='all'||eqf||spf||tyf||ordf||mine;$('#mineB').setAttribute('aria-pressed',mine);
 $('#cnt').textContent=plural(list.length,'ejercicio','ejercicios');$('#clrF').hidden=!active;
 $('#exList').innerHTML=list.length?list.map(e=>exRow(e,regDate)).join(''):
  `<li class="empty">${active?'No hay ejercicios con esos filtros.':'Aún no has creado ejercicios propios.'}${nq?`<br><button class="sm" id="mk" style="margin-top:10px">Crear «${esc(q.trim())}»</button>`:''}</li>`;
 paintThumbs($('#exList'));
}

/* Rutinas */
function sesBox(r){const a=S.cfg.active;
 if(a&&a.rid===r.id)return `<div class="banner"><div><b>Sesión en curso</b><small>Cronómetro: <span id="el">${clock(Date.now()-a.t0)}</span></small></div><button class="go" id="endS">Terminar sesión</button></div>`;
 if(a){const o=S.cfg.routines.find(x=>x.id===a.rid);return `<p class="lead">Tienes una sesión de «${esc(o?o.n:'otra rutina')}» en marcha.</p>`}
 return `<button class="sec" id="startS" style="margin:0 0 12px">Iniciar sesión con cronómetro</button>`}
const clock=ms=>{const s=Math.max(0,Math.floor(ms/1000));return(s>=3600?Math.floor(s/3600)+':':'')+String(Math.floor(s/60)%60).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
function timeLine(r){const ra=realAvg(r.id);return `≈ ${mins(rMin(r))} estimados${ra?` · media real ${mins(ra.m)} (${plural(ra.n,'sesión','sesiones')})`:''} · ~${Math.round(rKcal(r)/10)*10} kcal`}
function renderRut(){
 const P=$('#pRut'),k=regDate;
 if(rView){const r=S.cfg.routines.find(x=>x.id===rView);if(!r){rView=null;return renderRut()}
  const [d,n]=rProg(r,k),list=r.ex.map(exById).filter(Boolean),fc=fcmax(),hasC=list.some(e=>e.cat==='cardio');
  P.innerHTML=`<button class="back" id="rBack">‹ Rutinas</button><h2 style="font-size:30px">${esc(r.n)}</h2>
  <p class="lead" style="margin:4px 0 0">${esc(timeLine(r))}</p>${r.circ?`<p class="lead" style="margin:2px 0 0"><b>${fmtName(r)}</b>: haz cada ejercicio una vez seguido del siguiente, descansando unos 15 s entre ejercicios y 1 min entre vueltas.</p>`:''}
  <p class="lead" style="margin:2px 0 0">${k===todayK()?'Hoy':esc(dlong(k))} · <b>${d} de ${n}</b> capturados${d>=n&&n?' · ¡Rutina completada!':''}</p><div class="bar" style="margin-bottom:12px"><i style="width:${n?d/n*100:0}%"></i></div>
  ${fc&&hasC?`<p class="lead">Cardio suave (zona 2): <b>${Math.round(fc*.6)}–${Math.round(fc*.7)} ppm</b>. Tu pulso máximo estimado es ${fc} ppm.</p>`:''}
  ${sesBox(r)}<ul>${list.map(e=>exRow(e,k)).join('')}</ul><button class="sec" data-edit="${esc(r.id)}">Editar rutina</button>`;
  paintThumbs(P);return}
 const rs=S.cfg.routines,p=S.cfg.prof;
 P.innerHTML=`<div class="banner reco"><div style="flex:1 1 200px"><b>Recomendador de rutinas</b><small>${p?`${esc({ini:'Principiante',int:'Intermedio',ava:'Avanzado'}[p.nivel]||'')} · ${esc((p.foco||['full']).map(k=>FOCO[k]).join(', '))} · ${esc(OBJ[p.obj]||'')} · ${plural((p.dias||[]).length,'día','días')} · ${p.min} min`:'Dime cuántos días y cuánto tiempo tienes y te propongo rutinas a tu medida.'}</small></div><button class="go" id="recBtn">${p?'Ajustar':'Recomiéndame'}</button></div>`+
 rs.map(r=>{const [d,n]=rProg(r,k);return `<div class="rc"><div class="exi"><b>${esc(r.n)}${r.rec?' <span class="pill pe">recomendada</span>':''}</b><small>${(r.days||[]).length?r.days.slice().sort().map(i=>DW[i]).join(' · '):'Sin día fijo'} · ${plural(n,'ejercicio','ejercicios')}${r.circ?' · '+fmtName(r).toLowerCase():''}</small><small>${esc(timeLine(r))}</small>
  <div class="mini">${r.ex.slice(0,9).map(id=>{const e=exById(id);return e?`<canvas data-sp="${esc(e.sp)}"></canvas>`:''}).join('')}</div><div class="bar"><i style="width:${n?d/n*100:0}%"></i></div><small>${k===todayK()?'Hoy':dstr(kDate(k))}: ${d}/${n}</small></div>
  <button class="go" data-run="${esc(r.id)}">Empezar</button><button class="sm" data-edit="${esc(r.id)}">Editar</button></div>`}).join('')+
 `<button class="ghost" id="newR">+ Nueva rutina</button>`+
 `<p class="lead" style="margin-top:16px">Plantillas rápidas (luego puedes editarlas):</p><div class="tpl">${TPL.map((t,i)=>{const r={ex:t[1]},ov=t[3]||{},m=5+t[1].map(exById).filter(Boolean).reduce((s,e)=>s+exMin(t[4]||{},S.cfg.goals[e.id]||!ov[e.id]?e:{...e,g:ov[e.id]}),0)+((t[4]||{}).circ?(t[4].circ-1):0);return `<button class="sm tb" data-tpl="${i}"><b>${esc(t[0])}</b><small>≈ ${mins(m)} · ${plural(t[1].length,'ejercicio','ejercicios')}${(t[4]||{}).circ?' · circuito':''}</small></button>`}).join('')}</div>`;
 paintThumbs(P);
}
setInterval(()=>{const el=$('#el');if(el&&S.cfg.active)el.textContent=clock(Date.now()-S.cfg.active.t0)},1000);

/* Días */
function renderDays(){
 const P=$('#pDays'),[y,m]=calM,first=new Date(y,m,1),nd=new Date(y,m+1,0).getDate(),off=(first.getDay()+6)%7,tk=todayK();
 const cnt={},fail={};S.atts.forEach(a=>{const k=dk(a.t);if(a.ok)cnt[k]=(cnt[k]||0)+1;else fail[k]=(fail[k]||0)+1});
 const mk=Object.keys(cnt).filter(k=>k.startsWith(`${y}-${String(m+1).padStart(2,'0')}`)),mc=mk.reduce((s,k)=>s+cnt[k],0);
 let cells=DW.map(d=>`<span>${d}</span>`).join('')+'<i></i>'.repeat(off);
 for(let d=1;d<=nd;d++){const k=dk(new Date(y,m,d)),c=cnt[k],f=fail[k];
  cells+=`<button data-day="${k}" aria-pressed="${k===selDay}" class="${k===tk?'t':''}${!c&&f?' f':''}" ${k>tk?'disabled':''} aria-label="${esc(dlong(k))}">${d}${c?`<i>${c}</i>`:f?`<i>${f}</i>`:''}</button>`}
 const day=attsOn(selDay),bugs=S.bugs.filter(b=>dk(b.t)===selDay),rts=S.cfg.routines.filter(r=>(r.days||[]).includes(wd(selDay))),ses=S.ses.filter(s=>dk(s.t0)===selDay);
 P.innerHTML=`<p class="lead">Racha actual: <b>${plural(streak(),'día seguido','días seguidos')}</b> · Este mes: <b>${plural(mc,'captura','capturas')}</b> en ${plural(mk.length,'día','días')}</p>
 <div class="calh"><button id="pm" aria-label="Mes anterior">‹</button><h3>${cap1(first.toLocaleDateString('es-ES',{month:'long'}))} ${y}</h3><button id="nm" aria-label="Mes siguiente" ${y*12+m>=new Date().getFullYear()*12+new Date().getMonth()?'disabled':''}>›</button></div>
 <div class="cal">${cells}</div>
 <h3 style="font-size:22px">${esc(cap1(dlong(selDay)))}</h3>
 ${rts.map(r=>{const [d,n]=rProg(r,selDay);return `<p class="lead" style="margin:4px 0 0">Rutina: <b>${esc(r.n)}</b> · ${d}/${n}</p>`}).join('')}
 ${ses.map(s=>`<p class="lead" style="margin:4px 0 0">Sesión de ${esc(s.rn)}: <b>${mins((s.t1-s.t0)/6e4)}</b></p>`).join('')}
 ${bugs.length?`<div class="mini" style="margin:8px 0">${bugs.map(b=>`<canvas data-sp="${esc(b.sp)}"${b.gold?' data-gold="1"':''} style="width:40px;height:40px"></canvas>`).join('')}</div>`:''}
 ${day.length?`<ul>${day.map(a=>{const p=prevDay(a.ex,dk(a.t)),d=p?diff(a.m,a.val,p.val):null;return `<li class="lg"><canvas class="th" data-sp="${esc(a.sp||'rino')}" style="width:40px;height:40px"></canvas><div><b>${esc(a.exn)}</b><small>${esc(txt(a.m,a.val))} · meta ${esc(txt(a.m,a.g))}</small>${d?`<small>${arrow(d)} respecto al ${esc(dstr(p.t))}</small>`:''}</div><span class="pill ${a.ok?'ok':'no'}">${a.ok?'Capturado':'Se escapó'}</span></li>`}).join('')}</ul>`:'<p class="empty">Nada registrado este día.</p>'}
 <button class="sec" id="regDay">${selDay===tk?'Registrar hoy':'Registrar en este día'}</button>`;
 paintThumbs(P);
}

/* Bichodex */
function renderDex(){
 const seen=seenSet(),spp=seen.size;
 $('#pDex').innerHTML=`<p class="lead">Has encontrado <b>${spp} de ${NSP}</b> especies. Supera tu meta con margen para conseguir un bicho dorado. Descubre curiosidades de cada especie al capturarla o al tocarla en el terrario.</p><div class="dex">`+
 SPK.map(k=>{const n=S.bugs.filter(b=>b.sp===k).length,dis=seen.has(k),gd=S.bugs.some(b=>b.sp===k&&b.gold),ex=exs().filter(e=>e.sp===k).map(e=>e.n),exT=ex.slice(0,3).join(', ')+(ex.length>3?` y ${ex.length-3} más`:'');
  return `<div class="dc${dis?'':' off'}"><canvas data-sp="${k}"${gd?' data-gold="1"':''}${dis?'':' data-sil="rgba(60,80,65,.35)"'}></canvas><b>${dis?esc(SP[k].n):'???'}</b><span class="n">×${n}</span>${dis?`<small>Come ${esc(FOODN[DIET[k]])}</small><small>${(()=>{const vs2=new Set(S.bugs.filter(b=>b.sp===k).map(b=>b.v?morphOf(k,b.v).n:'Básico'));return 'Colores: '+[...vs2].filter(x=>x!=='Básico').length+' de '+((MORPH[k]||[1]).length-1)+' variantes'})()}</small>`:''}<small>${esc(SP[k].why)}</small><small>${esc(exT||'Sin ejercicio')}</small></div>`}).join('')+'</div>';
 paintThumbs($('#pDex'));
}
function render(){renderStats();if(tab==='train'){renderToday();renderList()}else if(tab==='rut')renderRut();else if(tab==='days')renderDays();else renderDex()}
function refresh(){syncAgents();render();if(sel)showCard(sel)}

$('#side').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.ex)return openEx(b.dataset.ex);
 if(b.dataset.run){rView=b.dataset.run;setTab('rut');return $('#side').scrollIntoView({block:'start'})}
 if(b.dataset.edit)return openRoutine(b.dataset.edit);
 if(b.dataset.tpl){const T=TPL[+b.dataset.tpl];Object.entries(T[3]||{}).forEach(([id,g])=>{if(!S.cfg.goals[id])S.cfg.goals[id]=g});S.cfg.routines.push({id:'r'+uid(),n:T[0],ex:T[1].slice(),days:T[2].slice(),...(T[4]||{})});saveCfg();toast(`Rutina «${T[0]}» añadida`);return render()}
 if(b.dataset.day){selDay=b.dataset.day;return renderDays()}
 const id=b.id;
 if(id==='addEx')return openAdd('');
 if(id==='mk')return openAdd(q.trim());
 if(id==='newR')return openRoutine(null);
 if(id==='recBtn')return openReco();

 if(id==='rBack'){rView=null;return renderRut()}
 if(id==='toToday'){regDate=todayK();return render()}
 if(id==='startS'){S.cfg.active={rid:rView,t0:Date.now()};saveCfg();return renderRut()}
 if(id==='endS'){const a=S.cfg.active,r=S.cfg.routines.find(x=>x.id===a.rid),s={kind:'ses',id:'s'+uid(),rid:a.rid,rn:r?r.n:'Rutina',t0:a.t0,t1:Date.now()};S.ses.unshift(s);put(s.id,s);S.cfg.active=null;saveCfg();toast(`Sesión guardada: ${mins((s.t1-s.t0)/6e4)}`);return renderRut()}
 if(id==='pm'||id==='nm'){let [y,m]=calM;m+=id==='pm'?-1:1;if(m<0){m=11;y--}if(m>11){m=0;y++}calM=[y,m];return renderDays()}
 if(id==='regDay'){regDate=selDay;return setTab('train')}
});
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
