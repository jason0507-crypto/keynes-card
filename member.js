/* =========================================================
   專屬信用卡顧問｜凱因斯 — 會員／月費／點數任務 UI
   - 附近優惠（會員月費 NT$100／月，每月 50 次；用完顯示「下個月 1 日重置」，目前沒有加購）
     方案 B：data/nearby.js 自有資料＋瀏覽器 geolocation＋前端 Haversine 排序，不呼叫 Google Places。
     定位：geolocation 失敗、被拒或 8 秒逾時（file://、沙盒預覽常見）→ 自動改用「選地標」，不會卡住。
     地圖：Leaflet 1.9.4 放在同網域 vendor/leaflet/（不依賴 CDN）＋ OpenStreetMap 圖磚；
       Leaflet 或圖磚載不到 → 退回清單模式並顯示原因。日後可換 Google Maps 只負責畫地圖（約 US$7／千次載入）。
   - 狀態（我的卡、方案、次數、點數）經 store.js：localStorage 不可用時退回記憶體，流程照常。
   - 任務中心：辦卡／註冊任務 ＞ 問卷 ＞ 看廣告；點數換會員天數（不可換現金、不可轉讓）
   - 「這筆優惠不對」回報表單、toast、頁尾資料更新日
   目前全部是本地模擬（localStorage），資料存取一律經 window.KeynesAPI（api.js）。
   ========================================================= */
(function () {
  'use strict';
  var API = window.KeynesAPI, LG = window.KeynesLogic;
  if (!API || !LG) return;
  var nbRoot = document.getElementById('nearby-body'), tkRoot = document.getElementById('tasks-body');
  var REDUCE = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }
  function fmt(n) { return Math.round(n).toLocaleString('zh-TW'); }
  function owned() { var o = window.KeynesStore.get('keynes.owned.v1', []); return Array.isArray(o) ? o : []; }
  function host(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return '官網'; } }

  /* ---------------- toast ---------------- */
  var toastT = null;
  function toast(msg) {
    var t = $('#toast'); if (!t) return;
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 2800);
  }

  /* =========================================================
     附近優惠（月費層）
     ========================================================= */
  var TYPES = [['parking', '停車場'], ['dining', '餐廳'], ['hotel', '飯店'], ['hsr', '高鐵升等'], ['airport', '機場貴賓室／停車'], ['miles', '里程']];
  var TYPE_LABEL = {}; TYPES.forEach(function (t) { TYPE_LABEL[t[0]] = t[1]; });
  var nb = { type: 'parking', pos: null, posLabel: '', result: null, quotaOut: false, map: null };

  function planLine(p) {
    var pl = p.plan, cfg = p.cfg;
    var src = pl.tier === 'paid' ? '會員（模擬訂閱）' : '會員（點數兌換，至 ' + esc(pl.paidUntil) + '）';
    var left = '本月剩 <b id="nb-left">' + fmt(p.remaining) + '</b>／' + cfg.monthlyQuota + ' 次';
    return '<div class="plan-bar"><span class="pill pill-paid">' + src + '</span><span>' + left + '（' + esc(pl.month) + '，每月 1 日重置）</span>' +
      (pl.tier === 'paid' ? '<button type="button" class="linkish" data-nb="free">切回免費（測試用）</button>' : '') + '</div>';
  }
  function plansHTML(cfg) {
    return '<div class="plans" id="plans">' +
      '<article class="plan plan-main"><p class="plan-name">會員月費</p><p class="plan-price">NT$' + cfg.monthlyPrice + '<small>／月</small></p>' +
      '<ul><li>每月 ' + cfg.monthlyQuota + ' 次「附近優惠」查詢（每月 1 日重置）</li><li>依你的卡過濾停車場、餐廳、飯店優惠</li><li>高鐵升等、機場貴賓室、里程一次看</li><li>地圖＋距離排序，附官網連結</li></ul></article></div>';
  }
  function lockHTML(p) {
    return '<div class="lock">' +
      '<div class="lock-head"><span class="lock-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg></span>' +
      '<div><b>附近優惠是會員功能</b><small>「結帳刷哪張最划算」永遠免費、不限次數，不受影響。</small></div></div>' +
      '<ul class="lock-feats">' + TYPES.map(function (t) { return '<li>' + esc(t[1]) + '</li>'; }).join('') + '</ul>' +
      plansHTML(p.cfg) +
      '<div class="lock-actions"><button type="button" class="btn btn-primary" data-nb="trial">模擬開通月費 NT$' + p.cfg.monthlyPrice + '（不收費）</button>' +
      '<a class="btn btn-outline" href="#tasks">用點數換會員天數</a></div>' +
      '<p class="sim-note">測試用按鈕：目前尚未串接金流，不會收費；方案狀態只存在這台裝置的瀏覽器。</p></div>';
  }
  function paidHTML(p) {
    var h = [planLine(p)];
    h.push('<div class="seg nb-types" role="tablist" aria-label="優惠類型">' + TYPES.map(function (t) {
      return '<button type="button" role="tab" data-nb-type="' + t[0] + '" aria-selected="' + (nb.type === t[0]) + '">' + esc(t[1]) + '</button>';
    }).join('') + '</div>');
    h.push('<div class="nb-loc"><button type="button" class="btn btn-outline btn-sm" data-nb="geo">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>使用我的位置</button>' +
      '<select id="nb-landmark" aria-label="或選擇地標"><option value="">或選擇地標</option></select>' +
      '<select id="nb-district" aria-label="或選擇縣市區"><option value="">或選縣市區</option></select>' +
      '<span class="nb-loc-text" id="nb-loc-text">' + (nb.pos ? '位置：' + esc(nb.posLabel) : '尚未取得位置（沒有位置也能查，但不會依距離排序）') + '</span></div>');
    h.push('<button type="button" class="btn btn-primary nb-go" data-nb="search">查詢附近' + esc(TYPE_LABEL[nb.type]) + '優惠（扣 1 次）</button>');
    h.push('<div id="nb-result" aria-live="polite"></div>');
    return h.join('');
  }
  // 附近優惠官方資料（data/nearby.js v5）沒有載入時：整區顯示「資料整理中」，不顯示方案與查詢
  var NEAR_READY = !!(window.NEARBY_DATA && window.NEARBY_DATA.offers);
  function renderNearby() {
    if (!NEAR_READY) {
      nbRoot.innerHTML = '<div class="lock"><div class="lock-head"><span class="lock-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4.5l3 2"/></svg></span>' +
        '<div><b>附近優惠資料整理中</b><small>停車場、餐廳、飯店、高鐵與機場的官方地點資料正在整理，暫時無法查詢。「結帳刷哪張最划算」與「卡片權益」照常可用。</small></div></div></div>';
      destroyMap();
      return Promise.resolve();
    }
    return API.getPlan().then(function (p) {
      if (!p.paid) { nbRoot.innerHTML = lockHTML(p); destroyMap(); return; }
      nbRoot.innerHTML = paidHTML(p);
      API.landmarks().then(function (ls) {
        var sel = $('#nb-landmark'); if (!sel) return;
        sel.innerHTML += ls.map(function (l) { return '<option value="' + esc(l.id) + '">' + esc(l.name) + '</option>'; }).join('');
        sel._lm = ls;
        if (nb.landmark) sel.value = nb.landmark;
      });
      // 拒絕定位時的備案：選縣市／行政區（中心點＝該區官方場站座標平均，資料見 data/nearby.js districts）
      API.districts().then(function (ds) {
        var sel = $('#nb-district'); if (!sel) return;
        var by = {}, order = [];
        ds.forEach(function (d, i) { if (!by[d.city]) { by[d.city] = []; order.push(d.city); } by[d.city].push(i); });
        sel.innerHTML += order.map(function (c) {
          return '<optgroup label="' + esc(c) + '">' + by[c].map(function (i) { return '<option value="' + i + '">' + esc(c + ds[i].district) + '</option>'; }).join('') + '</optgroup>';
        }).join('');
        sel._ds = ds;
        if (nb.district) sel.value = nb.district;
      });
      if (nb.quotaOut) drawQuotaOut(p);
      else if (nb.result) drawResult(nb.result);
    });
  }
  function drawQuotaOut(p) {
    var cfg = p.cfg, el = $('#nb-result'); if (!el) return;
    destroyMap();
    el.innerHTML = '<div class="quota-out" role="status"><b>本月次數已用完，下個月 1 日重置</b>' +
      '<p>本月 ' + cfg.monthlyQuota + ' 次「附近優惠」查詢都用過了。「結帳刷哪張最划算」仍然免費、不限次數。</p></div>';
  }
  function distText(d, approx) { return d == null ? '' : (approx ? '約 ' : '') + (d < 1 ? Math.round(d * 1000) + ' 公尺' : (Math.round(d * 10) / 10) + ' 公里'); }
  // 一句話重點：地點的 headline（官方原文擷取），否則取第一筆有 headline 的優惠；都沒有就省略
  function headOf(x) {
    if (x.item.headline) return x.item.headline;
    var o = (x.offers || []).filter(function (o) { return o.headline; })[0];
    return o ? o.headline : '';
  }
  /* Google 地圖（不用 API key）：先顯示按鈕，按「顯示地圖」才嵌入 iframe，避免一次載入幾十個 */
  function gQuery(it) { return [placeName(it), it.address].filter(Boolean).join(' '); }
  function gmapHTML(it) {
    var q = encodeURIComponent(gQuery(it));
    return '<div class="gmap" data-q="' + esc(q) + '" data-title="' + esc(placeName(it)) + '">' +
      '<div class="gmap-btns"><button type="button" class="btn btn-outline btn-sm" data-gmap aria-expanded="false">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>顯示地圖</button>' +
      '<a class="btn btn-outline btn-sm" href="https://www.google.com/maps/search/?api=1&amp;query=' + esc(q) + '" target="_blank" rel="noopener">在 Google 地圖開啟</a>' +
      '<a class="btn btn-outline btn-sm" href="https://www.google.com/maps/dir/?api=1&amp;destination=' + esc(q) + '" target="_blank" rel="noopener">導航</a></div></div>';
  }
  function toggleGmap(btn) {
    var box = btn.closest('.gmap'); if (!box) return;
    var fr = box.querySelector('iframe');
    if (fr) { fr.remove(); btn.setAttribute('aria-expanded', 'false'); btn.lastChild.textContent = '顯示地圖'; return; }
    fr = document.createElement('iframe');
    fr.className = 'gmap-frame'; fr.loading = 'lazy'; fr.referrerPolicy = 'no-referrer-when-downgrade';
    fr.title = (box.getAttribute('data-title') || '地點') + '的 Google 地圖';
    fr.src = 'https://www.google.com/maps?q=' + box.getAttribute('data-q') + '&output=embed';
    box.appendChild(fr);
    btn.setAttribute('aria-expanded', 'true'); btn.lastChild.textContent = '隱藏地圖';
  }
  function period(o) {
    if (!o.start && !o.end) return '';
    return '（' + (o.start ? o.start.replace(/-/g, '/') : '即日') + ' 起' + (o.end ? '至 ' + o.end.replace(/-/g, '/') : '') + '）';
  }
  // 一筆官方優惠（銀行／商家原文）
  function offerHTML(o) {
    return '<li><b>' + esc(o.bank + '・' + (o.title || o.headline || '')) + '</b>' + esc(period(o)) +
      (o.cardLabel ? '<small>適用卡別：' + esc(o.cardLabel) + '</small>' : '') +
      (o.perk ? '<span>' + esc(o.perk) + '</span>' : '') +
      ((o.conditions || []).length ? '<small>條件：' + esc(o.conditions.join('；')) + '</small>' : '') +
      (o.sourceUrl ? '<a href="' + esc(o.sourceUrl) + '" target="_blank" rel="noopener">官方說明：' + esc(host(o.sourceUrl)) + '</a>' : '') + '</li>';
  }
  function placeName(it) { return it.brand && String(it.name).indexOf(it.brand) !== 0 ? it.brand + '・' + it.name : it.name; }
  function placeMeta(it) {
    return (it.address ? '<p class="nb-addr">' + esc(it.address) + '</p>' : '') +
      (it.hours ? '<p class="nb-addr">營業：' + esc(it.hours) + '</p>' : '') +
      (it.fee ? '<p class="nb-addr">' + esc(it.fee) + '</p>' : '') +
      '<p class="nb-src">' + (it.sourceUrl ? '<a href="' + esc(it.sourceUrl) + '" target="_blank" rel="noopener">地點資料：' + esc(host(it.sourceUrl)) + '</a>' : '') +
      (it.verifiedAt ? '<span>官方資料・查核日 ' + esc(it.verifiedAt) + '</span>' : '') + '</p>' + gmapHTML(it);
  }
  function placeTags(it, x) {
    return '<div class="nb-tags">' + (it.brand ? '<span class="tag tag-brand tag-' + (it.brand === '嘟嘟房' ? 'dudu' : 'uspace') + '">' + esc(it.brand) + '</span>' : '') +
      '<span class="tag">' + esc(TYPE_LABEL[it.type] || it.type) + '</span>' +
      (x.approx ? '<span class="tag">距離依行政區估算</span>' : '') +
      (!LG.hasCoord(it) ? '<span class="tag">地圖依地址搜尋</span>' : '') + '</div>';
  }
  function drawResult(r) {
    var el = $('#nb-result'); if (!el) return;
    var h = [], n = r.results.length, others = r.others || [];
    var mapRows = r.results.concat(others).filter(function (x) { return LG.hasCoord(x.item); });
    h.push('<p class="nb-sum">' + (nb.type === 'miles' ? '你持有的哩程卡' : '依你的 ' + owned().length + ' 張卡，' + (nb.pos ? '附近' : '全台') + '有 <b>' + fmt(r.total || n) + '</b> 處' + esc(TYPE_LABEL[nb.type]) + '可用優惠' +
      ((r.total || n) > n ? '（列出' + (nb.pos ? '最近的 ' : '前 ') + n + ' 處）' : '')) + '　本月剩 ' + fmt(r.remaining) + ' 次</p>');
    if (nb.type !== 'miles') {
      var noCoord = r.results.filter(function (x) { return !LG.hasCoord(x.item); }).length;
      if (mapRows.length) h.push('<div class="nb-map" id="nb-map" role="img" aria-label="附近優惠地圖"></div>' +
        '<div class="nb-legend" aria-label="圖例"><span><i class="lg-dot lg-mine"></i>你的卡有優惠</span>' +
        (others.length ? '<span><i class="lg-dot lg-dim"></i>你的卡在此無優惠</span>' : '') +
        (nb.pos ? '<span><i class="lg-dot lg-me"></i>你的位置</span>' : '') + '</div>' +
        '<p class="muted small nb-map-note" id="nb-map-note">總覽地圖：© OpenStreetMap 貢獻者' +
        (noCoord ? '。另有 ' + noCoord + ' 處沒有座標，未畫在總覽地圖，可在各卡片按「顯示地圖」以地址在 Google 地圖查看' : '') + '。</p>');
      else if (n) h.push('<p class="muted small">這些地點沒有座標，未畫在總覽地圖；請在各卡片按「顯示地圖」以地址在 Google 地圖查看。</p>');
      if (n) {
        h.push('<ol class="nb-list">' + r.results.map(function (x) {
          var it = x.item, hd = headOf(x);
          return '<li class="nb-item">' + (hd ? '<p class="nb-headline">' + esc(hd) + '</p>' : '') +
            '<div class="nb-h"><b>' + esc(placeName(it)) + '</b><span class="nb-dist">' + distText(x.distanceKm, x.approx) + '</span></div>' +
            placeTags(it, x) +
            '<p class="nb-cards">你的卡：' + esc(x.myCardNames.join('、')) + '</p>' +
            '<ul class="nb-progs">' + x.offers.map(offerHTML).join('') + '</ul>' + placeMeta(it) +
            '<button type="button" class="report-btn" data-report="nearby" data-ref="' + esc(it.id) + '" data-label="' + esc(it.name) + '">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4h11l-1.5 4L16 12H5"/></svg>這筆優惠不對</button></li>';
        }).join('') + '</ol>');
      } else {
        h.push('<p class="notice">你的卡在收錄的地點中沒有' + esc(TYPE_LABEL[nb.type]) + '優惠' + (r.hiddenCount ? '（另有 ' + fmt(r.hiddenCount) + ' 處需要其他卡）' : '') + '。</p>');
      }
      if (others.length) {
        h.push('<details class="nb-others"><summary>附近其他停車場站（你的卡沒有優惠，' + fmt(r.othersTotal || others.length) + ' 處）</summary><ol class="nb-list">' + others.map(function (x) {
          var it = x.item;
          return '<li class="nb-item nb-item-dim"><div class="nb-h"><b>' + esc(placeName(it)) + '</b><span class="nb-dist">' + distText(x.distanceKm, x.approx) + '</span></div>' +
            placeTags(it, x) + '<p class="nb-none">你的卡在此無優惠</p>' + placeMeta(it) + '</li>';
        }).join('') + '</ol></details>');
      }
      if (r.perks.length) {
        h.push('<h3 class="nb-sub">你的卡可用的' + esc(TYPE_LABEL[nb.type]) + '權益（全台，依官方公告）</h3><ul class="nb-perks">' + r.perks.map(function (pk) {
          return '<li><b>' + esc(pk.bank + '・' + pk.title) + '</b>' + (pk.detail ? '<p>' + esc(pk.detail) + '</p>' : '') +
            '<small>你的卡：' + esc(pk.myCardNames.join('、')) + (pk.end ? '｜至 ' + esc(pk.end.replace(/-/g, '/')) : '') + '</small>' +
            (pk.url ? '<a href="' + esc(pk.url) + '" target="_blank" rel="noopener">官方說明：' + esc(host(pk.url)) + '</a>' : '') + '</li>';
        }).join('') + '</ul>');
      }
      if (nb.type === 'hsr') h.push('<p class="muted small">台灣高鐵自 2027/1/1 起不再提供信用卡商務車廂升等專案，各銀行高鐵升等權益多於 2026/12/31 結束。</p>');
    } else {
      h.push(r.miles.length ? '<ul class="nb-perks">' + r.miles.map(function (m) {
        return '<li><b>' + esc(m.bank + '・' + m.name) + '</b>' + (m.best ? '<p>最佳累積：NT$' + m.best.perMile + '＝1 哩　' + esc(m.best.label) + '</p>' : '') +
          (m.url ? '<a href="' + esc(m.url) + '" target="_blank" rel="noopener">官方說明：' + esc(host(m.url)) + '</a>' : '') + '</li>';
      }).join('') + '</ul>' : '<p class="notice">你設定的卡中沒有哩程卡。</p>');
    }
    h.push('<p class="muted small">地點與優惠取自銀行、商家、場站官網或政府開放資料' + (r.verifiedAt ? '，查核日 ' + esc(r.verifiedAt) : '') + '；優惠條件以官網最新公告為準。</p>');
    el.innerHTML = h.join('');
    if (nb.type !== 'miles' && mapRows.length) drawMap(mapRows);
    else destroyMap();
  }

  /* ---- 地圖（同網域 vendor/leaflet/ ＋ OSM 圖磚；任一載不到 → 清單模式並說明原因） ---- */
  var LEAFLET = { css: 'vendor/leaflet/leaflet.css', js: 'vendor/leaflet/leaflet.js' };
  var TILE_WAIT_MS = 8000;      // 8 秒內一張圖磚都沒載到 → 清單模式
  var leafletP = null;
  function loadLeaflet() {
    if (window.L && window.L.map) return Promise.resolve(window.L);
    if (leafletP) return leafletP;
    leafletP = new Promise(function (resolve, reject) {
      if (!document.querySelector('link[data-leaflet]')) {
        var link = document.createElement('link'); link.rel = 'stylesheet'; link.href = LEAFLET.css; link.setAttribute('data-leaflet', '');
        document.head.appendChild(link);
      }
      var s = document.createElement('script'), done = false;
      var t = setTimeout(function () { if (!done) { done = true; reject(new Error('地圖元件載入逾時')); } }, 8000);
      s.src = LEAFLET.js; s.async = true;
      s.onload = function () { if (done) return; done = true; clearTimeout(t); window.L && window.L.map ? resolve(window.L) : reject(new Error('地圖元件無法執行')); };
      s.onerror = function () { if (done) return; done = true; clearTimeout(t); reject(new Error('找不到地圖元件 vendor/leaflet/leaflet.js')); };
      document.head.appendChild(s);
    }).catch(function (e) { leafletP = null; throw e; });
    return leafletP;
  }
  function destroyMap() { if (nb.map) { try { nb.map.remove(); } catch (e) { /* ignore */ } nb.map = null; } }
  function listMode(msg) {
    destroyMap();
    var m = $('#nb-map'); if (m) m.remove();
    var n = $('#nb-map-note'); if (n) { n.textContent = msg; n.classList.add('nb-map-fail'); }
  }
  function drawMap(rows) {
    destroyMap();
    loadLeaflet().then(function (L) {
      var el = $('#nb-map'); if (!el) return;
      var map = L.map(el, { zoomAnimation: !REDUCE, fadeAnimation: !REDUCE, markerZoomAnimation: !REDUCE, scrollWheelZoom: false });
      nb.map = map;
      // 圖磚：載到任一張就算成功；8 秒內都失敗（離線、網路阻擋、file:// 沒有 Referer 被 OSM 拒絕）→ 清單模式
      var tilesOk = 0, tilesBad = 0;
      var layer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap contributors' });
      layer.on('tileload', function () { tilesOk++; });
      layer.on('tileerror', function () { tilesBad++; });
      layer.addTo(map);
      setTimeout(function () {
        if (nb.map !== map || tilesOk) return;
        listMode(navigator.onLine === false ? '目前離線，地圖圖磚載不到，已切換為清單模式（下方清單一樣可用）。' :
          '地圖圖磚（tile.openstreetmap.org）' + (tilesBad ? '被阻擋或載入失敗' : '載入逾時') + '，已切換為清單模式（下方清單一樣可用）。' +
          (location.protocol === 'file:' ? '用 file:// 直接開檔時 OSM 常會拒絕圖磚，請改用 http(s) 網址開啟。' : ''));
      }, TILE_WAIT_MS);
      var pts = [];
      rows.slice(0, 30).forEach(function (x, i) {
        var ll = [x.item.lat, x.item.lng];
        // 地圖範圍：60 公里內的項目（至少最近的 1 筆）＋你的位置
        if (i === 0 || x.distanceKm == null || x.distanceKm <= 60) pts.push(ll);
        var has = x.offers && x.offers.length, it = x.item, hd = has ? headOf(x) : '', dt = distText(x.distanceKm, x.approx);
        L.circleMarker(ll, has ? { radius: 8, color: '#002a56', weight: 2, fillColor: '#b8925a', fillOpacity: .9, className: 'nb-marker' } :
          { radius: 5, color: '#8a94a6', weight: 1, fillColor: '#cfd6e2', fillOpacity: .8, className: 'nb-marker-dim' }).addTo(map)
          .bindPopup('<div class="nb-pop">' + (hd ? '<p class="nb-pop-hd">' + esc(hd) + '</p>' : '') +
            '<b>' + esc(placeName(it)) + '</b>' + (dt ? '<span class="nb-pop-d">' + esc(dt) + '</span>' : '') +
            (it.address ? '<p>' + esc(it.address) + '</p>' : '') +
            (has ? '<p class="nb-pop-mine">你的卡：' + esc(x.myCardNames.join('、')) + '</p>' + x.offers.map(function (o) {
              return '<p>' + esc(o.bank) + '：' + esc(o.perk || o.title || '') + esc(period(o)) + '</p>' +
                ((o.conditions || []).length ? '<p class="nb-pop-c">條件：' + esc(o.conditions.join('；')) + '</p>' : '') +
                (o.sourceUrl ? '<a href="' + esc(o.sourceUrl) + '" target="_blank" rel="noopener">官方說明：' + esc(host(o.sourceUrl)) + '</a>' : '');
            }).join('') : '<p class="nb-pop-c">你的卡在此無優惠</p>') +
            (it.verifiedAt ? '<p class="nb-pop-c">官方資料・查核日 ' + esc(it.verifiedAt) + '</p>' : '') + '</div>', { maxWidth: 280 });
      });
      if (nb.pos) {
        pts.push([nb.pos.lat, nb.pos.lng]);
        L.circleMarker([nb.pos.lat, nb.pos.lng], { radius: 7, color: '#fff', weight: 3, fillColor: '#24497d', fillOpacity: 1, className: 'nb-marker-me' }).addTo(map).bindPopup(esc(nb.posLabel || '你的位置'));
      }
      if (pts.length === 1) map.setView(pts[0], 14);
      else map.fitBounds(pts, { padding: [28, 28], maxZoom: 15, animate: !REDUCE });
    }).catch(function (e) { listMode((e && e.message ? e.message : '地圖元件載入失敗') + '，已切換為清單模式。'); });
  }

  function doSearch() {
    var own = owned();
    if (!own.length) {
      var el = $('#nb-result');
      if (el) el.innerHTML = '<p class="notice"><b>先設定你的卡。</b>附近優惠只列「你持有的卡」可用的項目（這次不扣次數）。<br><button type="button" class="btn btn-primary btn-sm" data-open-cards>設定我的卡</button></p>';
      return;
    }
    var types = [nb.type];
    API.nearby({ owned: own, pos: nb.pos, types: types }).then(function (r) {
      if (!r.ok) {
        if (r.reason === 'quota') { nb.quotaOut = true; nb.result = null; renderNearby(); }
        else { nb.result = null; renderNearby(); toast('附近優惠是會員功能'); }
        return;
      }
      nb.quotaOut = false; nb.result = r;
      renderNearby().then(function () { var x = $('#nb-result'); if (x && x.scrollIntoView) x.scrollIntoView({ block: 'start', behavior: REDUCE ? 'auto' : 'smooth' }); });
    });
  }
  function setPos(pos, label, lmId, distId) {
    nb.pos = pos; nb.posLabel = label; nb.landmark = lmId || ''; nb.district = distId || '';
    var ls = $('#nb-landmark'); if (ls && !lmId) ls.value = '';
    var dsel = $('#nb-district'); if (dsel && !distId) dsel.value = '';
    var t = $('#nb-loc-text'); if (t) t.textContent = '位置：' + label;
  }
  // 定位：失敗、被拒或 8 秒沒回應（file://、沙盒 iframe 常見；權限詢問視窗沒人按也會卡住）→ 自動改用「選地標」
  var GEO_MS = 8000, geoTok = 0;
  function geo() {
    var t = $('#nb-loc-text'), tok = ++geoTok, done = false;
    function fallback(why) {
      if (done || tok !== geoTok) return; done = true;
      var sel = $('#nb-landmark');
      if (sel) {
        sel.classList.add('nb-landmark-hot');
        // 還沒有位置：先幫忙選第一個地標（台北車站），可以直接查；使用者可再改
        if (!nb.pos && sel._lm && sel._lm.length) { sel.value = sel._lm[0].id; setPos({ lat: sel._lm[0].lat, lng: sel._lm[0].lng }, sel._lm[0].name + '（地標）', sel._lm[0].id); }
        try { sel.focus(); } catch (e) { /* ignore */ }
      }
      if (t) t.textContent = why + '已改用地標' + (nb.pos ? '：' + nb.posLabel + '，可用下拉改選地標或縣市區。' : '，請從下拉選地標或縣市區。');
    }
    if (!navigator.geolocation || !window.isSecureContext) {
      fallback(!navigator.geolocation ? '這個瀏覽器不支援定位，' : '這個網址不是 https，瀏覽器不允許定位，');
      return;
    }
    if (t) t.textContent = '定位中…（最多 8 秒）';
    var timer = setTimeout(function () { fallback('定位超過 8 秒沒有回應，'); }, GEO_MS);
    try {
      navigator.geolocation.getCurrentPosition(function (p) {
        clearTimeout(timer);
        if (done || tok !== geoTok) return; done = true;
        var sel = $('#nb-landmark'); if (sel) { sel.value = ''; sel.classList.remove('nb-landmark-hot'); }
        setPos({ lat: p.coords.latitude, lng: p.coords.longitude }, '目前位置（±' + Math.round(p.coords.accuracy) + ' 公尺）');
      }, function (err) {
        clearTimeout(timer);
        fallback(err && err.code === 1 ? '沒有定位權限（未允許、或預覽環境不提供），' : '無法取得位置，');
      }, { enableHighAccuracy: false, timeout: GEO_MS, maximumAge: 60000 });
    } catch (e) { clearTimeout(timer); fallback('無法定位，'); }
  }

  nbRoot.addEventListener('click', function (e) {
    var g = e.target.closest('[data-gmap]'); if (g) { toggleGmap(g); return; }
    var t = e.target.closest('[data-nb],[data-nb-type]'); if (!t) return;
    if (t.hasAttribute('data-nb-type')) { nb.type = t.getAttribute('data-nb-type'); nb.result = null; nb.quotaOut = false; renderNearby(); return; }
    var a = t.getAttribute('data-nb');
    if (a === 'trial') API.setTier('paid').then(function () { toast('已切換為付費（模擬），不會收費'); renderNearby(); });
    else if (a === 'free') API.setTier('free').then(function () { nb.result = null; nb.quotaOut = false; renderNearby(); });
    else if (a === 'geo') geo();
    else if (a === 'search') doSearch();
  });
  nbRoot.addEventListener('change', function (e) {
    if (e.target.id === 'nb-district') {
      var d = (e.target._ds || [])[e.target.value];
      if (d) { geoTok++; setPos({ lat: d.lat, lng: d.lng }, d.city + d.district + '（行政區中心）', '', e.target.value); }
      return;
    }
    if (e.target.id !== 'nb-landmark') return;
    var l = (e.target._lm || []).filter(function (x) { return x.id === e.target.value; })[0];
    if (l) { geoTok++; e.target.classList.remove('nb-landmark-hot'); setPos({ lat: l.lat, lng: l.lng }, l.name + '（地標）', l.id); }
  });

  /* =========================================================
     任務中心（點數）
     之後要接的位置：
       - showRewardedAd()：換成 Google Ad Manager 獎勵廣告（googletag.defineOutOfPageSlot(..., REWARDED)，
         收到 rewardedSlotGranted 事件後，由後端驗證再入點；前端不可自行加點）
       - 問卷：換成問卷案的嵌入頁／導轉，完成回呼由後端入點
       - 辦卡／註冊任務：合作銀行任務清單由後端提供，完成與否以銀行回傳為準
     ========================================================= */
  var DEMO_TASKS = {
    signup: [{ ref: 'demo-signup-1', title: '辦卡／註冊任務', desc: '完成合作銀行指定的線上申請或註冊流程，經合作方確認後入點。目前尚無合作任務，此為示範。' }],
    survey: [{ ref: 'demo-survey-1', title: '持卡習慣小問卷', desc: '3 題、約 1 分鐘。回答前請先閱讀下方個人資料告知。' }]
  };
  var tk = { surveyOpen: false, ad: null };

  function showRewardedAd(onTick) {
    // 模擬：倒數計時。正式版改接 Google Ad Manager 獎勵廣告，Promise 只在 rewardedSlotGranted 後 resolve(true)。
    var sec = LG.POINTS_CFG.adSeconds;
    return new Promise(function (resolve) {
      tk.ad = { left: sec, cancel: function () { clearInterval(iv); tk.ad = null; resolve(false); } };
      onTick(sec);
      var iv = setInterval(function () {
        if (!tk.ad) return clearInterval(iv);
        tk.ad.left -= 1; onTick(tk.ad.left);
        if (tk.ad.left <= 0) { clearInterval(iv); tk.ad = null; resolve(true); }
      }, 1000);
    });
  }

  function kindLabel(k) { return { signup: '辦卡／註冊任務', survey: '問卷', ad: '看廣告', report: '回報錯誤資料', redeem: '兌換會員天數' }[k] || k; }
  function renderTasks() {
    return Promise.all([API.getPoints(), API.getPlan()]).then(function (r) {
      var pt = r[0], pl = r[1], cfg = pt.cfg, l = pt.ledger, E = cfg.earn;
      var h = [];
      h.push('<div class="pts-bar"><div class="pts-bal"><small>我的點數</small><b>' + fmt(l.balance) + '</b><span>點</span></div>' +
        '<div class="pts-redeem"><p>' + cfg.pointsPerDay + ' 點＝1 天會員功能' + (pl.plan.paidUntil ? '<br><small>會員天數至 ' + esc(pl.plan.paidUntil) + '</small>' : '') + '</p>' +
        '<div class="pts-btns">' + [1, 3, 7].map(function (d) {
          var cost = d * cfg.pointsPerDay;
          return '<button type="button" class="btn btn-outline btn-sm" data-tk="redeem" data-days="' + d + '"' + (l.balance < cost ? ' disabled' : '') + '>換 ' + d + ' 天（' + cost + ' 點）</button>';
        }).join('') + '</div></div></div>');
      h.push('<p class="pts-rule"><b>點數不可兌換現金、不可轉讓</b>，只能兌換本站會員功能天數。目前為示範，點數只存在這台裝置。</p>');

      h.push('<h3 class="nb-sub">任務</h3><ul class="tasks">');
      DEMO_TASKS.signup.forEach(function (t) {
        var done = l.done['signup:' + t.ref];
        h.push('<li class="task"><span class="task-pts">+' + E.signup + '</span><div class="task-t"><b>' + esc(t.title) + '<span class="tag tag-sample">示範</span></b><small>' + esc(t.desc) + '</small></div>' +
          '<button type="button" class="btn btn-sm ' + (done ? 'btn-ghost' : 'btn-primary') + '" data-tk="signup" data-ref="' + esc(t.ref) + '"' + (done ? ' disabled' : '') + '>' + (done ? '已完成' : '示範完成') + '</button></li>');
      });
      DEMO_TASKS.survey.forEach(function (t) {
        var done = l.done['survey:' + t.ref];
        h.push('<li class="task"><span class="task-pts">+' + E.survey + '</span><div class="task-t"><b>' + esc(t.title) + '<span class="tag tag-sample">示範</span></b><small>' + esc(t.desc) + '</small></div>' +
          '<button type="button" class="btn btn-sm ' + (done ? 'btn-ghost' : 'btn-primary') + '" data-tk="survey-open" data-ref="' + esc(t.ref) + '"' + (done ? ' disabled' : '') + '>' + (done ? '已完成' : '填問卷') + '</button></li>');
        if (tk.surveyOpen && !done) h.push('<li class="task-form">' + surveyForm(t.ref) + '</li>');
      });
      h.push('<li class="task"><span class="task-pts">+' + E.ad + '</span><div class="task-t"><b>看廣告<span class="tag tag-sample">示範</span></b><small>看完 ' + cfg.adSeconds + ' 秒廣告得點數；每天最多 ' + cfg.dailyCap.ad + ' 支（今天還剩 ' + pt.adLeft + ' 支）。</small></div>' +
        '<button type="button" class="btn btn-sm btn-primary" data-tk="ad"' + (pt.adLeft ? '' : ' disabled') + '>' + (pt.adLeft ? '看廣告' : '今日已達上限') + '</button></li>');
      h.push('<li class="task task-ad" id="tk-ad" hidden></li>');
      h.push('<li class="task"><span class="task-pts">+' + E.report + '</span><div class="task-t"><b>回報錯誤資料</b><small>在推薦結果或附近優惠點「這筆優惠不對」並送出；每天最多 ' + cfg.dailyCap.report + ' 次（今天還剩 ' + pt.reportLeft + ' 次）。</small></div></li>');
      h.push('</ul>');

      h.push('<details class="privacy-note"><summary>個人資料告知（草稿，預留）</summary><p>為提供問卷與任務功能，本站可能蒐集你自願提供的持卡與消費習慣資料，' +
        '僅用於統計分析與改善服務，不會出售給第三方；你可隨時要求查詢、更正或刪除。填寫問卷前須勾選同意。正式版將提供完整隱私權政策（需法律審閱）。</p></details>');

      var log = l.log.slice(-8).reverse();
      h.push('<h3 class="nb-sub">點數紀錄</h3>' + (log.length ? '<ul class="pts-log">' + log.map(function (x) {
        return '<li><span>' + esc(x.t) + '　' + esc(kindLabel(x.kind)) + '</span><b class="' + (x.pts < 0 ? 'neg' : '') + '">' + (x.pts > 0 ? '+' : '') + x.pts + '</b></li>';
      }).join('') + '</ul>' : '<p class="muted small">還沒有紀錄。</p>'));
      tkRoot.innerHTML = h.join('');
    });
  }
  function surveyForm(ref) {
    return '<form class="survey" data-ref="' + esc(ref) + '">' +
      '<fieldset><legend>1. 你最常刷卡的地方？</legend>' + ['超商', '網購', '餐廳外送', '加油', '海外旅遊'].map(function (x, i) {
        return '<label><input type="radio" name="q1" value="' + esc(x) + '"' + (i ? '' : ' required') + '> ' + esc(x) + '</label>'; }).join('') + '</fieldset>' +
      '<fieldset><legend>2. 你目前大約有幾張信用卡？</legend>' + ['1–2 張', '3–5 張', '6 張以上'].map(function (x, i) {
        return '<label><input type="radio" name="q2" value="' + esc(x) + '"' + (i ? '' : ' required') + '> ' + esc(x) + '</label>'; }).join('') + '</fieldset>' +
      '<fieldset><legend>3. 你最希望凱因斯多做什麼？</legend><label class="survey-txt"><input type="text" name="q3" maxlength="100" placeholder="選填"></label></fieldset>' +
      '<label class="consent"><input type="checkbox" name="consent" required> 我已閱讀下方「個人資料告知」，同意本問卷資料用於統計分析。</label>' +
      '<div class="lock-actions"><button type="submit" class="btn btn-primary btn-sm">送出問卷</button><button type="button" class="btn btn-ghost btn-sm" data-tk="survey-close">取消</button></div></form>';
  }

  tkRoot.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tk]'); if (!t || t.disabled) return;
    var a = t.getAttribute('data-tk');
    if (a === 'signup') {
      API.earnPoints('signup', t.getAttribute('data-ref')).then(function (r) { toast(r.ok ? '示範任務完成，+' + r.pts + ' 點' : '這個任務已完成過'); renderTasks(); });
    } else if (a === 'survey-open') { tk.surveyOpen = true; renderTasks(); }
    else if (a === 'survey-close') { tk.surveyOpen = false; renderTasks(); }
    else if (a === 'ad') {
      var box = $('#tk-ad'); if (!box || tk.ad) return;
      box.hidden = false;
      t.disabled = true;
      var total = LG.POINTS_CFG.adSeconds;
      box.innerHTML = '<div class="ad-sim"><p class="ad-tag">廣告（模擬）</p><p class="ad-body">這裡之後會播放 Google Ad Manager 獎勵廣告。</p>' +
        '<div class="bar"><span id="ad-bar"></span></div><p class="small" id="ad-left"></p><button type="button" class="btn btn-ghost btn-sm" data-tk="ad-cancel">關閉（不得點數）</button></div>';
      showRewardedAd(function (left) {
        var b = $('#ad-bar'), s = $('#ad-left');
        if (b) b.style.width = Math.round((total - left) / total * 100) + '%';
        if (s) s.textContent = left > 0 ? '還剩 ' + left + ' 秒' : '完成！';
      }).then(function (ok) {
        if (!ok) { renderTasks(); return; }
        API.earnPoints('ad', 'ad').then(function (r) { toast(r.ok ? '看完廣告，+' + r.pts + ' 點' : '今天看廣告的點數已達上限'); renderTasks(); });
      });
    } else if (a === 'ad-cancel') { if (tk.ad) tk.ad.cancel(); }
    else if (a === 'redeem') {
      var d = +t.getAttribute('data-days');
      API.redeemPoints(d).then(function (r) {
        if (!r.ok) { toast(r.reason === 'balance' ? '點數不足' : '無法兌換'); return; }
        toast('已兌換 ' + d + ' 天會員功能（至 ' + r.plan.paidUntil + '）');
        renderTasks(); renderNearby();
      });
    }
  });
  tkRoot.addEventListener('submit', function (e) {
    var f = e.target.closest('form.survey'); if (!f) return;
    e.preventDefault();
    var ans = { q1: f.q1.value, q2: f.q2.value, q3: f.q3.value, at: new Date().toISOString() };
    window.KeynesStore.set('keynes.survey.v1', ans);   // 模擬：之後改送問卷平台／後端
    API.earnPoints('survey', f.getAttribute('data-ref')).then(function (r) {
      tk.surveyOpen = false; toast(r.ok ? '感謝填寫，+' + r.pts + ' 點' : '這份問卷已填過'); renderTasks();
    });
  });

  /* =========================================================
     「這筆優惠不對」回報（存 localStorage 模擬後端，回報者得點數，每日上限）
     ========================================================= */
  var rp = { target: null, ref: null, cat: '', last: null };
  function openReport(btn) {
    rp.target = btn.getAttribute('data-report'); rp.ref = btn.getAttribute('data-ref'); rp.cat = btn.getAttribute('data-cat') || '';
    rp.last = document.activeElement;
    var dlg = $('#report-dlg'), form = $('#report-form');
    form.reset();
    $('#report-what').textContent = '項目：' + (btn.getAttribute('data-label') || rp.ref);
    API.getPoints().then(function (p) {
      $('#report-pts').textContent = p.reportLeft ? '送出後可得 ' + p.cfg.earn.report + ' 點（今天還可得 ' + p.reportLeft + ' 次）。' : '感謝回報！今天的回報點數已達上限，仍可送出。';
    });
    dlg.hidden = false; document.body.classList.add('sheet-open');
    form.focus();
  }
  function closeReport() {
    $('#report-dlg').hidden = true; document.body.classList.remove('sheet-open');
    if (rp.last && rp.last.focus) rp.last.focus();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-report]');
    if (b) { e.preventDefault(); openReport(b); return; }
    if (e.target.closest('[data-close-report]')) { closeReport(); return; }
    var ap = e.target.closest('[data-apply]');
    if (ap) { e.preventDefault(); toast('辦卡推薦入口尚未開放（待接合作連結）'); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('#report-dlg').hidden) closeReport(); });
  $('#report-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    API.reportIssue({ target: rp.target, ref: rp.ref, cat: rp.cat, reason: f.reason.value, note: f.note.value }).then(function (r) {
      closeReport();
      toast(r.points && r.points.ok ? '已收到回報，+' + r.points.pts + ' 點，謝謝！' : '已收到回報，謝謝！（今日回報點數已達上限）');
      renderTasks();
    });
  });

  /* ---------------- 頁尾：資料最後更新日（讀 cards.js／perks.js 的 lastVerified） ---------------- */
  API.getDataDates().then(function (d) {
    var a = $('#foot-date'), b = $('#foot-perk-date');
    if (a) a.textContent = d.cards || '—';
    if (b) b.textContent = d.perks || '—';
  });

  window.KeynesMember = {
    onOwnedChange: function () { nb.result = null; renderNearby(); },
    toast: toast, refresh: function () { renderNearby(); renderTasks(); }
  };
  renderNearby();
  renderTasks();
})();
