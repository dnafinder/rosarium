// La versione viene da versione.js, aggiornato da strumenti/stampa.sh a ogni pubblicazione.
importScripts('versione.js', 'images.js');
const VERSIONE = 'rosarium-' + APP.build;
const FILE = ['./', 'index.html', 'app.css', 'app.js', 'liturgia.js', 'corona.js', 'data.js', 'aggiunte.js', 'versione.js', 'tr-en.js','tr-fr.js','tr-es.js','tr-de.js', 'ui.js', 'guida.js', ...['la','it','en','fr','es','de','nap'].map(l => `guida/${l}.md`), 'images.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  ...IMAGES, ...Array.from({ length: 35 }, (_, i) => `cal/${2026 + i}.json`)];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSIONE).then(c => c.addAll(FILE.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(n => n !== VERSIONE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
// Rete per prima: con la connessione si hanno sempre i file aggiornati; senza, si usa la copia in cache.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith((async () => {
    try {
      const r = await Promise.race([fetch(e.request, { cache: 'no-cache' }), new Promise((_, no) => setTimeout(no, 5000))]);
      if (r.ok && new URL(e.request.url).origin === location.origin) caches.open(VERSIONE).then(c => c.put(e.request, r.clone()));
      return r;
    } catch { return (await caches.match(e.request, { ignoreSearch: true })) || Response.error(); }
  })());
});
