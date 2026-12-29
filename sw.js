/* Bichigym · funciona sin conexión. Sube la versión al cambiar archivos para que los móviles la renueven.
   Si añades o renombras un archivo de css/ o js/, añádelo también a la lista APP. */
const V='bichigym-v7';
const CSS=['base','cuenta','cabecera','terrario','ayuda','panel','hojas','responsive'].map(n=>`css/${n}.css`);
const JS=['puente','util','datos/especies','datos/descripciones','datos/ejercicios','nucleo/progreso','datos/variaciones','datos/musculos','nucleo/guardado','nucleo/perfil','dibujo/bichos','dibujo/ficha','nucleo/recomendador','terrario/terrarios','dibujo/escenario','terrario/terrario','terrario/comida','ui/interfaz','ui/temporizador','ui/hojas','ui/captura','ui/tienda','ui/decorar','ui/compartir','ui/ayuda','arranque'].map(n=>`js/${n}.js`);
const APP=['./','index.html','nube.js','firebase-config.js','vendor/firebase.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png',...CSS,...JS];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(APP)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const fonts=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!fonts)return;
 const fresh=r.mode==='navigate'||/\/(index\.html|firebase-config\.js|nube\.js)$/.test(u.pathname)||/\/(css|js)\/[^?]*\.(css|js)$/.test(u.pathname);
 if(fresh){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})))});
