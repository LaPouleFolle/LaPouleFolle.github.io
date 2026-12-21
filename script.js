// Motifs animés visibles : réseau de points reliés, en arrière-plan, blanc dominant.
(function () {
  var canvas = document.getElementById('motifs');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var points = [], W = 0, H = 0, souris = { x: -9999, y: -9999 };
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function taille() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    var n = Math.min(90, Math.floor(W * H / 22000));
    points = [];
    for (var i = 0; i < n; i++) {
      points.push({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45,
        r: 1.6 + Math.random() * 2.2
      });
    }
  }
  window.addEventListener('resize', taille);
  window.addEventListener('mousemove', function (e) { souris.x = e.clientX; souris.y = e.clientY; });
  taille();

  function dessiner() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < points.length; i++) {
      var p = points[i];
      if (!reduit) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
      for (var j = i + 1; j < points.length; j++) {
        var q = points[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
        if (d < 150 * 150) {
          ctx.strokeStyle = 'rgba(11,107,79,' + (0.20 * (1 - d / 22500)).toFixed(3) + ')';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      var ds = (p.x - souris.x) * (p.x - souris.x) + (p.y - souris.y) * (p.y - souris.y);
      ctx.fillStyle = ds < 160 * 160 ? 'rgba(11,107,79,.85)' : 'rgba(11,107,79,.45)';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduit) requestAnimationFrame(dessiner);
  }
  dessiner();

  // Apparition douce des sections au défilement.
  var obs = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { obs.observe(el); });
})();
