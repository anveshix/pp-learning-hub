// Shared by every page: offline support (service worker). Not used inside the Android app, which already holds every file.
(function () {
  if (window.Capacitor || !('serviceWorker' in navigator) || location.protocol === 'file:') return;
  var me = document.currentScript || document.querySelector('script[src$="assets/pwa.js"]');
  var root = new URL('..', me.src);                       // the hub's top folder, wherever it is hosted
  addEventListener('load', function () {
    navigator.serviceWorker.register(new URL('sw.js', root).href, { scope: root.pathname }).catch(function () {});
  });
})();
