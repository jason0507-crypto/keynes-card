/* =========================================================
   專屬信用卡顧問｜凱因斯 — API 層（window.KeynesAPI）
   所有「查詢卡片推薦」「查詢附近優惠」「方案與點數」「回報」的資料存取都集中在這裡。
   目前由本地資料（data/*.js）＋ localStorage 實作；每個方法都回傳 Promise，
   之後換成後端時，只要把 LocalBackend 換成 RemoteBackend（fetch），畫面程式不用改。

   遷移步驟（詳見 README「後端遷移」）：
     1. 後端實作同名端點（見 RemoteBackend 的路徑），卡片資料庫只放在後端。
     2. 設定 window.KEYNES_API_BASE = 'https://api.example.com'（在 index.html 載入 api.js 之前）。
     3. 移除 index.html 中 data/cards.js、data/perks.js、data/nearby.js 的 <script>（前端不再持有完整資料庫）；
        listCards() 只回傳選卡需要的精簡欄位。
     4. 方案、次數、點數改由後端依登入帳號計算，前端 localStorage 只當快取。
   ========================================================= */
(function () {
  'use strict';
  var L = window.KeynesLogic, KE = window.KeynesEngine;
  var DATA = window.CARD_DATA, MDATA = window.MERCHANT_DATA || { rows: [] };
  var PERKS = window.PERK_DATA || { programs: [] }, NEAR = window.NEARBY_DATA || { items: [], landmarks: [] };

  var LS = { plan: 'keynes.plan.v1', points: 'keynes.points.v1', reports: 'keynes.reports.v1', owned: 'keynes.owned.v1' };
  // 經 store.js：localStorage 不可用（沙盒、file://、無痕）時退回記憶體，方案／次數流程照常運作
  function load(k, d) { return window.KeynesStore.get(k, d); }
  function store(k, v) { window.KeynesStore.set(k, v); }
  function now() { return new Date(); }
  function ok(v) { return Promise.resolve(v); }

  /* ---------------- 本地實作 ---------------- */
  var CARD_BY_ID = {}, PROG_BY_ID = {};
  DATA.cards.forEach(function (c) { CARD_BY_ID[c.id] = c; });
  PERKS.programs.forEach(function (p) { PROG_BY_ID[p.id] = p; });
  var E = KE.makeEngine(DATA, KE.todayStr());
  var M = KE.makeMatcher(MDATA, DATA);
  var TODAY = KE.todayStr();
  function live(p) { return (!p.end || p.end >= TODAY) && (!p.start || p.start <= TODAY); }
  function lite(c) { return { id: c.id, bank: c.bank, name: c.name, tagline: c.tagline || '', keywords: c.keywords || [], colors: c.colors, type: c.type || '' }; }

  // 貼上網址：先查常見網域對照，再以網域關鍵字搜尋 data/merchants.js
  var URL_MAP = [
    [/(^|\.)thsrc\.com\.tw$/i, '台灣高鐵'], [/railway\.gov\.tw$/i, '台鐵'],
    [/agoda\./i, 'Agoda'], [/booking\.com$/i, 'Booking.com'], [/hotels\.com$/i, 'Hotels.com'], [/expedia\./i, 'Expedia'],
    [/trip\.com$|ctrip\./i, 'Trip.com'], [/klook\./i, 'Klook'], [/kkday\./i, 'KKday'], [/eztravel\./i, '易遊網'], [/liontravel\./i, '雄獅旅遊'],
    [/evaair\./i, '長榮航空'], [/china-airlines\./i, '中華航空'], [/starlux/i, '星宇航空'],
    [/marriott|hilton|ihg\.com|hyatt|accor|shangri-la|mandarinoriental|fourseasons|hotel/i, '飯店住宿'],
    [/skm\.com\.tw$/i, '新光三越'], [/sogo\.com\.tw$/i, 'SOGO百貨'], [/momoshop|momo\.com/i, 'momo購物網'], [/shopee\./i, '蝦皮購物'], [/pchome/i, 'PChome 24h購物']
  ];
  function fromUrl(q) {
    var host = L.hostOf(q);
    if (!host) return null;
    for (var i = 0; i < URL_MAP.length; i++) {
      if (URL_MAP[i][0].test(host)) {
        var m = M.byName(URL_MAP[i][1]) || (M.search(URL_MAP[i][1], 1)[0] || {}).merchant;
        if (m) return { merchant: m, host: host, how: 'map' };
      }
    }
    var toks = L.domainTokens(host);
    for (var j = 0; j < toks.length; j++) {
      var r = M.search(toks[j], 1)[0];
      if (r && r.type === 'merchant' && r.score >= 80) return { merchant: r.merchant, host: host, how: 'domain' };
    }
    return { merchant: null, host: host, how: null };
  }

  /* ---- v5 附近優惠：官方地點資料（data/nearby.js）＋停車品牌場站（data/parking-uspace.js、data/parking-dudu.js） ----
     每個地點帶 offers（銀行／商家官方優惠原文）；只有「使用者持有的卡」在 offers.cards 內才算有優惠。
     沒有座標的地點：用地址中的縣市＋行政區中心（場站官方座標平均）估算距離，只用來排序，不畫在地圖上。 */
  var BRANDS = [window.USPACE_DATA, window.DUDU_DATA].filter(Boolean);
  var NEAR_ITEMS = null, DIST_BY = {};
  (NEAR.districts || []).forEach(function (d) { DIST_BY[d.city + d.district] = d; });
  function offerById(x) { return typeof x === 'string' ? (NEAR.offers || {})[x] : x; }
  function offerLive(o) { return o && (!o.end || o.end >= TODAY) && (!o.start || o.start <= TODAY); }
  function allNearItems() {
    if (NEAR_ITEMS) return NEAR_ITEMS;
    NEAR_ITEMS = (NEAR.items || []).map(function (it) {
      var o = Object.assign({}, it); o.offers = (it.offers || []).map(offerById).filter(Boolean); return o;
    });
    BRANDS.forEach(function (b) {
      (b.stations || []).forEach(function (s) {
        var offs = (b.offers || []).filter(function (o) { return !o.needService || (s.services || []).indexOf(o.needService) !== -1; });
        NEAR_ITEMS.push(Object.assign({}, s, { type: 'parking', brand: b.brand, brandSite: b.site, verifiedAt: b.verifiedAt, offers: offs,
          cards: offs.reduce(function (a, o) { return a.concat(o.cards); }, []) }));
      });
    });
    return NEAR_ITEMS;
  }
  function approxPos(addr) {
    var a = String(addr || '').replace(/^\d{3,6}/, '').replace(/臺/g, '台');
    var m = /^(.{2}[市縣])(.{1,3}?區|.{1,3}?[鄉鎮市])/.exec(a);
    return m && (DIST_BY[m[1] + m[2]] || null);
  }
  function nearbyV5(owned, pos, type) {
    var mine = [], others = [], hidden = 0;
    allNearItems().forEach(function (it) {
      if (it.type !== type) return;
      var offs = it.offers.filter(function (o) { return offerLive(o) && o.cards.some(function (id) { return owned.indexOf(id) !== -1; }); });
      var d = null, approx = false;
      if (pos) {
        if (L.hasCoord(it)) d = L.haversineKm(pos, it);
        else { var ap = approxPos(it.address); if (ap) { d = L.haversineKm(pos, ap); approx = true; } }
      }
      var row = { item: it, distanceKm: d, approx: approx, offers: offs,
        myCards: [], myCardNames: [] };
      offs.forEach(function (o) { o.cards.forEach(function (id) { if (owned.indexOf(id) !== -1 && row.myCards.indexOf(id) === -1) { row.myCards.push(id); row.myCardNames.push(CARD_BY_ID[id].name); } }); });
      if (offs.length) mine.push(row);
      else if (it.brand) others.push(row);      // 停車品牌場站：你的卡沒有優惠 → 淡色顯示（地圖＋清單另區）
      else hidden++;
    });
    function byDist(a, b) {
      if (a.distanceKm == null && b.distanceKm == null) return 0;
      if (a.distanceKm == null) return 1; if (b.distanceKm == null) return -1;
      return a.distanceKm - b.distanceKm;
    }
    mine.sort(byDist); others.sort(byDist);
    var N = type === 'parking' ? 10 : 12;
    return { results: mine.slice(0, N), total: mine.length, others: others.slice(0, 10), othersTotal: others.length, hiddenCount: hidden };
  }

  function nearbyLocal(opts) {
    var owned = (opts.owned || []).filter(function (id) { return CARD_BY_ID[id]; });
    var types = opts.types || [];
    var v5 = types.length === 1 && types[0] !== 'miles' ? nearbyV5(owned, opts.pos, types[0]) : { results: [], total: 0, others: [], othersTotal: 0, hiddenCount: 0 };
    var res = v5.results, hiddenN = v5.hiddenCount;
    // 該類型「你的卡可用、但沒有固定地點」的全部權益（來自 data/perks.js）
    var perkTypes = types.filter(function (t) { return t !== 'miles'; });
    var perks = PERKS.programs.filter(function (p) {
      return live(p) && perkTypes.indexOf(p.type) !== -1 &&
        (p.cards || []).some(function (t) { return (t.ids || []).some(function (id) { return owned.indexOf(id) !== -1; }); });
    }).map(function (p) {
      var mine = [];
      (p.cards || []).forEach(function (t) { (t.ids || []).forEach(function (id) { if (owned.indexOf(id) !== -1 && mine.indexOf(CARD_BY_ID[id].name) === -1) mine.push(CARD_BY_ID[id].name); }); });
      return { id: p.id, type: p.type, sub: p.sub || '', bank: p.bank, title: p.title, detail: p.detail || '', url: (p.sourceUrls || [])[0], end: p.end || '', myCardNames: mine };
    });
    // 里程：持有的哩程卡（data/cards.js type: 'miles'）
    var miles = types.indexOf('miles') === -1 ? [] : owned.map(function (id) { return CARD_BY_ID[id]; }).filter(function (c) { return E.isMiles(c); }).map(function (c) {
      var best = null;
      (c.rules || []).concat(c.base ? Object.keys(c.base).map(function (k) { return c.base[k]; }) : []).forEach(function (r) {
        if (r.perMile && E.isActive(r) && (!best || r.perMile < best.perMile)) best = r;
      });
      return { id: c.id, name: c.name, bank: c.bank, best: best ? { perMile: best.perMile, label: best.label || '' } : null, url: (c.sourceUrls || [])[0] };
    });
    return { results: res, total: v5.total, others: v5.others, othersTotal: v5.othersTotal, perks: perks, miles: miles, hiddenCount: Math.max(0, hiddenN) };
  }

  var LocalBackend = {
    /* ---- 免費層：推薦（無次數限制） ---- */
    recommend: function (o) { return ok(E.recommend(o.owned || [], o.catId, o.amount, { altN: o.altN || 2, betterN: o.betterN || 2 })); },
    rankAll: function (o) {
      var owned = o.owned || [];
      var ownedRank = E.rankFor(owned, o.catId, o.amount), miles = E.rankMiles(owned, o.catId, o.amount);
      var bestOwned = ownedRank.length && ownedRank[0].value > 0 ? ownedRank[0].value : 0;
      var others = DATA.cards.filter(function (c) { return owned.indexOf(c.id) === -1; }).map(function (c) { return c.id; });
      var better = E.rankFor(others, o.catId, o.amount).filter(function (ev) { return !ev.excluded && ev.value > bestOwned + 1e-9; }).slice(0, 5);
      return ok({ owned: ownedRank, miles: miles, others: better, bestOwned: bestOwned });
    },
    searchMerchants: function (q, n) { return ok(M.search(q, n || 8)); },
    merchantFromUrl: function (q) { return ok(fromUrl(q)); },
    merchantByTax: function (tax) {
      var t = String(tax || '');
      return ok(M.merchants.filter(function (m) { return m.tax.indexOf(t) !== -1; })[0] || null);
    },
    matchText: function (text) { return ok(M.matchText(text)); },

    /* ---- 會員：卡片目錄（精簡欄位） ---- */
    listCards: function () { return ok(DATA.cards.map(lite)); },
    listBanks: function () {
      var by = {}, order = [];
      DATA.cards.forEach(function (c) { if (!by[c.bank]) { by[c.bank] = 0; order.push(c.bank); } by[c.bank]++; });
      return ok(order.map(function (b) { return { bank: b, count: by[b] }; }));
    },
    hotCards: function () { return ok(L.hotCards(DATA.cards).map(lite)); },

    /* ---- 月費層：附近優惠（每次查詢扣 1 次） ---- */
    nearby: function (o) {
      var r = L.consumeQuery(load(LS.plan, null), now());
      if (!r.ok) { store(LS.plan, r.plan); return ok({ ok: false, reason: r.reason, plan: r.plan, remaining: 0 }); }
      store(LS.plan, r.plan);
      var data = nearbyLocal(o || {});
      data.ok = true; data.plan = r.plan; data.remaining = r.remaining; data.isSample = false; data.verifiedAt = NEAR.verifiedAt || '';
      return ok(data);
    },
    landmarks: function () { return ok(NEAR.landmarks || []); },
    districts: function () { return ok(NEAR.districts || []); },
    // 停車品牌（USPACE／嘟嘟房）摘要：「哪裡可以停車」分頁用（不扣次數）
    parkingBrands: function () {
      return ok(BRANDS.map(function (b) {
        return { brand: b.brand, brandFull: b.brandFull || b.brand, operator: b.operator, site: b.site, listSource: b.listSource, partnerSource: b.partnerSource,
          verifiedAt: b.verifiedAt, note: b.note, offers: (b.offers || []).filter(offerLive),
          stations: (b.stations || []).length, withCoord: (b.stations || []).filter(function (s) { return L.hasCoord(s); }).length,
          services: (b.stations || []).reduce(function (a, s) { (s.services || []).forEach(function (x) { a[x] = (a[x] || 0) + 1; }); return a; }, {}) };
      }));
    },

    /* ---- 方案（模擬，金流之後再接） ---- */
    getPlan: function () {
      var p = L.normalizePlan(load(LS.plan, null), now());
      store(LS.plan, p);
      return ok({ plan: p, paid: L.isPaid(p, now()), remaining: L.remaining(p, now()), cfg: L.PLAN_CFG });
    },
    // 只有一種方案：會員月費 NT$100／月、每月 50 次（logic.js PLAN_CFG）。加購／不限次數已拿掉，之後再議。
    setTier: function (tier) { store(LS.plan, L.setTier(load(LS.plan, null), now(), tier)); return LocalBackend.getPlan(); },

    /* ---- 點數（本地模擬；正式版必須由後端驗證後入點） ---- */
    getPoints: function () {
      var l = L.normalizeLedger(load(LS.points, null));
      return ok({ ledger: l, cfg: L.POINTS_CFG, adLeft: L.dailyLeft(l, 'ad', now()), reportLeft: L.dailyLeft(l, 'report', now()) });
    },
    earnPoints: function (kind, ref) {
      var r = L.earnPoints(load(LS.points, null), kind, ref, now());
      if (r.ok) store(LS.points, r.ledger);
      return ok(r);
    },
    redeemPoints: function (days) {
      var r = L.redeemDays(load(LS.points, null), load(LS.plan, null), days, now());
      if (r.ok) { store(LS.points, r.ledger); store(LS.plan, r.plan); }
      return ok(r);
    },

    /* ---- 「這筆優惠不對」回報（先存 localStorage 模擬後端） ---- */
    reportIssue: function (payload) {
      var list = load(LS.reports, []);
      if (!Array.isArray(list)) list = [];
      var rec = { at: new Date().toISOString(), target: payload.target, ref: payload.ref, cat: payload.cat || '', reason: payload.reason, note: String(payload.note || '').slice(0, 300) };
      list.push(rec);
      store(LS.reports, list.slice(-100));
      var r = L.earnPoints(load(LS.points, null), 'report', payload.ref, now());
      if (r.ok) store(LS.points, r.ledger);
      return ok({ saved: true, points: r });
    },

    getDataDates: function () {
      return ok({ cards: DATA.lastVerified || '', perks: PERKS.lastVerified || '', merchants: MDATA.version || '', nearby: NEAR.version || '' });
    }
  };

  /* ---------------- 後端實作（草稿，尚未啟用） ----------------
     設定 window.KEYNES_API_BASE 後啟用。端點與回傳格式應與 LocalBackend 相同。
     未實作的方法會退回本地實作。 */
  function RemoteBackend(base) {
    function get(p, q) { return fetch(base + p + (q ? '?' + new URLSearchParams(q) : ''), { credentials: 'include' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
    function post(p, body) { return fetch(base + p, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
    return {
      recommend: function (o) { return post('/v1/recommend', o); },
      rankAll: function (o) { return post('/v1/rank', o); },
      searchMerchants: function (q, n) { return get('/v1/merchants/search', { q: q, n: n || 8 }); },
      merchantFromUrl: function (q) { return get('/v1/merchants/from-url', { q: q }); },
      merchantByTax: function (tax) { return get('/v1/merchants/by-tax/' + encodeURIComponent(tax)); },
      matchText: function (text) { return post('/v1/merchants/match-text', { text: text }); },
      listCards: function () { return get('/v1/cards'); },
      listBanks: function () { return get('/v1/banks'); },
      hotCards: function () { return get('/v1/cards/hot'); },
      nearby: function (o) { return post('/v1/nearby', o); },               // 後端扣次數＋頻率限制
      landmarks: function () { return get('/v1/landmarks'); },
      districts: function () { return get('/v1/districts'); },
      parkingBrands: function () { return get('/v1/parking-brands'); },
      getPlan: function () { return get('/v1/plan'); },
      setTier: function () { return Promise.reject(new Error('正式版由金流回呼變更方案')); },   // 月費 NT$100 訂閱由金流回呼開通
      getPoints: function () { return get('/v1/points'); },
      earnPoints: function () { return Promise.reject(new Error('正式版由後端驗證任務後入點')); },
      redeemPoints: function (days) { return post('/v1/points/redeem', { days: days }); },
      reportIssue: function (p) { return post('/v1/reports', p); },
      getDataDates: function () { return get('/v1/data-dates'); }
    };
  }

  var backend = window.KEYNES_API_BASE ? RemoteBackend(window.KEYNES_API_BASE) : LocalBackend;
  window.KeynesAPI = backend;
  window.KeynesAPI.mode = window.KEYNES_API_BASE ? 'remote' : 'local';
  window.KeynesAPI._local = LocalBackend;   // 測試用
})();
