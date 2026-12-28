// service-worker.js — gerado pelo Mini SK em 28/12/2026, 05:17:32
// Não precisa mexer: ele guarda sozinho o que o app usa.
const PREFIXO = 'sk-novos-cloude-';
const CACHE = PREFIXO + 'my7085c4';
// Lista feita automaticamente (para funcionar sem internet logo após instalar)
const GUARDAR = [
  "./",
  "./🧪 Testador de JS Modulado.html",
  "./AI-Studio-27-12-A _1_-limpo-limpo-UNICO.html",
  "./android/app/build.gradle",
  "./android/app/src/main/AndroidManifest.xml",
  "./android/app/src/main/assets/__ponte.js",
  "./android/app/src/main/java/app/minisk/shell/MainActivity.java",
  "./android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png",
  "./android/app/src/main/res/xml/rede.xml",
  "./android/build.gradle",
  "./android/gradle.properties",
  "./android/settings.gradle",
  "./apk.config.json",
  "./Cesta-de-Ideias-22-12-D.html",
  "./Comparador-de-Versoes.html",
  "./conversor imagem.html",
  "./Dashboard.html",
  "./Debug Visual.html",
  "./favicon.ico",
  "./Faxina-SK (1)_corrigido.html",
  "./ferramentas/ai-studio-27-12-a-1-limpo-limpo-unico.js",
  "./ferramentas/cesta-de-ideias-22-12-d.js",
  "./ferramentas/COMO-FUNCIONA.md",
  "./ferramentas/comparador-de-versoes.js",
  "./ferramentas/conversor-imagem.js",
  "./ferramentas/dashboard.js",
  "./ferramentas/debug-visual.js",
  "./ferramentas/favicon.ico",
  "./ferramentas/faxina-sk-1-corrigido.js",
  "./ferramentas/gerarapk.js",
  "./ferramentas/hub.html",
  "./ferramentas/hub.webmanifest",
  "./ferramentas/icons/apple-touch-icon.png",
  "./ferramentas/icons/icon-16.png",
  "./ferramentas/icons/icon-32.png",
  "./ferramentas/icons/icon-48.png",
  "./ferramentas/icons/icon-72.png",
  "./ferramentas/icons/icon-96.png",
  "./ferramentas/icons/icon-128.png",
  "./ferramentas/icons/icon-144.png",
  "./ferramentas/icons/icon-152.png",
  "./ferramentas/icons/icon-180.png",
  "./ferramentas/icons/icon-192.png",
  "./ferramentas/icons/icon-384.png",
  "./ferramentas/icons/icon-512.png",
  "./ferramentas/icons/icon.svg",
  "./ferramentas/icons/maskable-192.png",
  "./ferramentas/icons/maskable-512.png",
  "./ferramentas/icons/maskable.svg",
  "./ferramentas/kit-receitas-sk.js",
  "./ferramentas/laboratorio-html-5.js",
  "./ferramentas/map-22-3-2.js",
  "./ferramentas/medidor-de-imagem.js",
  "./ferramentas/montador-de-receita.js",
  "./ferramentas/montador-sk.js",
  "./ferramentas/ordem.txt",
  "./ferramentas/preparador.js",
  "./ferramentas/projeto-unificado.js",
  "./ferramentas/pwa-1bu.js",
  "./ferramentas/service-worker.js",
  "./ferramentas/testador-apis-2.js",
  "./ferramentas/testador-apis.js",
  "./ferramentas/testador-de-js-modulado.js",
  "./ferramentas/validador-codigo-e-api.js",
  "./ferramentas/virar-app.js",
  "./GerarAPK.html",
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
  "./index.html",
  "./Kit-Receitas-SK.html",
  "./Laboratorio-HTML (5).html",
  "./manifest.json",
  "./map 22 (3) (2).html",
  "./Medidor de Imagem.html",
  "./Montador-de-Receita.html",
  "./Montador-SK.html",
  "./PLANO.md",
  "./preparador.html",
  "./projeto_unificado.html",
  "./Pwa 1bu.html",
  "./RECEITA.md",
  "./Testador-APIs (2).html",
  "./Testador-APIs.html",
  "./Validador Código e Api.html",
  "./Virar-App.html"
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
