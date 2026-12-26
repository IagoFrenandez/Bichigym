/* Bichigym · conexión con Firebase (cuenta de Google y sincronización) y modo invitado */
const CFG=window.FIREBASE_CONFIG;
const LS='bichario.v1',WK='bichario.modo';
const $n=s=>document.querySelector(s);
function modal(html){let m=$n('#nbModal');if(!m){m=document.createElement('div');m.id='nbModal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');document.body.appendChild(m)}
 m.innerHTML=`<div class="nbBox">${html}</div>`;m.hidden=false;m.onclick=e=>{if(e.target===m&&m.dataset.closable)closeModal()};return m}
function closeModal(){const m=$n('#nbModal');if(m)m.hidden=true}
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let fb=null,auth=null,fs=null,user=null;
async function boot(){
 if(!CFG||!CFG.apiKey){window.__nubeReady(null);setAccBtn();return}
 try{fb=await import('./vendor/firebase.js')}catch(e){window.__nubeReady(null);setAccBtn('offline');return}
 const app=fb.initializeApp(CFG);auth=fb.getAuth(app);
 try{fs=fb.initializeFirestore(app,{localCache:fb.persistentLocalCache({tabManager:fb.persistentMultipleTabManager()}),ignoreUndefinedProperties:true})}
 catch(e){fs=fb.initializeFirestore(app,{ignoreUndefinedProperties:true})}
 try{await fb.getRedirectResult(auth)}catch(e){showErr(e)}
 fb.onAuthStateChanged(auth,u=>{const first=user===null&&!boot.done;boot.done=true;
  if(first){user=u;window.__nubeReady(u?api:null);setAccBtn();if(!u&&!localStorage.getItem(WK))welcome();return}
  if(!!u!==!!user||(u&&user&&u.uid!==user.uid)){location.reload()}});
}
const api={use:async n=>{
 if(n==='db')return{collection:p=>({onSnapshot:(cb,err)=>fb.onSnapshot(fb.collection(fs,p),cb,err),get:()=>fb.getDocs(fb.collection(fs,p))}),
  doc:p=>({set:v=>fb.setDoc(fb.doc(fs,p),v),delete:()=>fb.deleteDoc(fb.doc(fs,p)),get:()=>fb.getDoc(fb.doc(fs,p))})};
 if(n==='user')return{id:async()=>user&&user.uid};
 if(n==='downloads')return DL;
 return null}};
/* guardar o compartir archivos sin Claude */
const DL={save:async({filename,data})=>{const blob=data instanceof Blob?data:new Blob([data]);const file=new File([blob],filename,{type:blob.type||'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});return{status:'saved'}}catch(e){if(e&&e.name==='AbortError')throw{code:'declined',message:'cancelado'}}}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);return{status:'saved'}}};
window.__bicharioDL=DL;
/* botón de cuenta en la cabecera */
function setAccBtn(st){const b=$n('#accB');if(!b)return;
 if(!CFG||!CFG.apiKey){b.hidden=true;return}b.hidden=false;
 if(st==='offline'){b.textContent='Invitado';b.title='Sin conexión: no se puede entrar ahora';return}
 const nm=user?(user.displayName||user.email||'Tu cuenta'):'';b.textContent=user?(nm.trim()[0]||'?').toUpperCase():'Invitado';b.classList.toggle('in',!!user);b.setAttribute('aria-label',user?`Cuenta: ${nm}`:'Modo invitado: entrar con Google');
 b.onclick=()=>user?accountSheet():welcome(true)}
function welcome(again){const m=modal(`<h2>Bichigym</h2>
 <p>Entra con Google para guardar tus bichos en tu cuenta y verlos en todos tus dispositivos. O úsalo como invitado: todo se queda solo en este navegador.</p>
 <button class="nbGo" id="nbIn">Entrar con Google</button>
 <button class="nbSec" id="nbGuest">${again?'Seguir como invitado':'Usar como invitado'}</button>
 <p class="nbSmall">Si ya tienes datos como invitado y tu cuenta está vacía, se suben a tu cuenta al entrar. Si tu cuenta ya tiene datos, se usan los de la cuenta.</p>`);
 m.dataset.closable=again?'1':'';
 $n('#nbIn').onclick=signIn;$n('#nbGuest').onclick=()=>{localStorage.setItem(WK,'invitado');closeModal()}}
async function signIn(){const b=$n('#nbIn');if(b){b.disabled=true;b.textContent='Abriendo Google…'}
 const pr=new fb.GoogleAuthProvider();pr.setCustomParameters({prompt:'select_account'});
 try{await fb.signInWithPopup(auth,pr);localStorage.setItem(WK,'cuenta')}
 catch(e){const c=e&&e.code||'';
  if(/popup-blocked|operation-not-supported|web-storage-unsupported/.test(c)){localStorage.setItem(WK,'cuenta');return fb.signInWithRedirect(auth,pr)}
  if(!/popup-closed|cancelled-popup/.test(c))showErr(e);if(b){b.disabled=false;b.textContent='Entrar con Google'}}}
function accountSheet(){const nm=user.displayName||'',em=user.email||'';const m=modal(`<h2>Tu cuenta</h2>
 <p><b>${esc(nm)}</b>${em?`<br><span class="nbSmall">${esc(em)}</span>`:''}</p>
 <p class="nbSmall">Tus bichos, terrarios y entrenos se sincronizan entre los dispositivos donde entres con esta cuenta.</p>
 <button class="nbSec" id="nbOut">Cerrar sesión en este dispositivo</button><button class="nbGo" id="nbClose">Listo</button>`);
 m.dataset.closable='1';$n('#nbClose').onclick=closeModal;
 $n('#nbOut').onclick=async()=>{const b=$n('#nbOut');if(!b.dataset.armed){b.dataset.armed='1';b.textContent='¿Seguro? Se borra la copia de este dispositivo';return}
  localStorage.removeItem(LS);localStorage.setItem(WK,'invitado');await fb.signOut(auth);location.reload()}}
function showErr(e){const c=(e&&e.code)||'';let t='No se pudo entrar con Google. Inténtalo de nuevo.';
 if(/unauthorized-domain/.test(c))t='Este dominio no está autorizado en Firebase. Añádelo en Authentication › Settings › Authorized domains.';
 if(/network-request-failed/.test(c))t='Sin conexión. Vuelve a intentarlo cuando tengas internet.';
 const m=modal(`<h2>Algo ha fallado</h2><p>${esc(t)}</p><button class="nbGo" id="nbOk">Vale</button>`);m.dataset.closable='1';$n('#nbOk').onclick=closeModal}
boot();
