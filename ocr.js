/* =========================================================
   專屬信用卡顧問｜凱因斯 — 拍照辨識引擎載入器（window.KeynesOCR）
   - 全部從同網域 vendor/ 載入（不依賴 CDN）：
       vendor/tesseract/tesseract.min.js、worker.min.js（tesseract.js 7.0.0）
       vendor/tesseract/tesseract-core-simd-lstm.wasm.js（不支援 SIMD 時改用 tesseract-core-lstm.wasm.js）
       vendor/tessdata/chi_tra.traineddata.gz（tessdata_fast 繁中）
   - 語言檔由 tesseract.js 存進 IndexedDB（cachePath = keynes-ocr-fast-v1），第二次起不再下載
   - 首次下載：主執行緒先以 fetch 串流下載（顯示真實位元組進度、寫入 HTTP 快取），worker 再從快取讀取
   - 為什麼要包一層：tesseract.js v7 的 createWorker 在「語言檔下載失敗」時會吞掉錯誤、
     Promise 永遠不結束（src/createWorker.js `.catch(() => {})`）→ 舊版會卡到 120 秒逾時。
     這裡用 errorHandler ＋ worker.onerror 立即拒絕，並保留 worker 參照以便逾時時 terminate。
   - probe()：1 秒內判斷環境能不能跑（vendor 讀得到、能建 Worker、有 WebAssembly）；
     Artifact／沙盒預覽這類環境會在這一步失敗 → 呼叫端第一秒就顯示搜尋框
   ========================================================= */
(function () {
  'use strict';
  var CFG = window.KEYNES_OCR || {};
  var BASE = new URL(CFG.base || 'vendor/', document.baseURI).href;   // blob worker 需要絕對網址
  var LANG = CFG.lang || 'chi_tra';
  var CACHE_PATH = 'keynes-ocr-fast-v1';
  var LS_READY = 'keynes.ocr.ready.v1';
  var BG_LIMIT = CFG.bgLimit || 60000;      // 背景載入最長 60 秒（使用者端另有 15 秒上限，由 app.js 控制）
  var PROBE_MS = CFG.probeMs || 1000;
  // 各檔案未壓縮大小（伺服器 gzip 時拿不到 content-length，用來算進度）
  var SIZES = { 'tesseract-core-simd-lstm.wasm.js': 3899472, 'tesseract-core-lstm.wasm.js': 3896484, 'chi_tra.traineddata.gz': 1663301 };

  var worker = null, raw = null, loadP = null, probeP = null, unsupported = null;
  var listeners = [], jobCb = null;
  var prog = { stage: 'idle', pct: 0, text: '', loaded: 0, total: 0, fromCache: false };

  function lsGet(k) { return window.KeynesStore ? window.KeynesStore.getRaw(k) : null; }
  function lsSet(k, v) { if (window.KeynesStore) window.KeynesStore.setRaw(k, v); }
  function emit(p) {
    for (var k in p) prog[k] = p[k];
    listeners.forEach(function (f) { try { f(prog); } catch (e) { /* ignore */ } });
  }
  function err(kind, msg) { var e = new Error(msg || kind); e.kind = kind; return e; }

  // 與 wasm-feature-detect 的 simd() 相同的測試位元組
  function simd() {
    try {
      return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11]));
    } catch (e) { return false; }
  }
  var CORE = simd() ? 'tesseract-core-simd-lstm.wasm.js' : 'tesseract-core-lstm.wasm.js';

  /* ---------- 環境偵測（1 秒內） ---------- */
  function probe() {
    if (probeP) return probeP;
    probeP = new Promise(function (resolve) {
      var done = false;
      function fin(reason) { if (done) return; done = true; unsupported = reason; resolve(reason); }
      if (!window.Worker || !window.WebAssembly || !window.fetch || !window.Blob || !window.URL) return fin('no-worker');
      // opaque origin（Artifact／沙盒 iframe、Chrome 以 file:// 開檔）：worker 與語言檔的 fetch 一定被 CORS 擋 → 不用試
      if (window.origin === 'null') return fin('sandbox');
      var t = setTimeout(function () { fin(null); }, PROBE_MS);   // 只是慢，不算不支援
      var okFetch = fetch(BASE + 'ocr-probe.json', { cache: 'no-store' }).then(function (r) {
        if (!r.ok) throw err('blocked', 'HTTP ' + r.status);
        return r.json();
      }).then(function (j) { if (!j || !j.ok) throw err('blocked'); return true; });
      // 在 worker 裡真的編譯一個最小 WebAssembly 模組：CSP 沒有 'wasm-unsafe-eval' 時會丟 CompileError
      // （舊版就是卡在這裡：tesseract core 編譯被 CSP 擋 → worker abort → createWorker 吞掉錯誤 → 等到 120 秒逾時）
      var WSRC = 'var r="no-wasm";try{if(typeof WebAssembly==="object"){new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0]));r="object";}}catch(e){r="wasm-csp";}postMessage(r)';
      var okWorker = new Promise(function (res, rej) {
        try {
          var u = URL.createObjectURL(new Blob([WSRC], { type: 'application/javascript' }));
          var w = new Worker(u);
          w.onmessage = function (e) { w.terminate(); URL.revokeObjectURL(u); e.data === 'object' ? res(true) : rej(err(e.data || 'no-wasm')); };
          w.onerror = function () { w.terminate(); rej(err('worker')); };
        } catch (e) { rej(err('worker', e.message)); }
      });
      Promise.all([okFetch, okWorker]).then(function () { clearTimeout(t); fin(null); }, function (e) {
        clearTimeout(t);
        fin(navigator.onLine === false && !lsGet(LS_READY) ? 'offline' : (e && e.kind) || 'blocked');
      });
    });
    return probeP;
  }

  function loadScript(src, ms) {
    return new Promise(function (resolve, reject) {
      if (window.Tesseract) return resolve();
      var s = document.createElement('script'), done = false;
      var timer = setTimeout(function () { if (!done) { done = true; reject(err('load', 'timeout ' + src)); } }, ms);
      s.src = src; s.async = true;
      s.onload = function () { if (done) return; done = true; clearTimeout(timer); window.Tesseract ? resolve() : reject(err('load', 'no-global')); };
      s.onerror = function () { if (done) return; done = true; clearTimeout(timer); reject(err('load', src)); };
      document.head.appendChild(s);
    });
  }

  // 串流下載（顯示真實位元組進度）；回應會進 HTTP 快取，worker 之後讀同一個網址不會再下載
  function prefetch(files, from, to) {
    var loaded = {}, total = 0;
    files.forEach(function (f) { total += SIZES[f.name] || 1e6; loaded[f.name] = 0; });
    function tick() {
      var sum = 0; for (var k in loaded) sum += loaded[k];
      emit({ stage: 'download', loaded: sum, total: total, pct: from + (to - from) * Math.min(1, sum / total),
        text: '下載辨識元件 ' + (sum / 1048576).toFixed(1) + ' / ' + (total / 1048576).toFixed(1) + ' MB' });
    }
    tick();
    return Promise.all(files.map(function (f) {
      return fetch(f.url).then(function (r) {
        if (!r.ok) throw err('load', 'HTTP ' + r.status + ' ' + f.url);
        var len = +r.headers.get('content-length');
        var enc = r.headers.get('content-encoding');
        if (!r.body || !r.body.getReader) return r.arrayBuffer().then(function () { loaded[f.name] = SIZES[f.name] || 1e6; tick(); });
        var reader = r.body.getReader();
        // 有 gzip 時 content-length 是壓縮後大小，reader 拿到的是解壓後位元組 → 以檔案原始大小為準
        var size = (!enc && len) || SIZES[f.name] || len || 1e6, full = SIZES[f.name] || size, got = 0;
        function pump() {
          return reader.read().then(function (x) {
            if (x.done) { loaded[f.name] = full; tick(); return; }
            got += x.value.length;
            loaded[f.name] = Math.min(size, got) * (full / size);
            tick(); return pump();
          });
        }
        return pump();
      });
    }));
  }

  var STAGE = {
    'loading tesseract core': ['載入辨識引擎', 0, .45], 'initializing tesseract': ['啟動辨識引擎', .45, .5], 'initialized tesseract': ['啟動辨識引擎', .5, .5],
    'loading language traineddata': ['載入中文字庫', .5, .85], 'loading language traineddata (from cache)': ['讀取中文字庫（已快取）', .5, .85],
    'initializing api': ['準備辨識', .85, 1], 'initialized api': ['準備辨識', 1, 1]
  };

  function create(from) {
    return new Promise(function (resolve, reject) {
      var settled = false;
      function fail(e) {
        if (settled) return; settled = true;
        if (raw) { try { raw.terminate(); } catch (x) { /* ignore */ } raw = null; }
        reject(e && e.kind ? e : err('init', String(e && e.message || e)));
      }
      var opts = {
        workerPath: BASE + 'tesseract/worker.min.js',
        corePath: BASE + 'tesseract/' + CORE,
        langPath: BASE + 'tessdata',
        cachePath: CACHE_PATH,
        gzip: true,
        logger: function (m) {
          if (m.status === 'recognizing text') { if (jobCb) jobCb(m.progress || 0); return; }
          var s = STAGE[m.status]; if (!s || settled) return;
          if (/cache/.test(m.status)) prog.fromCache = true;
          var p = s[1] + (s[2] - s[1]) * (m.progress || 0);
          emit({ stage: 'init', pct: from + (100 - from) * p, text: s[0] + '…' });
        },
        // v7：語言檔／初始化失敗只會呼叫 errorHandler，createWorker 的 Promise 不會結束 → 這裡立即拒絕
        errorHandler: function (e) { fail(err('init', String(e))); }
      };
      // 取得 tesseract 內部 new Worker() 的實例（逾時時才能 terminate；createWorker 同步建立 worker）
      var Orig = window.Worker, cap = null;
      window.Worker = function (u, o) { cap = new Orig(u, o); return cap; };
      window.Worker.prototype = Orig.prototype;
      var p;
      try { p = window.Tesseract.createWorker(LANG, 1, opts); } catch (e) { window.Worker = Orig; return fail(e); }
      window.Worker = Orig;
      raw = cap;
      if (cap) cap.addEventListener('error', function (ev) { fail(err('init', 'worker error ' + (ev && ev.message || ''))); });
      p.then(function (w) { if (settled) { try { w.terminate(); } catch (e) { /* ignore */ } return; } settled = true; resolve(w); }, fail);
    });
  }

  function withTimeout(p, ms, kind) {
    return new Promise(function (resolve, reject) {
      var t = setTimeout(function () { reject(err(kind || 'timeout')); }, ms);
      p.then(function (v) { clearTimeout(t); resolve(v); }, function (e) { clearTimeout(t); reject(e); });
    });
  }

  /* ---------- 載入（同一時間只一次） ---------- */
  function load() {
    if (worker) return Promise.resolve(worker);
    if (loadP) return loadP;
    var t0 = Date.now(), cached = !!lsGet(LS_READY);
    emit({ stage: 'probe', pct: 1, text: '檢查辨識環境…', fromCache: cached });
    var p = probe().then(function (reason) {
      if (reason) throw err('unsupported', reason);
      emit({ stage: 'script', pct: 3, text: '載入辨識引擎…' });
      return loadScript(BASE + 'tesseract/tesseract.min.js', 15000);
    }).then(function () {
      // 已快取（之前成功過）：直接建立 worker；首次：先串流下載顯示真實進度
      if (cached) return create(5);
      return prefetch([{ name: CORE, url: BASE + 'tesseract/' + CORE }, { name: 'chi_tra.traineddata.gz', url: BASE + 'tessdata/chi_tra.traineddata.gz' }], 5, 80)
        .then(function () { return create(80); });
    }).then(function (w) {
      worker = w;
      lsSet(LS_READY, '1');
      emit({ stage: 'ready', pct: 100, text: '辨識引擎就緒', ms: Date.now() - t0 });
      return w;
    });
    loadP = withTimeout(p, BG_LIMIT, 'timeout').then(null, function (e) {
      loadP = null;
      if (raw) { try { raw.terminate(); } catch (x) { /* ignore */ } raw = null; }
      emit({ stage: 'error', text: e.message, kind: e.kind });
      throw e;
    });
    return loadP;
  }

  // 辨識（onProgress 收到 0–1）；逾時由呼叫端處理後呼叫 reset()
  function recognize(img, onProgress) {
    if (!worker) return Promise.reject(err('not-ready'));
    jobCb = onProgress || null;
    return worker.recognize(img).then(function (r) { jobCb = null; return r; }, function (e) { jobCb = null; throw e; });
  }

  // 辨識逾時：worker 還在算、無法中斷 → terminate 後在背景重建（語言檔已在 IndexedDB，約 1–2 秒）
  function reset(rebuild) {
    var w = worker; worker = null; raw = null; jobCb = null;
    loadP = null;   // 不清掉的話 load() 會一直回傳已 terminate 的舊 worker，之後拍照都失敗
    if (w) { try { w.terminate(); } catch (e) { /* ignore */ } }
    if (rebuild) setTimeout(function () { load().catch(function () { /* 下次拍照再試 */ }); }, 50);
  }

  window.KeynesOCR = {
    probe: probe, load: load, recognize: recognize, reset: reset,
    isReady: function () { return !!worker; },
    isLoading: function () { return !!loadP && !worker; },
    wasCached: function () { return !!lsGet(LS_READY); },
    unsupported: function () { return unsupported; },
    progress: function () { return prog; },
    onProgress: function (f) { listeners.push(f); return function () { listeners = listeners.filter(function (x) { return x !== f; }); }; },
    core: CORE, base: BASE
  };
})();
