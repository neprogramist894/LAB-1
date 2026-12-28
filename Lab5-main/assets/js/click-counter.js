
(function(){
  const key = 'l5_counter';
  const el = document.getElementById('count');
  const inc = document.getElementById('inc');
  const dec = document.getElementById('dec');
  const reset = document.getElementById('reset');
  let n = Number(localStorage.getItem(key) || 0);
  function render(){ el.textContent = n; localStorage.setItem(key, n); }
  inc.addEventListener('click', ()=>{ n++; render(); });
  dec.addEventListener('click', ()=>{ n--; render(); });
  reset.addEventListener('click', ()=>{ n = 0; render(); });
  render();
})();
