/* ---------- ejercicios ---------- */
const RAW=`sentadilla|Sentadilla con barra|cuadriceps|barra|wr|60|8|rino|squat
frontal|Sentadilla frontal|cuadriceps|barra|wr|50|8|rino|squat
goblet|Sentadilla goblet|cuadriceps|kettlebell|wr|16|12|rino|squat
sentmanc|Sentadilla con mancuernas|cuadriceps|mancuernas|wr|14|12|rino|squat
sentmulti|Sentadilla en multipower|cuadriceps|multipower|wr|50|10|rino|squat
hack|Sentadilla hack|cuadriceps|maquina|wr|60|10|rino|squat
sentaire|Sentadilla sin peso|cuadriceps|corporal|r|0|20|rino|squat
sissy|Sentadilla sissy|cuadriceps|corporal|r|0|10|rino|squat
prensa|Prensa de piernas|cuadriceps|maquina|wr|120|10|rino|legpress
cuadriceps|Extensión de cuádriceps|cuadriceps|maquina|wr|35|12|rino|legext
pared|Sentadilla isométrica en pared|cuadriceps|corporal|s|0|45|cochi|wallsit
zancadas|Zancadas con mancuernas|cuadriceps|mancuernas|wr|10|12|ciempies|lunge
zancadabarra|Zancadas con barra|cuadriceps|barra|wr|30|10|ciempies|lunge
zancadaatras|Zancada hacia atrás|cuadriceps|corporal|r|0|16|ciempies|lunge
zancadalat|Zancada lateral|cuadriceps|corporal|r|0|12|ciempies|lunge
bulgara|Sentadilla búlgara|cuadriceps|mancuernas|wr|10|10|ciempies|lunge
stepup|Subida al cajón (step-up)|cuadriceps|mancuernas|wr|10|12|ciempies|stepup
pistol|Sentadilla a una pierna (pistol)|cuadriceps|corporal|r|0|5|ciempies|squat
muerto|Peso muerto|isquios|barra|wr|80|5|pelo|hinge
rumano|Peso muerto rumano|isquios|barra|wr|60|8|pelo|hinge
rumanomanc|Peso muerto rumano con mancuernas|isquios|mancuernas|wr|20|10|pelo|hinge
sumo|Peso muerto sumo|isquios|barra|wr|80|5|pelo|hinge
unapierna|Peso muerto a una pierna|isquios|mancuernas|wr|12|10|ciempies|hinge
goodmorning|Buenos días (good morning)|isquios|barra|wr|30|10|pelo|hinge
femoral|Curl femoral tumbado|isquios|maquina|wr|30|12|ciempies|legcurl
femoralsent|Curl femoral sentado|isquios|maquina|wr|35|12|ciempies|legcurl
nordico|Curl nórdico|isquios|corporal|r|0|5|ciempies|nordic
hipthrust|Hip thrust con barra|gluteos|barra|wr|60|10|grillo|hipthrust
hipmaq|Hip thrust en máquina|gluteos|maquina|wr|60|12|grillo|hipthrust
puente|Puente de glúteo|gluteos|corporal|r|0|20|grillo|hipthrust
puenteuna|Puente de glúteo a una pierna|gluteos|corporal|r|0|12|grillo|hipthrust
patadapolea|Patada de glúteo en polea|gluteos|polea|wr|10|12|grillo|kickback
patadaburro|Patada de burro|gluteos|corporal|r|0|15|grillo|kickback
abductora|Máquina abductora|gluteos|maquina|wr|40|15|grillo|abduct
aductora|Máquina aductora|gluteos|maquina|wr|40|15|grillo|abduct
almejas|Almejas con banda|gluteos|banda|r|0|20|grillo|abduct
kettlebell|Kettlebell swing|gluteos|kettlebell|wr|16|15|grillo|swing
pullthrough|Pull-through en polea|gluteos|polea|wr|20|12|grillo|swing
gemelos|Elevación de gemelos de pie|gemelos|maquina|wr|40|15|pulga|calf
gemelossent|Elevación de gemelos sentado|gemelos|maquina|wr|30|15|pulga|calf
gemelosmanc|Gemelos con mancuernas|gemelos|mancuernas|wr|15|15|pulga|calf
gemelosprensa|Gemelos en prensa|gemelos|maquina|wr|80|15|pulga|legpress
gemelouna|Gemelo a una pierna|gemelos|corporal|r|0|15|pulga|calf
tibial|Elevación de tibial|gemelos|corporal|r|0|20|pulga|calf
banca|Press banca|pecho|barra|wr|50|8|herc|bench
bancamanc|Press banca con mancuernas|pecho|mancuernas|wr|20|10|herc|bench
inclinadobarra|Press inclinado con barra|pecho|barra|wr|40|8|herc|incline
inclinado|Press inclinado con mancuernas|pecho|mancuernas|wr|20|10|herc|incline
declinado|Press declinado|pecho|barra|wr|45|8|herc|bench
bancamulti|Press banca en multipower|pecho|multipower|wr|45|10|herc|bench
pressmaq|Press de pecho en máquina|pecho|maquina|wr|40|12|herc|chestpress
flexiones|Flexiones|pecho|corporal|r|0|20|herc|pushup
flexinclinadas|Flexiones inclinadas|pecho|corporal|r|0|20|herc|pushup
fondospecho|Fondos para pecho|pecho|corporal|r|0|10|herc|dip
aperturas|Aperturas con mancuernas|pecho|mancuernas|wr|12|12|polilla|fly
cruce|Cruce de poleas|pecho|polea|wr|10|12|polilla|fly
pecdeck|Contractor (pec deck)|pecho|maquina|wr|40|12|polilla|fly
pullover|Pull-over con mancuerna|pecho|mancuernas|wr|20|12|arana|pullover
dominadas|Dominadas|espalda|corporal|r|0|6|arana|pullup
chinup|Dominadas supinas|espalda|corporal|r|0|6|arana|pullup
dombanda|Dominadas con banda|espalda|banda|r|0|8|arana|pullup
domlastre|Dominadas lastradas|espalda|disco|wr|10|5|arana|pullup
jalon|Jalón al pecho|espalda|polea|wr|45|10|arana|pulldown
jalonestrecho|Jalón con agarre estrecho|espalda|polea|wr|45|10|arana|pulldown
jalonrecto|Jalón con brazos rectos|espalda|polea|wr|20|12|arana|pulldown
remo|Remo con barra|espalda|barra|wr|40|10|zapa|row
pendlay|Remo Pendlay|espalda|barra|wr|50|6|zapa|row
remomanc|Remo con mancuerna|espalda|mancuernas|wr|20|10|zapa|row
remot|Remo en T|espalda|barra|wr|30|10|zapa|row
remopolea|Remo sentado en polea|espalda|polea|wr|40|12|zapa|cablerow
remomaq|Remo en máquina|espalda|maquina|wr|40|12|zapa|cablerow
remoinvertido|Remo invertido|espalda|corporal|r|0|12|zapa|invrow
hiper|Hiperextensiones|lumbar|maquina|r|0|15|pelo|hyper
superman|Superman|lumbar|corporal|s|0|30|cochi|plank
birddog|Bird dog|lumbar|corporal|r|0|12|cochi|plank
militar|Press militar con barra|hombros|barra|wr|30|8|mantis|ohp
pressmanc|Press de hombros con mancuernas|hombros|mancuernas|wr|14|10|mantis|ohp
arnold|Press Arnold|hombros|mancuernas|wr|12|10|mantis|ohp
pressmaqhombro|Press de hombros en máquina|hombros|maquina|wr|30|12|mantis|ohp
pushpress|Push press|hombros|barra|wr|40|6|mantis|ohp
landmine|Press landmine|hombros|barra|wr|20|10|mantis|ohp
pike|Flexiones en pica|hombros|corporal|r|0|10|mantis|pushup
laterales|Elevaciones laterales|hombros|mancuernas|wr|8|12|polilla|raise
lateralpolea|Elevación lateral en polea|hombros|polea|wr|5|12|polilla|raise
frontales|Elevaciones frontales|hombros|mancuernas|wr|8|12|polilla|front
pajaros|Pájaros (deltoides posterior)|hombros|mancuernas|wr|6|15|tijereta|raise
facepull|Face pull|hombros|polea|wr|20|15|tijereta|cablerow
pecinverso|Contractor inverso|hombros|maquina|wr|30|15|tijereta|fly
remomenton|Remo al mentón|hombros|barra|wr|25|12|tijereta|uprow
encogimientos|Encogimientos con mancuernas|trapecio|mancuernas|wr|20|12|tijereta|shrug
encogbarra|Encogimientos con barra|trapecio|barra|wr|60|12|tijereta|shrug
curl|Curl de bíceps con mancuernas|biceps|mancuernas|wr|12|10|hormiga|curl
curlbarra|Curl con barra|biceps|barra|wr|25|10|hormiga|curl
curlz|Curl con barra Z|biceps|barra|wr|20|10|hormiga|curl
martillo|Curl martillo|biceps|mancuernas|wr|12|10|hormiga|curl
predicador|Curl predicador|biceps|maquina|wr|20|10|hormiga|curl
concentrado|Curl concentrado|biceps|mancuernas|wr|10|10|hormiga|curl
curlinclinado|Curl inclinado|biceps|mancuernas|wr|10|10|hormiga|curl
curlpolea|Curl en polea|biceps|polea|wr|20|12|hormiga|curl
curlbanda|Curl con banda|biceps|banda|r|0|15|hormiga|curl
fondos|Fondos en paralelas|triceps|corporal|r|0|10|ciervo|dip
fondosbanco|Fondos en banco|triceps|corporal|r|0|15|ciervo|dip
triceps|Extensión de tríceps sobre la cabeza|triceps|mancuernas|wr|20|12|ciervo|triext
pushdown|Extensión de tríceps en polea|triceps|polea|wr|25|12|ciervo|pushdown
frances|Press francés|triceps|barra|wr|20|10|ciervo|skull
patadatri|Patada de tríceps|triceps|mancuernas|wr|8|12|ciervo|pushdown
cerrado|Press banca con agarre cerrado|triceps|barra|wr|40|8|ciervo|bench
flexdiamante|Flexiones diamante|triceps|corporal|r|0|12|ciervo|pushup
curlmuneca|Curl de muñeca|antebrazo|mancuernas|wr|8|15|hormiga|wrist
curlmunecainv|Curl de muñeca inverso|antebrazo|mancuernas|wr|6|15|hormiga|wrist
curlinverso|Curl inverso|antebrazo|barra|wr|15|12|hormiga|curl
granjero|Paseo del granjero|antebrazo|mancuernas|wm|24|40|hormiga|carry
colgarse|Colgarse de la barra|antebrazo|corporal|s|0|30|arana|hang
abdos|Crunch abdominal|abdomen|corporal|r|0|20|oruga|crunch
situp|Abdominales completos (sit-up)|abdomen|corporal|r|0|20|oruga|crunch
crunchpolea|Crunch en polea|abdomen|polea|wr|25|12|oruga|crunch
crunchmaq|Crunch en máquina|abdomen|maquina|wr|30|15|oruga|crunch
vups|V-ups|abdomen|corporal|r|0|12|oruga|crunch
rueda|Rueda abdominal|abdomen|corporal|r|0|10|oruga|rollout
elevpiernas|Elevación de piernas tumbado|abdomen|corporal|r|0|12|oruga|legraise
elevcolgado|Elevación de piernas colgado|abdomen|corporal|r|0|10|oruga|hangraise
toes|Toes to bar|abdomen|corporal|r|0|8|oruga|hangraise
plancha|Plancha|abdomen|corporal|s|0|60|cochi|plank
hollow|Hollow hold|abdomen|corporal|s|0|30|cochi|plank
deadbug|Dead bug|abdomen|corporal|r|0|12|cochi|deadbug
escaladores|Escaladores (mountain climbers)|abdomen|corporal|r|0|30|avispa|climber
slam|Lanzamiento de balón al suelo|abdomen|balon|r|0|15|avispa|slam
twist|Russian twist|oblicuos|disco|r|0|30|escorpion|twist
planchalat|Plancha lateral|oblicuos|corporal|s|0|40|cochi|plank
lenador|Leñador en polea|oblicuos|polea|wr|15|12|escorpion|woodchop
pallof|Press Pallof|oblicuos|polea|wr|10|12|escorpion|pallof
flexlateral|Flexión lateral con mancuerna|oblicuos|mancuernas|wr|16|15|escorpion|sidebend
crunchbici|Crunch bicicleta|oblicuos|corporal|r|0|30|escorpion|deadbug
correr|Correr en cinta|cardio|cardio|min|0|20|libe|run
correrkm|Correr (distancia)|cardio|corporal|km|0|5|libe|run
sprints|Series de sprint|cardio|corporal|r|0|8|libe|run
bici|Bicicleta estática|cardio|cardio|min|0|30|abeja|bike
bicikm|Bicicleta (distancia)|cardio|corporal|km|0|15|abeja|bike
spinning|Spinning|cardio|cardio|min|0|45|luciernaga|bike
assault|Assault bike|cardio|cardio|min|0|10|avispa|bike
zumba|Baile / zumba|cardio|corporal|min|0|45|luciernaga|dance
aerobic|Clase de aeróbic o step|cardio|corporal|min|0|45|luciernaga|dance
eliptica|Elíptica|cardio|cardio|min|0|25|mariposa|elliptical
natacion|Natación|cardio|corporal|min|0|30|buceador|swim
natacionkm|Natación (distancia)|cardio|corporal|km|0|1|buceador|swim
aquagym|Aquagym|cardio|corporal|min|0|45|buceador|swim
remoergo|Remo ergómetro|cardio|cardio|min|0|15|zapa|erg
inclinada|Cinta inclinada|cardio|cardio|min|0|30|caracol|walk
caminata|Caminata|cardio|corporal|km|0|5|caracol|walk
senderismo|Senderismo|cardio|corporal|km|0|10|caracol|walk
escaladora|Escaladora|cardio|cardio|min|0|15|mariquita|climb
escaleras|Subir escaleras|cardio|corporal|min|0|10|mariquita|climb
rocodromo|Escalada en rocódromo|cardio|corporal|min|0|60|mariquita|climb
hiit|HIIT|cardio|corporal|min|0|20|avispa|hiit
tabata|Tabata|cardio|corporal|min|0|8|avispa|hiit
cuerdas|Cuerdas de batalla|cardio|corporal|s|0|30|avispa|ropes
boxeo|Boxeo / saco|cardio|corporal|min|0|20|escorpion|box
kick|Kickboxing|cardio|corporal|min|0|30|escorpion|box
comba|Comba|cardio|corporal|r|0|100|salta|rope
burpees|Burpees|cardio|corporal|r|0|30|salta|hiit
saltocajon|Salto al cajón|cardio|corporal|r|0|12|salta|boxjump
jacks|Jumping jacks|cardio|corporal|r|0|50|salta|hiit
trineo|Empuje de trineo|cardio|maquina|wm|60|20|pelo|sled
yoga|Yoga|movilidad|corporal|min|0|30|mariposa|stretch
estiramientos|Estiramientos|movilidad|corporal|min|0|10|mariposa|stretch
pilates|Pilates|movilidad|corporal|min|0|45|mariposa|stretch
foam|Rodillo de espuma|movilidad|corporal|min|0|10|cochi|foam`;
const BASE=RAW.split('\n').map(l=>{const [id,n,cat,eq,m,w,nn,sp,mov]=l.split('|');return{id,n,cat,eq,m,g:{w:+w,n:+nn},sp,mov}});
const GR=[['all','Todos'],['pecho','Pecho'],['espalda','Espalda'],['hombros','Hombros'],['biceps','Bíceps'],['triceps','Tríceps'],['antebrazo','Antebrazo'],['cuadriceps','Cuádriceps'],['isquios','Isquios'],['gluteos','Glúteos'],['gemelos','Gemelos'],['abdomen','Abdomen'],['oblicuos','Oblicuos'],['lumbar','Lumbar'],['trapecio','Trapecio'],['cardio','Cardio'],['movilidad','Movilidad'],['mios','Míos']];
const GRN=Object.fromEntries(GR);
const EQ=[['','Todo el material'],['barra','Barra'],['mancuernas','Mancuernas'],['kettlebell','Kettlebell'],['polea','Polea'],['maquina','Máquina'],['multipower','Multipower'],['corporal','Peso corporal'],['banda','Banda elástica'],['disco','Disco'],['balon','Balón medicinal'],['cardio','Máquina de cardio']];
const EQN=Object.fromEntries(EQ);
const OLDCAT={pierna:'cuadriceps',empuje:'pecho',tiron:'espalda',brazos:'biceps',core:'abdomen',cardio:'cardio'};
const MU={wr:'reps',wm:'m',r:'reps',s:'s',min:'min',km:'km'};
const ML={wr:'Peso × repeticiones',wm:'Peso × metros',r:'Repeticiones',s:'Segundos',min:'Minutos',km:'Kilómetros'};
const hasW=m=>m==='wr'||m==='wm';
const TPL=[['Iniciación en máquinas',['prensa','pressmaq','jalon','remopolea','pressmaqhombro','plancha'],[]],
 ['Torso',['banca','remomanc','pressmanc','jalon','laterales','curl','pushdown'],[]],
 ['Pierna y glúteo',['goblet','rumano','hipthrust','bulgara','femoral','gemelos'],[]],
 ['Exprés cuerpo completo',['goblet','flexiones','remomanc','kettlebell','plancha'],[]],
 ['En casa sin material',['sentaire','flexiones','zancadaatras','puente','superman','plancha','jacks'],[],null,{circ:2}],
 ['Core y espalda sana',['deadbug','birddog','planchalat','pallof','hiper'],[]],
 ['Cardio para quemar grasa',['eliptica','inclinada','escaladores'],[],{eliptica:{w:0,n:12},inclinada:{w:0,n:10}}],
 ['Movilidad',['foam','estiramientos'],[],{foam:{w:0,n:7},estiramientos:{w:0,n:8}}]];
const NAMES=['Bruno','Lola','Chispa','Toño','Pipa','Nube','Rufo','Mora','Tito','Kiwi','Coco','Bimba','Furia','Rayo','Gordi','Pelusa','Trufa','Manolo','Lupe','Chema','Brizna','Turbo','Nacho','Perla','Rocco','Mimi','Fideo','Gamba','Olga','Paco','Canela','Dora','Ñoño','Sapi','Blas','Greta','Pancho','Luna','Zuri','Momo','Pispa','Rulo','Tula','Bichi','Fermín','Rita','Chato','Lía','Pompón','Saeta'];
