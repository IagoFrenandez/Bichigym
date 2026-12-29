/* ---------- hojas ---------- */
const sh=$('#sh'),shIn=$('#shIn');
const num=v=>{const n=parseFloat(String(v).replace(',','.'));return isFinite(n)&&n>=0?n:NaN};
function closeSh(){sh.hidden=true;shIn.innerHTML='';cancelAnimationFrame(demoRAF);stopTimer()}
sh.addEventListener('click',e=>{if(e.target===sh||e.target.closest('.x'))closeSh()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sh.hidden)closeSh()});
const fields=(m,v,p)=>`<div class="f">${hasW(m)?`<label>Peso (kg)<input id="${p}w" inputmode="decimal" value="${fmt(v.w)}"></label>`:''}<label>${m==='wr'?'Repeticiones':m==='wm'?'Metros':ML[m]}<input id="${p}n" inputmode="decimal" value="${fmt(v.n)}"></label></div>`;
const readF=(m,p)=>({w:hasW(m)?num($('#'+p+'w').value):0,n:num($('#'+p+'n').value)});
function pendingFor(e){S.cfg.pend=S.cfg.pend||{};let p=S.cfg.pend[e.id];
 if(!p||p.sp!==e.sp){const used=new Set(S.bugs.map(b=>b.name).concat(Object.values(S.cfg.pend).map(x=>x.name))),free=NAMES.filter(n=>!used.has(n));p=S.cfg.pend[e.id]={sp:e.sp,v:genVar(e.sp),name:pick(free.length?free:NAMES)};saveCfg()}return p}
function openEx(id){
 const e=exById(id);if(!e)return;const l=S.atts.filter(a=>a.ex===id),last=l.reduce((m,a)=>!m||a.t>m.t?a:m,null),best=bestOf(l),al=alts(e,hasAcc()?(x=>fitsMe(x)):null),nf=hasAcc()&&!fitsMe(e),an=adaptNote(e);
 shIn.innerHTML=`<div class="st"><div><h3>${esc(e.n)}</h3><p>${esc(GRN[e.cat]||'')} · ${esc(TYPEN[TYPE(e)])}</p></div><button class="x" aria-label="Cerrar">×</button></div>
 <canvas id="demo" class="bugcv" aria-label="${esc(SP[e.sp].n)}"></canvas>
 ${(()=>{const pd=pendingFor(e),tr=trait({v:pd.v}),ft=varFeatures(e.sp,pd.v),rr=rarity(e.sp,pd.v);return `<p class="cap">Si cumples la meta capturas a <b>${esc(pd.name)}</b>: ${esc(SP[e.sp].n.toLowerCase())} <b>${esc(morphOf(e.sp,pd.v).n.toLowerCase())}</b>${ft.length?' con '+esc(ft.join(', ')):''}, ${esc(tr.n)}. <span class="pill ${rr==='Rara'?'gold':rr==='Poco común'?'ok':'pe'}">${rr}</span></p><p class="small" style="margin:-2px 0 10px">Te espera hasta que lo captures. ${esc(SP[e.sp].why)}</p>`})()}
 ${nf?`<div class="box warnb"><b>Puede no encajar con tu perfil</b><p class="small" style="margin:0">Según lo que marcaste en accesibilidad o molestias, este ejercicio puede no ser adecuado para ti. Abajo tienes alternativas adaptadas.</p></div>`:''}${an?`<div class="box okb"><b>Cómo adaptarlo</b><p class="small" style="margin:0">${esc(an)}</p></div>`:''}
 <details class="how"><summary>Cómo se hace</summary>${howOf(e)?`<p>${esc(howOf(e))}</p>`:`<p class="small">Es un ejercicio tuyo: no tenemos su explicación, pero puedes buscarlo aquí.</p>`}
 <div class="links"><a class="lnk w" href="${wikiUrl(e)}" target="_blank" rel="noopener">Ver en MuscleWiki ↗</a><a class="lnk" href="${ytUrl(e)}" target="_blank" rel="noopener">Vídeos en YouTube ↗</a></div></details>
 ${(()=>{const mu=musOf(e);if(!mu.p.length&&!mu.s.length)return'';return `<div class="box mus"><b>Músculos que trabaja</b>${mu.p.length?`<ul class="chips2">${mu.p.map(k=>`<li class="mp">${esc(MUSN[k])}</li>`).join('')}</ul>`:''}${mu.s.length?`<p class="small" style="margin:6px 0 0">Secundarios: ${mu.s.map(k=>esc(MUSN[k])).join(', ')}</p>`:''}
  <details id="mdet"><summary>Ver dibujo del cuerpo</summary><div class="sx" role="group" aria-label="Cuerpo"><button data-sx="M" aria-pressed="${bodySx()==='M'}">Cuerpo M</button><button data-sx="F" aria-pressed="${bodySx()==='F'}">Cuerpo F</button></div><div id="msvg">${bodySVG(bodySx(),mu)}</div><p class="small leg"><i class="lp"></i>Principal <i class="ls"></i>Secundario</p></details></div>`})()}
 <div class="box"><b>Material necesario</b><ul class="chips2">${needs(e).map(n=>`<li>${esc(n)}</li>`).join('')}</ul></div>
 <div class="goal"><span>Meta</span><b id="gT">${esc(txt(e.m,e.g))}</b><button class="link" id="eg">Cambiar meta</button></div>
 ${last?`<p class="hist">Última vez (${esc(dstr(last.t))}): <b>${esc(txt(last.m,last.val))}</b>${(()=>{const t=trend(id);return t?` ${arrow(t.d)} <span class="small">respecto al ${esc(dstr(kDate(t.k)))}</span>`:''})()}${best&&best!==last?` · Mejor marca: <b>${esc(txt(best.m,best.val))}</b>`:''}</p>`:''}
 <div id="ge" hidden>${fields(e.m,e.g,'g')}<button class="sec" id="sg">Guardar meta</button>${e.mine?'<button class="sec" id="del">Eliminar ejercicio</button>':''}<div style="height:14px"></div></div>
 ${tmrHTML(e)}
 <p style="margin:0 0 6px;font-weight:800">¿Qué has hecho?</p>${fields(e.m,e.g,'v')}
 <div class="f"><label>Fecha<input type="date" id="vd" value="${regDate}" max="${todayK()}"></label></div><p class="err" id="err"></p>
 <button class="cta" id="try">Intentar captura</button>
 ${al.length?`<div class="box" style="margin-top:14px"><b>${nf?'Alternativas adaptadas a ti':'¿No puedes hacerlo? Alternativas que trabajan lo mismo'}</b>${al.map(x=>`<button class="alt" data-alt="${esc(x.id)}"><canvas data-sp="${esc(x.sp)}"></canvas><span><b>${esc(x.n)}</b><small>${esc(needs(x).join(', '))}</small></span></button>`).join('')}</div>`:''}`;
 sh.hidden=false;shIn.scrollTop=0;startDemo($('#demo'),e,pendingFor(e).v);paintThumbs(shIn);bindTimer(e);
 shIn.querySelectorAll('[data-alt]').forEach(b=>b.onclick=()=>openEx(b.dataset.alt));
 shIn.querySelectorAll('[data-sx]').forEach(b=>b.onclick=()=>{S.cfg.body=b.dataset.sx;saveCfg();shIn.querySelectorAll('[data-sx]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#msvg').innerHTML=bodySVG(b.dataset.sx,musOf(e))});
 $('#eg').onclick=()=>{$('#ge').hidden=!$('#ge').hidden};
 $('#sg').onclick=()=>{const g=readF(e.m,'g');if(isNaN(g.w)||isNaN(g.n)||g.n<=0){$('#err').textContent='Revisa los números de la meta.';return}
  S.cfg.goals[e.id]=g;saveCfg();$('#gT').textContent=txt(e.m,g);$('#ge').hidden=true;$('#err').textContent='';timerGoal(e,g);render()};
 if(e.mine)$('#del').onclick=()=>{S.cfg.custom=S.cfg.custom.filter(c=>c.id!==e.id);delete S.cfg.goals[e.id];S.cfg.routines.forEach(r=>r.ex=r.ex.filter(x=>x!==e.id));saveCfg();closeSh();render()};
 $('#try').onclick=()=>{const v=readF(e.m,'v'),d=$('#vd').value;if(isNaN(v.w)||isNaN(v.n)||v.n<=0){$('#err').textContent='Escribe lo que has hecho (solo números).';return}
  if(!/^\d{4}-\d\d-\d\d$/.test(d)||d>todayK()){$('#err').textContent='Elige una fecha de hoy o anterior.';return}
  attempt(exById(id),v,d)};
}
const bodySx=()=>S.cfg.body||(prof().sexo==='m'?'F':'M');
const DEFMOV={pecho:'bench',espalda:'row',hombros:'ohp',biceps:'curl',triceps:'pushdown',antebrazo:'wrist',cuadriceps:'squat',isquios:'hinge',gluteos:'hipthrust',gemelos:'calf',abdomen:'crunch',oblicuos:'twist',lumbar:'hyper',trapecio:'shrug',cardio:'run',movilidad:'stretch'};
function openAdd(name){
 shIn.innerHTML=`<div class="st"><div><h3>Nuevo ejercicio</h3><p>Elige cómo se mide y qué bicho lo representa.</p></div><button class="x" aria-label="Cerrar">×</button></div>
 <div class="f"><label>Nombre<input class="t" id="an" maxlength="40" placeholder="Por ejemplo: Pull-over en polea" value="${esc(name)}"></label></div>
 <div class="f"><label>Grupo<select id="ac">${GR.filter(c=>c[0]!=='all'&&c[0]!=='mios').map(([k,l])=>`<option value="${k}">${l}</option>`).join('')}</select></label><label>Material<select id="ae">${EQ.slice(1).map(([k,l])=>`<option value="${k}">${l}</option>`).join('')}</select></label></div>
 <div class="f"><label>Cómo se mide<select id="am">${Object.keys(ML).map(k=>`<option value="${k}">${ML[k]}</option>`).join('')}</select></label><label>Bicho<select id="as">${SPK.map(k=>`<option value="${k}">${SP[k].n}</option>`).join('')}</select></label></div>
 <p style="margin:0 0 6px;font-weight:800">Meta</p><div id="ag">${fields('wr',{w:20,n:10},'a')}</div><p class="err" id="err"></p>
 <button class="cta" id="aok">Añadir</button>`;
 sh.hidden=false;shIn.scrollTop=0;
 $('#am').onchange=()=>{const m=$('#am').value;$('#ag').innerHTML=fields(m,hasW(m)?{w:20,n:m==='wm'?30:10}:{w:0,n:{s:45,min:20,km:5,r:12}[m]},'a')};
 $('#aok').onclick=()=>{const n=$('#an').value.trim(),m=$('#am').value,g=readF(m,'a'),c=$('#ac').value;
  if(!n){$('#err').textContent='Ponle un nombre.';return}if(isNaN(g.w)||isNaN(g.n)||g.n<=0){$('#err').textContent='Revisa los números de la meta.';return}
  S.cfg.custom.push({id:'c'+uid(),n,m,g,sp:$('#as').value,cat:c,eq:$('#ae').value,mov:DEFMOV[c]||'run'});saveCfg();closeSh();q='';$('#q').value='';render()};
}
function openRoutine(id){
 const r=id?S.cfg.routines.find(x=>x.id===id):null;
 let pickd=r?r.ex.slice():[],days=r?(r.days||[]).slice():[],rq='',rf={cat:'all',eq:'',ty:''};
 shIn.innerHTML=`<div class="st"><div><h3>${r?'Editar rutina':'Nueva rutina'}</h3><p>Marca los ejercicios en el orden en que los haces.</p></div><button class="x" aria-label="Cerrar">×</button></div>
 <div class="f"><label>Nombre<input class="t" id="rn" maxlength="40" placeholder="Por ejemplo: Pierna y glúteo" value="${r?esc(r.n):''}"></label></div>
 <div class="f"><label>Formato<select id="rfmt">${[[0,'Series normales'],[2,'Circuito de 2 vueltas'],[3,'Circuito de 3 vueltas'],[4,'Circuito de 4 vueltas']].map(([v,l])=>`<option value="${v}" ${(r&&r.circ||0)==v?'selected':''}>${l}</option>`).join('')}</select></label></div>
 <p style="margin:0;font-weight:800;font-size:13px;color:var(--mut)">Días de la semana</p><div class="dw" id="rd">${DW.map((d,i)=>`<button data-d="${i}" aria-pressed="${days.includes(i)}">${d}</button>`).join('')}</div>
 <div class="search" style="margin:0"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg><input id="rq" type="search" placeholder="Buscar ejercicio, músculo o material" autocomplete="off" aria-label="Buscar ejercicio"></div>
 <div class="rsel"><select id="rfc" aria-label="Músculo">${opts(GR.filter(g=>g[0]!=='mios').map(([k,v])=>[k,k==='all'?'Todo músculo':v]))}</select><select id="rfe" aria-label="Material">${opts([['','Todo material'],['mio','Mi material']].concat(EQ.slice(1)))}</select><select id="rft" aria-label="Tipo">${opts([['','Todo tipo']].concat(Object.entries(TYPEN)))}</select></div>
 <div class="pick" id="rp"></div><p class="lead" id="rc" style="margin:0 0 8px"></p><p class="err" id="err"></p>
 <button class="cta" id="rok">Guardar rutina</button>${r?'<button class="sec" id="rdel">Eliminar rutina</button>':''}`;
 sh.hidden=false;shIn.scrollTop=0;
 const draw=()=>{const L2=filt(exs(),{q:rq,cat:rf.cat,eq:rf.eq,ty:rf.ty});
  $('#rp').innerHTML=L2.map(e=>{const i=pickd.indexOf(e.id);return `<label><input type="checkbox" data-id="${esc(e.id)}" ${i>=0?'checked':''}><span><b>${esc(e.n)}</b><small>${esc(GRN[e.cat]||'')} · ${esc(EQN[e.eq]||'')} · ${esc(SP[e.sp].n)}</small></span>${i>=0?`<em>${i+1}</em>`:''}</label>`}).join('')||'<p class="empty">Sin resultados.</p>';
  const est=rMin({ex:pickd,circ:+($('#rfmt')||{}).value||0});
  $('#rc').innerHTML=pickd.length?`<b>${plural(pickd.length,'ejercicio','ejercicios')} · ≈ ${mins(est)}</b>: ${pickd.map(id=>esc((exById(id)||{}).n||'')).join(' → ')}`:'Ningún ejercicio marcado todavía.'};
 draw();
 $('#rq').oninput=e=>{rq=e.target.value;draw()};$('#rfmt').onchange=draw;
 $('#rfc').onchange=e=>{rf.cat=e.target.value;draw()};$('#rfe').onchange=e=>{rf.eq=e.target.value;draw()};$('#rft').onchange=e=>{rf.ty=e.target.value;draw()};
 $('#rp').onchange=e=>{const id=e.target.dataset.id;if(!id)return;if(e.target.checked){if(!pickd.includes(id))pickd.push(id)}else pickd=pickd.filter(x=>x!==id);const st=$('#rp').scrollTop;draw();$('#rp').scrollTop=st};
 $('#rd').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;const i=+b.dataset.d;days=days.includes(i)?days.filter(x=>x!==i):days.concat(i);b.setAttribute('aria-pressed',days.includes(i))};
 $('#rok').onclick=()=>{const n=$('#rn').value.trim();if(!n){$('#err').textContent='Ponle un nombre a la rutina.';return}if(!pickd.length){$('#err').textContent='Marca al menos un ejercicio.';return}
  const circ=+$('#rfmt').value||0;if(r){r.n=n;r.ex=pickd;r.days=days;if(circ)r.circ=circ;else delete r.circ}else S.cfg.routines.push({id:'r'+uid(),n,ex:pickd,days,...(circ?{circ}:{})});saveCfg();closeSh();render()};
 if(r)$('#rdel').onclick=()=>{S.cfg.routines=S.cfg.routines.filter(x=>x.id!==r.id);if(rView===r.id)rView=null;saveCfg();closeSh();render()};
}
const OBJ={salud:'Salud y bienestar',fuerza:'Ganar fuerza',musculo:'Ganar músculo',grasa:'Perder grasa',resis:'Mejorar resistencia'};
const LES={rodilla:'Rodilla',espalda:'Espalda baja',hombro:'Hombro',muneca:'Muñeca'};
const INFO={dias:'Sirve para repartir el trabajo. Con pocos días se proponen rutinas de cuerpo completo; con más días se separan por zonas para que cada músculo descanse. Cada rutina queda asignada a su día y te aparece en Entrenar ese día.',
 foco:'Decide qué tipo de sesiones se crean: de fuerza por zonas, de cardio, de core o de movilidad. Puedes combinar varias; por ejemplo, con «Fuerza» y «Estirar» se añaden estiramientos al final de cada sesión.',
 min:'Limita cuántos ejercicios caben en cada sesión. Se calcula con las series, los descansos y 5 minutos de calentamiento; si hay cardio o estiramientos al final, se descuenta su tiempo.',
 obj:'Cambia repeticiones y descansos. Fuerza: pocas repeticiones y más descanso. Músculo: unas 10 repeticiones. Perder grasa o resistencia: más repeticiones y cardio al final de cada sesión.',
 nivel:'Ajusta las cargas iniciales. Si eres principiante se evitan ejercicios muy técnicos (dominadas, peso muerto sumo…) y se usan versiones más sencillas.',
 mat:'Solo se proponen ejercicios que puedas hacer con el material que tienes. También activa el filtro «Solo mi material» en Entrenar.',
 acc:'Adapta todo a tu situación: el recomendador quita los ejercicios que no puedes hacer y busca alternativas; en Entrenar puedes ver solo los adaptados a ti y cada ficha te avisa si un ejercicio no encaja y te da consejos para hacerlo a tu manera.',
 les:'Quita los ejercicios que más cargan esa zona y elige alternativas más suaves. No sustituye la opinión de un profesional.',
 salud:'Edad: estima tu pulso máximo y tu zona de cardio suave, y suaviza las cargas a partir de los 50. Peso: calcula cargas iniciales y calorías. Altura (junto al peso): ayuda a elegir cardio de bajo impacto si conviene. Sexo: ajusta las cargas iniciales. Todo es opcional y se guarda solo en tu cuenta.',
 adj:'Si lo marcas, las metas de los ejercicios propuestos pasan a valores iniciales calculados con tu nivel, objetivo y peso. Si no, se mantienen tus metas actuales.'};
const ib=k=>`<button type="button" class="ib" data-i="${k}" aria-label="Por qué te lo preguntamos" aria-expanded="false">i</button>`;
const inf=k=>`<p class="info" id="inf-${k}" hidden>${esc(INFO[k])}</p>`;
const qh=(t,k,extra)=>`<p class="qh">${t}${extra||''} ${ib(k)}</p>${inf(k)}`;
function openReco(focusAcc){
 const p0=S.cfg.prof||{dias:[0,2,4],min:45,obj:'musculo',nivel:'int',mat:'gym',les:[],acc:[],foco:['full'],sexo:''};
 let days=(p0.dias||[]).slice(),les=(p0.les||[]).slice(),acc=(p0.acc||[]).slice(),foco=(p0.foco||['full']).slice(),last=null;
 const sel2=(id,obj,v)=>`<select id="${id}">${Object.entries(obj).map(([k,l])=>`<option value="${k}" ${k===v?'selected':''}>${l}</option>`).join('')}</select>`;
 shIn.innerHTML=`<div class="st"><div><h3>Recomiéndame rutinas</h3><p>Según tus días, tu tiempo y tu perfil. Toca la <b>i</b> para saber por qué preguntamos cada cosa.</p></div><button class="x" aria-label="Cerrar">×</button></div>
 ${qh('¿Qué días puedes entrenar?','dias')}<div class="dw" id="pd">${DW.map((d,i)=>`<button data-d="${i}" aria-pressed="${days.includes(i)}">${d}</button>`).join('')}</div>
 ${qh('¿Qué quieres trabajar?','foco',' <span class="qs">(una o varias)</span>')}<div class="dw les foc" id="pf">${Object.entries(FOCO).map(([k,l])=>`<button data-f="${k}" aria-pressed="${foco.includes(k)}">${l}</button>`).join('')}</div>
 ${qh('Tiempo por sesión: <span id="pmv">'+p0.min+' min</span>','min')}<input type="range" id="pmin" min="20" max="120" step="5" value="${p0.min}" class="rng" aria-label="Tiempo por sesión">
 <div class="f2"><div>${qh('Objetivo','obj')}${sel2('pobj',OBJ,p0.obj)}</div><div>${qh('Nivel','nivel')}${sel2('pniv',{ini:'Principiante',int:'Intermedio',ava:'Avanzado'},p0.nivel)}</div></div>
 ${qh('Material','mat')}${sel2('pmat',{gym:'Gimnasio completo',casa:'En casa con mancuernas',nada:'Sin material'},p0.mat)}
 <details class="health" id="dacc" ${acc.length||focusAcc?'open':''}><summary>Accesibilidad (opcional)</summary>${qh('Marca lo que encaje con tu situación','acc')}<div class="accl" id="pac">${Object.entries(ACC).map(([k,v])=>`<button data-a="${k}" aria-pressed="${acc.includes(k)}">${esc(v.l)}</button>`).join('')}</div></details>
 <details class="health" ${les.length?'open':''}><summary>Molestias o zonas a cuidar (opcional)</summary>${qh('¿Alguna zona que prefieras no cargar?','les')}<div class="dw les" id="pl">${Object.entries(LES).map(([k,l])=>`<button data-l="${k}" aria-pressed="${les.includes(k)}">${l}</button>`).join('')}</div></details>
 <details class="health" ${p0.peso?'':'open'}><summary>Datos de salud (opcional)</summary>${qh('¿Para qué sirven?','salud')}
 <div class="f"><label>Edad<input id="pe" inputmode="numeric" value="${p0.edad||''}" placeholder="años"></label><label>Peso (kg)<input id="pp" inputmode="decimal" value="${p0.peso?fmt(p0.peso):''}" placeholder="kg"></label><label>Altura (cm)<input id="pa" inputmode="numeric" value="${p0.altura||''}" placeholder="cm"></label></div>
 <div class="f"><label>Sexo${sel2('psx',{'':'Prefiero no decirlo',h:'Hombre',m:'Mujer'},p0.sexo||'')}</label></div></details>
 <div class="chk"><label><input type="checkbox" id="padj" checked> Ajustar las metas a mi nivel</label>${ib('adj')}</div>${inf('adj')}
 <p class="err" id="err"></p><button class="cta" id="pgo">Ver propuesta</button><div id="rv"></div>
 <button class="sec" id="psaveP">Guardar solo mi perfil</button>
 <p class="small">Si tienes una lesión, dolor o alguna condición médica, consulta con un profesional antes de empezar.</p>`;
 sh.hidden=false;shIn.scrollTop=0;if(focusAcc)setTimeout(()=>$('#dacc').scrollIntoView({block:'start'}),50);
 shIn.onclick=e=>{const b=e.target.closest('.ib');if(!b)return;const p=$('#inf-'+b.dataset.i);p.hidden=!p.hidden;b.setAttribute('aria-expanded',!p.hidden)};
 const tog=(id,attr,getter,setter)=>{$(id).onclick=e=>{const b=e.target.closest(`[${attr}]`);if(!b)return;const k=b.getAttribute(attr),v=getter();const nv=v.includes(k)?v.filter(x=>x!==k):v.concat(k);setter(nv);b.setAttribute('aria-pressed',nv.includes(k))}};
 tog('#pd','data-d',()=>days.map(String),v=>days=v.map(Number));
 tog('#pf','data-f',()=>foco,v=>foco=v);tog('#pl','data-l',()=>les,v=>les=v);tog('#pac','data-a',()=>acc,v=>acc=v);
 $('#pmin').oninput=e=>{$('#pmv').textContent=e.target.value+' min'};
 const read=()=>{const n=(id,lo,hi)=>{const v=num($('#'+id).value);return isNaN(v)||v<lo||v>hi?null:v};
  return{dias:days.slice().sort((a,b)=>a-b),min:+$('#pmin').value,obj:$('#pobj').value,nivel:$('#pniv').value,mat:$('#pmat').value,les:les.slice(),acc:acc.slice(),foco:foco.slice(),edad:n('pe',12,100),peso:n('pp',30,250),altura:n('pa',120,230),sexo:$('#psx').value}};
 $('#psaveP').onclick=()=>{S.cfg.prof=read();saveCfg();closeSh();render();toast('Perfil guardado')};
 $('#pgo').onclick=()=>{const p=read();if(!p.dias.length){$('#err').textContent='Marca al menos un día.';return}if(!p.foco.length){$('#err').textContent='Marca qué quieres trabajar.';return}$('#err').textContent='';
  const old=S.cfg.prof;S.cfg.prof=p;const {plans}=recommend(p),adj=$('#padj').checked;
  const goals={};plans.forEach(pl=>pl.ex.forEach(x=>{if(adj){const g=adjGoal(x.e,p,x.min);if(g)goals[x.e.id]=g}else if(x.min&&x.e.m==='min'&&!S.cfg.goals[x.e.id])goals[x.e.id]={w:0,n:x.min}}));
  const withG=e=>({...e,g:goals[e.id]||e.g});
  const fc=p.edad?Math.round(208-.7*p.edad):null;
  last={p,plans,goals};
  $('#rv').innerHTML=`<h3 style="font-size:22px;margin:16px 0 6px">Tu propuesta: ${plural(plans.length,'rutina','rutinas')}</h3>`+
   (fc?`<p class="small">Pulso máximo estimado: <b>${fc} ppm</b> · cardio suave (zona 2): <b>${Math.round(fc*.6)}–${Math.round(fc*.7)} ppm</b>.</p>`:'')+
   (p.acc.length?`<p class="small">Adaptada a: ${esc(p.acc.map(a=>ACC[a].l.toLowerCase()).join('; '))}.</p>`:'')+
   plans.map(pl=>{const es=pl.ex.map(x=>withG(x.e)),tm=5+pl.ex.reduce((s,x,j)=>s+(x.min&&x.e.m==='min'?x.min:estMin(es[j],p.obj)),0),kc=es.reduce((s,e)=>s+met(e)*(p.peso||70)*estMin(e,p.obj)/60,0);
    return `<div class="rc"><div class="exi"><b>${esc(pl.name)} · ${DW[pl.day]}</b><small>≈ ${mins(tm)} · ~${Math.round(kc/10)*10} kcal${p.peso?'':' (para 70 kg)'}</small><div class="mini">${es.map(e=>`<canvas data-sp="${esc(e.sp)}" title="${esc(e.n)}"></canvas>`).join('')}</div><small>${es.map(e=>esc(e.n)+' ('+esc(txt(e.m,e.g))+')'+(adaptNote(e,p)?' — '+esc(adaptNote(e,p)):'')).join(' · ')}</small></div></div>`}).join('')+
   `<button class="cta" id="psave">Guardar estas rutinas</button><p class="small">Sustituyen a las rutinas recomendadas que tuvieras antes; las tuyas se mantienen.</p>`;
  S.cfg.prof=old;paintThumbs($('#rv'));
  $('#psave').onclick=()=>{S.cfg.prof=last.p;S.cfg.routines=S.cfg.routines.filter(r=>!r.rec).concat(last.plans.map(pl=>({id:'r'+uid(),n:pl.name,ex:pl.ex.map(x=>x.e.id),days:[pl.day],rec:true})));
   Object.assign(S.cfg.goals,last.goals);saveCfg();closeSh();rView=null;setTab('rut');toast('Rutinas guardadas')};
  $('#rv').scrollIntoView({behavior:'smooth',block:'start'})};
}
