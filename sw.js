/* 凱因斯 PWA service worker
   - 安裝時預先快取「App 殼」：頁面、樣式、程式、卡片／店家／附近優惠資料、圖示、Leaflet（約 3MB）。
   - 頁面、程式、資料：網路優先（4 秒逾時）→ 失敗時用快取。有網路時一定拿到最新卡片資料；離線時用上次的版本。
   - vendor/（tesseract 拍照辨識、jsQR、Leaflet）與圖示：快取優先；拍照辨識元件約 9MB，第一次用到時才下載並快取，不預先下載。
   - 跨網域請求（OpenStreetMap 圖磚、Google 地圖）不攔截、不快取：離線時地圖會依原本邏輯退回清單模式。
   改版發布時把 VERSION 改掉，舊快取會在 activate 時清除。 */
'use strict';
var VERSION = 'keynes-2026-12-10a';
var CORE = [
  './', 'index.html', 'terms.html', 'manifest.json', 'styles.css',
  'store.js', 'engine.js', 'logic.js', 'api.js', 'ocr.js', 'app.js', 'perks-ui.js', 'member.js',
  'data/cards.js', 'data/merchants.js', 'data/perks.js', 'data/nearby.js', 'data/parking-uspace.js', 'data/parking-dudu.js',
  'icon.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-32.png', 'favicon.ico',
  'assets/keynes-card-mark.svg', 'assets/keynes-k.png', 'assets/keynes-logo-270.png',
  'vendor/leaflet/leaflet.js', 'vendor/leaflet/leaflet.css',
  'vendor/leaflet/images/marker-icon.png', 'vendor/leaflet/images/marker-icon-2x.png', 'vendor/leaflet/images/marker-shadow.png',
  'vendor/leaflet/images/layers.png', 'vendor/leaflet/images/layers-2x.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('keynes-') === 0 && k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function put(req, res) {
  if (res && res.ok && res.type === 'basic') { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
  return res;
}

function networkFirst(req, isNav) {
  return new Promise(function (resolve, reject) {
    var done = false;
    var fallback = function () {
      return caches.match(req, { ignoreSearch: isNav }).then(function (hit) {
        return hit || (isNav ? caches.match('index.html') : undefined);
      });
    };
    var timer = setTimeout(function () {
      fallback().then(function (hit) { if (hit && !done) { done = true; resolve(hit); } });
    }, 4000);
    fetch(req).then(function (res) {
      clearTimeout(timer); put(req, res);
      if (!done) { done = true; resolve(res); }
    }).catch(function () {
      clearTimeout(timer);
      fallback().then(function (hit) {
        if (done) return; done = true;
        if (hit) resolve(hit); else reject(new Error('offline and not cached'));
      });
    });
  });
}

function cacheFirst(req) {
  return caches.match(req).then(function (hit) { return hit || fetch(req).then(function (res) { return put(req, res); }); });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;                // 圖磚、Google 地圖：不攔截
  if (req.mode === 'navigate') { e.respondWith(networkFirst(req, true)); return; }
  if (/\/vendor\/|\.(png|ico|svg|wasm|gz)$/.test(url.pathname)) { e.respondWith(cacheFirst(req)); return; }
  e.respondWith(networkFirst(req, false));
});
