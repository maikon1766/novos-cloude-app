// service-worker.js — gerado pelo Mini SK em 28/12/2026, 05:14:13
// Não precisa mexer: ele guarda sozinho o que o app usa.
const PREFIXO = 'sk-ferramentas-montadas-';
const CACHE = PREFIXO + 'my703vqc';
// Lista feita automaticamente (para funcionar sem internet logo após instalar)
const GUARDAR = [
  "./",
  "./ai-studio-27-12-a-1-limpo-limpo-unico.js",
  "./cesta-de-ideias-22-12-d.js",
  "./COMO-FUNCIONA.md",
  "./comparador-de-versoes.js",
  "./conversor-imagem.js",
  "./dashboard.js",
  "./debug-visual.js",
  "./favicon.ico",
  "./faxina-sk-1-corrigido.js",
  "./gerarapk.js",
  "./hub.html",
  "./hub.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-16.png",
  "./icons/icon-32.png",
  "./icons/icon-48.png",
  "./icons/icon-72.png",
  "./icons/icon-96.png",
  "./icons/icon-128.png",
  "./icons/icon-144.png",
  "./icons/icon-152.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-384.png",
  "./icons/icon-512.png",
  "./icons/icon.svg",
  "./icons/maskable-192.png",
  "./icons/maskable-512.png",
  "./icons/maskable.svg",
  "./kit-receitas-sk.js",
  "./laboratorio-html-5.js",
  "./map-22-3-2.js",
  "./medidor-de-imagem.js",
  "./montador-de-receita.js",
  "./montador-sk.js",
  "./ordem.txt",
  "./preparador.js",
  "./projeto-unificado.js",
  "./pwa-1bu.js",
  "./testador-apis-2.js",
  "./testador-apis.js",
  "./testador-de-js-modulado.js",
  "./validador-codigo-e-api.js",
  "./virar-app.js"
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(GUARDAR.map((u) => c.add(u).catch(() => null)))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIXO) && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Primeiro a internet (sempre a versão nova); sem internet, a cópia guardada.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copia = res.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); }
      // Igual ao Workbox da Replit: página que não existe (rota do app) abre o index
      if (res.status === 404 && req.mode === 'navigate') return caches.match('./').then((r) => r || fetch('./'));
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || (req.mode === 'navigate' ? caches.match('./') : undefined)))
  );
});
