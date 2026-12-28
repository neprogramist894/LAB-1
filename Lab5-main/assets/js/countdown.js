
(function(){
  const min = document.getElementById('min');
  const sec = document.getElementById('sec');
  const start = document.getElementById('start');
  const pause = document.getElementById('pause');
  const clear = document.getElementById('clear');
  const view = document.getElementById('view');
  const ring = document.getElementById('ring');
  let total = 30, left = 30, timer = null;

  function fmt(n){return String(n).padStart(2,'0')}
  function setAngle(){ const progress = 1 - (left/total || 0); ring.style.setProperty('--angle', (progress*360)+'deg'); }
  function render(){ const m = Math.floor(left/60), s = left%60; view.textContent = fmt(m)+':'+fmt(s); setAngle(); }
  function setTotal(){ const m = Math.max(0, Number(min.value||0)), s = Math.max(0, Math.min(59, Number(sec.value||0))); total = left = m*60 + s; render(); }
  function tick(){ left--; if(left<=0){ left=0; render(); stop(); view.textContent+=' ✓'; return;} render(); }
  function startTimer(){ if(total<=0){ setTotal(); } if(timer) return; timer = setInterval(tick, 1000); }
  function stop(){ clearInterval(timer); timer=null; }
  function reset(){ stop(); setTotal(); }
  min.addEventListener('input', setTotal); sec.addEventListener('input', setTotal);
  start.addEventListener('click', startTimer);
  pause.addEventListener('click', stop);
  clear.addEventListener('click', reset);
  setTotal();
})();
