/* Guarda la App en el celular: lo ya visto anda sin internet.
 * Al cambiar cualquier archivo, subir VERSION para que los celulares bajen lo nuevo. */
var VERSION = 'biblia-secundaria-v1';
var BASE = [
  './', 'index.html', 'estilos.css', 'app.js', 'iconos.js', 'acceso.js', 'datos/contenido.js',
  'vendor/qrcode.js', 'vendor/nunito.woff2', 'manifest.webmanifest',
  'iconos/icon-192.png', 'iconos/icon-512.png', 'iconos/icon-512-maskable.png', 'iconos/apple-touch-icon.png',
  'descargas/planificacion-anual-2027-ingles-secundaria.docx'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(BASE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSION && k !== 'biblia-audios'; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  var esAudio = /\/audio\/.+\.mp3$/.test(req.url);
  if (esAudio && req.headers.has('range')) {
    // el reproductor pide pedazos: si está guardado, se devuelve entero (anda sin internet)
    e.respondWith(caches.match(req.url, { ignoreSearch: true }).then(function (r) { return r || fetch(req); }));
    return;
  }
  // primero internet (para tener lo último), si no hay, lo guardado
  e.respondWith(fetch(req).then(function (res) {
    if (res.ok && res.status === 200) {
      var copia = res.clone();
      caches.open(esAudio ? 'biblia-audios' : VERSION).then(function (c) { c.put(req, copia); });
    }
    return res;
  }).catch(function () {
    return caches.match(req, { ignoreSearch: true }).then(function (r) { return r || caches.match('index.html'); });
  }));
});
