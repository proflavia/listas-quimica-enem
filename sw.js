/* Funciona sem internet: guarda o app no celular.
   A VERSAO é trocada sozinha pelo montar.py a cada montagem. */
const VERSAO = 'app-13a36465';
const BASE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon.png', './icons/logo-fq.png', './fonts/archivo-latin-wdth-normal.woff2', './fonts/montserrat-latin-wght-normal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(BASE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // Páginas: tenta a internet primeiro (pega a versão mais nova) e usa a cópia guardada se estiver offline.
  // Listas avulsas (pasta avulsas/) não fazem parte do app: o navegador cuida delas sozinho.
  if (new URL(req.url).pathname.includes('/avulsas/')) return;
  if (req.mode === 'navigate'){
    e.respondWith(fetch(req.url, { cache: 'no-cache' }).then(r => { const cp = r.clone(); caches.open(VERSAO).then(c => c.put('./index.html', cp)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  // Demais arquivos (ícones, fontes): usa a cópia guardada e atualiza em segundo plano.
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')){ const cp = r.clone(); caches.open(VERSAO).then(c => c.put(req, cp)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
