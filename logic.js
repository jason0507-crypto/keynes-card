/* =========================================================
   專屬信用卡顧問｜凱因斯 — 三層架構純邏輯（無 DOM、無 localStorage）
   瀏覽器：window.KeynesLogic；Node：module.exports（scripts/check.js 測試用）
   內容：
     1. 電子發票 QR code 解析（賣方統編、總額）
     2. 常見熱門卡清單
     3. 月費方案：次數計數、每月重置、加購、不限次、點數換天數
     4. 點數任務：點數規則、每日上限、兌換
     5. 附近優惠：Haversine 距離、依持有卡過濾
     6. 網址 → 網域關鍵字（對照店家）
   所有「狀態」都以純物件傳入、回傳新物件；存取（localStorage／之後的後端）由 api.js 負責。
   ========================================================= */
(function (root) {
  'use strict';

  /* ---------------------------------------------------------
     1. 電子發票 QR code（左側 QR）解析
     依財政部「電子發票證明聯一維及二維條碼規格」：左側 QR code 前 77 碼為固定欄位：
       位置   長度  欄位
       0–9    10   發票字軌（2 碼英文 + 8 碼數字），例 AB12345678
       10–16   7   發票開立日期（民國年 3 碼 + 月 2 碼 + 日 2 碼），例 1151207 = 2026/12/07
       17–20   4   隨機碼（4 碼數字）
       21–28   8   銷售額（未稅），16 進位 8 碼，例 00000064 = 100 元
       29–36   8   總計額（含稅），16 進位 8 碼，例 00000069 = 105 元
       37–44   8   買方統一編號（無則 00000000）
       45–52   8   賣方統一編號
       53–76  24   加密驗證資訊（本站不驗證）
     第 77 碼之後為「:」分隔的營業人自訂區（品項等），本站不使用。
     右側 QR code 以「**」開頭（接續品項明細），解析會略過。
     --------------------------------------------------------- */
  var INVOICE_RE = /^([A-Z]{2}\d{8})(\d{3})(\d{2})(\d{2})(\d{4})([0-9A-Fa-f]{8})([0-9A-Fa-f]{8})(\d{8})(\d{8})/;

  function parseInvoiceQR(text) {
    var s = String(text == null ? '' : text).trim();
    if (s.indexOf('**') === 0) return null;            // 右側 QR code
    var m = INVOICE_RE.exec(s);
    if (!m) return null;
    var rocY = +m[2], mon = +m[3], day = +m[4];
    if (mon < 1 || mon > 12 || day < 1 || day > 31 || rocY < 100) return null;
    var sales = parseInt(m[6], 16), total = parseInt(m[7], 16);
    var y = rocY + 1911;
    return {
      invoiceNo: m[1],
      date: y + '-' + m[3] + '-' + m[4],
      random: m[5],
      sales: sales,
      total: total,
      amount: total > 0 ? total : (sales > 0 ? sales : null),   // 自動帶入的金額：優先含稅總額
      buyerTax: m[8] === '00000000' ? null : m[8],
      sellerTax: m[9]
    };
  }
  // 一張照片可能同時偵測到左右兩個 QR code：回傳第一個可解析的左側 QR
  function pickInvoice(texts) {
    for (var i = 0; i < (texts || []).length; i++) { var r = parseInvoiceQR(texts[i]); if (r) return r; }
    return null;
  }

  /* ---------------------------------------------------------
     2. 常見熱門卡（選卡頁「常見熱門卡」快選）
     依常識挑選，非統計數字，之後有真實數據再換。
     挑選原則：各大銀行主打、廣告與討論度高的現金回饋卡／聯名卡。
     找不到的 id（資料更新後被移除）會自動略過。
     --------------------------------------------------------- */
  var HOT_CARD_IDS = [
    'cathay-cube', 'taishin-richart', 'esun-unicard', 'ctbc-linepay', 'fubon-momo',
    'fubon-costco', 'cathay-shopee', 'sinopac-dawho', 'hsbc-liveplus', 'esun-pi'
  ];
  function hotCards(cards, ids) {
    var by = {};
    (cards || []).forEach(function (c) { by[c.id] = c; });
    return (ids || HOT_CARD_IDS).map(function (id) { return by[id]; }).filter(Boolean);
  }

  /* ---------------------------------------------------------
     3. 月費方案（目前以 localStorage 模擬；金流與後端之後再接）
     --------------------------------------------------------- */
  var PLAN_CFG = {
    monthlyPrice: 59,       // NT$／月
    monthlyQuota: 50,       // 每月「附近優惠」查詢次數
    addonCount: 50,         // 加購次數
    addonPrice: 19,         // 加購 50 次 NT$
    unlimitedPrice: 99      // 升級不限次數 NT$／月
  };

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function monthKey(d) { d = d || new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1); }
  function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function addDays(dateStr, n) {
    var p = dateStr.split('-'), d = new Date(+p[0], +p[1] - 1, +p[2] + n);
    return dayKey(d);
  }

  // plan 狀態：{ tier: 'free'|'paid', unlimited, paidUntil: 'YYYY-MM-DD'|null, month: 'YYYY-MM', used, extra }
  //   tier = 'paid'：模擬訂閱（試用按鈕）；paidUntil：點數兌換的付費天數（含當天）
  //   used：本月已用次數；extra：本月加購的額外次數；跨月自動重置 used 與 extra
  function defaultPlan(now) { return { tier: 'free', unlimited: false, paidUntil: null, month: monthKey(now), used: 0, extra: 0 }; }
  function normalizePlan(p, now) {
    var d = defaultPlan(now), o = {};
    p = p && typeof p === 'object' ? p : {};
    Object.keys(d).forEach(function (k) { o[k] = p[k] == null ? d[k] : p[k]; });
    o.used = Math.max(0, +o.used || 0); o.extra = Math.max(0, +o.extra || 0);
    if (o.month !== monthKey(now)) { o.month = monthKey(now); o.used = 0; o.extra = 0; }   // 每月重置
    if (o.paidUntil && o.paidUntil < dayKey(now)) o.paidUntil = null;                       // 點數天數已過期
    return o;
  }
  function isPaid(p, now) {
    p = normalizePlan(p, now);
    return p.tier === 'paid' || !!p.paidUntil;
  }
  function remaining(p, now) {
    p = normalizePlan(p, now);
    if (!isPaid(p, now)) return 0;
    if (p.unlimited) return Infinity;
    return Math.max(0, PLAN_CFG.monthlyQuota + p.extra - p.used);
  }
  // 扣 1 次查詢 → { ok, reason: 'locked'|'quota'|null, plan, remaining }
  function consumeQuery(p, now) {
    p = normalizePlan(p, now);
    if (!isPaid(p, now)) return { ok: false, reason: 'locked', plan: p, remaining: 0 };
    var left = remaining(p, now);
    if (left <= 0) return { ok: false, reason: 'quota', plan: p, remaining: 0 };
    p.used += 1;
    return { ok: true, reason: null, plan: p, remaining: remaining(p, now) };
  }
  function addPack(p, now) { p = normalizePlan(p, now); p.extra += PLAN_CFG.addonCount; return p; }
  function setUnlimited(p, now, on) { p = normalizePlan(p, now); p.unlimited = on !== false; return p; }
  function setTier(p, now, tier) { p = normalizePlan(p, now); p.tier = tier === 'paid' ? 'paid' : 'free'; if (p.tier === 'free') p.unlimited = false; return p; }
  function grantDays(p, now, days) {
    p = normalizePlan(p, now);
    var today = dayKey(now);
    var from = p.paidUntil && p.paidUntil >= today ? addDays(p.paidUntil, 1) : today;
    p.paidUntil = addDays(from, days - 1);
    return p;
  }

  /* ---------------------------------------------------------
     4. 點數任務（目前本地模擬；點數不可換現金、不可轉讓）
     點數依對網站的價值排序：辦卡／註冊任務 ＞ 問卷 ＞ 看廣告。
     之後接：
       signup → 合作銀行任務（由後端接收銀行回傳的完成通知後才入點，前端不可自行加點）
       survey → 問卷案（問卷平台完成回呼 → 後端入點）
       ad     → Google Ad Manager 獎勵廣告（rewardedSlotGranted 事件 → 後端驗證後入點）
       report → 「這筆優惠不對」回報（後端審核後可再加權）
     --------------------------------------------------------- */
  var POINTS_CFG = {
    earn: { signup: 300, survey: 50, ad: 5, report: 10 },
    dailyCap: { ad: 5, report: 3 },          // 每日上限（次數）；未列者不限每日次數，但同一任務只能完成一次
    oncePerTask: { signup: true, survey: true },
    pointsPerDay: 100,                        // 100 點換 1 天付費功能
    adSeconds: 15                             // 模擬廣告倒數秒數
  };
  // ledger：{ balance, log: [{ t: 'YYYY-MM-DD', kind, ref, pts }], done: { taskId: true } }
  function defaultLedger() { return { balance: 0, log: [], done: {} }; }
  function normalizeLedger(l) {
    l = l && typeof l === 'object' ? l : {};
    return { balance: Math.max(0, +l.balance || 0), log: Array.isArray(l.log) ? l.log.slice(-200) : [], done: l.done && typeof l.done === 'object' ? l.done : {} };
  }
  function countToday(l, kind, now) {
    var d = dayKey(now);
    return l.log.filter(function (x) { return x.kind === kind && x.t === d && x.pts > 0; }).length;
  }
  // 入點 → { ok, reason: 'cap'|'done'|'kind'|null, ledger, pts, left }
  function earnPoints(l, kind, ref, now) {
    l = normalizeLedger(l);
    var pts = POINTS_CFG.earn[kind];
    if (!pts) return { ok: false, reason: 'kind', ledger: l, pts: 0 };
    var key = kind + ':' + (ref || '');
    if (POINTS_CFG.oncePerTask[kind] && l.done[key]) return { ok: false, reason: 'done', ledger: l, pts: 0 };
    var cap = POINTS_CFG.dailyCap[kind];
    var n = countToday(l, kind, now);
    if (cap != null && n >= cap) return { ok: false, reason: 'cap', ledger: l, pts: 0, left: 0 };
    l.balance += pts;
    l.log.push({ t: dayKey(now), kind: kind, ref: ref || '', pts: pts });
    if (POINTS_CFG.oncePerTask[kind]) l.done[key] = true;
    return { ok: true, reason: null, ledger: l, pts: pts, left: cap != null ? cap - n - 1 : null };
  }
  function dailyLeft(l, kind, now) {
    l = normalizeLedger(l);
    var cap = POINTS_CFG.dailyCap[kind];
    return cap == null ? null : Math.max(0, cap - countToday(l, kind, now));
  }
  // 兌換付費天數 → { ok, reason: 'balance'|'days'|null, ledger, plan }
  function redeemDays(l, p, days, now) {
    l = normalizeLedger(l);
    days = Math.floor(+days || 0);
    if (days < 1) return { ok: false, reason: 'days', ledger: l, plan: normalizePlan(p, now) };
    var cost = days * POINTS_CFG.pointsPerDay;
    if (l.balance < cost) return { ok: false, reason: 'balance', ledger: l, plan: normalizePlan(p, now) };
    l.balance -= cost;
    l.log.push({ t: dayKey(now), kind: 'redeem', ref: days + '天', pts: -cost });
    return { ok: true, reason: null, ledger: l, plan: grantDays(p, now, days) };
  }

  /* ---------------------------------------------------------
     5. 附近優惠：Haversine 距離、依持有卡過濾
     --------------------------------------------------------- */
  function haversineKm(a, b) {
    var R = 6371.0088, rad = Math.PI / 180;
    var dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
  }
  function hasCoord(x) { return typeof x.lat === 'number' && typeof x.lng === 'number' && isFinite(x.lat) && isFinite(x.lng); }

  // item.cards 可放「卡片 id」或「權益方案 id」（data/perks.js programs[].id）；展開成卡片 id
  function itemCardIds(item, programsById, cardsById) {
    var out = [], seen = {};
    function add(id) { if (!seen[id]) { seen[id] = 1; out.push(id); } }
    (item.cards || []).forEach(function (x) {
      if (cardsById && cardsById[x]) add(x);
      var p = programsById && programsById[x];
      if (p) (p.cards || []).forEach(function (t) { (t.ids || []).forEach(add); });
    });
    return out;
  }
  // 依持有卡過濾、依距離排序。沒有座標的項目不參與距離排序，排在最後（distance = null）
  function nearbyQuery(items, opts) {
    opts = opts || {};
    var owned = opts.owned || [], pos = opts.pos, types = opts.types;
    var out = [];
    (items || []).forEach(function (it) {
      if (types && types.length && types.indexOf(it.type) === -1) return;
      var ids = itemCardIds(it, opts.programsById, opts.cardsById);
      var mine = ids.filter(function (id) { return owned.indexOf(id) !== -1; });
      if (!opts.includeAll && !mine.length) return;
      var dist = pos && hasCoord(pos) && hasCoord(it) ? haversineKm(pos, it) : null;
      if (opts.maxKm && dist != null && dist > opts.maxKm) return;
      out.push({ item: it, distanceKm: dist, myCards: mine, allCards: ids });
    });
    out.sort(function (a, b) {
      if (a.distanceKm == null && b.distanceKm == null) return 0;
      if (a.distanceKm == null) return 1;
      if (b.distanceKm == null) return -1;
      return a.distanceKm - b.distanceKm;
    });
    return out;
  }

  /* ---------------------------------------------------------
     6. 網址 → 網域關鍵字（給店名搜尋對照 data/merchants.js）
     例：https://www.pchome.com.tw/xxx → ['pchome']；m.momoshop.com.tw → ['momoshop']
     --------------------------------------------------------- */
  var URL_LIKE = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/|$|:|\?)/i;
  var GENERIC = { www: 1, m: 1, shop: 1, store: 1, app: 1, mobile: 1, com: 1, net: 1, org: 1, tw: 1, co: 1, gov: 1, edu: 1, jp: 1, hk: 1, io: 1, cc: 1 };
  function hostOf(q) {
    q = String(q || '').trim();
    if (!URL_LIKE.test(q)) return null;
    var m = /^(?:https?:\/\/)?([^\/?#:]+)/i.exec(q);
    return m ? m[1].toLowerCase().replace(/^www\./, '') : null;
  }
  function domainTokens(host) {
    return String(host || '').toLowerCase().split('.').filter(function (p) { return p.length >= 3 && !GENERIC[p]; });
  }

  var api = {
    parseInvoiceQR: parseInvoiceQR, pickInvoice: pickInvoice,
    HOT_CARD_IDS: HOT_CARD_IDS, hotCards: hotCards,
    PLAN_CFG: PLAN_CFG, monthKey: monthKey, dayKey: dayKey, addDays: addDays,
    defaultPlan: defaultPlan, normalizePlan: normalizePlan, isPaid: isPaid, remaining: remaining,
    consumeQuery: consumeQuery, addPack: addPack, setUnlimited: setUnlimited, setTier: setTier, grantDays: grantDays,
    POINTS_CFG: POINTS_CFG, defaultLedger: defaultLedger, normalizeLedger: normalizeLedger,
    earnPoints: earnPoints, dailyLeft: dailyLeft, redeemDays: redeemDays,
    haversineKm: haversineKm, hasCoord: hasCoord, itemCardIds: itemCardIds, nearbyQuery: nearbyQuery,
    hostOf: hostOf, domainTokens: domainTokens
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.KeynesLogic = api;
})(this);
