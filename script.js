/* ==========================================================
   Oz Pilot Cars — site interactions (all pages)
   ========================================================== */
(function () {
  'use strict';
  var d = document, b = d.body;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- footer year ---------- */
  var yr = d.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- header shadow, scroll progress, back-to-top ---------- */
  var hdr = d.querySelector('.hdr');
  var bar = d.querySelector('.progress');
  var toTop = d.querySelector('.totop');
  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    var max = d.documentElement.scrollHeight - window.innerHeight;
    if (hdr) hdr.classList.toggle('scrolled', y > 8);
    if (bar) bar.style.setProperty('--p', max > 0 ? Math.min(y / max, 1) : 0);
    if (toTop) toTop.classList.toggle('show', y > 900);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------- mobile menu ---------- */
  var burger = d.querySelector('.burger');
  function setMenu(open) {
    b.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (burger) burger.addEventListener('click', function () { setMenu(!b.classList.contains('menu-open')); });
  d.querySelectorAll('.mnav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---------- rotating word in the headline ---------- */
  var rot = d.getElementById('rot');
  var words = ['oversize loads', 'wide loads', 'mining gear', 'heavy machinery', 'over-mass loads'];
  if (rot && !reduceMotion) {
    var w = 0;
    setInterval(function () {
      rot.classList.add('out');
      setTimeout(function () {
        w = (w + 1) % words.length;
        rot.textContent = words[w];
        rot.classList.remove('out');
      }, 350);
    }, 2600);
  }

  /* ---------- reveal on scroll + count-up numbers + drawn road ---------- */
  function countUp(el) {
    var end = parseInt(el.getAttribute('data-count'), 10), start = null, dur = 1400;
    if (reduceMotion) { el.textContent = end; return; }
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var watched = d.querySelectorAll('.rv, .drawline, [data-count]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        if (el.hasAttribute('data-count')) countUp(el);
        else el.classList.add('in');
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    d.querySelectorAll('.rv').forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 80 + 'ms'; });
    watched.forEach(function (el) { io.observe(el); });
  } else {
    watched.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- service cards: spotlight follows the pointer ---------- */
  d.querySelectorAll('.svc').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---------- FAQ: keep one answer open at a time ---------- */
  var faqs = d.querySelectorAll('.faq details');
  faqs.forEach(function (det) {
    det.addEventListener('toggle', function () {
      if (det.open) faqs.forEach(function (o) { if (o !== det) o.open = false; });
    });
  });

  /* ---------- two-step quote form (home + contact pages) ---------- */
  var f = d.getElementById('qform');
  if (f) (function () {
  var steps = f.querySelectorAll('.fstep');
  var ind = d.querySelectorAll('.steps-ind span');
  var dt = d.getElementById('date');
  try { dt.min = new Date().toISOString().slice(0, 10); } catch (e) { /* older browsers */ }

  function check(ids) {
    var ok = true;
    ids.forEach(function (id) {
      var input = d.getElementById(id), wrap = input.closest('.field');
      var bad = !input.value.trim();
      wrap.classList.toggle('bad', bad);
      input.setAttribute('aria-invalid', bad);
      if (bad && ok) { input.focus(); ok = false; }
    });
    return ok;
  }
  function go(n) {
    steps.forEach(function (s, i) { s.classList.toggle('on', i === n); });
    ind.forEach(function (s, i) { s.classList.toggle('on', i <= n); });
  }

  f.querySelector('[data-next]').addEventListener('click', function () {
    if (check(['from', 'to'])) { go(1); d.getElementById('name').focus(); }
  });
  f.querySelector('[data-back]').addEventListener('click', function () { go(0); });
  f.querySelectorAll('input').forEach(function (i) {
    i.addEventListener('input', function () {
      var w = i.closest('.field');
      if (w) w.classList.remove('bad');
      i.removeAttribute('aria-invalid');
    });
  });

  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!check(['name', 'phone'])) return;

    /* TODO: send the form to your email or CRM, for example with Formspree:
       fetch('https://formspree.io/f/YOUR_FORM_ID', { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
    */

    var first = d.getElementById('name').value.trim().split(' ')[0];
    var done = d.querySelector('.done');
    done.querySelector('h3').textContent = 'Thanks, ' + first + ' — request received!';
    f.style.display = 'none';
    d.querySelector('.steps-ind').style.display = 'none';
    d.querySelector('.qcard .sub').style.display = 'none';
    d.querySelector('.qcard > h2').style.display = 'none';
    done.classList.add('on');
  });
  })();
})();

/* ---------- testimonials slider ---------- */
(function () {
  'use strict';
  var track = document.querySelector('.rv-track');
  if (!track) return;
  var cards = track.querySelectorAll('.rv-card');
  var dotsWrap = document.querySelector('.rv-dots');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function perView() {
    var w = track.clientWidth, cw = cards[0].getBoundingClientRect().width;
    return Math.max(1, Math.round(w / (cw + 16)));
  }
  function pages() { return Math.max(1, cards.length - perView() + 1); }
  function current() {
    var cw = cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
    return Math.round(track.scrollLeft / cw);
  }
  function goTo(i) {
    var n = pages();
    i = (i + n) % n;
    track.scrollTo({ left: cards[i].offsetLeft - track.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
  }
  function buildDots() {
    dotsWrap.innerHTML = '';
    for (var i = 0; i < pages(); i++) {
      var b = document.createElement('button');
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-label', 'Review ' + (i + 1));
      (function (k) { b.addEventListener('click', function () { goTo(k); }); })(i);
      dotsWrap.appendChild(b);
    }
    sync();
  }
  function sync() {
    var c = Math.min(current(), pages() - 1);
    dotsWrap.querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-selected', i === c); });
  }

  document.querySelectorAll('.rv-btn').forEach(function (btn) {
    btn.addEventListener('click', function () { goTo(current() + parseInt(btn.getAttribute('data-dir'), 10)); });
  });
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current() + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current() - 1); }
  });
  var t; track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(sync, 80); }, { passive: true });
  var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(buildDots, 150); });

  // gentle autoplay — pauses on hover, focus or touch
  var paused = false, timer;
  ['mouseenter', 'focusin', 'touchstart'].forEach(function (ev) { track.parentNode.addEventListener(ev, function () { paused = true; }, { passive: true }); });
  ['mouseleave', 'focusout'].forEach(function (ev) { track.parentNode.addEventListener(ev, function () { paused = false; }); });
  if (!reduce) timer = setInterval(function () { if (!paused && !document.hidden) goTo(current() + 1); }, 6000);

  buildDots();
})();

/* ---------- gallery: filters + lightbox ---------- */
(function () {
  'use strict';
  var d = document, grid = d.querySelector('.gal-grid');
  if (!grid) return;
  var items = Array.prototype.slice.call(grid.querySelectorAll('.gal-item'));
  d.querySelectorAll('.gal-filter button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var k = btn.getAttribute('data-f');
      d.querySelectorAll('.gal-filter button').forEach(function (b) { b.setAttribute('aria-pressed', b === btn); });
      items.forEach(function (it) {
        var show = k === 'all' || (it.getAttribute('data-cat') || '').indexOf(k) > -1;
        it.hidden = !show;
      });
    });
  });
  var lb = d.querySelector('.lightbox'); if (!lb) return;
  var img = lb.querySelector('img'), cap = lb.querySelector('figcaption'), idx = 0, last;
  function photos() { return items.filter(function (it) { return !it.hidden && it.querySelector('img'); }); }
  function show(i) {
    var list = photos(); if (!list.length) return;
    idx = (i + list.length) % list.length;
    var p = list[idx].querySelector('img');
    img.src = p.getAttribute('src'); img.alt = p.alt;
    cap.textContent = list[idx].querySelector('figcaption') ? list[idx].querySelector('figcaption').textContent : p.alt;
  }
  function open(it) { last = d.activeElement; show(photos().indexOf(it)); lb.hidden = false; d.body.classList.add('lb-open'); lb.querySelector('.lb-close').focus(); }
  function close() { lb.hidden = true; d.body.classList.remove('lb-open'); if (last) last.focus(); }
  items.forEach(function (it) {
    var b = it.querySelector('button.gal-open'); if (b) b.addEventListener('click', function () { open(it); });
  });
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function () { show(idx - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  d.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'ArrowLeft') show(idx - 1);
  });
})();
