/* =========================================================
   專屬信用卡顧問｜凱因斯 — app.js
   純前端：讀取 window.CARD_DATA（data/cards.js）與 window.MERCHANT_DATA（data/merchants.js），
   持卡清單存 localStorage，依通路＋金額計算排序（engine.js）。
   主功能（免費層、無次數限制）：輸入店名／貼網址／拍照（電子發票 QR 優先、OCR 只看店名區）
   → 比對店家 → 只顯示「最佳一張卡」，其他卡收合；原三步驟流程保留為進階模式。
   推薦、排序、店家搜尋一律經由 window.KeynesAPI（api.js），之後可換成後端。
   ========================================================= */
(function () {
  'use strict';

  var DATA = window.CARD_DATA;
  if (!DATA) { document.body.insertAdjacentHTML('afterbegin', '<p style="padding:20px">找不到 data/cards.js</p>'); return; }
  var API = window.KeynesAPI, LG = window.KeynesLogic;

  var LS_OWNED = 'keynes.owned.v1';
  var LS_STATE = 'keynes.state.v1';

  var CATS = DATA.categories;
  var CAT_BY_ID = {};
  CATS.forEach(function (c) { CAT_BY_ID[c.id] = c; });
  var CARDS = DATA.cards;
  var CARD_BY_ID = {};
  CARDS.forEach(function (c) { CARD_BY_ID[c.id] = c; });

  var state = { owned: load(LS_OWNED, []), cat: null, amount: null, bank: '全部', q: '' };
  var saved = load(LS_STATE, {});
  if (saved.cat && CAT_BY_ID[saved.cat]) state.cat = saved.cat;
  if (typeof saved.amount === 'number' && saved.amount > 0) state.amount = saved.amount;
  // 網址參數可帶入情境（分享用）：?cards=id1,id2&cat=momo&amt=3000
  try {
    var qs = new URLSearchParams(location.search);
    if (qs.get('cards')) state.owned = qs.get('cards').split(',');
    if (qs.get('cat') && CAT_BY_ID[qs.get('cat')]) state.cat = qs.get('cat');
    if (+qs.get('amt') > 0) state.amount = +qs.get('amt');
  } catch (e) { /* 舊瀏覽器忽略 */ }
  state.owned = state.owned.filter(function (id) { return CARD_BY_ID[id]; });

  // 儲存一律經 store.js（localStorage 不可用時退回記憶體）
  function load(k, d) { return window.KeynesStore.get(k, d); }
  function save() {
    window.KeynesStore.set(LS_OWNED, state.owned);
    window.KeynesStore.set(LS_STATE, { cat: state.cat, amount: state.amount });
  }
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }
  function fmt(n) { return Math.round(n).toLocaleString('zh-TW'); }
  function fmtRate(r) { return (Math.round(r * 100) / 100).toString(); }

  var E = window.KeynesEngine.makeEngine(DATA, window.KeynesEngine.todayStr());
  function periodText(rule) {
    if (!rule.start && !rule.end) return '';
    return (rule.start || '即日起') + ' ～ ' + (rule.end || '');
  }

  /* ---------------- 卡面 ---------------- */
  function cardFace(card) {
    var c = card.colors || ['#5a6678', '#2b3340'];
    return '<div class="cc" style="--c1:' + c[0] + ';--c2:' + c[1] + '"><div class="cc-chip"></div></div>';
  }

  /* ---------------- 選卡（兩段式：先選銀行、再選卡；最上方搜尋、常見熱門卡快選） ----------------
     同一個元件用在「我的卡」抽屜與進階模式 STEP 1。卡片目錄由 KeynesAPI.listCards()／listBanks()／hotCards() 提供。 */
  var banks = ['全部'];
  CARDS.forEach(function (c) { if (banks.indexOf(c.bank) === -1) banks.push(c.bank); });
  var catalog = { cards: [], banks: [], hot: [] };
  var pickers = [];

  function makePicker(el) {
    var ps = { q: '', bank: null };
    el.innerHTML = '<label class="search picker-search"><span class="sr">搜尋卡片</span>' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
      '<input type="search" class="picker-q" placeholder="搜尋銀行、卡名或關鍵字，例如：CUBE、玉山、momo" autocomplete="off"></label>' +
      '<div class="picker-body"></div>';
    var body = el.querySelector('.picker-body'), inp = el.querySelector('.picker-q');
    function ownedIn(bank) { return state.owned.filter(function (id) { return CARD_BY_ID[id] && CARD_BY_ID[id].bank === bank; }).length; }
    function render() {
      var q = ps.q.trim().toLowerCase(), h = [];
      if (q) {
        var list = catalog.cards.filter(function (c) { return matchCard(c, q); });
        h.push('<p class="picker-meta">找到 ' + list.length + ' 張</p>');
        h.push(list.length ? '<div class="card-grid picker-grid">' + list.map(pickHTML).join('') + '</div>' : '<p class="empty">找不到符合的卡片，試試銀行名稱或卡名。</p>');
      } else if (ps.bank) {
        var mineView = ps.bank === '__owned';
        var cs = catalog.cards.filter(function (c) { return mineView ? state.owned.indexOf(c.id) !== -1 : c.bank === ps.bank; });
        h.push('<div class="picker-crumb"><button type="button" class="link-back" data-pk-back><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>所有銀行</button>' +
          '<b>' + esc(mineView ? '已選的卡' : ps.bank) + '</b><span class="muted small">' + cs.length + ' 張</span></div>');
        h.push(cs.length ? '<div class="card-grid picker-grid">' + cs.map(pickHTML).join('') + '</div>' : '<p class="empty">還沒有選任何卡。</p>');
      } else {
        // 常見熱門卡：依常識挑選，非統計（清單見 logic.js HOT_CARD_IDS）
        h.push('<h3 class="picker-h">常見熱門卡<small>依常見度挑選，非統計排名</small></h3><div class="hot-row">' +
          catalog.hot.map(function (c) {
            var on = state.owned.indexOf(c.id) !== -1;
            return '<button type="button" class="hot-pick" data-id="' + esc(c.id) + '" aria-pressed="' + on + '" aria-label="' + esc(c.bank + ' ' + c.name) + '">' +
              '<span class="hot-face">' + cardFace(c) + '</span><span class="hot-text"><small>' + esc(c.bank) + '</small>' + esc(c.name) + '</span>' +
              '<span class="check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7"/></svg></span></button>';
          }).join('') + '</div>');
        h.push('<h3 class="picker-h">依銀行選卡<small>共 ' + catalog.banks.length + ' 家・' + catalog.cards.length + ' 張</small>' +
          (state.owned.length ? '<button type="button" class="linkish" data-pk-bank="__owned">看已選的 ' + state.owned.length + ' 張</button>' : '') + '</h3>');
        h.push('<div class="bank-grid">' + catalog.banks.map(function (b) {
          var n = ownedIn(b.bank);
          return '<button type="button" class="bank-btn' + (n ? ' has' : '') + '" data-pk-bank="' + esc(b.bank) + '"><span class="bank-name">' + esc(b.bank) + '</span>' +
            '<span class="bank-n">' + b.count + ' 張' + (n ? '・<b>已選 ' + n + '</b>' : '') + '</span></button>';
        }).join('') + '</div>');
      }
      body.innerHTML = h.join('');
    }
    inp.addEventListener('input', function () { ps.q = inp.value; render(); });
    el.addEventListener('click', function (e) {
      var t = e.target.closest('[data-pk-bank],[data-pk-back],.pick,.hot-pick');
      if (!t || !el.contains(t)) return;
      if (t.hasAttribute('data-pk-bank')) { ps.bank = t.getAttribute('data-pk-bank'); render(); el.scrollTop = 0; return; }
      if (t.hasAttribute('data-pk-back')) { ps.bank = null; render(); return; }
      toggleOwned(t.getAttribute('data-id'));
    });
    var p = { render: render, reset: function () { ps.q = ''; ps.bank = null; inp.value = ''; render(); }, input: inp, state: ps };
    pickers.push(p);
    return p;
  }
  function renderPickers() { pickers.forEach(function (p) { p.render(); }); }
  function initCatalog() {
    return Promise.all([API.listCards(), API.listBanks(), API.hotCards()]).then(function (r) {
      catalog.cards = r[0]; catalog.banks = r[1]; catalog.hot = r[2];
      renderPickers();
    });
  }
  function pickHTML(c) {
    var on = state.owned.indexOf(c.id) !== -1;
    return '<button type="button" class="pick" data-id="' + esc(c.id) + '" aria-pressed="' + on + '" aria-label="' + esc(c.bank + ' ' + c.name) + '">' +
      cardFace(c) +
      '<span class="pick-text"><span class="pick-bank">' + esc(c.bank) + '</span>' +
      '<span class="pick-name">' + esc(c.name) + (E.isMiles(c) ? '<span class="pick-type">哩程</span>' : '') + '</span>' +
      '<span class="pick-tag">' + esc(c.tagline || '') + '</span></span>' +
      '<span class="check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7"/></svg></span></button>';
  }
  function matchCard(c, q) {
    return !q || (c.bank + ' ' + c.name + ' ' + (c.keywords || []).join(' ')).toLowerCase().indexOf(q) !== -1;
  }
  function updateOwnedCount() {
    $('#owned-count').textContent = state.owned.length;
    document.querySelectorAll('.js-owned-n').forEach(function (el) { el.textContent = state.owned.length; });
  }
  function toggleOwned(id) {
    var i = state.owned.indexOf(id);
    if (i === -1) state.owned.push(id); else state.owned.splice(i, 1);
    save(); syncOwned();
  }
  // 持卡變動後，進階模式、我的卡 sheet、拍照結果、權益、附近優惠一起更新
  function syncOwned() {
    updateOwnedCount(); renderResults();
    renderPickers();
    if (window.KeynesQuick) window.KeynesQuick.onOwnedChange();
    if (window.KeynesPerks) window.KeynesPerks.refresh();
    if (window.KeynesMember) window.KeynesMember.onOwnedChange();
  }

  /* ---------------- STEP 2：通路 ---------------- */
  function renderCats() {
    var groups = [], byG = {};
    CATS.forEach(function (c) {
      if (!byG[c.group]) { byG[c.group] = []; groups.push(c.group); }
      byG[c.group].push(c);
    });
    $('#cat-groups').innerHTML = groups.map(function (g) {
      return '<div class="cat-group"><h3>' + esc(g) + '</h3><div class="cat-row">' +
        byG[g].map(function (c) {
          return '<button type="button" class="cat" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '" title="' + esc(c.hint || '') + '">' + esc(c.label) + '</button>';
        }).join('') + '</div></div>';
    }).join('');
  }

  /* ---------------- 只顯示回饋率（%）的排序 ----------------
     前台不顯示任何回饋金額試算，只顯示各卡公告的最高回饋率。
     向 API 查詢時一律不帶金額 → 引擎依公告回饋率排序（engine.js 不變）；
     使用者填的金額只用來判斷「單筆門檻」：未達門檻的方案改用該卡下一個符合門檻的方案（與引擎帶金額時的篩選規則相同）。 */
  function meetsMin(rule, amount) { return !(amount && rule && rule.minTxn && amount < rule.minTxn); }
  function applyMin(list, amount) {
    var out = [];
    (list || []).forEach(function (ev) {
      if (ev.excluded) { out.push(ev); return; }
      var ok = (ev.alts || []).filter(function (a) { return meetsMin(a.rule, amount); });
      if (meetsMin(ev.rule, amount)) { out.push({ card: ev.card, rule: ev.rule, est: ev.est, value: ev.value, alts: ok }); return; }
      if (!ok.length) return;
      out.push({ card: ev.card, rule: ok[0].rule, est: ok[0].est, value: ok[0].value, alts: ok.slice(1), belowMin: ev.rule });
    });
    return out.sort(function (a, b) {
      if (Math.abs(b.value - a.value) > 1e-9) return b.value - a.value;
      return a.rule && b.rule ? E.condCount(a.rule) - E.condCount(b.rule) : 0;
    });
  }
  // 回傳：mine（我的現金卡，含不回饋者）、usable、excluded、miles、others（全部收錄卡中比我手上最佳回饋率更高者）
  function rankByRate(owned, catId, amount) {
    return Promise.all([
      API.rankAll({ owned: owned, catId: catId, amount: null }),
      API.recommend({ owned: [], catId: catId, amount: null, altN: 1, betterN: 1 })
    ]).then(function (res) {
      var r = res[0] || {}, all = res[1];
      if (!all) return null;
      var allMode = !owned.length;
      var mine = applyMin(allMode ? all.usable : r.owned, amount);
      var usable = mine.filter(function (e) { return !e.excluded && e.value > 0; });
      var bestValue = usable.length ? usable[0].value : 0;
      var allUsable = applyMin(all.usable, amount).filter(function (e) { return !e.excluded && e.value > 0; });
      return {
        cat: all.cat, allMode: allMode, mine: allMode ? [] : mine, usable: usable,
        excluded: allMode ? all.excluded : mine.filter(function (e) { return e.excluded; }),
        miles: applyMin(allMode ? all.miles : r.miles, amount),
        others: allUsable.filter(function (e) { return owned.indexOf(e.card.id) === -1 && e.value > bestValue + 1e-9; }),
        bestValue: bestValue, bestRate: usable.length ? usable[0].rule.rate : 0
      };
    });
  }
  // 未達單筆門檻而改用其他方案時的說明（門檻是銀行公告條件，不是試算）
  function belowMinNote(ev) {
    if (!ev.belowMin) return '';
    return '這筆未達「' + (ev.belowMin.label || '加碼方案') + '」單筆滿 NT$ ' + fmt(ev.belowMin.minTxn) + ' 的門檻（該方案 ' + fmtRate(ev.belowMin.rate) + '%），以下以符合門檻的方案顯示。';
  }
  var RESULT_NOTE = '回饋率依各銀行公告整理，實際以銀行認定為準。';

  /* ---------------- STEP 3：結果 ---------------- */
  function tagsFor(ev) {
    var r = ev.rule, t = [];
    if (r.plan) t.push('<span class="tag hot">需切換：' + esc(r.plan) + '</span>');
    if (r.via) t.push('<span class="tag hot">限 ' + esc(r.via) + ' 付款</span>');
    (r.needs || []).forEach(function (n) { t.push('<span class="tag warn">' + esc(n) + '</span>'); });
    if (r.minTxn) t.push('<span class="tag warn">單筆滿 ' + fmt(r.minTxn) + ' 元</span>');
    if (!r.perMile) {
      if (r.cap != null) t.push('<span class="tag cap">加碼上限 ' + fmt(r.cap) + (r.capUnit || '元') + '／' + esc(r.capPeriod || '月') + '</span>');
      else t.push('<span class="tag">無上限</span>');
    }
    if (r.quota) t.push('<span class="tag warn">' + esc(r.quota) + '</span>');
    if (r.start || r.end) t.push('<span class="tag">' + esc(periodText(r)) + '</span>');
    if (ev.belowMin) t.push('<span class="tag bad">未達單筆門檻，已改用其他方案</span>');
    return t.join('');
  }

  function srcBlock(c) {
    return '<div class="src">最後查核 ' + esc(c.lastVerified) + '　來源：' +
      c.sourceUrls.map(function (u, i) { return '<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">銀行官網' + (c.sourceUrls.length > 1 ? (i + 1) : '') + '</a>'; }).join('') + '</div>';
  }

  function head(c) {
    return '<div class="mini">' + cardFace(c) + '</div><div class="info"><div class="bank">' + esc(c.bank) + '</div><div class="name">' + esc(c.name) + '</div>';
  }

  function rowHTML(ev, i, opts) {
    opts = opts || {};
    var c = ev.card;
    if (ev.excluded) {
      return '<li><div class="row excluded"><span class="no">' + (i + 1) + '</span>' + head(c) +
        '<div class="plan">' + esc(ev.excluded) + '</div></div>' +
        '<div class="num"><div class="rate">0<small>%</small></div><div class="est">不回饋</div></div>' +
        '<details class="more"><summary>資料來源</summary>' + srcBlock(c) + reportBtn('recommend', c.id, state.cat, c.bank + ' ' + c.name) + '</details></div></li>';
    }
    var r = ev.rule, miles = !!r.perMile;
    var rateHTML, estLine;
    if (miles) {
      // 哩程卡只顯示銀行公告的累積比例，不試算哩數
      rateHTML = '<span style="font-size:.62em">NT$</span>' + r.perMile + '<small>＝1 哩</small>';
      estLine = esc(c.rewardUnit || '');
    } else {
      rateHTML = '<small class="rate-k">最高</small>' + fmtRate(r.rate) + '<small>%</small>';
      estLine = esc(c.rewardUnit || '');
      if (opts.diff > 1e-9) estLine += '<br><span class="diff">比你手上最佳高 ' + fmtRate(opts.diff) + ' 個百分點</span>';
    }

    var more = [];
    if (ev.belowMin) more.push('<li>' + esc(belowMinNote(ev)) + '</li>');
    if (r.note) more.push('<li>' + esc(r.note) + '</li>');
    (c.notes || []).forEach(function (n) { more.push('<li>' + esc(n) + '</li>'); });
    if (ev.alts && ev.alts.length) {
      more.push('<li>其他可用方案：' + ev.alts.slice(0, 3).map(function (a) {
        return esc(a.rule.label || '') + ' ' + (a.rule.perMile ? 'NT$' + a.rule.perMile + '＝1 哩' : fmtRate(a.rule.rate) + '%');
      }).join('、') + '</li>');
    }

    return '<li style="animation-delay:' + Math.min(i, 8) * 40 + 'ms"><div class="row' + (i === 0 && !opts.other ? ' top' : '') + '">' +
      '<span class="no">' + (i + 1) + '</span>' + head(c) +
      '<div class="plan">' + esc(r.label || '') + '</div></div>' +
      '<div class="num"><div class="rate">' + rateHTML + '</div><div class="est">' + estLine + '</div></div>' +
      '<div class="tags">' + tagsFor(ev) + '</div>' +
      '<details class="more"><summary>條件與資料來源</summary><ul>' + more.join('') + '</ul>' + srcBlock(c) +
      reportBtn('recommend', c.id, state.cat, c.bank + ' ' + c.name) + '</details>' +
      '</div></li>';
  }
  // 「這筆優惠不對」回報按鈕（表單與送出在 member.js）
  function reportBtn(target, ref, cat, label) {
    return '<button type="button" class="report-btn" data-report="' + esc(target) + '" data-ref="' + esc(ref) + '" data-cat="' + esc(cat || '') + '" data-label="' + esc(label || '') + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4h11l-1.5 4L16 12H5"/></svg>這筆優惠不對</button>';
  }

  var rankTok = 0;
  function renderResults() {
    var ownedEl = $('#rank-owned'), othersEl = $('#rank-others'), ctx = $('#result-context');
    var milesBlock = $('#miles-block'), milesEl = $('#rank-miles');
    var cat = state.cat && CAT_BY_ID[state.cat];
    if (!cat) {
      ctx.textContent = '請先選擇消費情境。';
      ownedEl.innerHTML = '<li class="notice"><b>尚未選擇消費情境。</b>請到 STEP 2 點選一個通路，例如 momo、超商或海外消費。<br><a class="btn btn-primary btn-sm" href="#step-scene">選擇消費情境</a></li>';
      othersEl.innerHTML = '<li class="notice">選擇消費情境後，這裡會列出比你手上更划算的卡。</li>';
      milesBlock.hidden = true;
      return;
    }
    var amount = state.amount;
    ctx.innerHTML = '情境：<b>' + esc(cat.label) + '</b>' + (cat.hint ? '（' + esc(cat.hint) + '）' : '') +
      '　依各卡公告的最高回饋率排序' + (amount ? '（已填金額 NT$ ' + fmt(amount) + '，僅用於判斷是否達到單筆門檻）' : '');

    var tok = ++rankTok;
    rankByRate(state.owned, state.cat, amount).then(function (r) {
      if (tok !== rankTok || !r) return;
      var ownedRank = r.mine, ownedMiles = r.miles, otherRank = r.others.slice(0, 5), bestRate = r.bestRate;
      if (!state.owned.length) {
        ownedEl.innerHTML = '<li class="notice"><b>尚未選擇持有的卡。</b>請先到 STEP 1 選卡；下方「你沒有、但更划算的卡」會先列出全部收錄卡中最划算的幾張。<br><a class="btn btn-primary btn-sm" href="#step-cards">選擇我的卡片</a></li>';
      } else if (!ownedRank.length) {
        ownedEl.innerHTML = '<li class="notice">' + (ownedMiles.length ? '你持有的現金回饋卡在這個通路沒有可確認的回饋資料；哩程卡見下方。' : '你持有的卡在這個通路沒有可確認的回饋資料。') + '</li>';
      } else {
        ownedEl.innerHTML = ownedRank.map(function (ev, i) { return rowHTML(ev, i); }).join('');
      }
      milesBlock.hidden = !ownedMiles.length;
      milesEl.innerHTML = ownedMiles.map(function (ev, i) { return rowHTML(ev, i, { other: true }); }).join('');
      if (!otherRank.length) {
        othersEl.innerHTML = '<li class="notice">' + (state.owned.length ? '<b>你手上的卡已是這個情境的最佳選擇之一。</b>收錄的其他卡沒有更高的回饋。' : '目前沒有資料。') + '</li>';
      } else {
        othersEl.innerHTML = otherRank.map(function (ev, i) {
          return rowHTML(ev, i, { other: true, diff: state.owned.length && bestRate > 0 ? ev.rule.rate - bestRate : null });
        }).join('');
      }
    });
  }

  /* ---------------- 事件 ---------------- */
  function bind() {
    $('#cat-groups').addEventListener('click', function (e) {
      var b = e.target.closest('.cat'); if (!b) return;
      state.cat = b.getAttribute('data-cat');
      document.querySelectorAll('.cat').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      save(); renderResults();
    });
    var amt = $('#amount-input');
    if (state.amount) amt.value = state.amount;
    amt.addEventListener('input', function () {
      var v = parseFloat(amt.value);
      state.amount = v > 0 ? v : null;
      save(); renderResults();
    });
    $('#quick-amounts').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var v = b.getAttribute('data-amt');
      amt.value = v; state.amount = v ? parseFloat(v) : null;
      save(); renderResults();
    });
  }

  /* ---------------- Hero 數據 ---------------- */
  function hero() {
    $('#stat-cards').textContent = CARDS.length;
    $('#stat-banks').textContent = banks.length - 1;
    $('#stat-cats').textContent = CATS.length;
    $('#stat-date').textContent = DATA.lastVerified.replace(/-/g, '/');
    var sm = $('#stat-merchants');
    if (sm) sm.textContent = window.MERCHANT_DATA ? window.MERCHANT_DATA.rows.length : 0;
    $('#foot-date').textContent = DATA.lastVerified;
  }

  /* =========================================================
     拍照／反向查詢主功能
     拍照（或從相簿）→ 本機 canvas 前處理（長邊 1024、灰階、拉對比）→ 電子發票 QR 優先
     → tesseract.js（ocr.js，從同網域 vendor/ 載入）先辨識最大文字區塊／上半部 → 整張
     → engine 比對 data/merchants.js → 類別 → 我的卡第 1 名＋備選＋「辦這張更多」
     硬逾時：引擎載入 15 秒、辨識 10 秒；逾時／環境不支援／信心不足 → 候選店家＋店名搜尋＋類別選擇
     ========================================================= */
  // 不再預設試算金額：前台只顯示回饋率；金額選填，只用於判斷單筆門檻
  var LS_ONBOARD = 'keynes.onboarded.v1';
  var M = window.KeynesEngine.makeMatcher(window.MERCHANT_DATA || { rows: [] }, DATA);
  var OCR_CFG = window.KEYNES_OCR || {};   // 測試或自架時可覆寫：{ base, jsqrSrc, engineWaitMs, recogMs }
  var OCR = window.KeynesOCR;
  var ENGINE_WAIT_MS = OCR_CFG.engineWaitMs || 15000;   // 使用者等引擎最多 15 秒（引擎會在背景繼續載入）
  var RECOG_MS = OCR_CFG.recogMs || 10000;              // 辨識（所有回合合計）最多 10 秒
  var quick = { view: 'home', target: null, amount: null, job: 0, lastOcr: null, thumb: null };
  var ocrStart = 0;

  function stageEl() { return $('#q-stage'); }
  function show(view, html) {
    quick.view = view;
    $('#q-home').hidden = view !== 'home';
    stageEl().hidden = view === 'home';
    if (view !== 'home') stageEl().innerHTML = html;
    if (view !== 'home' && view !== 'answer') {
      var top = $('#quick').getBoundingClientRect().top + window.pageYOffset - 70;
      if (window.pageYOffset > top) window.scrollTo(0, Math.max(0, top));
    }
  }
  function stageBar(back) {
    return '<div class="stage-bar"><button type="button" class="link-back" data-act="home">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>' + esc(back || '返回') + '</button>' +
      '<label for="file-cam" class="btn btn-outline btn-sm" role="button" tabindex="0">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.6l1.3-1.8A1.5 1.5 0 0 1 10.6 3.5h2.8a1.5 1.5 0 0 1 1.2.7L15.9 6h1.6A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.3" r="3.6"/></svg>再拍一張</label></div>';
  }

  /* ---------- 首頁：快捷類別、常用 chips、我的卡 ---------- */
  // 快捷類別 → 現有類別 id（找不到的類別自動略過）
  var QUICK_CATS = [['超商', 'convenience'], ['加油', 'gas'], ['外送', 'delivery'], ['訂房', 'travel'], ['超市', 'supermarket'], ['餐廳', 'dining'], ['網購', 'ecommerce']];
  function renderChips() {
    $('#q-cats').innerHTML = QUICK_CATS.filter(function (x) { return CAT_BY_ID[x[1]]; }).map(function (x) {
      return '<button type="button" class="chip chip-cat" data-cat="' + esc(x[1]) + '">' + esc(x[0]) + '</button>';
    }).join('');
    $('#q-chips').innerHTML = M.popular.map(function (m) {
      return '<button type="button" class="chip" data-m="' + esc(m.name) + '">' + esc(m.short || m.name) + '</button>';
    }).join('');
  }
  function renderMyCards() {
    var el = $('#q-mycards');
    if (!state.owned.length) {
      el.innerHTML = '<div class="mycards-empty"><span><b>還沒設定你的卡</b><small>選一次就好，之後只用你的卡算</small></span>' +
        '<button type="button" class="btn btn-primary btn-sm" data-open-cards>設定我的卡</button></div>';
      return;
    }
    var cs = state.owned.map(function (id) { return CARD_BY_ID[id]; }).filter(Boolean);
    el.innerHTML = '<div class="mycards-row"><span class="mycards-faces" aria-hidden="true">' +
      cs.slice(0, 4).map(function (c) { return '<span class="mf">' + cardFace(c) + '</span>'; }).join('') + '</span>' +
      '<span class="mycards-text"><b>我的卡 ' + cs.length + ' 張</b><small>' + esc(cs.slice(0, 3).map(function (c) { return c.name; }).join('、') + (cs.length > 3 ? '…' : '')) + '</small></span>' +
      '<button type="button" class="btn btn-ghost btn-sm" data-open-cards>修改</button></div>';
  }

  /* ---------- 結果（一鍵答案） ---------- */
  // 只列銀行公告條件（上限、門檻、登錄等），不依金額推算用掉／剩餘多少
  function condsHTML(ev) {
    var r = ev.rule, li = [];
    if (ev.belowMin) li.push(['bad', belowMinNote(ev)]);
    if (r.plan) li.push(['hot', '先在 App 切換到「' + r.plan + '」方案']);
    if (r.via) li.push(['hot', '要用 ' + r.via + ' 付款']);
    (r.needs || []).forEach(function (n) { li.push(['warn', n]); });
    if (r.minTxn) li.push(['warn', '單筆滿 NT$ ' + fmt(r.minTxn)]);
    if (r.quota) li.push(['warn', r.quota]);
    var ci = E.capInfo(r, null);
    if (ci) li.push(['cap', '加碼回饋上限 ' + fmt(ci.cap) + ci.unit + '／' + ci.period + '，超過上限的部分只剩基本回饋']);
    else if (!r.perMile) li.push(['ok', '回饋無上限']);
    if (r.start || r.end) li.push(['', '活動期間 ' + periodText(r)]);
    return '<ul class="conds">' + li.map(function (x) { return '<li class="' + x[0] + '">' + esc(x[1]) + '</li>'; }).join('') + '</ul>';
  }
  function miniRow(ev, rank, extra) {
    var c = ev.card;
    return '<li class="alt">' + (rank ? '<span class="alt-no">' + rank + '</span>' : '') + '<span class="alt-face">' + cardFace(c) + '</span>' +
      '<span class="alt-text"><span class="alt-bank">' + esc(c.bank) + '</span><b>' + esc(c.name) + '</b>' +
      '<small>' + esc(ev.rule.label || '') + (ev.rule.plan ? '・切換「' + esc(ev.rule.plan) + '」' : '') + ((ev.rule.needs || []).length ? '・' + esc(ev.rule.needs[0]) : '') + (ev.rule.minTxn ? '・單筆滿 ' + fmt(ev.rule.minTxn) + ' 元' : '') + '</small></span>' +
      '<span class="alt-num"><small>最高</small><b>' + fmtRate(ev.rule.rate) + '%</b>' + (extra || '') + '</span></li>';
  }

  var ansTok = 0;
  function renderAnswer() {
    var t = quick.target; if (!t) return;
    var amount = quick.amount || null;   // 選填；只用來判斷單筆門檻
    var tok = ++ansTok;
    rankByRate(state.owned, t.catId, amount).then(function (r) {
      if (tok !== ansTok) return;
      drawAnswer(t, r && {
        cat: r.cat, allMode: r.allMode, best: r.usable[0] || null, alts: r.usable.slice(1, 3),
        excluded: r.excluded, miles: r.miles.filter(function (e) { return !e.excluded; }),
        better: r.allMode ? [] : r.others.slice(0, 2), bestRate: r.bestRate
      });
    });
  }
  function drawAnswer(t, rec) {
    if (!rec) { renderPick({ title: '找不到這個類別', msg: '資料可能已更新，請重新搜尋店家。' }); return; }
    var m = t.merchant;
    var h = [stageBar('重新開始')];
    var srcLabel = { ocr: '從照片認出', qr: '從電子發票 QR code 認出', url: '從網址認出' }[t.source] || '你要消費的地方';
    h.push('<div class="ans-where"><p class="ans-k">' + srcLabel + '</p>' +
      '<h2>' + esc(t.name) + '</h2>' +
      '<p class="ans-cat"><span class="pill">' + esc(rec.cat.label) + '</span>' +
      (m && m.catHow === 'fallback' ? '<span class="muted">資料中沒有專屬類別，以一般消費估算</span>' : '') +
      '<button type="button" class="link" data-act="change">不是這家？</button></p>' +
      (m && m.note ? '<p class="ans-note">' + esc(m.note) + '</p>' : '') +
      (quick.flash && t.source === 'ocr' ? '<p class="ans-note">' + esc(quick.flash) + '</p>' : '') + '</div>');

    h.push('<div class="ans-amt"><label for="ans-amt">金額<small>（選填）</small></label><div class="amount-field"><span class="cur">NT$</span>' +
      '<input id="ans-amt" type="number" inputmode="numeric" min="0" step="1" placeholder="選填" value="' + (quick.amount || '') + '"></div>' +
      '<span class="ans-amt-note">' + (quick.amount && quick.amountFrom === 'qr' ? '已從電子發票帶入；' : '') + '僅用於判斷是否達到單筆門檻</span></div>');

    if (rec.allMode) {
      h.push('<div class="notice ans-notice"><b>還沒設定你的卡。</b>下面先列出全部收錄卡裡最划算的；設定後就只看你手上的卡。' +
        '<br><button type="button" class="btn btn-primary btn-sm" data-open-cards>設定我的卡</button></div>');
    }
    // 1) 只先顯示「最佳一張卡」
    if (rec.best) {
      var b = rec.best, c = b.card;
      var up = !rec.allMode && rec.better[0];
      h.push('<article class="best"><p class="best-k">' + (rec.allMode ? '全部卡中第 1 名' : '刷這張') + '</p>' +
        '<div class="best-card"><span class="best-face">' + cardFace(c) + '</span><span><span class="best-bank">' + esc(c.bank) + '</span>' +
        '<span class="best-name">' + esc(c.name) + '</span><span class="best-plan">' + esc(b.rule.label || '') + '</span></span></div>' +
        '<div class="best-num"><span class="best-reward"><small>最高回饋</small>' + fmtRate(b.rule.rate) + '%</span>' +
        '<span class="best-rate"><small>' + esc(c.rewardUnit || '') + '</small></span></div>' +
        condsHTML(b) +
        // 辦卡推薦導流入口（預留）：X 為資料中回饋率最高、使用者未持有的卡；只比較公告回饋率
        (up ? '<p class="upsell">如果辦 <b>' + esc(up.card.bank + ' ' + up.card.name) + '</b>，最高可到 <b>' + fmtRate(up.rule.rate) + '%</b>，比你手上最佳高 ' + fmtRate(up.rule.rate - rec.bestRate) + ' 個百分點' +
          '<a class="upsell-link" href="#apply?card=' + encodeURIComponent(up.card.id) + '" data-apply="' + esc(up.card.id) + '">看這張卡</a>' +
          '<small class="upsell-note">推薦入口（待接合作連結）</small></p>' : '') +
        '<div class="best-foot">' + reportBtn('recommend', c.id, t.catId, c.bank + ' ' + c.name + '・' + (t.name || '')) + '</div>' +
        '</article>');
    } else {
      var why = rec.excluded.length ? rec.excluded[0].excluded : '';
      h.push('<div class="notice ans-notice"><b>' + (rec.allMode ? '目前沒有卡在這裡有可確認的回饋。' : '你手上的卡在這裡沒有可確認的回饋。') + '</b>' +
        (why ? '<br>' + esc(why) : '') + '</div>');
    }
    // 2) 其他卡收合在「看其他卡」
    var more = [], nMore = rec.alts.length + rec.miles.length + rec.better.length;
    if (rec.alts.length) {
      more.push('<h3 class="ans-sub">備選</h3><ol class="alts">' + rec.alts.map(function (ev, i) { return miniRow(ev, i + 2); }).join('') + '</ol>');
    }
    if (rec.miles.length) {
      more.push('<p class="ans-miles">哩程卡（銀行公告累積比例）：' + rec.miles.slice(0, 2).map(function (ev) {
        return esc(ev.card.name) + ' NT$' + ev.rule.perMile + '＝1 哩';
      }).join('；') + '</p>');
    }
    if (rec.better.length) {
      more.push('<div class="better"><h3 class="ans-sub">你沒有、但回饋率更高的卡</h3><ol class="alts">' + rec.better.map(function (ev) {
        return miniRow(ev, 0, rec.bestRate > 0 ? '<em>高 ' + fmtRate(ev.rule.rate - rec.bestRate) + ' 個百分點</em>' : '');
      }).join('') + '</ol><p class="muted small">僅供比較；目前沒有任何合作申辦連結。</p></div>');
    }
    if (nMore) h.push('<details class="more-cards"><summary>看其他卡（' + nMore + '）</summary>' + more.join('') + '</details>');
    if (!rec.allMode && rec.best && !rec.better.length) h.push('<p class="ans-ok">你手上這張已是收錄卡中這裡最划算的之一。</p>');
    if (window.KeynesPerks) h.push(window.KeynesPerks.forTarget(t));
    if (t.catId === 'parking' && window.KeynesPerks) {
      h.push('<div class="notice ans-notice"><b>停車還有免費時數可用。</b>很多卡在前月消費達門檻後，可在嘟嘟房、台灣聯通等停車場免費停車，比刷卡回饋更划算。' +
        '<button type="button" class="linkish" data-act="parking">看哪裡可以免費停車</button></div>');
    }
    h.push('<div class="ans-foot"><button type="button" class="btn btn-outline" data-act="full">看完整排序與條件</button>' +
      '<p class="muted small">依各卡公告的最高回饋率排序，假設各卡條件皆已達成；回饋上限等條件見上方。資料最後查核 ' + esc(DATA.lastVerified) + '。</p>' +
      '<p class="result-note">' + RESULT_NOTE + '</p></div>');
    show('answer', '<div class="ans">' + h.join('') + '</div>');
    var amt = $('#ans-amt');
    amt.addEventListener('change', onAmt);
    amt.addEventListener('keydown', function (e) { if (e.key === 'Enter') { amt.blur(); onAmt(); } });
  }
  function onAmt() {
    var v = parseFloat($('#ans-amt').value);
    quick.amount = v > 0 ? v : null;
    quick.amountFrom = 'user';
    renderAnswer();
  }

  function goAnswer(target) {
    quick.target = target;
    renderAnswer();
    var top = $('#quick').getBoundingClientRect().top + window.pageYOffset - 64;
    window.scrollTo(0, Math.max(0, top));
    if (!state.owned.length && !load(LS_ONBOARD, false)) openSheet(true);
  }
  function answerMerchant(m, source) {
    goAnswer({ merchant: m, name: m.name, catId: m.catId, source: source || 'pick' });
  }
  function answerCat(catId) {
    goAnswer({ merchant: null, name: (CAT_BY_ID[catId] || {}).label || catId, catId: catId, source: 'cat' });
  }

  /* ---------- 後備：候選＋搜尋＋類別 ---------- */
  function renderPick(o) {
    o = o || {};
    var h = [stageBar()];
    h.push('<div class="pick-view"><h2>' + esc(o.title || '你在哪裡消費？') + '</h2>' + (o.msg ? '<p class="pick-msg">' + esc(o.msg) + '</p>' : ''));
    if (o.thumb) h.push('<img class="thumb" src="' + o.thumb + '" alt="你上傳的照片">');
    var candH = o.cands && o.cands.length ? '<h3 class="ans-sub">' + esc(o.candTitle || '是這幾家嗎？') + '</h3><div class="cands">' + o.cands.map(function (g) {
      return '<button type="button" class="cand" data-m="' + esc(g.name) + '"><b>' + esc(g.name) + '</b><small>' + esc(M.catLabel(g.catId)) + '</small></button>';
    }).join('') + '</div>' : '';
    var searchH = '<h3 class="ans-sub">' + esc(o.searchTitle || (candH && !o.searchFirst ? '都不是？輸入店名' : '輸入店名')) + '</h3>' +
      '<div class="ac"><label class="search"><span class="sr">店名</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
      '<input id="q-search" type="search" placeholder="店名或網址，例如：全家、thsrc.com.tw" autocomplete="off" enterkeyhint="search" role="combobox" aria-expanded="false" aria-controls="q-sugg" aria-autocomplete="list"></label>' +
      '<ul class="sugg" id="q-sugg" role="listbox" hidden></ul></div>';
    // 逾時／不支援：搜尋框放最上面（使用者不用捲動就能輸入），候選在下
    h.push(o.searchFirst ? searchH + candH : candH + searchH);
    h.push('<h3 class="ans-sub">或直接選類別</h3><div class="chips cat-chips">' + CATS.map(function (c) {
      return '<button type="button" class="chip" data-cat="' + esc(c.id) + '">' + esc(c.label) + '</button>';
    }).join('') + '</div>');
    if (o.text) h.push('<details class="ocr-text"><summary>辨識到的文字</summary><pre>' + esc(o.text.trim() || '（無）') + '</pre></details>');
    h.push('</div>');
    show('pick', h.join(''));
    var inp = $('#q-search');
    bindSearch(inp, $('#q-sugg'));
    if (o.focus) inp.focus();
  }
  // 店名搜尋／貼網址（首頁大輸入框與後備頁共用）。網址：先查常見網域對照，再以網域關鍵字對照 data/merchants.js（api.js）
  function bindSearch(inp, ul) {
    inp.addEventListener('input', function () { renderSugg(inp, ul); });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); var f = ul.querySelector('.sugg-item'); if (f) f.click(); else renderSugg(inp, ul); }
      if (e.key === 'Escape') { ul.hidden = true; inp.setAttribute('aria-expanded', 'false'); }
    });
  }
  function closeSugg() {
    var ul = $('#home-sugg'), inp = $('#home-q');
    if (ul) { ul.hidden = true; inp.setAttribute('aria-expanded', 'false'); inp.value = ''; }
  }
  var suggTok = 0;
  function renderSugg(inp, ul) {
    var q = inp.value, tok = ++suggTok;
    function open(html) { if (tok !== suggTok) return; ul.hidden = false; inp.setAttribute('aria-expanded', 'true'); ul.innerHTML = html; }
    if (!q.trim()) { ul.hidden = true; inp.setAttribute('aria-expanded', 'false'); return; }
    if (LG.hostOf(q)) {
      API.merchantFromUrl(q).then(function (u) {
        open(u && u.merchant ? '<li role="option"><button type="button" class="sugg-item" data-m="' + esc(u.merchant.name) + '" data-src="url"><b>' + esc(u.merchant.name) + '</b><small>從網址 ' + esc(u.host) + ' 認出・' + esc(M.catLabel(u.merchant.catId)) + '</small></button></li>' :
          '<li class="sugg-none">認不出「' + esc(u ? u.host : q) + '」是哪家店，請改輸入店名或選類別。</li>');
      });
      return;
    }
    API.searchMerchants(q, 8).then(function (res) {
      open(res.length ? res.map(function (r) {
        return '<li role="option"><button type="button" class="sugg-item" ' + (r.type === 'merchant' ? 'data-m="' + esc(r.name) + '"' : 'data-cat="' + esc(r.catId) + '"') + '>' +
          '<b>' + esc(r.name) + '</b><small>' + (r.type === 'category' ? '類別' : esc(M.catLabel(r.catId))) + '</small></button></li>';
      }).join('') : '<li class="sugg-none">找不到「' + esc(q) + '」，可以改選快捷類別。</li>');
    });
  }

  /* ---------- 圖片前處理（EXIF 方向、縮放、灰階、對比） ---------- */
  var AUTO_ORIENT = !!(window.CSS && CSS.supports && CSS.supports('image-orientation', 'from-image'));
  function readOrientation(file) {
    return new Promise(function (resolve) {
      if (!/jpe?g/i.test(file.type || '') || !window.FileReader) return resolve(1);
      var fr = new FileReader();
      fr.onload = function () {
        try {
          var v = new DataView(fr.result);
          if (v.getUint16(0) !== 0xFFD8) return resolve(1);
          var off = 2;
          while (off + 4 < v.byteLength) {
            var marker = v.getUint16(off), size = v.getUint16(off + 2);
            if (marker === 0xFFE1 && v.getUint32(off + 4) === 0x45786966) {
              var t = off + 10, le = v.getUint16(t) === 0x4949;
              var ifd = t + v.getUint32(t + 4, le), n = v.getUint16(ifd, le);
              for (var i = 0; i < n; i++) {
                var e = ifd + 2 + i * 12;
                if (v.getUint16(e, le) === 0x0112) return resolve(v.getUint16(e + 8, le) || 1);
              }
              return resolve(1);
            }
            if ((marker & 0xFF00) !== 0xFF00) break;
            off += 2 + size;
          }
        } catch (err) { /* 讀不到就當正常方向 */ }
        resolve(1);
      };
      fr.onerror = function () { resolve(1); };
      fr.readAsArrayBuffer(file.slice(0, 256 * 1024));
    });
  }
  function loadImage(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () { resolve({ img: img, url: url }); };
      img.onerror = function () { reject(new Error('decode')); };
      img.src = url;
    });
  }
  // 回傳 { normal, inverted, dark }：兩種極性的灰階高對比 canvas
  // 長邊縮到 1024px（加速 QR 掃描與 OCR；原本 1600px）；太小的圖放大到 1024，最多 2 倍
  var MAX_SIDE = 1024;
  function preprocess(img, orient) {
    var w0 = img.naturalWidth, h0 = img.naturalHeight;
    var manual = !AUTO_ORIENT && orient > 1;            // 舊瀏覽器不會自動套 EXIF 方向，自己轉
    var swap = manual && orient >= 5;
    var long = Math.max(w0, h0);
    var s = long > MAX_SIDE ? MAX_SIDE / long : (long < 700 ? Math.min(2, MAX_SIDE / long) : 1);
    var dw = Math.round(w0 * s), dh = Math.round(h0 * s);
    var cw = swap ? dh : dw, ch = swap ? dw : dh;
    var cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
    var ctx = cv.getContext('2d');
    if (manual) {
      var T = { 2: [-1, 0, 0, 1, cw, 0], 3: [-1, 0, 0, -1, cw, ch], 4: [1, 0, 0, -1, 0, ch], 5: [0, 1, 1, 0, 0, 0],
        6: [0, 1, -1, 0, cw, 0], 7: [0, -1, -1, 0, cw, ch], 8: [0, -1, 1, 0, 0, ch] }[orient];
      if (T) ctx.setTransform(T[0], T[1], T[2], T[3], T[4], T[5]);
    }
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, dw, dh);
    ctx.drawImage(img, 0, 0, dw, dh);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    var id = ctx.getImageData(0, 0, cw, ch), d = id.data, n = cw * ch;
    var g = new Uint8ClampedArray(n), hist = new Array(256).fill(0), i;
    for (i = 0; i < n; i++) { var y = (d[i * 4] * 299 + d[i * 4 + 1] * 587 + d[i * 4 + 2] * 114) / 1000 | 0; g[i] = y; hist[y]++; }
    var lo = 0, hi = 255, acc = 0;
    for (i = 0; i < 256; i++) { acc += hist[i]; if (acc > n * 0.02) { lo = i; break; } }
    acc = 0;
    for (i = 255; i >= 0; i--) { acc += hist[i]; if (acc > n * 0.02) { hi = i; break; } }
    var span = hi - lo > 24 ? hi - lo : 255, base = hi - lo > 24 ? lo : 0, sum = 0;
    for (i = 0; i < n; i++) { var v2 = Math.max(0, Math.min(255, (g[i] - base) * 255 / span)); g[i] = v2; sum += v2; }
    function out(inv) {
      var c2 = document.createElement('canvas'); c2.width = cw; c2.height = ch;
      var x2 = c2.getContext('2d'), o = x2.createImageData(cw, ch), od = o.data;
      for (var k = 0; k < n; k++) { var vv = inv ? 255 - g[k] : g[k]; od[k * 4] = od[k * 4 + 1] = od[k * 4 + 2] = vv; od[k * 4 + 3] = 255; }
      x2.putImageData(o, 0, 0);
      return c2;
    }
    var dark = sum / n < 110;
    return { normal: out(false), inverted: out(true), dark: dark, band: textBand(g, cw, ch, dark) };
  }
  // 最大文字區塊（招牌／店名列）：統計每一列「緊鄰亮底的明暗邊緣」數量（文字＝亮底上的深色筆畫），
  // 取最密集的水平帶。雜亂背景（灰牆、人群）的邊緣兩側都不夠亮，不會被選中。回傳 {y,h} 或 null。
  function textBand(g, w, h, dark) {
    var rows = new Float32Array(h), x, y, a, b;
    for (y = 0; y < h; y++) {
      var c = 0, o = y * w;
      for (x = 0; x < w - 2; x += 2) {
        a = g[o + x]; b = g[o + x + 2];
        if (dark) { a = 255 - a; b = 255 - b; }
        if (Math.abs(a - b) > 60 && (a > 200 || b > 200)) c++;
      }
      rows[y] = c;
    }
    var win = Math.max(3, Math.round(h / 40)), sm = new Float32Array(h), acc = 0;
    for (y = 0; y < h; y++) { acc += rows[y]; if (y >= win) acc -= rows[y - win]; sm[y] = acc / Math.min(y + 1, win); }
    var peak = 0, py = 0;
    for (y = 0; y < h; y++) if (sm[y] > peak) { peak = sm[y]; py = y; }
    if (peak < w / 200) return null;                       // 幾乎沒有文字邊緣
    var lim = peak * 0.25, y0 = py, y1 = py;
    while (y0 > 0 && sm[y0 - 1] > lim) y0--;
    while (y1 < h - 1 && sm[y1 + 1] > lim) y1++;
    y0 -= win; var pad = (y1 - y0) * 0.35;                  // 平滑視窗造成的位移＋上下留白
    y0 = Math.max(0, Math.round(y0 - pad)); y1 = Math.min(h, Math.round(y1 + pad));
    if (y1 - y0 < h * 0.06 || y1 - y0 > h * 0.7) return null;
    return { y: y0, h: y1 - y0 };
  }
  // 裁切：OCR 先只看「店名區塊」＝影像上方約 1/3（招牌、收據抬頭通常在上方）；辨識不出再放寬到整張
  var TOP_CROP = 0.34;
  function crop(cv, x, y, w, h) {
    var c2 = document.createElement('canvas');
    c2.width = Math.max(1, Math.round(w)); c2.height = Math.max(1, Math.round(h));
    c2.getContext('2d').drawImage(cv, Math.round(x), Math.round(y), c2.width, c2.height, 0, 0, c2.width, c2.height);
    return c2;
  }
  function cropTop(cv) { return crop(cv, 0, 0, cv.width, cv.height * TOP_CROP); }

  /* ---------- 電子發票 QR code（優先於 OCR） ----------
     1) 瀏覽器內建 BarcodeDetector（支援 qr_code 時）
     2) 退回 jsQR（同網域 vendor/ 載入；載入失敗就略過 QR、直接 OCR）
     解析規則見 logic.js parseInvoiceQR：前 77 碼含賣方統編（第 46–53 碼）與總額（16 進位 8 碼）。 */
  var JSQR_SRC = OCR_CFG.jsqrSrc || 'vendor/jsQR.js';
  var jsqrP = null;
  function loadJsQR() {
    if (window.jsQR) return Promise.resolve(window.jsQR);
    if (!jsqrP) jsqrP = loadScript(JSQR_SRC, 8000, 'jsQR').then(function () { return window.jsQR; }, function (e) { jsqrP = null; throw e; });
    return jsqrP;
  }
  function jsqrScan(cv) {
    return loadJsQR().then(function (jsQR) {
      var out = [];
      // 電子發票左側 QR 在左半邊：先掃左半（避免只讀到右側「**」QR），再掃整張
      [crop(cv, 0, 0, cv.width * 0.55, cv.height), cv].forEach(function (c) {
        try {
          var d = c.getContext('2d').getImageData(0, 0, c.width, c.height);
          var r = jsQR(d.data, c.width, c.height, { inversionAttempts: 'dontInvert' });
          // 品名若為 Big5 等非 UTF-8 編碼，r.data 可能是空字串；前 77 碼是 ASCII，改從位元組直接取
          var s = r ? (r.data || asciiPrefix(r.binaryData)) : '';
          if (s && out.indexOf(s) === -1) out.push(s);
        } catch (e) { /* ignore */ }
      });
      return out;
    });
  }
  function asciiPrefix(bytes) {
    var s = '';
    for (var i = 0; bytes && i < bytes.length && i < 120; i++) { if (bytes[i] < 32 || bytes[i] > 126) break; s += String.fromCharCode(bytes[i]); }
    return s;
  }
  function detectQR(cv) {
    if ('BarcodeDetector' in window) {
      return Promise.resolve(window.BarcodeDetector.getSupportedFormats ? window.BarcodeDetector.getSupportedFormats() : ['qr_code']).then(function (f) {
        if (f.indexOf('qr_code') === -1) throw new Error('no-qr');
        return new window.BarcodeDetector({ formats: ['qr_code'] }).detect(cv);
      }).then(function (codes) {
        var t = codes.map(function (c) { return c.rawValue; });
        return t.some(function (x) { return LG.parseInvoiceQR(x); }) ? t : jsqrScan(cv).then(function (u) { return t.concat(u); });
      }).catch(function () { return jsqrScan(cv); });
    }
    return jsqrScan(cv);
  }
  function scanInvoice(cv) {
    return withTimeout(detectQR(cv), 4000).then(function (texts) { return LG.pickInvoice(texts); }).catch(function () { return null; });
  }

  /* ---------- 腳本載入（jsQR 用）；辨識引擎由 ocr.js（window.KeynesOCR）負責 ---------- */
  function loadScript(src, ms, globalName) {
    return new Promise(function (resolve, reject) {
      if (window[globalName]) return resolve();
      var s = document.createElement('script'), done = false;
      var timer = setTimeout(function () { if (!done) { done = true; reject(new Error('timeout')); } }, ms);
      s.src = src; s.async = true;
      s.onload = function () { if (done) return; done = true; clearTimeout(timer); window[globalName] ? resolve() : reject(new Error('no-global')); };
      s.onerror = function () { if (done) return; done = true; clearTimeout(timer); reject(new Error('load')); };
      document.head.appendChild(s);
    });
  }
  function withTimeout(p, ms, kind) {
    return new Promise(function (resolve, reject) {
      var t = setTimeout(function () { var e = new Error(kind || 'timeout'); e.kind = kind || 'timeout'; reject(e); }, ms);
      p.then(function (v) { clearTimeout(t); resolve(v); }, function (e) { clearTimeout(t); reject(e); });
    });
  }
  // 背景預先載入辨識引擎：開頁閒置時（省流量／2G 不自動預載）、或使用者一按「拍照掃描」就開始（force）
  var UNSUP_MSG = '此預覽環境不支援拍照辨識，請直接輸入店名';
  function preloadOcr(force) {
    if (!OCR) return;
    OCR.probe().then(function (reason) { if (reason) showOcrWarn(); });
    var c = navigator.connection;
    if (OCR.isReady() || OCR.isLoading() || (force !== true && c && (c.saveData || /2g/.test(c.effectiveType || '')))) return;
    OCR.load().catch(function () { /* 背景預載失敗不打擾，拍照時再試 */ });
  }
  // 環境不支援（Artifact／沙盒預覽、CSP 擋 WebAssembly、離線且沒快取）：首頁拍照按鈕下方直接提示
  function showOcrWarn() {
    var w = $('#ocr-warn'); if (!w || !w.hidden) return;
    w.textContent = UNSUP_MSG + '（貼網址、選類別也可以）。';
    w.hidden = false;
  }

  function renderOcr(thumb) {
    show('ocr', stageBar('取消') + '<div class="ocr-view"><div class="ocr-img"><img src="' + thumb + '" alt="你上傳的照片"><span class="scan" aria-hidden="true"></span></div>' +
      '<p class="ocr-status" id="ocr-status">準備圖片…</p><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-labelledby="ocr-status"><span id="ocr-bar"></span></div>' +
      '<p class="muted small" id="ocr-eta"></p><p class="muted small">圖片只在本機辨識，不會上傳。</p></div>');
  }
  function setProgress(text, pct) {
    var s = $('#ocr-status'), b = $('#ocr-bar'), e = $('#ocr-eta');
    if (s && text) s.textContent = text;
    if (e) {
      var sec = Math.round((Date.now() - ocrStart) / 1000);
      e.textContent = OCR && OCR.isReady() ? '辨識通常 3–10 秒' + (sec > 2 ? '，已 ' + sec + ' 秒' : '') :
        (OCR && OCR.wasCached() ? '讀取辨識元件中' : '首次使用需下載辨識元件約 5.5MB：4G／Wi-Fi 約 5–20 秒，之後幾乎即時') + (sec > 2 ? '（已 ' + sec + ' 秒）' : '');
    }
    if (b && pct != null) { b.style.width = Math.round(pct) + '%'; b.parentNode.setAttribute('aria-valuenow', Math.round(pct)); }
  }

  function handleFile(file) {
    if (!file) return;
    var job = ++quick.job;
    if (quick.thumb) { try { URL.revokeObjectURL(quick.thumb); } catch (e) { /* ignore */ } }
    var alive = function () { return job === quick.job; };
    var pass = 0, passes = 1, partial = [];
    var prep = null, qrInv = null, qrMiss = false;
    var probeP = OCR ? OCR.probe() : Promise.resolve('no-ocr');   // 與 QR 掃描同時檢查環境（< 1 秒）
    if (OCR && !OCR.isReady()) preloadOcr(true);                   // 不等 QR：引擎同時在背景載入
    quick.flash = '';
    if (quick.amountFrom === 'qr') { quick.amount = null; quick.amountFrom = null; }   // 上一張發票帶入的金額不沿用
    // OCR：先辨識上方店名區（主要極性）→ 整張（主要極性）→ 整張（反相）；任一次高信心即停止
    function runOcr() {
      return probeP.then(function (reason) {
        if (reason) { var e0 = new Error('unsupported ' + reason); e0.kind = 'unsupported'; throw e0; }
        return runOcr2();
      });
    }
    function runOcr2() {
      var off = OCR.onProgress(function (p) {
        if (!alive() || OCR.isReady()) return;
        if (p.text) setProgress(p.text, 3 + 37 * (p.pct || 0) / 100);
      });
      setProgress(OCR.isReady() ? '辨識店名中…' : '載入辨識引擎…', OCR.isReady() ? 40 : 3);
      // 使用者最多等引擎 ENGINE_WAIT_MS；逾時後引擎仍在背景繼續載入，下次拍照可直接用
      // 15 秒從使用者選好照片起算（引擎多半在按下「拍照掃描」時就開始載入了）
      return withTimeout(OCR.load(), Math.max(500, ENGINE_WAIT_MS - (Date.now() - ocrStart)), 'engine-timeout').then(function (r) { off(); return r; }, function (e) { off(); throw e; }).then(function () {
        if (!alive()) return null;
        var main = prep.dark ? prep.inverted : prep.normal, alt = prep.dark ? prep.normal : prep.inverted;
        // 回合：最大文字區塊（若不在上方）→ 上方店名區 → 整張 → 整張反相；任一回合高信心就停
        var order = [], labels = [], bd = prep.band;
        if (bd && bd.y + bd.h / 2 > main.height * TOP_CROP) { order.push(crop(main, 0, bd.y, main.width, bd.h)); labels.push('（文字區塊）'); }
        order.push(cropTop(main)); labels.push('（店名區）');
        order.push(main, alt); labels.push('（整張）', '（整張反相）');
        var texts = partial;
        function run(i) {
          pass = i + 1; passes = Math.max(passes, i + 1);
          return OCR.recognize(order[i], function (pr) {
            if (!alive()) return;
            setProgress('辨識文字中' + labels[i] + ' ' + Math.round(pr * 100) + '%', 40 + 60 * ((pass - 1 + pr) / passes));
          }).then(function (res) {
            texts.push(res.data.text || '');
            return API.matchText(texts[i]).then(function (one) {
              return one.confident || i === 0 ? one : API.matchText(texts.join('\n'));
            });
          }).then(function (mt) {
            if (!alive()) return null;
            if (mt.confident || i === order.length - 1) return { text: texts.join('\n'), match: mt, pass: pass };
            passes = i + 2;
            return run(i + 1);
          });
        }
        // 辨識（所有回合合計）最多 RECOG_MS；逾時就中止 worker 並在背景重建
        return withTimeout(run(0), RECOG_MS, 'recog-timeout').catch(function (e) {
          if (e && e.kind === 'recog-timeout') OCR.reset(true);
          throw e;
        });
      });
    }
    Promise.all([loadImage(file), readOrientation(file)]).then(function (r) {
      if (!alive()) return;
      quick.thumb = r[0].url;
      renderOcr(r[0].url);
      prep = preprocess(r[0].img, r[1]);
      ocrStart = Date.now();
      var tick = setInterval(function () { if (!alive() || !$('#ocr-status')) return clearInterval(tick); setProgress(null, null); }, 1000);
      // 1) 電子發票 QR code 優先
      setProgress('尋找電子發票 QR code…', 2);
      return scanInvoice(prep.normal).then(function (inv) {
        if (!alive()) return null;
        if (!inv) return runOcr();
        qrInv = inv;
        if (inv.amount) { quick.amount = inv.amount; quick.amountFrom = 'qr'; }   // 總額（16 進位）自動帶入
        return API.merchantByTax(inv.sellerTax).then(function (m) {
          if (m) return { qr: inv, merchant: m };
          qrMiss = true;                                   // 統編不在店家資料 → 退回 OCR
          setProgress('發票賣方統編 ' + inv.sellerTax + ' 不在店家資料中，改辨識店名…', 3);
          return runOcr();
        });
      });
    }).then(function (res) {
      if (!res || !alive()) return;
      if (res.merchant) { quick.lastOcr = null; answerMerchant(res.merchant, 'qr'); return; }
      quick.lastOcr = res;
      if (qrMiss) quick.flash = '電子發票賣方統編 ' + qrInv.sellerTax + ' 不在店家資料中，已改用照片文字辨識店名，請確認是否正確。';
      if (res.match.confident) answerMerchant(res.match.top.merchant, 'ocr');
      else {
        var has = res.text.replace(/\s/g, '').length > 1;
        var qrMsg = qrMiss ? '已讀到電子發票（賣方統編 ' + qrInv.sellerTax + (qrInv.amount ? '、金額 NT$ ' + fmt(qrInv.amount) : '') + '），但這個統編不在店家資料中。' : '';
        renderPick({
          title: has ? '不太確定是哪一家' : '照片裡沒有認出文字',
          msg: qrMsg + (has ? '從照片找到幾個可能的店家，點一下就好；或直接輸入店名。' : '試著對準店名、拉近一點再拍，或直接輸入店名。'),
          thumb: quick.thumb, cands: res.match.list.slice(0, 5), text: res.text
        });
      }
    }).catch(function (e) {
      if (!alive()) return;
      if (e && e.message === 'decode') {
        renderPick({ title: '讀不到這張圖片', msg: '這個圖片格式無法在瀏覽器開啟（例如部分 HEIC）。請改用 JPG／PNG，或直接輸入店名。' });
        return;
      }
      var k = e && e.kind;
      if (k === 'unsupported') {
        showOcrWarn();
        renderPick({ title: '此預覽環境不支援拍照辨識', msg: UNSUP_MSG + '，一樣能給你答案。', thumb: quick.thumb, cands: M.popular.slice(0, 6), candTitle: '常見店家', searchFirst: true, focus: true });
        return;
      }
      var why = k === 'engine-timeout' ? '辨識元件 ' + Math.round(ENGINE_WAIT_MS / 1000) + ' 秒內沒載入完成（會在背景繼續下載，稍後再拍一次通常就好）。' :
        k === 'recog-timeout' ? '這張照片辨識超過 ' + Math.round(RECOG_MS / 1000) + ' 秒，先停下來。' :
        (k === 'load' || k === 'init' || k === 'timeout') ? '文字辨識元件載入失敗（可能離線或網路不穩）。' : '辨識時發生問題。';
      // 逾時也給「最像的候選」：已辨識到的部分文字先比對；沒有就列常見店家
      var txt = partial.join('\n');
      (txt.replace(/\s/g, '').length > 1 ? API.matchText(txt) : Promise.resolve(null)).then(function (mt) {
        if (!alive()) return;
        var list = mt && mt.list.length ? mt.list.slice(0, 5) : M.popular.slice(0, 6);
        renderPick({ title: '找不到？直接輸入店名', msg: why + '先從下面挑，或直接輸入店名，一樣能給你答案。', thumb: quick.thumb,
          cands: list, candTitle: mt && mt.list.length ? '照片裡最像的店家' : '常見店家', text: txt, searchFirst: true, focus: true });
      });
    });
  }

  /* ---------- 我的卡 sheet ---------- */
  var lastFocus = null, sheetPicker = null;
  function openSheet(onboarding) {
    var sh = $('#sheet-cards');
    lastFocus = document.activeElement;
    $('#sheet-kicker').textContent = onboarding ? '第一次使用・只要設定一次' : '我的卡';
    $('#sheet-title').textContent = onboarding ? '先選你手上的信用卡' : '選擇你手上有的信用卡';
    $('#sheet-skip').hidden = !onboarding;
    if (sheetPicker) sheetPicker.reset();
    updateOwnedCount();
    sh.hidden = false;
    document.body.classList.add('sheet-open');
    $('#sheet-cards .sheet-panel').focus();
  }
  function closeSheet() {
    $('#sheet-cards').hidden = true;
    document.body.classList.remove('sheet-open');
    window.KeynesStore.set(LS_ONBOARD, true);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- 事件 ---------- */
  function initQuick() {
    renderChips(); renderMyCards();
    ['file-cam', 'file-album'].forEach(function (id) {
      var inp = document.getElementById(id);
      inp.addEventListener('change', function () { var f = inp.files && inp.files[0]; inp.value = ''; handleFile(f); });
    });
    // label 當按鈕：鍵盤也能操作
    document.addEventListener('keydown', function (e) {
      var l = e.target.closest && e.target.closest('label[for^="file-"]');
      if (l && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); document.getElementById(l.getAttribute('for')).click(); }
      if (e.key === 'Escape' && !$('#sheet-cards').hidden) closeSheet();
    });
    document.querySelectorAll('label[for^="file-"]').forEach(function (l) { l.tabIndex = 0; });
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-open-cards],[data-close-sheet],[data-m],[data-cat],[data-act]');
      if (!t) return;
      if (t.hasAttribute('data-open-cards')) { openSheet(false); return; }
      if (t.hasAttribute('data-close-sheet')) { closeSheet(); return; }
      if (t.closest('#cat-groups')) return;                    // 進階模式的類別按鈕由原本邏輯處理
      if (t.hasAttribute('data-m')) {
        var m = M.byName(t.getAttribute('data-m'));
        if (m) { closeSugg(); answerMerchant(m, t.getAttribute('data-src') === 'url' ? 'url' : t.closest('#q-chips') ? 'chip' : 'pick'); }
        return;
      }
      if (t.hasAttribute('data-cat')) { closeSugg(); answerCat(t.getAttribute('data-cat')); return; }
      var act = t.getAttribute('data-act');
      if (act === 'home') { quick.job++; show('home'); }
      else if (act === 'parking') { if (window.KeynesPerks) window.KeynesPerks.open('park', 'city'); }
      else if (act === 'change') {
        var last = quick.lastOcr && quick.target && quick.target.source === 'ocr' ? quick.lastOcr : null;
        renderPick({ title: '換一家', cands: last ? last.match.list.slice(0, 5) : [], text: last ? last.text : '', focus: !last });
      } else if (act === 'full') {
        state.cat = quick.target.catId; state.amount = quick.amount || null;
        $('#amount-input').value = state.amount || '';
        save(); renderCats(); renderResults();
        document.querySelectorAll('.reveal').forEach(function (x) { x.classList.add('in'); });
        $('#step-result').scrollIntoView();
      }
    });
    bindSearch($('#home-q'), $('#home-sugg'));
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.ask-ac')) { var ul = $('#home-sugg'); if (ul && !ul.hidden) { ul.hidden = true; $('#home-q').setAttribute('aria-expanded', 'false'); } }
    });
    // 背景預載辨識元件：頁面閒置時、或手指／滑鼠靠近拍照按鈕時
    document.querySelectorAll('label[for^="file-"]').forEach(function (l) {
      ['pointerenter', 'touchstart', 'focus'].forEach(function (ev) { l.addEventListener(ev, preloadOcr, { passive: true }); });
      l.addEventListener('click', function () { preloadOcr(true); });   // 一按就開始載入，不等選完照片
    });
    (window.requestIdleCallback || function (f) { setTimeout(f, 1500); })(preloadOcr, { timeout: 3000 });
    $('#sheet-done').addEventListener('click', closeSheet);
    $('#sheet-skip').addEventListener('click', closeSheet);

    window.KeynesQuick = {
      onOwnedChange: function () { renderMyCards(); if (quick.view === 'answer') renderAnswer(); },
      handleFile: handleFile, matcher: M, answerMerchant: answerMerchant,
      lastOcr: function () { return quick.lastOcr; }, view: function () { return quick.view; },
      _test: { detectQR: detectQR, jsqrScan: jsqrScan, preprocess: preprocess }   // scripts/photo-test-v2.js 用
    };
    // 分享／測試：?shop=全家&amt=300 直接顯示答案
    try {
      var qs = new URLSearchParams(location.search), shop = qs.get('shop');
      if (+qs.get('amt') > 0) quick.amount = +qs.get('amt');
      if (shop) {
        var hit = M.byName(shop) || (M.search(shop, 1)[0] || {}).merchant;
        if (hit) answerMerchant(hit, 'pick'); else renderPick({ title: '你在哪裡消費？' });
      }
    } catch (e) { /* 舊瀏覽器忽略 */ }
  }

  hero();
  makePicker($('#adv-picker'));
  sheetPicker = makePicker($('#sheet-picker'));
  initCatalog();
  updateOwnedCount();
  renderCats();
  renderResults();
  bind();
  initQuick();
})();
