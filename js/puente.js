/* puente: la app pide la base de datos y la cuenta como en Claude; aquí las da Firebase (o nada en modo invitado) */
window.__nube=new Promise(r=>{window.__nubeReady=r;setTimeout(()=>r(null),12000)});
window.claude={use:n=>n==='downloads'?Promise.resolve(window.__bicharioDL||null):window.__nube.then(a=>a?a.use(n):null)};
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
