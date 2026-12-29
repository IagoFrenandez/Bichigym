/* ---------- ayuda: guía paso a paso y explicación ---------- */
const TUK='bichigym.tuto';
const TUTO=[
 {t:'¡Bienvenido a Bichigym!',p:'Entrena, cumple tus metas y captura bichos. Cada ejercicio tiene su bicho y, si llegas a la meta, lo atrapas y se va a vivir a tu terrario. Te lo enseño en un minuto.'},
 {s:'#terra',t:'Tu terrario',p:'Aquí viven tus bichos. Toca uno para verlo, darle de comer, cambiarle el nombre o mudarlo. Toca la tierra para echar comida.'},
 {s:'#tbar',t:'Tus terrarios',p:'Cada terrario tiene 25 plazas. Si tienes varios, cambia con las flechas; una manzanita en la flecha avisa de que hay bichos con hambre en otro.'},
 {s:'#feedRow',t:'La comida',p:'Cada intento que registras da 1 de comida, aunque no llegues a la meta. Un bicho tarda unos 4 días en pasar hambre: ¡no te olvides de alimentarlo!'},
 {s:'#tAct',t:'Tienda, decorar y compartir',p:'Con la comida compras decoraciones y terrarios nuevos. «Decorar» las coloca, y «Compartir» crea una postal de tu terrario.'},
 {s:'.search',t:'Elige un ejercicio',p:'Busca o filtra entre unos 170 ejercicios. Ábrelo para ver cómo se hace, qué músculos trabaja y tu última marca.'},
 {s:'#exList li',t:'Registra y captura',p:'Dentro del ejercicio apunta lo que has hecho. Si cumples la meta, aparece el bote y capturas el bicho. Después puedes subir la meta.'},
 {s:'.tabs',t:'Más cosas',p:'En «Rutinas» creas rutinas o pides una recomendada según tu tiempo y tus limitaciones. «Días» guarda tu historial y la «Bichodex» las 25 especies.'},
 {s:'#helpB',t:'Siempre a mano',p:'Toca este botón cuando quieras volver a ver la guía o leer cómo funciona cada cosa. ¡A por el primer bicho!'}];
let tuI=0;
function tuShow(){const st=TUTO[tuI],el=st.s&&document.querySelector(st.s),vis=el&&el.offsetParent!==null&&el.getClientRects().length;
 $('#tuto').hidden=false;$('#tuT').textContent=st.t;$('#tuP').textContent=st.p;$('#tuN').textContent=`${tuI+1}/${TUTO.length}`;
 $('#tuBack').hidden=tuI===0;$('#tuNext').textContent=tuI===TUTO.length-1?'¡Empezar!':'Siguiente';$('#tuSkip').hidden=tuI===TUTO.length-1;
 const hole=$('#tuHole'),box=$('#tuBox');
 const place=()=>{if(!vis){hole.className='none';hole.style.cssText='';box.style.top=Math.max(20,(innerHeight-box.offsetHeight)/2)+'px';return}
  const r=el.getBoundingClientRect(),pad=6,top=Math.max(4,r.top-pad),bot=Math.min(innerHeight-4,r.bottom+pad);hole.className='';
  hole.style.cssText=`left:${Math.max(4,r.left-pad)}px;top:${top}px;width:${Math.min(innerWidth-8,r.width+pad*2)}px;height:${Math.max(20,bot-top)}px`;
  const bh=box.offsetHeight,below=innerHeight-bot,above=top;box.style.top=(below>=bh+16?bot+12:above>=bh+16?top-bh-12:Math.max(12,innerHeight-bh-12))+'px'};
 if(vis){const r=el.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-180)el.scrollIntoView({block:r.height>innerHeight*.5?'start':'center'});setTimeout(place,320)}place();
 $('#tuNext').focus()}
function tuStart(){closeSh();exitEdit&&exitEdit(true);sel=null;$('#card').hidden=true;if(tab!=='train')setTab('train');tuI=0;tuShow()}
function tuEnd(){$('#tuto').hidden=true;try{localStorage.setItem(TUK,'1')}catch(e){}window.scrollTo({top:0,behavior:'smooth'})}
$('#tuNext').onclick=()=>{if(tuI<TUTO.length-1){tuI++;tuShow()}else tuEnd()};
$('#tuBack').onclick=()=>{if(tuI>0){tuI--;tuShow()}};
$('#tuSkip').onclick=tuEnd;
addEventListener('resize',()=>{if(!$('#tuto').hidden)tuShow()});
addEventListener('keydown',e=>{if($('#tuto').hidden)return;if(e.key==='Escape')tuEnd();if(e.key==='ArrowRight')$('#tuNext').click();if(e.key==='ArrowLeft')$('#tuBack').click()});
function openHelp(){shIn.innerHTML=`<div class="st"><div><h3>Ayuda</h3><p>Cómo funciona Bichigym.</p></div><button class="x" aria-label="Cerrar">×</button></div>
 <button class="cta" id="hTuto">Ver la guía paso a paso</button>
 <div class="faq">
 <details open><summary>Capturar bichos</summary><p>Abre un ejercicio, apunta lo que has hecho y, si llegas a la meta, capturas su bicho. Si la superas con margen, sale dorado. Cada bicho es único: cambia de color, de forma y de personalidad. Al capturarlo eliges si te lo quedas (y en qué terrario) o lo cambias por comida.</p></details>
 <details><summary>Comida y hambre</summary><p>Cada intento registrado da 1 de comida, y cambiar un bicho da 3 o más. Un bicho lleno tarda unos 4 días en vaciarse y, si pasa un día más sin comer, muere y hay que retirarlo. Dale de comer desde su ficha o toca la tierra para echar comida: solo acuden los que tienen hambre.</p></details>
 <details><summary>Terrarios, tienda y decoraciones</summary><p>Cada terrario tiene 25 plazas. En la tienda compras más terrarios (cada especie tiene uno favorito, donde pasa menos hambre) y decoraciones que los bichos usan: setas para dormir, flores para libar, comederos… Con «Decorar» las colocas: toca una para elegirla, arrástrala, y su X roja la quita.</p></details>
 <details><summary>Rutinas y recomendaciones</summary><p>En «Rutinas» puedes crear las tuyas, usar plantillas o pedir una recomendación según tus días, tu tiempo, lo que quieres trabajar, lesiones y opciones de accesibilidad.</p></details>
 <details><summary>Progreso</summary><p>Al abrir un ejercicio ves tu última marca y si has mejorado respecto al día anterior. En «Días» tienes tu historial y tu racha.</p></details>
 <details><summary>Compartir y visitas</summary><p>«Compartir» crea una postal de tu terrario. Si activas las visitas, otras personas pueden ver ese terrario, pero nunca tus entrenamientos ni tus datos de salud.</p></details>
 </div>`;
 sh.hidden=false;$('#hTuto').onclick=tuStart}
$('#helpB').onclick=openHelp;
/* primera vez: ofrecer la guía cuando no haya datos y no esté abierto el aviso de cuenta */
function tuOffer(){let seen='1';try{seen=localStorage.getItem(TUK)}catch(e){}
 if(seen||S.bugs.length||S.atts.length)return;const nb=document.getElementById('nbModal');if((nb&&!nb.hidden)||!sh.hidden||!$('#tuto').hidden||!$('#cap').hidden)return setTimeout(tuOffer,1500);
 shIn.innerHTML=`<div class="st"><div><h3>¿Es tu primera vez?</h3><p>Te enseño cómo funciona Bichigym en un minuto.</p></div><button class="x" aria-label="Cerrar">×</button></div>
 <button class="cta" id="oYes">Ver la guía</button><button class="sec" id="oNo">Ahora no</button><p class="small">Puedes verla cuando quieras con el botón <b>?</b> de arriba.</p>`;
 sh.hidden=false;$('#oYes').onclick=tuStart;$('#oNo').onclick=()=>{try{localStorage.setItem(TUK,'1')}catch(e){}closeSh()};
 shIn.querySelector('.x').addEventListener('click',()=>{try{localStorage.setItem(TUK,'1')}catch(e){}})}
setTimeout(tuOffer,1500);

const goTab=t=>{closeSh();setTab(t);const tb=document.querySelector('.tabs');if(tb&&tb.getBoundingClientRect().top>innerHeight*.6)tb.scrollIntoView({behavior:'smooth',block:'start'})};
$('#cBugs').onclick=()=>{closeSh();$('#tw').scrollIntoView({behavior:'smooth',block:'start'})};
$('#cSp').onclick=()=>goTab('dex');$('#cGold').onclick=()=>goTab('dex');$('#cStreak').onclick=()=>goTab('days');
