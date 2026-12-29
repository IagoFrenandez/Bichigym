/* ---------- utilidades ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rand=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const fmt=n=>String(Math.round(n*100)/100).replace('.',',');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const dk=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const todayK=()=>dk(Date.now());
const kDate=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
const dstr=t=>new Date(t).toLocaleDateString('es-ES',{day:'numeric',month:'short'});
const cap1=s=>s.charAt(0).toUpperCase()+s.slice(1);
const dlong=k=>kDate(k).toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'});
const wd=k=>(kDate(k).getDay()+6)%7;
const DW=['L','M','X','J','V','S','D'];
const plural=(n,a,b)=>`${n} ${n===1?a:b}`;
