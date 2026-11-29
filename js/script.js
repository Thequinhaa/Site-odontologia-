document.addEventListener('DOMContentLoaded', function () {
  var body = document.body;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* menu mobile */
  var burger = document.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = body.classList.toggle('nav-open');
      burger.setAttribute('aria-expanded', open);
    });
    document.querySelectorAll('.menu a').forEach(function (a) {
      a.addEventListener('click', function () {
        body.classList.remove('nav-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* entrada com escalonamento */
  var els = document.querySelectorAll('[data-anim]');
  var groups = new Map();
  els.forEach(function (el) {
    var p = el.parentElement;
    var i = groups.get(p) || 0;
    el.style.setProperty('--d', (i * 0.09) + 's');
    groups.set(p, i + 1);
  });
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  /* parallax do hero seguindo o mouse */
  var visual = document.querySelector('.hero-visual');
  if (visual && !reduce && window.matchMedia('(pointer:fine)').matches) {
    var layers = visual.querySelectorAll('[data-depth]');
    document.querySelector('.hero').addEventListener('mousemove', function (e) {
      var x = e.clientX / window.innerWidth - 0.5;
      var y = e.clientY / window.innerHeight - 0.5;
      layers.forEach(function (l) {
        var d = parseFloat(l.dataset.depth);
        l.style.transform = 'translate(' + (x * d) + 'px,' + (y * d) + 'px)';
      });
    });
  }

  /* carrossel de tratamentos */
  /* duplica os cards para o loop infinito e contínuo */
  var slider = document.querySelector('.slider');
  var trackS = slider && slider.querySelector('.slide-track');
  if (trackS) {
    var originals = Array.prototype.slice.call(trackS.children);
    var SPEED = 120; /* pixels por segundo */
    var setW = 0, x = 0, paused = false, lastT = null;

    var build = function () {
      Array.prototype.slice.call(trackS.children).forEach(function (c) {
        if (c.getAttribute('data-clone')) trackS.removeChild(c);
      });
      trackS.style.transform = 'translate3d(0,0,0)';
      /* 1a copia: serve para medir a largura exata de um conjunto (sem arredondar) */
      var addSet = function () {
        originals.forEach(function (c) {
          var clone = c.cloneNode(true);
          clone.setAttribute('aria-hidden', 'true');
          clone.setAttribute('data-clone', '1');
          trackS.appendChild(clone);
        });
      };
      addSet();
      var firstClone = trackS.querySelector('[data-clone]');
      setW = firstClone.getBoundingClientRect().left - originals[0].getBoundingClientRect().left;
      var copies = Math.ceil(window.innerWidth / setW) + 1;
      for (var i = 1; i < copies; i++) addSet();
      x = 0;
    };

    /* loop por JS: a posicao volta exatamente uma largura de conjunto, sem salto visivel */
    var tick = function (t) {
      if (lastT !== null && !paused && setW > 0) {
        x += SPEED * Math.min(t - lastT, 100) / 1000;
        if (x >= setW) x -= setW;
        trackS.style.transform = 'translate3d(' + (-x) + 'px,0,0)';
      }
      lastT = t;
      requestAnimationFrame(tick);
    };

    build();
    window.addEventListener('load', build);
    var rt;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(build, 200); });
    if (window.matchMedia('(hover:hover)').matches) {
      slider.addEventListener('mouseenter', function () { paused = true; });
      slider.addEventListener('mouseleave', function () { paused = false; });
    }
    requestAnimationFrame(tick);
  }

  /* antes / depois */
  var ba = document.getElementById('ba');
  if (ba) {
    var range = ba.querySelector('input');
    var before = ba.querySelector('.ba-before');
    var handle = ba.querySelector('.ba-handle');
    var set = function (v) {
      before.style.clipPath = 'inset(0 ' + (100 - v) + '% 0 0)';
      handle.style.left = v + '%';
    };
    range.addEventListener('input', function () { set(range.value); });
    set(50);
  }

  /* botão flutuante aparece depois do hero */
  var fab = document.querySelector('.fab');
  var hero = document.querySelector('.hero');
  window.addEventListener('scroll', function () {
    fab.classList.toggle('show', window.scrollY > hero.offsetHeight - 200);
    var navWrap = document.querySelector('.nav-wrap');
    if (!body.classList.contains('scrolled')) hero.style.setProperty('--navh', navWrap.offsetHeight + 'px');
    body.classList.toggle('scrolled', window.scrollY > 120);
  }, { passive: true });
});

/* botão do WhatsApp: arrastar para mover (toque rápido abre o link) */
(function () {
  var fab = document.querySelector('.fab');
  if (!fab) return;
  var startX, startY, ox, oy, moved = false, down = false;
  function place(x, y) {
    var w = fab.offsetWidth, h = fab.offsetHeight;
    x = Math.max(8, Math.min(window.innerWidth - w - 8, x));
    y = Math.max(8, Math.min(window.innerHeight - h - 8, y));
    fab.style.left = x + 'px'; fab.style.top = y + 'px';
    fab.style.right = 'auto'; fab.style.bottom = 'auto';
  }
  try {
    var saved = JSON.parse(localStorage.getItem('fabPos') || 'null');
    if (saved) place(saved.x * window.innerWidth, saved.y * window.innerHeight);
  } catch (e) {}
  fab.addEventListener('pointerdown', function (e) {
    down = true; moved = false;
    var r = fab.getBoundingClientRect();
    startX = e.clientX; startY = e.clientY; ox = e.clientX - r.left; oy = e.clientY - r.top;
    fab.setPointerCapture(e.pointerId);
  });
  fab.addEventListener('pointermove', function (e) {
    if (!down) return;
    if (!moved && Math.hypot(e.clientX - startX, e.clientY - startY) < 6) return;
    moved = true; fab.classList.add('dragging');
    place(e.clientX - ox, e.clientY - oy);
  });
  function end() {
    if (!down) return;
    down = false; fab.classList.remove('dragging');
    if (moved) {
      var r = fab.getBoundingClientRect();
      try { localStorage.setItem('fabPos', JSON.stringify({ x: r.left / window.innerWidth, y: r.top / window.innerHeight })); } catch (e) {}
    }
  }
  fab.addEventListener('pointerup', end);
  fab.addEventListener('pointercancel', end);
  fab.addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } });
})();
