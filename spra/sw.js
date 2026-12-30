/* Hors-ligne d'abord : tous les fichiers de l'appli sont copiés sur le téléphone au premier passage.
   À chaque nouvelle version, changer VERSION ici ET dans js/outils.js : c'est ce qui déclenche la mise à jour. */
const VERSION = '1.1.0';
const CACHE = 'spra-ajaccio-' + VERSION;

const FICHIERS = [
  './',
  './manifest.json',
  './css/app.css',
  './js/theme.js',
  './js/donnees.js',
  './js/outils.js',
  './js/icones.js',
  './js/silhouettes.js',
  './js/base.js',
  './js/photos.js',
  './js/echange.js',
  './js/composants.js',
  './js/app.js',
  './js/ecrans/actuel.js',
  './js/ecrans/registre.js',
  './js/ecrans/fiche.js',
  './js/ecrans/edition.js',
  './js/ecrans/saisie.js',
  './js/ecrans/carnet.js',
  './js/ecrans/cohabitation.js',
  './js/ecrans/reglages.js',
  './js/ecrans/importer.js',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', (ev) => {
  ev.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(FICHIERS.map(async (fichier) => {
      const reponse = await fetch(new Request(fichier, { cache: 'reload' }));
      if (!reponse.ok) throw new Error(`${fichier} : ${reponse.status}`);
      // Une réponse issue d'une redirection ne peut pas servir à ouvrir une page : on la recopie.
      await cache.put(fichier, reponse.redirected ? new Response(await reponse.blob(), { headers: reponse.headers }) : reponse);
    }));
  })());
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil((async () => {
    const noms = await caches.keys();
    await Promise.all(noms.filter((n) => n.startsWith('spra-ajaccio-') && n !== CACHE).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (ev) => {
  if (ev.data === 'ACTIVER') self.skipWaiting();
});

self.addEventListener('fetch', (ev) => {
  const { request } = ev;
  if (request.method !== 'GET') return;
  // Wikipédia passe directement par le réseau : l'appli range elle-même les photos dans IndexedDB.
  if (new URL(request.url).origin !== self.location.origin) return;

  ev.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const enCache = request.mode === 'navigate' ? await cache.match('./') : await cache.match(request, { ignoreSearch: true });
    return enCache || fetch(request);
  })());
});
