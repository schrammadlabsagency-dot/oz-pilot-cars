/* ==========================================================
   Oz Pilot Cars — homepage interactions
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
    hdr.classList.toggle('scrolled', y > 8);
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
  burger.addEventListener('click', function () { setMenu(!b.classList.contains('menu-open')); });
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

  /* ---------- two-step quote form ---------- */
  var f = d.getElementById('qform');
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
