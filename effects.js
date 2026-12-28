(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still) return;
  // starfield
  const c = document.createElement('canvas'); c.id = 'stars'; c.setAttribute('aria-hidden','true'); document.body.prepend(c);
  const x = c.getContext('2d'); let stars = [];
  const size = () => { c.width = innerWidth; c.height = innerHeight; stars = Array.from({length:Math.min(110, innerWidth/8)}, () => ({x:Math.random()*c.width, y:Math.random()*c.height, z:Math.random()+.2})); };
  const draw = () => { x.clearRect(0,0,c.width,c.height); for (const s of stars) { s.y = (s.y + s.z*.25) % c.height; x.globalAlpha = s.z*.6; x.fillStyle = '#bfe9ff'; x.fillRect(s.x, s.y, s.z*2, s.z*2); } requestAnimationFrame(draw); };
  addEventListener('resize', size); size(); draw();
  // 3D tilt
  let last;
  const reset = () => { if (last) last.style.transform = ''; last = null; };
  document.addEventListener('pointermove', e => {
    const el = e.target.closest('.language-card,.lesson-card,.planet-wrap');
    if (el !== last) reset();
    if (!el) return;
    const r = el.getBoundingClientRect(), px = (e.clientX-r.left)/r.width-.5, py = (e.clientY-r.top)/r.height-.5;
    el.style.transform = `perspective(700px) rotateX(${-py*12}deg) rotateY(${px*14}deg) translateZ(8px)`; last = el;
  });
  document.addEventListener('pointerup', reset); document.addEventListener('pointercancel', reset);
  // reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.08});
  document.querySelectorAll('.section-head,.editor-shell,.lesson-card').forEach(el => { el.classList.add('reveal'); io.observe(el); });
})();
