/* ---------- tiempo, calorías y perfil ---------- */
const prof=()=>S.cfg.prof||{};
const ISO=new Set(['curl','wrist','raise','front','legext','legcurl','calf','fly','pushdown','triext','abduct','kickback','shrug','skull']);
const MET={run:9.8,walk:4.3,bike:7,swim:7,erg:7,elliptical:5,climb:8.8,hiit:8,ropes:8,box:7.8,rope:11,boxjump:8,dance:6.5,stretch:2.5,foam:2.5,sled:8,carry:6,climber:8,slam:6,plank:3.5,wallsit:3.5,hang:3.5};
function estMin(e,obj){const g=e.g;obj=obj||prof().obj;
 if(e.m==='min')return g.n;
 if(e.m==='km')return g.n*({run:6,walk:12,bike:2.5,swim:25}[e.mov]||8);
 const sets=obj==='fuerza'?4:3,rest=obj==='fuerza'?150:obj==='musculo'?90:60;
 if(e.m==='s')return sets*(g.n+60)/60;
 if(e.m==='wm')return sets*(g.n*1.2+rest)/60;
 return(sets*(g.n*3+rest)+60)/60;}
const met=e=>e.id==='inclinada'?6:MET[e.mov]||(ISO.has(e.mov)?3.5:5);
const kcalOf=(e,mins)=>met(e)*(prof().peso||70)*mins/60;
const workS=e=>e.m==='s'?e.g.n:e.m==='min'?e.g.n*60:e.m==='km'?estMin(e)*60:e.m==='wm'?e.g.n*1.2:e.g.n*3;
const exMin=(r,e,obj)=>r.circ?r.circ*(workS(e)+15)/60:estMin(e,obj);
function rMin(r,obj){const l=r.ex.map(exById).filter(Boolean);return 5+l.reduce((s,e)=>s+exMin(r,e,obj),0)+(r.circ?(r.circ-1)*1:0)}
function rKcal(r){return r.ex.map(exById).filter(Boolean).reduce((s,e)=>s+kcalOf(e,exMin(r,e)),0)+kcalOf({mov:'walk'},5)}
const fmtName=r=>r.circ?`Circuito de ${r.circ} vueltas`:'Series normales';
const mins=m=>{if(m<1)return'menos de 1 min';m=Math.round(m);return m>=60?`${Math.floor(m/60)} h ${m%60?String(m%60).padStart(2,'0')+' min':''}`.trim():`${m} min`};
function realAvg(rid){const l=S.ses.filter(s=>s.rid===rid&&s.t1-s.t0>18e4&&s.t1-s.t0<18e6);return l.length?{m:l.reduce((a,s)=>a+(s.t1-s.t0),0)/l.length/6e4,n:l.length}:null}
const fcmax=()=>prof().edad?Math.round(208-.7*prof().edad):null;
