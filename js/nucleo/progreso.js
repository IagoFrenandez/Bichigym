/* ---------- estado, metas y progreso ---------- */
let S={cfg:{goals:{},custom:[],routines:[]},bugs:[],atts:[]};
const exs=()=>BASE.concat((S.cfg.custom||[]).map(c=>({eq:'corporal',mov:'',...c,cat:OLDCAT[c.cat]||c.cat||'cardio',mine:true}))).map(e=>({...e,g:(S.cfg.goals||{})[e.id]||e.g}));
const exById=id=>exs().find(e=>e.id===id);
const txt=(m,v)=>m==='wr'?`${fmt(v.w)} kg × ${v.n} reps`:m==='wm'?`${fmt(v.w)} kg × ${fmt(v.n)} m`:`${fmt(v.n)} ${MU[m]}`;
const e1=v=>v.w*(1+v.n/30);
const score=(m,v)=>m==='wr'?(v.w>0?e1(v):v.n):m==='wm'?v.w*v.n:v.n;
function judge(m,g,v){
 let ok,ratio,miss=[];
 if(hasW(m)){ok=v.w>=g.w&&v.n>=g.n;ratio=score(m,v)/Math.max(.1,score(m,g));if(v.w<g.w)miss.push(fmt(g.w-v.w)+' kg');if(v.n<g.n)miss.push(fmt(g.n-v.n)+' '+MU[m])}
 else{ratio=v.n/Math.max(.1,g.n);ok=ratio>=1;if(!ok)miss.push(fmt(g.n-v.n)+' '+MU[m])}
 return{ok,ratio,gold:ok&&ratio>=(m==='wr'?1.08:1.15),miss:miss.join(' y ')};
}
function steps(m,g){
 if(m==='wr')return[{l:'+2,5 kg',g:{w:g.w+2.5,n:g.n}},{l:'+1 rep',g:{w:g.w,n:g.n+1}}];
 if(m==='wm')return[{l:'+5 kg',g:{w:g.w+5,n:g.n}},{l:'+10 m',g:{w:g.w,n:g.n+10}}];
 if(m==='r'){const i=Math.max(1,Math.round(g.n*.05));return[{l:`+${i} ${i===1?'rep':'reps'}`,g:{w:0,n:g.n+i}}]}
 if(m==='s')return[{l:'+5 s',g:{w:0,n:g.n+5}}];
 if(m==='km')return[{l:'+0,5 km',g:{w:0,n:g.n+.5}}];
 return[{l:'+2 min',g:{w:0,n:g.n+2}}];
}
const attsOn=k=>S.atts.filter(a=>dk(a.t)===k);
const exStatus=(id,k)=>{const a=attsOn(k).filter(x=>x.ex===id);return a.some(x=>x.ok)?'ok':a.length?'no':'pe'};
function streak(){const days=new Set(S.atts.filter(a=>a.ok).map(a=>dk(a.t)));let d=new Date(),n=0;if(!days.has(dk(d)))d.setDate(d.getDate()-1);while(days.has(dk(d))){n++;d.setDate(d.getDate()-1)}return n}
/* progreso respecto a otros días */
const bestOf=l=>l.reduce((b,a)=>!b||score(a.m,a.val)>score(b.m,b.val)?a:b,null);
function prevDay(exId,k){const l=S.atts.filter(a=>a.ex===exId&&dk(a.t)<k);if(!l.length)return null;const dmax=l.reduce((m,a)=>dk(a.t)>m?dk(a.t):m,'');return bestOf(l.filter(a=>dk(a.t)===dmax))}
function diff(m,a,b){
 const sa=score(m,a),sb=score(m,b),s=Math.abs(sa-sb)<1e-6?0:sa>sb?1:-1,sg=x=>(x>0?'+':'−')+fmt(Math.abs(x));
 if(!s&&!(hasW(m)&&(a.w!==b.w||a.n!==b.n)))return{s:0,t:'igual'};
 if(hasW(m)){const dw=a.w-b.w,dn=a.n-b.n;
  if(dw&&!dn)return{s,t:sg(dw)+' kg'};if(!dw&&dn)return{s,t:sg(dn)+' '+MU[m]};
  if(m==='wr'&&a.w>0&&b.w>0){const p=Math.round((sa/sb-1)*100);return{s,t:(p>=0?'+':'−')+Math.abs(p)+' % fuerza estimada'}}
  return{s,t:`${sg(dw)} kg, ${sg(dn)} ${MU[m]}`}}
 return{s,t:sg(a.n-b.n)+' '+MU[m]};
}
const arrow=d=>d.s>0?`<span class="pill ok">▲ ${esc(d.t)}</span>`:d.s<0?`<span class="pill no">▼ ${esc(d.t)}</span>`:`<span class="pill pe">= igual</span>`;
function trend(exId){const l=S.atts.filter(a=>a.ex===exId);if(!l.length)return null;const last=l.reduce((m,a)=>a.t>m.t?a:m),k=dk(last.t),best=bestOf(l.filter(a=>dk(a.t)===k)),p=prevDay(exId,k);return p?{d:diff(best.m,best.val,p.val),k:dk(p.t)}:null}
