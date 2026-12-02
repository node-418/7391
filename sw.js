// Sube este número cada vez que cambies la app para forzar la actualización
const VERSION = 'app7391-v15';
const ARCHIVOS = ['./', './index.html', './manifest.webmanifest', './icons/apple-touch-icon.png', './icons/icon-192.png', './icons/icon-512.png', './icons/bancos/afirme.png', './icons/bancos/azteca.png', './icons/bancos/banamex.png', './icons/bancos/bancoppel.svg', './icons/bancos/banregio.png', './icons/bancos/bbva.png', './icons/bancos/hsbc.svg', './icons/bancos/inbursa.png', './icons/bancos/klar.png', './icons/bancos/mercadopago.svg', './icons/bancos/nu.svg', './icons/bancos/rappicard.png', './icons/bancos/santander.svg', './icons/bancos/scotiabank.png', './icons/bancos/spin.png', './icons/bancos/stori.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Red primero (para recibir cambios), y si no hay internet usa la copia guardada
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copia = r.clone();
      caches.open(VERSION).then(c => c.put(e.request, copia));
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
