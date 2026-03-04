(function () {
  const canvas = document.getElementById('particleCanvas');
  const ctx    = canvas.getContext('2d');
  const COLORS = ['rgba(163,32,255,','rgba(209,128,255,','rgba(140,0,230,'];
  let W, H, particles = [];

  function rand(a, b) { return Math.random() * (b - a) + a; }

  function mkP() {
    return {
      x:     rand(0, W),
      y:     rand(0, H),
      r:     rand(0.8, 2.6),
      vx:    rand(-0.2, 0.2),
      vy:    rand(-0.45, -0.08),
      color: COLORS[Math.floor(Math.random() * 3)],
      life:  rand(0.4, 1),
      decay: rand(0.0015, 0.004),
    };
  }

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(function(p, i) {
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      var a = Math.max(0, p.life * 0.55);
      if (p.life <= 0 || p.y < -10) {
        particles[i] = mkP();
        particles[i].y = H + 5;
        return;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + a + ')';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 3.5, 0, Math.PI * 2);
      ctx.fillStyle = p.color + (a * 0.12) + ')';
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  for (var i = 0; i < 60; i++) particles.push(mkP());
  new ResizeObserver(resize).observe(canvas.parentElement);
  resize();
  draw();
})();