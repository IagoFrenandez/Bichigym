/* ---------- guardado ---------- */
const LS='bichario.v1';let DB=null;
function fixCfg(c){c=c||{};return{goals:{...(c.goals||{})},custom:[...(c.custom||[])],routines:[...(c.routines||[])],prof:c.prof?{...c.prof}:null,active:c.active||null,body:c.body||'',food:c.food??5,seen:[...(c.seen||[])],pend:{...(c.pend||{})},ter:{own:[...((c.ter&&c.ter.own)||['tarro'])],cur:(c.ter&&c.ter.cur)||'tarro'},inv:{...(c.inv||{})},place:Object.fromEntries(Object.entries(c.place||{}).map(([k,l])=>[k,(l||[]).map(d=>({...d}))])),vis:c.vis?{...c.vis}:null}}
S.ses=[];
function loadLocal(){try{const j=JSON.parse(localStorage.getItem(LS)||'null');if(j&&j.cfg)S={cfg:fixCfg(j.cfg),bugs:j.bugs||[],atts:j.atts||[],ses:j.ses||[]}}catch(e){}}
function saveLocal(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
function put(id,obj){saveLocal();if(!DB)return;try{const p=DB.db.doc(DB.base+'/'+id).set(obj);if(p&&p.catch)p.catch(()=>setSync('No se pudo guardar en tu cuenta; queda en este dispositivo'))}catch(e){}}
const saveCfg=()=>put('cfg',{kind:'cfg',...S.cfg});
function setSync(t){$('#sync').textContent=t}
function applySnap(snap){
 const docs=snap.docs||[],cache=!!(snap.metadata&&snap.metadata.fromCache);
 if(!docs.length){
  if(cache)return;
  const c=S.cfg;if(S.bugs.length||S.atts.length||S.ses.length||c.custom.length||c.routines.length||c.prof||Object.keys(c.goals).length){saveCfg();S.bugs.forEach(b=>put(b.id,b));S.atts.forEach(a=>put(a.id,a));S.ses.forEach(a=>put(a.id,a))}
  setSync('Guardado en tu cuenta');return;
 }
 const ns={cfg:fixCfg(),bugs:[],atts:[],ses:[]};
 docs.forEach(d=>{const v=d.data&&d.data();if(!v)return;const id=d.id||v.id;
  if(v.kind==='cfg')ns.cfg=fixCfg(v);else if(v.kind==='bug')ns.bugs.push({...v,id});else if(v.kind==='att')ns.atts.push({...v,id});else if(v.kind==='ses')ns.ses.push({...v,id})});
 ns.bugs.sort((a,b)=>a.t-b.t);ns.atts.sort((a,b)=>b.t-a.t);ns.ses.sort((a,b)=>b.t0-a.t0);
 try{if(EDIT){ns.cfg.place=S.cfg.place;ns.cfg.inv=S.cfg.inv}}catch(e){}
 S=ns;saveLocal();refresh();setSync('Guardado en tu cuenta');
}
async function initDb(){
 try{
  const C=window.claude;if(!C||!C.use)return;
  const db=await C.use('db');const us=await C.use('user');if(!db||!us)return;
  const id=await us.id();if(!id)return;
  DB={db,base:'data/users/'+id,uid:id};
  const to=setTimeout(()=>setSync('Sin conexión con tu cuenta: guardado en este dispositivo'),10000);
  db.collection(DB.base).onSnapshot(s=>{clearTimeout(to);applySnap(s)},()=>{clearTimeout(to);setSync('Sin conexión con tu cuenta: guardado en este dispositivo')});
 }catch(e){}
}
