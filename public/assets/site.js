// Health and Water Foundation website behaviour
(function () {
  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Hero slideshow
  var slides = document.querySelectorAll('.hero .slide');
  if (slides.length) {
    var i = 0;
    slides[0].classList.add('on');
    setInterval(function () {
      var cur = slides[i];
      i = (i + 1) % slides.length;
      var nxt = slides[i];
      nxt.classList.remove('out');
      nxt.style.transition = 'none';
      nxt.classList.remove('on');
      void nxt.offsetWidth;
      nxt.style.transition = '';
      cur.classList.remove('on');
      cur.classList.add('out');
      nxt.classList.add('on');
      setTimeout(function () { cur.classList.remove('out'); cur.style.transition = 'none'; void cur.offsetWidth; cur.style.transition = ''; }, 600);
    }, 5000);
  }

  // Count-up numbers
  var counters = document.querySelectorAll('[data-count]');
  function run(el) {
    var to = parseInt(el.getAttribute('data-count'), 10), start = null, dur = 2000;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(to * p).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { io.observe(c); });
  } else counters.forEach(function (c) { c.textContent = parseInt(c.getAttribute('data-count'), 10).toLocaleString('en-US'); });

  // Back to top
  var top = document.querySelector('.to-top');
  if (top) {
    window.addEventListener('scroll', function () { top.classList.toggle('show', window.scrollY > 400); });
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  // Gallery lightbox
  var links = Array.prototype.slice.call(document.querySelectorAll('.gallery a'));
  var lb = document.querySelector('.lightbox');
  if (links.length && lb) {
    var img = lb.querySelector('img'), idx = 0;
    function show(n) { idx = (n + links.length) % links.length; img.src = links[idx].getAttribute('href'); lb.classList.add('open'); }
    links.forEach(function (a, n) { a.addEventListener('click', function (ev) { ev.preventDefault(); show(n); }); });
    lb.querySelector('.close').addEventListener('click', function () { lb.classList.remove('open'); });
    lb.querySelector('.prev').addEventListener('click', function () { show(idx - 1); });
    lb.querySelector('.next').addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (ev) { if (ev.target === lb) lb.classList.remove('open'); });
    document.addEventListener('keydown', function (ev) {
      if (!lb.classList.contains('open')) return;
      if (ev.key === 'Escape') lb.classList.remove('open');
      if (ev.key === 'ArrowLeft') show(idx - 1);
      if (ev.key === 'ArrowRight') show(idx + 1);
    });
  }

  // Contact form (sent by FormSubmit to info@healthandwaterkenya.org)
  var form = document.querySelector('#contact-form');
  if (form) form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var msg = form.querySelector('.form-msg'), btn = form.querySelector('.send');
    var data = new FormData(form);
    var needs = data.getAll('needs[]');
    data.delete('needs[]');
    data.append('specific_needs', needs.join(', '));
    btn.disabled = true; msg.className = 'form-msg'; msg.textContent = 'Sending...';
    fetch(form.getAttribute('action'), { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (String(j.success) === 'true') { msg.className = 'form-msg ok'; msg.textContent = 'Thank you, your message has been sent.'; form.reset(); }
        else throw new Error(j.message || 'failed');
      })
      .catch(function () { msg.className = 'form-msg err'; msg.textContent = 'Sorry, your message could not be sent. Please email info@healthandwaterkenya.org.'; })
      .then(function () { btn.disabled = false; });
  });
})();
