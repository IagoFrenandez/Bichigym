/* ---------- temporizador para ejercicios de tiempo (segundos o minutos) ---------- */
const TMR={iv:0,acc:0,t0:0,prep:0,goal:0,m:'s',done:false,lock:null,ac:null};
const hasTimer=e=>e.m==='s'||e.m==='min';
const tClock=s=>{s=Math.max(0,Math.floor(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,'0');return h?`${h}:${String(m).padStart(2,'0')}:${x}`:`${m}:${x}`};
const tmrHTML=e=>hasTimer(e)?`<div class="box tmr" id="tmr"><b>Temporizador</b>
 <div class="tmrT" id="tmrT" role="timer" aria-live="off">0:00</div>
 <div class="bar"><i id="tmrBar" style="width:0%"></i></div>
 <p class="small" id="tmrS"></p>
 <div class="tmrB"><button class="go" id="tmrGo">Empezar</button><button class="sm" id="tmrEnd" hidden>Terminar</button><button class="sm" id="tmrRe" hidden>Reiniciar</button></div></div>`:'';
function tmrBeep(f,d){try{const a=TMR.ac||(TMR.ac=new(window.AudioContext||window.webkitAudioContext)());if(a.state==='suspended')a.resume();
 const o=a.createOscillator(),g=a.createGain();o.frequency.value=f;o.connect(g);g.connect(a.destination);const t=a.currentTime;
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.start(t);o.stop(t+d+.02)}catch(err){}}
const tmrVib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(err){}};
async function tmrWake(on){try{if(on&&!TMR.lock&&navigator.wakeLock)TMR.lock=await navigator.wakeLock.request('screen');else if(!on&&TMR.lock){TMR.lock.release();TMR.lock=null}}catch(err){}}
const tmrSec=()=>(TMR.acc+(TMR.t0?Date.now()-TMR.t0:0))/1000;
const tmrOn=()=>!!TMR.t0||TMR.prep>0;
function tmrDraw(){const T=$('#tmrT');if(!T)return stopTimer();
 if(TMR.prep>0){T.textContent=String(TMR.prep);T.className='tmrT prep';$('#tmrS').textContent='Prepárate…';return}
 const s=tmrSec(),u=Math.min(1,s/TMR.goal);T.textContent=tClock(s);T.className='tmrT'+(TMR.done?' ok':'');
 $('#tmrBar').style.width=(u*100)+'%';$('#tmrBar').classList.toggle('ok',TMR.done);
 $('#tmrS').textContent=TMR.done?`¡Meta cumplida! Sigue si puedes y pulsa «Terminar».`:`Meta: ${tClock(TMR.goal)} · faltan ${tClock(Math.ceil(TMR.goal-s))}`;
 if(!TMR.done&&s>=TMR.goal){TMR.done=true;tmrBeep(880,.25);setTimeout(()=>tmrBeep(1320,.4),260);tmrVib([200,100,300]);tmrDraw()}}
function tmrButtons(){const go=$('#tmrGo');if(!go)return;const started=tmrOn()||TMR.acc>0;
 go.textContent=tmrOn()?'Pausar':TMR.acc>0?'Seguir':'Empezar';$('#tmrEnd').hidden=!started;$('#tmrRe').hidden=tmrOn()||!TMR.acc}
function tmrTick(){if(TMR.prep>0)return;tmrDraw()}
function tmrRun(){TMR.t0=Date.now();clearInterval(TMR.iv);TMR.iv=setInterval(tmrTick,200);tmrWake(true);tmrButtons();tmrDraw()}
function tmrPause(){if(TMR.prep>0){TMR.prep=0;clearInterval(TMR.iv)}if(TMR.t0){TMR.acc+=Date.now()-TMR.t0;TMR.t0=0}clearInterval(TMR.iv);tmrWake(false);tmrButtons();tmrDraw()}
function tmrStart(){
 if(TMR.m==='s'&&!TMR.acc){TMR.prep=3;tmrBeep(660,.12);tmrDraw();tmrButtons();clearInterval(TMR.iv);
  TMR.iv=setInterval(()=>{TMR.prep--;if(TMR.prep>0){tmrBeep(660,.12);tmrDraw()}else{tmrBeep(990,.3);tmrVib(150);tmrRun()}},1000);tmrWake(true)}
 else tmrRun()}
function tmrFill(){const s=tmrSec(),inp=$('#vn');if(!inp||s<1)return;
 inp.value=TMR.m==='s'?String(Math.round(s)):fmt(Math.round(s/60*10)/10);
 inp.classList.add('flash');setTimeout(()=>inp.classList.remove('flash'),1200);inp.scrollIntoView({behavior:'smooth',block:'center'})}
function stopTimer(){clearInterval(TMR.iv);TMR.iv=0;TMR.t0=0;TMR.acc=0;TMR.prep=0;TMR.done=false;tmrWake(false)}
function bindTimer(e){stopTimer();if(!hasTimer(e)||!$('#tmr'))return;
 TMR.m=e.m;TMR.goal=Math.max(1,e.m==='s'?e.g.n:e.g.n*60);
 $('#tmrGo').onclick=()=>{tmrOn()?tmrPause():tmrStart()};
 $('#tmrEnd').onclick=()=>{tmrPause();tmrFill();$('#tmrRe').hidden=false};
 $('#tmrRe').onclick=()=>{stopTimer();tmrButtons();tmrDraw()};
 tmrButtons();tmrDraw()}
/* al cambiar la meta, el temporizador usa la nueva */
function timerGoal(e,g){if(hasTimer(e)&&$('#tmr')){TMR.goal=Math.max(1,e.m==='s'?g.n:g.n*60);TMR.done=tmrSec()>=TMR.goal;tmrDraw()}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&TMR.t0){tmrWake(true);tmrDraw()}});
