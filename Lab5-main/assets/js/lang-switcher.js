
(function(){
  const dict = {
    ru:{ title:'Привет!', text:'Это пример компонента смены языка интерфейса.', action:'Нажми меня' },
    en:{ title:'Hello!', text:'This is a simple language switcher demo.', action:'Click me' }
  };
  const key = 'l5_lang';
  const nodes = document.querySelectorAll('[data-i18n]');
  function apply(lang){
    nodes.forEach(n=>{ const t = dict[lang][n.dataset.i18n]; if(t) n.textContent = t; });
    document.getElementById('btn-ru').classList.toggle('active', lang==='ru');
    document.getElementById('btn-en').classList.toggle('active', lang==='en');
    localStorage.setItem(key, lang);
  }
  document.querySelectorAll('[data-lang]').forEach(btn=>{
    btn.addEventListener('click', ()=> apply(btn.dataset.lang));
  });
  apply(localStorage.getItem(key) || 'ru');
})();
