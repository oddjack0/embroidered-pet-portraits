// Before/after comparison slider (hero).
(function () {
  var range = document.getElementById('baRange');
  var before = document.getElementById('baBefore');
  var handle = document.getElementById('baHandle');
  var slider = document.getElementById('baSlider');
  if (!range || !before || !handle || !slider) return;

  var beforeImg = before.querySelector('img');

  function syncImageWidth() {
    // The "before" image must keep the full slider width so it doesn't
    // squash as its clipping container narrows.
    if (beforeImg) beforeImg.style.width = slider.clientWidth + 'px';
  }

  function setPosition(pct) {
    pct = Math.max(0, Math.min(100, pct));
    before.style.width = pct + '%';
    handle.style.left = pct + '%';
    if (range.value !== String(Math.round(pct))) range.value = Math.round(pct);
  }

  range.addEventListener('input', function () {
    setPosition(Number(range.value));
  });

  function fromPointer(event) {
    var rect = slider.getBoundingClientRect();
    var x = (event.touches ? event.touches[0].clientX : event.clientX) - rect.left;
    setPosition((x / rect.width) * 100);
  }

  var dragging = false;
  slider.addEventListener('pointerdown', function (event) {
    dragging = true;
    fromPointer(event);
  });
  window.addEventListener('pointermove', function (event) {
    if (dragging) fromPointer(event);
  });
  window.addEventListener('pointerup', function () { dragging = false; });

  window.addEventListener('resize', syncImageWidth);
  syncImageWidth();
  setPosition(50);
})();
