
(function(){
  const data = [
    {title:'Яблоко', cat:'fruits'}, {title:'Груша', cat:'fruits'}, {title:'Апельсин', cat:'fruits'},
    {title:'Морковь', cat:'veggies'}, {title:'Картофель', cat:'veggies'}, {title:'Огурец', cat:'veggies'},
    {title:'Чай', cat:'drinks'}, {title:'Сок яблочный', cat:'drinks'}, {title:'Лимонад', cat:'drinks'}
  ];
  const list = document.getElementById('list');
  const q = document.getElementById('q');
  const tags = document.getElementById('tags');
  let active = 'all';

  function render(){
    const term = q.value.trim().toLowerCase();
    list.innerHTML = '';
    data.filter(x => (active==='all'||x.cat===active) && (!term || x.title.toLowerCase().includes(term)))
        .forEach(x=>{
          const el = document.createElement('div');
          el.className='item';
          el.innerHTML = `<strong>${x.title}</strong><div class="cat">${x.cat}</div>`;
          list.appendChild(el);
        });
  }
  tags.addEventListener('click', e=>{
    if(e.target.dataset.cat){
      active = e.target.dataset.cat;
      tags.querySelectorAll('button').forEach(b=>b.classList.toggle('active', b===e.target));
      render();
    }
  });
  q.addEventListener('input', render);
  render();
})();
