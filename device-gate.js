/* Device Gate — shows a "desktop only" screen on phones, tablets and small windows.
   Keep BLOCK_QUERY in sync with the media query in device-gate.css. */
(function () {
  var BLOCK_QUERY = '(max-width: 1023px), (hover: none) and (pointer: coarse)';
  var mq = window.matchMedia(BLOCK_QUERY);
  var wasBlocked = mq.matches;

  function updateMeta() {
    var el = document.getElementById('device-gate-res');
    if (el) el.textContent = 'Your screen: ' + window.innerWidth + ' × ' + window.innerHeight;
  }

  function mount() {
    if (document.getElementById('device-gate')) return;
    var gate = document.createElement('div');
    gate.id = 'device-gate';
    gate.setAttribute('role', 'alertdialog');
    gate.setAttribute('aria-modal', 'true');
    gate.setAttribute('aria-labelledby', 'device-gate-title');
    gate.innerHTML =
      '<div class="device-gate__card">' +
        '<svg class="device-gate__icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<rect x="10" y="12" width="44" height="28" rx="3"/>' +
          '<path d="M4 46h56l-4 6H8z"/>' +
        '</svg>' +
        '<p class="device-gate__eyebrow">Infinite Void</p>' +
        '<h1 class="device-gate__title" id="device-gate-title">This screen size isn’t supported</h1>' +
        '<p class="device-gate__text">This experience is designed for laptop and desktop screens. ' +
          'Please open it on a computer with a window at least 1024px wide for the best view.</p>' +
        '<span class="device-gate__meta" id="device-gate-res"></span>' +
      '</div>';
    document.body.appendChild(gate);
    updateMeta();
  }

  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);

  window.addEventListener('resize', updateMeta);

  // If the window grows from a blocked size to a supported one, reload so
  // WebGL canvases and layouts initialise at the correct size.
  function onChange(e) {
    if (wasBlocked && !e.matches) window.location.reload();
    wasBlocked = e.matches;
  }
  if (mq.addEventListener) mq.addEventListener('change', onChange);
  else if (mq.addListener) mq.addListener(onChange);
})();
