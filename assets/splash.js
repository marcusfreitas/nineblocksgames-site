// Plays the splash once over the logo. Click to skip; the logo stays if the video cannot play.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var hero = document.querySelector('.hero');
  var video = hero.querySelector('video');
  var timer = setTimeout(done, 3000);
  function done() {
    clearTimeout(timer);
    hero.classList.remove('playing');
    video.pause();
  }
  hero.classList.add('playing');
  video.addEventListener('playing', function () { clearTimeout(timer); });
  video.addEventListener('ended', done);
  video.addEventListener('click', done);
  video.play().catch(done);
})();
