
(function(){
  const slider = document.getElementById('slider');
  const track  = document.getElementById('track');
  const slides = Array.from(track.children);
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  const dir = document.getElementById('dir');
  const speed = document.getElementById('speed');
  const scroll = document.getElementById('scroll');
  const toggle = document.getElementById('toggle');
  let index = 0, width = 0, autoplay = true, timer = null;

  function measure(){
    width = slider.clientWidth;
    slides.forEach(s => s.style.minWidth = width+'px');
    go(index, false);
  }
  function go(i, animate=true){
    index = (i + slides.length) % slides.length;
    track.style.transitionDuration = animate ? '.5s' : '0s';
    track.style.transform = `translateX(${-index * width}px)`;
  }
  function step(n){
    go(index + n * Number(scroll.value || 1));
  }
  function tick(){
    const direction = dir.value === 'backward' ? -1 : 1;
    step(direction);
  }
  function play(){
    stop();
    timer = setInterval(tick, Math.max(300, Number(speed.value || 1500)));
    toggle.textContent = 'Пауза ⏸';
    autoplay = true;
  }
  function stop(){
    clearInterval(timer);
    toggle.textContent = 'Пуск ▶';
    autoplay = false;
  }
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', ()=> autoplay && play());
  dir.addEventListener('change', ()=> autoplay && play());
  speed.addEventListener('input', ()=> autoplay && play());
  scroll.addEventListener('input', ()=> autoplay && play());
  toggle.addEventListener('click', ()=> autoplay ? stop() : play());
  window.addEventListener('resize', measure, {passive:true});

  measure();
  play();
})();
