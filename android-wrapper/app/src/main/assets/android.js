// Android: Back button, auto-pause, keeping earnings on restart.
// Injected by MainActivity after the main game script.
(function(){
  const active=()=>state==='run'||state==='pause'||state==='crash';
  window.pauseGame=()=>{if(state==='run')state='pause';keys.gas=keys.brake=0};
  // Run: pause. Pause or crash: main menu. Menu: exit.
  window.androidBack=()=>{
    if(state==='run'){pauseGame();return 'handled'}
    if(active()){$('hm').onclick();return 'handled'}
    return 'exit';
  };
  $('rs').onclick=()=>{if(active()){save.coins+=got+score;got=0;score=0;store()}start()};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseGame()});
})();
