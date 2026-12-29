/* ---------- músculos ---------- */
const MUSN={pecho:'Pectorales',deltA:'Deltoides anterior',deltL:'Deltoides lateral',deltP:'Deltoides posterior',bic:'Bíceps',tri:'Tríceps',ante:'Antebrazos',trap:'Trapecio',dors:'Dorsal ancho',romb:'Romboides (espalda media)',lumb:'Lumbares',abd:'Recto abdominal',obl:'Oblicuos',glut:'Glúteo mayor',abdu:'Glúteo medio (abductores)',adu:'Aductores',cuad:'Cuádriceps',isq:'Isquiotibiales',gem:'Gemelos',tib:'Tibial anterior'};
const MV={squat:[['cuad','glut'],['adu','lumb','abd']],wallsit:[['cuad'],['glut']],legpress:[['cuad','glut'],['adu','isq']],legext:[['cuad'],[]],legcurl:[['isq'],['gem']],
 lunge:[['cuad','glut'],['adu','isq','abdu']],stepup:[['cuad','glut'],['isq','gem']],hinge:[['isq','glut','lumb'],['trap','ante','dors']],hyper:[['lumb'],['glut','isq']],nordic:[['isq'],['gem','glut']],
 hipthrust:[['glut'],['isq','cuad']],kickback:[['glut'],['isq']],abduct:[['abdu'],['glut']],swing:[['glut','isq'],['lumb','deltA','abd']],calf:[['gem'],[]],
 bench:[['pecho'],['deltA','tri']],incline:[['pecho','deltA'],['tri']],chestpress:[['pecho'],['deltA','tri']],pushup:[['pecho'],['tri','deltA','abd']],climber:[['abd'],['deltA','cuad','obl']],
 fly:[['pecho'],['deltA']],pullover:[['dors','pecho'],['tri']],ohp:[['deltA','deltL'],['tri','trap']],raise:[['deltL'],['trap']],front:[['deltA'],['pecho']],uprow:[['deltL','trap'],['bic']],shrug:[['trap'],['ante']],
 carry:[['ante','trap'],['abd','obl','gem']],pullup:[['dors'],['bic','romb','ante']],hang:[['ante'],['dors']],hangraise:[['abd'],['ante','obl']],dip:[['tri'],['pecho','deltA']],invrow:[['dors','romb'],['bic','deltP']],
 pulldown:[['dors'],['bic','romb']],row:[['dors','romb'],['bic','deltP','lumb']],cablerow:[['dors','romb'],['bic','deltP']],curl:[['bic'],['ante']],wrist:[['ante'],[]],triext:[['tri'],[]],pushdown:[['tri'],[]],skull:[['tri'],[]],
 crunch:[['abd'],['obl']],legraise:[['abd'],['obl']],rollout:[['abd'],['dors','deltA','obl']],plank:[['abd'],['obl','deltA','glut']],deadbug:[['abd'],['obl']],slam:[['abd','dors'],['deltA','tri']],
 twist:[['obl'],['abd']],woodchop:[['obl'],['abd','deltA']],sidebend:[['obl'],['abd']],pallof:[['obl'],['abd']],
 run:[['cuad','isq','gem'],['glut','abd']],walk:[['gem','cuad'],['glut','isq']],bike:[['cuad'],['glut','isq','gem']],dance:[['gem','cuad'],['glut','abd']],elliptical:[['cuad','glut'],['isq','gem','deltA']],
 swim:[['dors','deltA'],['tri','pecho','abd']],erg:[['dors','cuad'],['romb','bic','glut','isq']],climb:[['cuad','glut'],['gem','isq']],hiit:[['cuad','glut'],['gem','abd','pecho']],ropes:[['deltA','deltL'],['abd','ante']],
 box:[['deltA','tri'],['obl','pecho','gem']],rope:[['gem'],['cuad','deltA']],boxjump:[['cuad','glut'],['gem']],sled:[['cuad','glut'],['gem','tri']],stretch:[[],['isq','lumb','pecho','cuad','glut']],foam:[[],['cuad','isq','dors']]};
const MID={zancadalat:[['adu','cuad','glut'],['abdu']],unapierna:[['isq','glut'],['abdu','lumb']],sumo:[['glut','adu','isq'],['cuad','lumb','trap']],aductora:[['adu'],[]],gemelosprensa:[['gem'],[]],tibial:[['tib'],[]],
 cerrado:[['tri','pecho'],['deltA']],flexdiamante:[['tri'],['pecho','deltA']],pike:[['deltA','deltL'],['tri','trap']],landmine:[['deltA','pecho'],['tri']],pecinverso:[['deltP'],['romb','trap']],pajaros:[['deltP'],['romb','trap']],
 facepull:[['deltP','romb'],['trap']],chinup:[['dors','bic'],['romb']],jalonrecto:[['dors'],['tri']],martillo:[['bic','ante'],[]],curlinverso:[['ante'],['bic']],fondospecho:[['pecho'],['tri','deltA']],
 superman:[['lumb'],['glut','deltP']],birddog:[['lumb'],['glut','abd']],planchalat:[['obl'],['abd','abdu']],crunchbici:[['obl','abd'],[]],inclinada:[['glut','gem'],['isq','cuad']],rocodromo:[['ante','dors'],['bic','abd']],
 kettlebell:[['glut','isq'],['lumb','abd']],pullthrough:[['glut','isq'],['lumb']],patadatri:[['tri'],[]],granjero:[['ante','trap'],['abd','obl']],yoga:[['abd'],['isq','lumb','glut','deltA']],pilates:[['abd'],['obl','glut','lumb']]};
function musOf(e){const m=MID[e.id]||MV[e.mov]||[[],[]];return{p:m[0],s:m[1].filter(x=>!m[0].includes(x))}}
function bodySVG(sex,mu){
 const F=sex==='F',P=new Set(mu.p),Sx=new Set(mu.s);
 const col=k=>P.has(k)?'#ff6a3d':Sx.has(k)?'#ffb08f':'#d9d0c3';
 const M=(k,d)=>`<path d="${d}" fill="${col(k)}"><title>${MUSN[k]}</title></path>`;
 const half=(s)=>`<g>${s}</g><g transform="translate(200 0) scale(-1 1)">${s}</g>`;
 const up=F?'translate(100 0) scale(.9 1) translate(-100 0)':'';
 const lo=F?'translate(100 0) scale(1.07 1) translate(-100 0)':'';
 const skin='#ece6dc',line='#bfb3a3';
 const headF=`<path d="M100 4 C74 4 64 26 66 52 C62 74 66 98 74 110 L84 96 C80 80 78 66 80 52 Z" fill="#9c7b5b"/><path d="M100 4 C126 4 136 26 134 52 C138 74 134 98 126 110 L116 96 C120 80 122 66 120 52 Z" fill="#9c7b5b"/>`;
 const head=`${F?headF:''}<ellipse cx="100" cy="38" rx="21" ry="27" fill="${skin}" stroke="${line}" stroke-width="1.5"/>${F?'<path d="M79 36 C80 14 92 8 100 8 C108 8 120 14 121 36 C114 24 106 20 100 20 C94 20 86 24 79 36Z" fill="#9c7b5b"/>':'<path d="M80 30 C80 14 92 9 100 9 C108 9 120 14 120 30 C114 21 106 18 100 18 C94 18 86 21 80 30Z" fill="#6b5442"/>'}<path d="M90 62 L90 78 L110 78 L110 62" fill="${skin}" stroke="${line}" stroke-width="1.5"/>`;
 const torsoM='M100 76 L112 74 C126 82 142 84 152 90 C162 96 166 110 162 126 C154 134 148 136 146 142 C142 164 138 186 136 202 C142 216 148 230 148 248 L104 262 L100 262 Z';
 const torsoF='M100 76 L112 74 C126 82 140 85 149 90 C158 96 161 110 158 124 C152 132 147 136 145 144 C140 164 132 182 131 196 C140 210 150 226 152 248 L104 262 L100 262 Z';
 const arm='M150 90 C166 94 172 112 170 134 C172 156 170 178 168 194 C174 212 178 236 176 260 C178 274 176 290 170 298 C164 302 158 298 158 288 C156 268 152 246 150 224 C148 200 146 170 146 142 Z';
 const leg='M102 252 L148 244 C152 272 150 302 140 332 C146 354 146 386 136 410 C140 420 142 428 134 432 L116 432 C114 420 116 410 116 402 C110 380 110 356 114 336 C108 310 104 282 102 258 Z';
 const baseUp=half(`<path d="${arm}" fill="${skin}" stroke="${line}" stroke-width="1.5"/><path d="${F?torsoF:torsoM}" fill="${skin}" stroke="${line}" stroke-width="1.5"/>`);
 const baseLo=half(`<path d="${leg}" fill="${skin}" stroke="${line}" stroke-width="1.5"/>`);
 const sep=`stroke="#f7f3ec" stroke-width="1.6" stroke-linejoin="round"`;
 const frontUp=half(M('trap','M110 76 C122 82 132 86 140 88 L116 88 Z')+M('deltL','M156 94 C166 100 170 112 168 126 L161 130 C162 116 160 104 156 94 Z')+M('deltA','M138 88 C152 86 162 94 162 110 C160 120 156 126 150 130 C148 114 144 100 136 92 Z')
  +M('pecho',F?'M102 96 L136 92 C146 100 150 114 148 126 C140 144 120 148 102 144 Z':'M102 96 L138 92 C148 100 152 114 150 128 C142 146 120 150 102 146 Z')
  +M('bic','M150 132 C160 134 166 152 164 172 C162 186 156 190 150 186 C146 170 146 150 150 132 Z')+M('ante','M152 196 C164 198 172 216 172 238 C171 254 168 262 164 268 L158 268 C154 248 150 224 152 196 Z')
  +[0,1,2].map(i=>M('abd',`M103 ${154+i*22} L118 ${154+i*22} Q120 ${154+i*22} 120 ${157+i*22} L120 ${172+i*22} L103 ${172+i*22} Z`)).join('')+M('abd','M103 222 L120 222 C119 238 112 250 103 254 Z')
  +M('obl',F?'M122 150 C130 154 134 170 132 194 C130 210 126 222 122 230 C123 204 124 176 122 150 Z':'M122 150 C132 152 138 170 136 196 C134 214 128 226 122 232 C124 206 124 176 122 150 Z'));
 const frontLo=half(M('abdu','M136 216 C146 224 148 238 144 252 L134 248 C136 236 136 226 136 216 Z')+M('adu','M104 258 C116 258 122 274 120 304 C114 298 106 284 104 258 Z')
  +M('cuad','M122 252 C138 250 146 270 146 298 C146 318 140 330 130 336 C122 330 118 316 118 298 C118 278 118 264 122 252 Z')+M('cuad','M110 296 C120 300 124 318 122 334 C114 334 108 322 108 310 Z')
  +M('tib','M120 352 C128 354 132 372 130 398 L124 406 C120 386 118 368 120 352 Z')+M('gem','M134 354 C142 362 142 382 138 398 L132 384 C134 372 134 362 134 354 Z'));
 const backUp=half(M('trap','M100 74 L112 74 C124 82 138 86 146 90 L122 104 L108 150 L100 158 Z')+M('romb','M112 104 L130 100 L124 126 L110 140 Z')+M('deltP','M140 90 C154 86 164 96 164 110 C162 120 158 126 152 130 C150 114 146 100 140 90 Z')+M('deltL','M156 94 C166 100 170 112 168 126 L161 130 C162 116 160 104 156 94 Z')
  +M('dors',F?'M124 128 C138 120 146 126 146 142 C142 166 134 188 120 206 C116 186 114 160 118 142 Z':'M124 128 C140 118 148 124 148 140 C146 170 136 196 120 212 C116 190 114 160 118 140 Z')
  +M('tri','M150 132 C162 134 168 152 166 174 C164 188 158 192 152 188 C146 168 146 150 150 132 Z')+M('ante','M152 196 C164 198 172 216 172 238 C171 254 168 262 164 268 L158 268 C154 248 150 224 152 196 Z')
  +M('lumb','M102 168 L112 164 C116 186 118 206 114 226 L102 230 Z'));
 const backLo=half(M('abdu','M118 214 C132 212 142 220 146 234 C136 234 124 232 116 228 Z')+M('glut','M102 232 C120 228 142 232 148 252 C150 272 138 288 120 288 C108 288 102 280 102 270 Z')
+M('isq','M108 294 C122 292 136 294 142 302 C144 324 138 338 128 344 C120 340 114 326 110 314 Z')
  +M('gem','M114 348 C124 342 138 346 140 364 C142 386 136 400 126 402 C118 400 112 386 112 368 Z'));
 const backHead=`<path d="M90 62 L90 78 L110 78 L110 62" fill="${skin}" stroke="${line}" stroke-width="1.5"/><ellipse cx="79" cy="40" rx="4" ry="7" fill="${skin}" stroke="${line}" stroke-width="1.2"/><ellipse cx="121" cy="40" rx="4" ry="7" fill="${skin}" stroke="${line}" stroke-width="1.2"/><ellipse cx="100" cy="38" rx="21" ry="27" fill="${skin}" stroke="${line}" stroke-width="1.5"/>`+(F?`<path d="M79 40 C78 14 92 8 100 8 C108 8 122 14 121 40 C123 60 124 74 120 82 C110 86 90 86 80 82 C76 74 77 60 79 40Z" fill="#9c7b5b"/>`:`<path d="M79 42 C78 16 92 9 100 9 C108 9 122 16 121 42 C118 52 112 58 100 58 C88 58 82 52 79 42Z" fill="#6b5442"/>`);
 const fig=(muUp,muLo,bk)=>`${bk?'':head}<g transform="${up}">${baseUp}<g ${sep}>${muUp}</g></g><g transform="${lo}">${baseLo}<g ${sep}>${muLo}</g></g>${bk?backHead:''}`;
 return `<svg viewBox="0 0 420 470" role="img" aria-label="Músculos trabajados"><g>${fig(frontUp,frontLo)}</g><g transform="translate(220 0)">${fig(backUp,backLo,1)}</g>
 <text x="100" y="462" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor" opacity=".7">Frente</text><text x="320" y="462" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor" opacity=".7">Espalda</text></svg>`;
}
