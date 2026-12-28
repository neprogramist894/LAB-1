
(function(){
  const pwd = document.getElementById('pwd');
  const meter = document.getElementById('meter');
  const toggle = document.getElementById('toggle');
  toggle.addEventListener('click', ()=>{
    pwd.type = pwd.type === 'password' ? 'text' : 'password';
    toggle.textContent = pwd.type === 'text' ? '🙈' : '👁';
  });
  pwd.addEventListener('input', ()=>{
    const v = pwd.value;
    let score = 0;
    if(v.length>=8) score++;
    if(/[a-z]/.test(v) && /[A-Z]/.test(v)) score++;
    if(/[0-9]/.test(v)) score++;
    if(/[^A-Za-z0-9]/.test(v)) score++;
    meter.style.width = (score/4*100)+'%';
  });
})();
