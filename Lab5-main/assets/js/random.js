
(function(){
  const min = document.getElementById('min');
  const max = document.getElementById('max');
  const unique = document.getElementById('unique');
  const current = document.getElementById('current');
  const history = document.getElementById('history');
  const gen = document.getElementById('gen');
  const copy = document.getElementById('copy');
  const clear = document.getElementById('clear');
  let used = new Set();

  function randInt(a,b){ return Math.floor(Math.random()*(b-a+1))+a; }
  function generate(){
    let a = Number(min.value||0), b = Number(max.value||0);
    if(a>b){ [a,b] = [b,a]; }
    if(unique.checked && used.size >= (b-a+1)){ alert('Диапазон исчерпан'); return; }
    let n;
    do{ n = randInt(a,b); } while(unique.checked && used.has(n));
    if(unique.checked) used.add(n);
    current.textContent = n;
    history.textContent = (history.textContent? history.textContent+', ' : '') + n;
  }
  gen.addEventListener('click', generate);
  copy.addEventListener('click', async ()=>{
    try{ await navigator.clipboard.writeText(history.textContent.trim()); copy.textContent='Скопировано ✓'; setTimeout(()=>copy.textContent='Копировать',1000); }catch(e){}
  });
  clear.addEventListener('click', ()=>{ used = new Set(); current.textContent='—'; history.textContent=''; });
})();
