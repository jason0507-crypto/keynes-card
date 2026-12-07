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
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 無痕模式等情況忽略 */ } }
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

  function nearbyLocal(opts) {
    var owned = (opts.owned || []).filter(function (id) { return CARD_BY_ID[id]; });
    var types = opts.types || [];
    var res = L.nearbyQuery(NEAR.items, { owned: owned, pos: opts.pos, types: types, programsById: PROG_BY_ID, cardsById: CARD_BY_ID });
    var hiddenN = L.nearbyQuery(NEAR.items, { owned: owned, types: types, programsById: PROG_BY_ID, cardsById: CARD_BY_ID, includeAll: true }).length - res.length;
    res.forEach(function (r) {
      // 對應到使用者可用的權益方案（附官網連結）
      r.programs = (r.item.cards || []).map(function (x) { return PROG_BY_ID[x]; }).filter(function (p) {
        return p && live(p) && (p.cards || []).some(function (t) { return (t.ids || []).some(function (id) { return owned.indexOf(id) !== -1; }); });
      }).map(function (p) {
        var lots = (p.lots || []).filter(function (l) { return !r.item.airport || l.airport === r.item.airport; }).map(function (l) { return l.name; });
        return { id: p.id, bank: p.bank, title: p.title, url: (p.sourceUrls || [])[0], end: p.end || '', lots: lots };
      });
      r.myCardNames = r.myCards.map(function (id) { return CARD_BY_ID[id].name; });
    });
    res = res.filter(function (r) { return r.programs.length || (r.item.cards || []).some(function (x) { return CARD_BY_ID[x]; }); });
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
    return { results: res, perks: perks, miles: miles, hiddenCount: Math.max(0, hiddenN) };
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
      data.ok = true; data.plan = r.plan; data.remaining = r.remaining; data.isSample = true;
      return ok(data);
    },
    landmarks: function () { return ok(NEAR.landmarks || []); },

    /* ---- 方案（模擬，金流之後再接） ---- */
    getPlan: function () {
      var p = L.normalizePlan(load(LS.plan, null), now());
      store(LS.plan, p);
      return ok({ plan: p, paid: L.isPaid(p, now()), remaining: L.remaining(p, now()), cfg: L.PLAN_CFG });
    },
    setTier: function (tier) { store(LS.plan, L.setTier(load(LS.plan, null), now(), tier)); return LocalBackend.getPlan(); },
    buyAddon: function () { store(LS.plan, L.addPack(load(LS.plan, null), now())); return LocalBackend.getPlan(); },
    upgradeUnlimited: function () { var p = L.setTier(load(LS.plan, null), now(), 'paid'); store(LS.plan, L.setUnlimited(p, now(), true)); return LocalBackend.getPlan(); },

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
      getPlan: function () { return get('/v1/plan'); },
      setTier: function () { return Promise.reject(new Error('正式版由金流回呼變更方案')); },
      buyAddon: function () { return post('/v1/plan/addon'); },              // 導向金流
      upgradeUnlimited: function () { return post('/v1/plan/unlimited'); },  // 導向金流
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
