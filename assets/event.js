/* Event page behaviour: resizable image, ticker loop, fade-in on scroll. No editing needed to add an event. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  /* image: only the width changes, the aspect ratio stays locked, and it never grows past the file's own pixel width */
  var f = $('.ev-fit');
  if (f) {
    var box = $('.ev-fit-box', f), img = $('img', box), grip = $('.ev-grip', f), btns = $$('.ev-tools button', f);
    var nat = function () { return img.naturalWidth || 736; }, cur = function () { return Math.round(box.getBoundingClientRect().width); };
    var mark = function () { btns.forEach(function (b) { b.classList.toggle('on', Math.abs(cur() - (b.dataset.w === 'max' ? nat() : +b.dataset.w)) < 4); }); };
    var set = function (w) { box.style.setProperty('--w', Math.max(200, Math.min(w, nat())) + 'px'); requestAnimationFrame(mark); };
    btns.forEach(function (b) { b.onclick = function () { set(b.dataset.w === 'max' ? nat() : +b.dataset.w); }; });
    grip.onpointerdown = function (e) {
      e.preventDefault(); grip.setPointerCapture(e.pointerId);
      var x0 = e.clientX, w0 = cur();
      grip.onpointermove = function (m) { set(w0 - (m.clientX - x0)); };
      grip.onpointerup = function () { grip.onpointermove = grip.onpointerup = null; };
    };
    grip.onkeydown = function (e) {
      if (/Right|Down/.test(e.key)) { set(cur() + 30); e.preventDefault(); }
      if (/Left|Up/.test(e.key)) { set(cur() - 30); e.preventDefault(); }
    };
    img.addEventListener('load', mark); mark();
  }

  /* ticker: repeat the list once so the scroll loops without a gap */
  var t = $('.ev-ticker div');
  if (t) { $$('span', t).forEach(function (s) { t.appendChild(s.cloneNode(true)).setAttribute('aria-hidden', 'true'); }); }

  /* fade-in on scroll */
  var els = $$('.ev-rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .08 });
    els.forEach(function (el) { io.observe(el); });
  } else els.forEach(function (el) { el.classList.add('in'); });
})();
