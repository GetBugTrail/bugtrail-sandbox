(function () {
  var track = document.getElementById('track');
  var prev = document.getElementById('galPrev');
  var next = document.getElementById('galNext');
  var dots = document.getElementById('dots');
  if (!track || !dots) return;

  var slides = Array.prototype.slice.call(track.querySelectorAll('.slide'));
  var index = 0;

  slides.forEach(function (_, i) {
    var d = document.createElement('span');
    d.className = 'dot' + (i === 0 ? ' is-active' : '');
    dots.appendChild(d);
  });
  var dotEls = Array.prototype.slice.call(dots.children);

  function slideWidth() {
    if (!slides.length) return 0;
    var rect = slides[0].getBoundingClientRect();
    var gap = parseFloat(getComputedStyle(track).columnGap || '0') || 0;
    return rect.width + gap;
  }

  function maxIndex() {
    var step = slideWidth();
    if (!step) return 0;
    return Math.max(0, Math.round((track.scrollWidth - track.clientWidth) / step));
  }

  function paint() {
    var step = slideWidth();
    index = step ? Math.round(track.scrollLeft / step) : 0;
    var last = maxIndex();
    if (index > last) index = last;
    dotEls.forEach(function (d, i) { d.classList.toggle('is-active', i === index); });
    if (prev) prev.hidden = index <= 0;
    if (next) next.hidden = index >= last;
  }

  function goTo(i) {
    var last = maxIndex();
    var target = Math.max(0, Math.min(i, last));
    track.scrollTo({ left: target * slideWidth(), behavior: 'smooth' });
  }

  if (next) next.addEventListener('click', function () { goTo(index + 1); });
  if (prev) prev.addEventListener('click', function () { goTo(index - 1); });

  track.addEventListener('scroll', function () {
    window.clearTimeout(track._t);
    track._t = window.setTimeout(paint, 80);
  }, { passive: true });

  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1); }
  });

  window.addEventListener('resize', paint);
  paint();

  var desc = document.getElementById('description');
  var seeMore = document.getElementById('seeMore');
  if (desc && seeMore) {
    seeMore.addEventListener('click', function () {
      desc.classList.add('is-open');
    });
  }
})();
