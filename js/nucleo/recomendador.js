/* ---------- recomendador ---------- */
const SLOT={
 squat:['sentadilla','goblet','prensa','hack','sentmanc','sentmulti','sentaire','pared'],
 hinge:['rumano','muerto','rumanomanc','unapierna','hipthrust','puente'],
 lunge:['bulgara','zancadas','stepup','zancadaatras','zancadalat'],
 glute:['hipthrust','hipmaq','puente','patadapolea','abductora','patadaburro','almejas'],
 ham:['femoral','femoralsent','rumanomanc','puenteuna','nordico'],
 quad:['cuadriceps','prensa','sentaire','pared'],
 calf:['gemelos','gemelosmanc','gemelossent','gemelouna'],
 hpush:['banca','bancamanc','pressmaq','flexiones','flexinclinadas'],
 ipush:['inclinado','inclinadobarra','pressmaq','flexinclinadas'],
 vpush:['pressmanc','militar','pressmaqhombro','arnold','landmine','pike'],
 fly:['cruce','aperturas','pecdeck'],
 lat:['laterales','lateralpolea'],
 vpull:['jalon','dominadas','dombanda','chinup','jalonestrecho','remoinvertido'],
 hpull:['remopolea','remomanc','remo','remomaq','remot','remoinvertido'],
 rear:['facepull','pajaros','pecinverso'],
 bi:['curl','martillo','curlbarra','curlpolea','curlbanda'],
 tri:['pushdown','triceps','fondosbanco','flexdiamante','patadatri'],
 core:['plancha','deadbug','pallof','planchalat','rueda','elevpiernas','abdos','birddog','crunchbici']
};
const DAYT={full:['squat','hpush','hpull','hinge','vpush','vpull','core','lunge','bi','tri'],upper:['hpush','hpull','vpush','vpull','lat','bi','tri','rear','fly'],lower:['squat','hinge','lunge','ham','calf','glute','core','quad'],
 push:['hpush','ipush','vpush','lat','tri','fly','core'],pull:['vpull','hpull','rear','bi','hinge','core'],legs:['squat','hinge','lunge','ham','glute','calf','core'],
 glute:['glute','hinge','lunge','glute2','ham','core'],core:['core','core2','obl','core3','lumbar','core']};
Object.assign(SLOT,{glute2:['abductora','patadapolea','almejas','patadaburro','puenteuna'],core2:['rueda','elevpiernas','abdos','elevcolgado','crunchpolea'],obl:['lenador','pallof','twist','planchalat','crunchbici'],core3:['deadbug','hollow','escaladores','plancha'],lumbar:['birddog','superman','hiper']});
const DAYN={full:'Cuerpo completo',upper:'Torso',lower:'Pierna',push:'Empuje',pull:'Tirón',legs:'Pierna',glute:'Glúteo',core:'Core',cardio:'Cardio',movil:'Movilidad'};
const FOCO={full:'Cuerpo completo',upper:'Tren superior',lower:'Tren inferior',glute:'Glúteo',core:'Core',fuerza:'Fuerza',cardio:'Cardio',estirar:'Estirar y movilidad'};
const CARDIO_PREF=['eliptica','bici','correr','natacion','hiit','caminata','correrkm','bicikm'];const FIN_PREF=['remoergo','escaladora','inclinada','assault','comba','jacks','escaleras'];
const AVOID={rodilla:['sentadilla','sentmulti','stepup','pistol','sissy','saltocajon','comba','burpees','sprints','jacks','zancadabarra','zancadas','bulgara','zancadalat','frontal','hack','cuadriceps','hiit','tabata','correr','correrkm','escaladores'],
 espalda:['muerto','sumo','goodmorning','remo','pendlay','remot','sentadilla','frontal','zancadabarra','hiper','situp','vups','slam','kettlebell','militar','pushpress','rueda','twist','toes','encogbarra'],
 hombro:['militar','pushpress','pike','fondos','fondospecho','fondosbanco','remomenton','frances','dominadas','chinup','domlastre','banca','inclinadobarra','declinado','cerrado','landmine','pullover','triceps','arnold'],
 muneca:['flexiones','flexinclinadas','flexdiamante','pike','plancha','planchalat','escaladores','frontal','curlbarra','curlmuneca','curlmunecainv','rueda','burpees','fondos','fondosbanco','birddog']};
const KNEE=['muerto','sumo','sentadilla','frontal','goblet','sentmanc','sentmulti','hack','sentaire','sissy','pistol','prensa','pared','zancadas','zancadabarra','zancadaatras','zancadalat','bulgara','stepup','hipthrust','hipmaq','puente','abductora','aductora','burpees','saltocajon','jacks','comba','sprints','correr','correrkm','hiit','tabata','bici','bicikm','spinning','assault','remoergo','eliptica','escaladora','escaleras','rocodromo','deadbug','crunchbici','escaladores','patadaburro','birddog','nordico','trineo','zumba','aerobic','kettlebell','pullthrough','gemelosprensa'];
const FLOOR=['plancha','planchalat','hollow','deadbug','abdos','situp','vups','rueda','elevpiernas','crunchbici','superman','birddog','flexiones','flexdiamante','pike','puente','puenteuna','almejas','patadaburro','nordico','escaladores','burpees','twist','yoga','pilates','foam'];
const SILLA=new Set(['pallof','lenador','twist','crunchmaq','crunchpolea','cuerdas','boxeo','natacion','natacionkm','aquagym','slam','estiramientos','yoga','colgarse','curlmuneca','curlmunecainv']);
const SILLA_NO=['flexiones','flexinclinadas','flexdiamante','pike','fondos','fondospecho','fondosbanco','remo','pendlay','remot','remoinvertido','militar','pushpress','landmine','encogbarra','granjero','domlastre','curlbarra','curlz','curlinverso'];
const ONEARM=['flexiones','flexinclinadas','flexdiamante','pike','fondos','fondospecho','fondosbanco','dominadas','chinup','dombanda','domlastre','colgarse','remoinvertido','plancha','hollow','rueda','escaladores','burpees','cuerdas','remoergo','elevcolgado','toes','birddog','superman'];
const ACC={pierna:{l:'No puedo doblar una pierna',bad:KNEE},rodillas:{l:'No puedo doblar ninguna rodilla',bad:KNEE.concat(['cuadriceps','femoral','femoralsent','puenteuna','gemelossent','situp','abdos'])},
 silla:{l:'Uso silla de ruedas o entreno sentado'},brazo:{l:'Solo puedo usar bien un brazo',bad:ONEARM},equilibrio:{l:'Me cuesta mantener el equilibrio',bad:['pistol','bulgara','unapierna','stepup','zancadas','zancadabarra','zancadaatras','zancadalat','sissy','gemelouna','saltocajon','jacks','burpees','comba','slam','escaladores','rocodromo','kettlebell','trineo','granjero']},
 suelo:{l:'Me cuesta tumbarme en el suelo y levantarme',bad:FLOOR},impacto:{l:'Necesito evitar saltos e impactos',bad:['saltocajon','jacks','burpees','comba','sprints','correr','correrkm','hiit','tabata','slam','escaladores','boxeo','kick']}};
const ADAPT={pierna:{cuadriceps:'Hazlo solo con la pierna que dobla.',femoral:'Hazlo solo con la pierna que dobla.',femoralsent:'Hazlo solo con la pierna que dobla.',gemelossent:'Hazlo solo con la pierna que dobla.',puenteuna:'Apoya la pierna que dobla y deja la otra estirada.',rumano:'Encaja bien: se hace con las piernas casi estiradas.',rumanomanc:'Encaja bien: se hace con las piernas casi estiradas.',goodmorning:'Encaja bien: se hace con las piernas casi estiradas.',hiper:'Encaja bien: las piernas van estiradas.',caminata:'A tu ritmo; si usas apoyo, también cuenta.'},
 brazo:{curl:'Hazlo a un brazo.',remomanc:'Ya es a un brazo.',pushdown:'Usa un agarre de un solo brazo.',lateralpolea:'Ya es a un brazo.'},silla:{pressmanc:'Hazlo sentado con respaldo.',laterales:'Hazlo sentado.',curl:'Hazlo sentado.'}};
function badSet(p){const bad=new Set();(p.les||[]).forEach(l=>(AVOID[l]||[]).forEach(x=>bad.add(x)));(p.acc||[]).forEach(a=>((ACC[a]||{}).bad||[]).forEach(x=>bad.add(x)));return bad}
function fitsMe(e,p){p=p||prof();const bad=badSet(p);if(bad.has(e.id))return false;
 if((p.acc||[]).includes('silla')){const up=['pecho','espalda','hombros','biceps','triceps','antebrazo','trapecio'].includes(e.cat);if(!(up||SILLA.has(e.id))||SILLA_NO.includes(e.id))return false}return true}
const adaptNote=(e,p)=>{p=p||prof();for(const a of p.acc||[]){const n=(ADAPT[a]||{})[e.id];if(n)return n}return''};
const IMPACT=['saltocajon','comba','burpees','sprints','jacks','hiit','tabata','correr','correrkm'];
const ADV=['pistol','nordico','toes','elevcolgado','domlastre','pendlay','pushpress','sumo','goodmorning','sissy','frontal','vups','rueda','dominadas','chinup'];
const MAT={gym:null,casa:['mancuernas','corporal','banda','kettlebell','disco'],nada:['corporal']};
const RATIO={sentadilla:.9,frontal:.7,prensa:1.8,hack:1,goblet:.25,sentmanc:.2,sentmulti:.8,muerto:1.1,rumano:.8,rumanomanc:.25,hipthrust:1,hipmaq:.9,banca:.7,bancamanc:.25,inclinado:.22,inclinadobarra:.55,pressmaq:.6,militar:.45,pressmanc:.18,pressmaqhombro:.4,arnold:.15,remo:.6,remomanc:.28,remopolea:.6,remomaq:.6,remot:.45,jalon:.65,jalonestrecho:.6,curl:.12,curlbarra:.3,martillo:.12,curlpolea:.25,pushdown:.3,triceps:.2,patadatri:.08,laterales:.07,lateralpolea:.05,facepull:.25,pajaros:.06,cuadriceps:.45,femoral:.35,femoralsent:.4,gemelos:.8,gemelosmanc:.2,zancadas:.12,bulgara:.12,stepup:.12,kettlebell:.22,abductora:.5,aductora:.5,patadapolea:.12,cruce:.12,aperturas:.12,pecdeck:.45,pallof:.12};
function allowedFn(p){
 const bad=badSet(p);
 const bmi=p.peso&&p.altura?p.peso/((p.altura/100)**2):0,low=(p.edad>=60&&p.nivel!=='ava')||bmi>=30;
 if(low)IMPACT.forEach(x=>bad.add(x));if(p.nivel==='ini')ADV.forEach(x=>bad.add(x));
 const m=MAT[p.mat||'gym'];
 return{ok:e=>e&&!bad.has(e.id)&&fitsMe(e,p)&&(!m||m.includes(e.eq)),low};
}
function recommend(p){
 const al=allowedFn(p),days=(p.dias||[]).slice().sort((a,b)=>a-b),n=days.length,obj=p.obj||'salud',budget=p.min||45,F=new Set(p.foco&&p.foco.length?p.foco:['full']);
 if(!n)return{plans:[],al};
 const R=F.has('full')?'full':F.has('upper')&&F.has('lower')?'ul':F.has('upper')?'u':F.has('lower')?'l':F.has('glute')?'g':F.has('core')?'c':F.has('fuerza')?'full':null;
 const wantC=F.has('cardio')||obj==='grasa'||obj==='resis',wantS=F.has('estirar');
 let cd=0,md=0;
 if(!R){cd=F.has('cardio')?(wantS?Math.ceil(n/2):n):0;md=n-cd}
 else{if(F.has('cardio')&&n>=3)cd=n>=6?2:1;else if(wantC&&n>=3&&!F.has('cardio'))cd=0;if(wantS&&n>=4)md=1}
 const k=n-cd-md,cyc=(l,m)=>Array.from({length:m},(_,i)=>l[i%l.length]);
 let st=[];
 if(R==='full')st=k===1?['full']:k===2?['full','full']:k===3?(p.nivel==='ini'?['full','full','full']:['push','pull','legs']):k===4?['upper','lower','upper','lower']:k===5?['push','pull','legs','upper','lower']:cyc(['push','pull','legs'],k);
 else if(R==='ul')st=k===1?['full']:k===3?['upper','lower','full']:k===5?['push','pull','legs','upper','lower']:k>=6?cyc(['push','pull','legs'],k):cyc(['upper','lower'],k);
 else if(R==='u')st=k<=2?cyc(['upper'],k):cyc(['push','pull','upper'],k);
 else if(R==='l')st=F.has('glute')?cyc(['glute','lower'],k):cyc(['legs','glute','lower'],k);
 else if(R==='g')st=cyc(['glute','lower'],k);
 else if(R==='c')st=cyc(['core'],k);
 const types=[];let si=0,ci=0,mi=0;
 for(let i=0;i<n;i++){const slotC=cd&&ci<cd&&(i===n-1||(cd>1&&i===Math.floor(n/2)-1)),slotM=md&&mi<md&&!slotC&&(i===n-2||(!R));
  if(R&&slotC){types.push('cardio');ci++}else if(R&&slotM){types.push('movil');mi++}else if(si<st.length){types.push(st[si++])}else if(ci<cd){types.push('cardio');ci++}else{types.push('movil');mi++}}
 if(!R){types.length=0;for(let i=0;i<n;i++)types.push(F.has('cardio')&&(!wantS||i%2===0)?'cardio':'movil')}
 const seen={},letters='ABC',cnt={};types.forEach(t=>cnt[t]=(cnt[t]||0)+1);
 const cardioPick=v=>{const l=CARDIO_PREF.map(exById).filter(al.ok);return l.length?l[v%l.length]:null};
 const plans=types.map((t,i)=>{
  const v=seen[t]=(seen[t]||0)+1,name=DAYN[t]+(cnt[t]>1?' '+letters[(v-1)%3]:''),ex=[];let tot=5;
  if(t==='cardio'){const a=cardioPick(v-1),b=cardioPick(v);const core=SLOT.core.map(exById).filter(al.ok)[0];
   if(a){ex.push({e:a,min:Math.max(15,budget-5-(core?6:0)-(b&&budget>=50?15:0))})}if(b&&b!==a&&budget>=50)ex.push({e:b,min:15});if(core)ex.push({e:core})}
  else if(t==='movil'){const l=['yoga','pilates','estiramientos','foam'].map(exById).filter(al.ok),main=l[(v-1)%2],rest=budget-5;
   ex.push({e:main,min:Math.max(10,rest-(rest>=35?20:10)-6)});if(rest>=35){ex.push({e:exById('estiramientos'),min:10});ex.push({e:exById('foam'),min:10})}else ex.push({e:exById('foam'),min:10});
   const db=exById('deadbug');if(al.ok(db))ex.push({e:db})}
  else{
   let slots=DAYT[t].slice();
   if(F.has('glute')&&['lower','legs','full'].includes(t))slots=['glute'].concat(slots.filter(s=>s!=='glute')).concat(['glute2']);
   if(F.has('core')&&t!=='core')slots.splice(Math.min(slots.length,4),0,'core2');
   const fin=(F.has('cardio')||obj==='grasa'||obj==='resis')&&budget>=30?(budget>=50?15:10):0,fs=wantS&&budget>=35?10:0,lim=budget-fin-fs;
   for(const s of slots){const cands=SLOT[s].map(exById).filter(al.ok).filter(e=>!ex.some(x=>x.e.id===e.id));if(!cands.length)continue;const e=cands[(v-1)%cands.length],m=estMin(e,obj);
    if(ex.length>=2&&tot+m>lim)continue;ex.push({e});tot+=m}
   if(fin){const l=FIN_PREF.map(exById).filter(al.ok),c=l.length?l[i%l.length]:null;if(c)ex.push({e:c,min:fin})}
   if(fs||(!fin&&obj==='salud'&&budget>=40))ex.push({e:exById('estiramientos'),min:10})}
  return{name,day:days[i],ex:ex.filter(x=>x.e)}});
 return{plans,al};
}
function adjGoal(e,p,min){
 if(min&&(e.m==='min'))return{w:0,n:min};
 const reps=p.obj==='fuerza'?5:p.obj==='musculo'?10:12,lvl={ini:.6,int:1,ava:1.35}[p.nivel||'int'],low=['cuadriceps','isquios','gluteos','gemelos'].includes(e.cat);
 const sx=p.sexo==='m'?(low?.75:.6):p.sexo==='h'?1:.85,age=p.edad>=65?.8:p.edad>=50?.9:1;
 if(e.m==='wr'&&RATIO[e.id]&&p.peso){let w=RATIO[e.id]*p.peso*lvl*sx*age*(1+8/30)/(1+reps/30);
  w=e.eq==='kettlebell'?Math.max(8,Math.round(w/4)*4):e.eq==='mancuernas'?Math.max(2,Math.round(w)):Math.max(5,Math.round(w/2.5)*2.5);return{w,n:reps}}
 if(e.m==='r'&&e.cat!=='cardio')return{w:0,n:Math.max(5,Math.round(e.g.n*lvl))};
 if(e.m==='s')return{w:0,n:Math.round(e.g.n*lvl/5)*5||20};
 return null;
}
