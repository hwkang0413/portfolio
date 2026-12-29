// 스크롤 등장, 숫자 올라가기, 읽은 위치 표시
(function () {
  var bar = document.querySelector('.progress');
  function progress() {
    var max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0) + ')';
  }
  addEventListener('scroll', progress, { passive: true });
  addEventListener('resize', progress);
  progress();

  if (!document.documentElement.classList.contains('js')) return;

  function countUp(el) {
    var text = el.textContent, m = text.match(/\d+(\.\d+)?/), end = parseFloat(m[0]);
    var digits = m[1] ? m[1].length - 1 : 0, start = performance.now();
    (function tick(now) {
      var t = Math.max(0, Math.min(1, (now - start) / 1300));
      el.textContent = t < 1 ? text.replace(m[0], (end * (1 - Math.pow(1 - t, 3))).toFixed(digits)) : text;
      if (t < 1) requestAnimationFrame(tick);
    })(start);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(countUp);
    });
  }, { rootMargin: '0px 0px -4% 0px' });
  document.querySelectorAll('.r').forEach(function (el) { io.observe(el); });
})();
