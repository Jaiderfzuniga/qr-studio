/* QR Studio — funciona sin internet.
   Primero intenta la red (así siempre ves la última versión) y, si no hay conexión, usa la copia guardada. */
const CACHE = 'qr-studio-v1';
const BASE = [
  './', 'index.html', 'styles.css', 'app.js', 'modo.js', 'vendor/qr-code-styling.js', 'vendor/jsQR.js',
  'icono.svg', 'icono-192.png', 'icono-512.png', 'papel-claro.webp', 'manifest.webmanifest',
];
const FUENTES = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('qr-studio-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // fuentes de Google: no cambian, se guardan la primera vez que se usan
  if (FUENTES.includes(url.origin)) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  if (url.origin !== location.origin) return;
  // servidor local: subidas y archivos compartidos van siempre a la red
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/f/')) return;

  e.respondWith(fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true })
    .then((hit) => hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
