/* ---------- arranque ---------- */
function start(dd){
 loadLocal();
 if(dd&&dd.tab)tab=dd.tab==='log'?'days':dd.tab;if(dd&&dd.rView)rView=dd.rView;
 resize();syncAgents();setTab(tab);
 requestAnimationFrame(loop);initDb();
 setInterval(()=>{const k=todayK();if(k!==start.k){if(regDate===start.k)regDate=k;start.k=k;render()}},60000);start.k=todayK();
}
const hot=window.claude&&window.claude.hot;
if(hot&&hot.snapshot)hot.snapshot(()=>({tab,rView}));
if(hot&&hot.ready)hot.ready(dd=>start(dd||{}));else start((hot&&hot.data)||{});
new ResizeObserver(()=>{if(W&&!agents.length)syncAgents()}).observe(cv);
