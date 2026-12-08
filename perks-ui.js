/* 非現金卡片權益：我的卡權益總覽、哪裡可以停車、全部卡片優惠整理，以及結果頁「你的卡在這裡的權益」
   資料：window.PERK_DATA（方案層級）、window.CARD_DATA（每張卡的 perks）；持卡清單與主程式共用 localStorage
   權益不換算成金額、不和回饋 % 一起排名，只列條件與官方連結。 */
(function () {
  'use strict';
  var P = window.PERK_DATA, D = window.CARD_DATA;
  var root = document.getElementById('perks-body');
  if (!P || !D || !root) return;

  var LS_OWNED = 'keynes.owned.v1';
  var CARD = {}, CAT = {};
  D.cards.forEach(function (c) { CARD[c.id] = c; });
  D.categories.forEach(function (c) { CAT[c.id] = c; });
  var TODAY = new Date().toISOString().slice(0, 10);

  var TYPES = ['hsr', 'hotel', 'airport', 'parking', 'travel_insurance', 'dining', 'other'];
  var TYPE_LABEL = { hsr: '高鐵', hotel: '飯店住宿', airport: '機場', parking: '停車', travel_insurance: '旅遊保險', dining: '餐飲', other: '其他禮遇' };
  var TYPE_ICON = { hsr: '🚄', hotel: '🏨', airport: '✈️', parking: '🅿️', travel_insurance: '🛡️', dining: '🍽️', other: '🎁' };
  var SUB_LABEL = { city: '市區停車', mall: '百貨商場停車', parking: '機場停車', lounge: '機場貴賓室', transfer: '機場接送', birthday: '生日禮', roadside: '道路救援', wifi: '出國上網', flight: '航班禮遇' };
  var PARK = { city: ['parking', 'city', '市區停車'], airport: ['airport', 'parking', '機場停車'], mall: ['parking', 'mall', '百貨商場'] };
  var ui = { tab: 'overview', ptype: 'city', q: '', bank: '', cq: '', otype: '' };

  function owned() { var o = window.KeynesStore.get(LS_OWNED, []); return (Array.isArray(o) ? o : []).filter(function (i) { return CARD[i]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }
  function live(o) { return (!o.end || o.end >= TODAY); }
  function period(o) { return o.start || o.end ? (o.start || '').replace(/-/g, '/') + '～' + (o.end || '').replace(/-/g, '/') : ''; }
  function rate(r) { return (Math.round(r * 100) / 100) + '%'; }
  function host(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return '官網'; } }
  function src(u, txt) { return u ? '<a class="pk-src" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(txt || '官方來源：' + host(u)) + '</a>' : ''; }
  function subLabel(p) { return SUB_LABEL[p.sub] || TYPE_LABEL[p.type]; }

  // 需預約／需登錄：只依官方條件文字判斷
  function textOf(p) { return [p.title, p.detail].concat(p.conditions || [], p.notes || []).join(' '); }
  function flags(p) {
    var s = textOf(p), f = [];
    if (/預約|預訂|來電|致電|專線/.test(s)) f.push('需預約');
    if (/登錄/.test(s)) f.push('需登錄');
    return f;
  }
  function flagTags(p) {
    return flags(p).map(function (f) { return '<span class="tag warn">' + f + '</span>'; }).join('') +
      (p.complexity === 'complex' ? '<span class="tag">條件較多</span>' : '');
  }

  /* ---------- 一則卡片權益（card.perks 的一項） ---------- */
  function perkHTML(p, card, opt) {
    opt = opt || {};
    var per = period(p), url = (p.sourceUrls || [])[0];
    var h = '<li class="pv' + (p.complexity === 'complex' ? ' pv-complex' : '') + '">' +
      '<div class="pv-h">' + (opt.showCard && card ? '<span class="pv-card">' + esc(card.name) + '</span>' : '') +
      '<b>' + esc(p.title) + '</b><span class="pv-tags">' + flagTags(p) + '</span></div>' +
      '<p class="pv-d">' + esc(p.detail) + '</p>';
    if (p.complexity === 'complex') {
      h += '<p class="pv-more">' + src(url, '詳細條件看官網') + '</p>';
    } else {
      var c = (p.conditions || []).filter(Boolean);
      if (c.length) h += '<ul class="pv-cond">' + c.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      var meta = [p.quota ? '名額／次數：' + p.quota : '', p.lots && p.lots.length ? '地點：' + p.lots.slice(0, 4).join('、') + (p.lots.length > 4 ? ' 等 ' + p.lots.length + ' 處' : '') : '', per ? '期間：' + per : ''].filter(Boolean);
      if (meta.length) h += '<p class="pv-meta">' + esc(meta.join('｜')) + '</p>';
      h += '<p class="pv-more">' + src(url) + '</p>';
    }
    if (p.tier) h += '<p class="pv-tier">適用卡別：' + esc(p.tier) + '</p>';
    return h + '</li>';
  }
  function livePerks(c) { return (c.perks || []).filter(live); }

  /* ---------- 結果頁：你的卡在這裡的權益 ---------- */
  function norm(s) { return String(s || '').toLowerCase().replace(/[\s（）()・·\-]/g, ''); }
  function names(t) { var m = t.merchant || {}; return [t.name, m.name].concat(m.aliases || []).filter(function (x) { return x && norm(x).length >= 2; }).map(norm); }
  function lotHit(p, ns) { return (p.lots || []).some(function (l) { var n = norm(l).replace(/^.*：/, ''); return ns.some(function (a) { return n.indexOf(a) !== -1 || a.indexOf(n) !== -1; }); }); }
  function wantFor(t) {
    var c = t.catId, nm = (t.name || '') + ' ' + ((t.merchant || {}).name || '');
    if (c === 'rail') return /高鐵|THSR/i.test(nm) ? [{ type: 'hsr' }] : [];
    if (c === 'agoda' || c === 'booking') return [{ type: 'hotel' }];
    if (c === 'travel' || c === 'eztravel') return [{ type: 'hotel' }, { type: 'airport' }, { type: 'travel_insurance' }];
    if (c === 'airline') return [{ type: 'airport' }, { type: 'travel_insurance' }];
    if (c === 'overseas' || c === 'japan' || c === 'korea') return [{ type: 'airport' }, { type: 'travel_insurance' }];
    if (c === 'parking') return [{ type: 'parking', sub: 'city' }];
    if (c === 'department' || c === 'skm' || c === 'sogo') return [{ type: 'parking', sub: 'mall', lot: true }];
    if (c === 'dining' || c === 'cafe') return [{ type: 'dining' }];
    return [];
  }
  function forTarget(t) {
    var want = wantFor(t);
    if (!want.length) return '';
    var own = owned(), ns = names(t), brandLot = /嘟嘟房|聯通|車麻吉|autopass|永固|vivi|詮營/i.test(t.name || '');
    function ok(p, w) {
      if (p.type !== w.type || (w.sub && p.sub !== w.sub)) return false;
      if (w.lot) return lotHit(p, ns);
      if (w.sub === 'city' && brandLot) return lotHit(p, ns);
      return true;
    }
    var rows = [], seen = {};
    want.forEach(function (w) {
      own.forEach(function (id) {
        livePerks(CARD[id]).forEach(function (p) {
          var k = id + '|' + p.id;
          if (!seen[k] && ok(p, w)) { seen[k] = 1; rows.push({ p: p, c: CARD[id] }); }
        });
      });
    });
    var others = D.cards.filter(function (c) { return own.indexOf(c.id) === -1 && livePerks(c).some(function (p) { return want.some(function (w) { return ok(p, w); }); }); }).length;
    var label = want.map(function (w) { return w.sub ? SUB_LABEL[w.sub] : TYPE_LABEL[w.type]; }).join('、');
    var h = '<section class="perk-here" aria-label="你的卡在這裡的權益"><h3 class="ans-sub">你的卡在這裡的權益<small>' + esc(label) + '</small></h3>' +
      '<p class="muted small">非現金權益不換算成金額、不列入上面的回饋排名；以下只列官方條件與連結。</p>';
    if (!own.length) h += '<p class="pk-sum">設定你的卡後，這裡會列出它們在這裡可用的' + esc(label) + '權益。</p>';
    else if (!rows.length) h += '<p class="pk-sum">你設定的卡在官方資料中沒有查到這裡可用的' + esc(label) + '權益。</p>';
    else {
      var by = {}, order = [];
      rows.forEach(function (r) { var k = subLabel(r.p); if (!by[k]) { by[k] = []; order.push(k); } by[k].push(r); });
      order.forEach(function (k) {
        h += '<h4 class="pv-group">' + TYPE_ICON[by[k][0].p.type] + ' ' + esc(k) + '</h4><ul class="pv-list">' +
          by[k].map(function (r) { return perkHTML(r.p, r.c, { showCard: true }); }).join('') + '</ul>';
      });
    }
    if (want.some(function (w) { return w.type === 'hsr'; })) h += '<p class="muted small">台灣高鐵自 2027/1/1 起不再提供信用卡商務車廂升等專案。</p>';
    if (others) h += '<p class="muted small">收錄卡中另有 ' + others + ' 張卡有這類權益，可到下方「全部卡片優惠整理」查看。</p>';
    return h + '</section>';
  }

  /* ---------- 我的卡權益總覽 ---------- */
  function renderOverview() {
    var own = owned();
    if (!own.length) {
      var cnt = {};
      D.cards.forEach(function (c) { var s = {}; livePerks(c).forEach(function (p) { s[p.type] = 1; }); Object.keys(s).forEach(function (k) { cnt[k] = (cnt[k] || 0) + 1; }); });
      return '<p class="notice">還沒設定你的卡。<button type="button" class="linkish" data-open-cards>設定我的卡</button>，這裡會把你手上每張卡的高鐵、飯店、機場、停車、保險等權益依類型整理，並標出需要預約或登錄的項目。</p>' +
        '<p class="pk-sum">目前收錄的權益（依官方資料，以卡數計）：' + TYPES.filter(function (k) { return cnt[k]; }).map(function (k) { return TYPE_ICON[k] + ' ' + TYPE_LABEL[k] + ' ' + cnt[k] + ' 張'; }).join('、') + '</p>';
    }
    var all = [];
    own.forEach(function (id) { livePerks(CARD[id]).forEach(function (p) { all.push({ p: p, c: CARD[id] }); }); });
    if (!all.length) return '<p class="pk-sum">你設定的 ' + own.length + ' 張卡，在官方資料中沒有查到非現金權益。</p>';
    var nRes = all.filter(function (r) { return flags(r.p).indexOf('需預約') !== -1; }).length;
    var nReg = all.filter(function (r) { return flags(r.p).indexOf('需登錄') !== -1; }).length;
    var by = {};
    all.forEach(function (r) { (by[r.p.type] = by[r.p.type] || []).push(r); });
    var types = TYPES.filter(function (k) { return by[k]; });
    if (ui.otype && !by[ui.otype]) ui.otype = '';
    var h = '<p class="pk-sum">你設定的 ' + own.length + ' 張卡共有 <b>' + all.length + '</b> 項權益' +
      (nRes ? '，其中 <span class="tag warn">需預約</span> ' + nRes + ' 項' : '') + (nReg ? '、<span class="tag warn">需登錄</span> ' + nReg + ' 項' : '') + '。權益不換算金額，請以官方條件為準。</p>';
    h += '<div class="seg ov-seg" role="tablist" aria-label="權益類型"><button type="button" role="tab" data-otype="" aria-selected="' + (!ui.otype) + '">全部</button>' +
      types.map(function (k) { return '<button type="button" role="tab" data-otype="' + k + '" aria-selected="' + (ui.otype === k) + '">' + TYPE_ICON[k] + ' ' + TYPE_LABEL[k] + ' ' + by[k].length + '</button>'; }).join('') + '</div>';
    types.filter(function (k) { return !ui.otype || ui.otype === k; }).forEach(function (k) {
      var list = by[k].slice().sort(function (a, b) { return flags(b.p).length - flags(a.p).length; });
      h += '<details class="pk-group" open><summary><span class="pk-gname">' + TYPE_ICON[k] + ' ' + TYPE_LABEL[k] + '</span><span class="pk-gmeta">' + list.length + ' 項</span></summary>' +
        '<ul class="pv-list">' + list.map(function (r) { return perkHTML(r.p, r.c, { showCard: true }); }).join('') + '</ul></details>';
    });
    if (by.hsr) h += '<p class="pk-foot">台灣高鐵自 2027/1/1 起不再提供信用卡商務車廂升等專案，各銀行高鐵升等權益多於 2026/12/31 結束。</p>';
    return h;
  }

  /* ---------- 哪裡可以停車 ---------- */
  function brand(n) {
    if (/嘟嘟房/.test(n)) return '中興嘟嘟房';
    if (/聯通/.test(n)) return '台灣聯通';
    if (/車麻吉|Autopass/i.test(n)) return '車麻吉（Autopass）';
    if (/永固/.test(n)) return '24TPS 永固便利';
    if (/詮營/.test(n)) return '詮營停車場';
    if (/vivi/i.test(n)) return 'ViVi PARK';
    return n;
  }
  function mine(t, own) { return (t.ids || []).filter(function (i) { return own.indexOf(i) !== -1; }); }
  function tierAt(t, b) { return !b || !t.at || t.at.some(function (a) { return brand(a) === b; }); }
  function tiersFor(p, b) { return (p.cards || []).filter(function (t) { return tierAt(t, b); }); }
  function isPark(p, k) { var d = PARK[k]; return p.type === d[0] && p.sub === d[1]; }

  function tierRow(t, own) {
    var m = mine(t, own), cond = (t.conditions || []).join('；');
    return '<li class="pk-tier' + (m.length ? ' is-mine' : '') + '">' +
      (m.length ? '<span class="pk-mine">你的卡：' + esc(m.map(function (i) { return CARD[i].name; }).join('、')) + '</span>' : '') +
      '<p class="pk-cards">' + esc(t.label) + '</p><p class="pk-benefit">' + esc(t.detail) + '</p>' +
      (cond ? '<p class="pk-need">條件：' + esc(cond) + '</p>' : '') + '</li>';
  }
  function progBlock(p, own, opt) {
    opt = opt || {};
    var tiers = tiersFor(p, opt.brand).sort(function (a, b) { return mine(b, own).length - mine(a, own).length; });
    var per = period(p);
    var mt = tiers.filter(function (t) { return mine(t, own).length; }), rest = tiers.filter(function (t) { return !mine(t, own).length; });
    var tierHtml = !mt.length || !rest.length ? '<ul class="pk-tiers">' + tiers.map(function (t) { return tierRow(t, own); }).join('') + '</ul>' :
      '<ul class="pk-tiers">' + mt.map(function (t) { return tierRow(t, own); }).join('') + '</ul>' +
      '<details class="pk-more"><summary>其他 ' + rest.length + ' 個卡別</summary><ul class="pk-tiers">' + rest.map(function (t) { return tierRow(t, own); }).join('') + '</ul></details>';
    var cond = (p.conditions || []).join('；');
    return '<article class="pk-prog">' +
      '<header><span class="pk-bank">' + esc(p.bank) + '</span><h4>' + esc(p.title) + '</h4>' + (per ? '<span class="pk-per">' + esc(per) + '</span>' : '') + '</header>' +
      (opt.lots ? '<p class="pk-lots">' + esc(opt.lots) + '</p>' : '') +
      (cond ? '<p class="pk-cond">' + esc(cond) + '</p>' : '') + tierHtml +
      (p.notes && p.notes.length ? '<ul class="pk-notes">' + p.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' : '') +
      src((p.sourceUrls || [])[0]) + '</article>';
  }
  function progMine(p, own, b) { return tiersFor(p, b).some(function (t) { return mine(t, own).length; }); }

  /* v5：停車場品牌官方場站資料（data/parking-uspace.js、data/parking-dudu.js），兩個品牌分開列 */
  var BRANDS = [window.USPACE_DATA, window.DUDU_DATA].filter(Boolean);
  function brandOffer(o, b, own) {
    var m = (o.cards || []).filter(function (i) { return own.indexOf(i) !== -1; });
    var nSvc = o.needService ? (b.stations || []).filter(function (s) { return (s.services || []).indexOf(o.needService) !== -1; }).length : 0;
    var per = period(o);
    return '<li class="pk-tier pb-offer' + (m.length ? ' is-mine' : '') + '">' +
      (o.headline ? '<p class="pb-head">' + esc(o.headline) + '</p>' : '') +
      (m.length ? '<span class="pk-mine">你的卡：' + esc(m.map(function (i) { return CARD[i].name; }).join('、')) + '</span>' : '') +
      '<p class="pk-cards">' + esc(o.bank) + (o.cardLabel ? '・' + esc(o.cardLabel) : '') + '</p>' +
      (o.perk ? '<p class="pk-benefit">' + esc(o.perk) + '</p>' : '') +
      ((o.conditions || []).length ? '<p class="pk-need">條件：' + esc(o.conditions.join('；')) + '</p>' : '') +
      (o.scope ? '<p class="pk-need">適用：' + esc(o.scope) + '</p>' : '') +
      (nSvc ? '<p class="pk-need">適用場站：官網標示「' + esc(o.needService) + '」的 ' + nSvc + ' 站</p>' : '') +
      (per ? '<p class="pk-need">期間：' + esc(per) + '</p>' : '') + src(o.sourceUrl) + '</li>';
  }
  function brandsHTML(own) {
    if (!BRANDS.length) return '';
    return '<div class="pb-wrap">' + BRANDS.map(function (b) {
      var offs = (b.offers || []).filter(live).slice().sort(function (x, y) {
        return (y.cards || []).some(function (i) { return own.indexOf(i) !== -1; }) - (x.cards || []).some(function (i) { return own.indexOf(i) !== -1; });
      });
      var nm = offs.filter(function (o) { return (o.cards || []).some(function (i) { return own.indexOf(i) !== -1; }); }).length;
      var st = b.stations || [], wc = st.filter(function (s) { return s.lat != null && s.lng != null; }).length;
      return '<details class="pk-group pb-brand"' + (nm ? ' open' : '') + '><summary><span class="pk-gname"><span class="tag tag-brand tag-' + (b.brand === '嘟嘟房' ? 'dudu' : 'uspace') + '">' + esc(b.brand) + '</span> ' +
        esc(b.brandFull || b.brand) + ' 官方場站</span><span class="pk-gmeta">' + st.length + ' 站・' + offs.length + ' 個信用卡優惠' + (nm ? '・<b>你的卡可用 ' + nm + '</b>' : '') + '</span></summary>' +
        '<div class="pb-body"><p class="pk-lots">營運：' + esc(b.operator) + '。收錄 ' + st.length + ' 站（' + wc + ' 站有官方座標）。官方資料・查核日 ' + esc(b.verifiedAt) + '。' +
        src(b.listSource, '場站清單：' + host(b.listSource)) + '</p>' +
        (offs.length ? '<ul class="pk-tiers">' + offs.map(function (o) { return brandOffer(o, b, own); }).join('') + '</ul>' : '') +
        '<a class="btn btn-outline btn-sm pb-go" href="#nearby">到「附近優惠」看離你最近的場站</a></div></details>';
    }).join('') + '</div>';
  }
  function match(p, q) {
    if (!q) return true;
    var s = [p.bank, p.title].concat(p.conditions || [], (p.lots || []).map(function (l) { return l.name + (l.airport || ''); }), (p.cards || []).map(function (t) { return t.label + t.detail; })).join(' ').toLowerCase();
    return q.toLowerCase().split(/\s+/).every(function (w) { return s.indexOf(w) !== -1; });
  }
  function renderPark() {
    var own = owned();
    var parks = P.programs.filter(function (p) { return live(p) && Object.keys(PARK).some(function (k) { return isPark(p, k); }); });
    var progs = parks.filter(function (p) { return isPark(p, ui.ptype) && match(p, ui.q); });
    var mineN = parks.filter(function (p) { return progMine(p, own); }).length;
    var h = [];
    h.push('<div class="pk-bar"><div class="seg" role="tablist" aria-label="停車類型">' + Object.keys(PARK).map(function (k) {
      return '<button type="button" role="tab" data-ptype="' + k + '" aria-selected="' + (ui.ptype === k) + '">' + PARK[k][2] + '</button>'; }).join('') + '</div>' +
      '<input type="search" class="pk-q" id="pk-q" placeholder="搜尋停車場、機場、商場或銀行" value="' + esc(ui.q) + '" aria-label="搜尋停車優惠"></div>');
    h.push('<p class="pk-sum">' + (own.length ? '你設定的 ' + own.length + ' 張卡中，可確認適用的停車方案共 <b>' + mineN + '</b> 個（標示「你的卡」）。' :
      '設定你的卡後，會把你能用的停車方案排在最前面。<button type="button" class="linkish" data-open-cards>設定我的卡</button>') + '</p>');
    if (ui.ptype === 'city' && !ui.q) h.push('<h3 class="ans-sub">停車場品牌（官方場站資料）</h3>' + brandsHTML(own) + '<h3 class="ans-sub">各銀行市區停車方案</h3>');
    if (!progs.length) { h.push('<p class="notice">找不到符合的停車優惠。</p>'); return h.join(''); }
    if (ui.ptype === 'city') {
      var groups = {};
      progs.forEach(function (p) { (p.lots || []).forEach(function (l) { var b = brand(l.name); (groups[b] = groups[b] || []).indexOf(p) === -1 && groups[b].push(p); }); });
      Object.keys(groups).sort(function (a, b) { return groups[b].length - groups[a].length; }).forEach(function (b) {
        var ps = groups[b].filter(function (p) { return tiersFor(p, b).length; }).sort(function (x, y) { return progMine(y, own, b) - progMine(x, own, b); });
        if (!ps.length) return;
        var n = ps.filter(function (p) { return progMine(p, own, b); }).length;
        h.push('<details class="pk-group"' + (n ? ' open' : '') + '><summary><span class="pk-gname">' + esc(b) + '</span><span class="pk-gmeta">' + ps.length + ' 個銀行方案' + (n ? '・<b>你的卡可用 ' + n + '</b>' : '') + '</span></summary>' +
          ps.map(function (p) { return progBlock(p, own, { brand: b }); }).join('') + '</details>');
      });
    } else if (ui.ptype === 'airport') {
      ['桃園', '台中', '高雄'].forEach(function (ap) {
        var lq = ui.q.trim().toLowerCase();
        var hit = lq && progs.some(function (p) { return (p.lots || []).some(function (l) { return l.name.toLowerCase().indexOf(lq) !== -1; }); });
        var ps = progs.filter(function (p) { return (p.lots || []).some(function (l) { return l.airport === ap && (!hit || l.name.toLowerCase().indexOf(lq) !== -1); }); })
          .sort(function (x, y) { return progMine(y, own) - progMine(x, own); });
        if (!ps.length) return;
        var n = ps.filter(function (p) { return progMine(p, own); }).length;
        h.push('<details class="pk-group"' + (n ? ' open' : '') + '><summary><span class="pk-gname">' + ap + '機場外圍</span><span class="pk-gmeta">' + ps.length + ' 個銀行方案' + (n ? '・<b>你的卡可用 ' + n + '</b>' : '') + '</span></summary>' +
          ps.map(function (p) { return progBlock(p, own, { lots: '合作停車場：' + p.lots.filter(function (l) { return l.airport === ap; }).map(function (l) { return l.name; }).join('、') }); }).join('') + '</details>');
      });
      h.push('<p class="pk-foot">機場停車多半需以該卡支付機票或團費，並於進出場出示同一張實體卡與出國證明；車位有限，停滿為止。</p>');
    } else {
      progs.sort(function (x, y) { return progMine(y, own) - progMine(x, own); }).forEach(function (p) { h.push(progBlock(p, own)); });
    }
    return h.join('');
  }

  /* ---------- 全部卡片優惠整理 ---------- */
  function catNames(cats) { return cats.map(function (c) { return c === '@domestic' ? '國內一般' : c === '@overseas' ? '國外' : (CAT[c] ? CAT[c].label : c); }).join('、'); }
  function ruleLine(r) {
    var cap = r.cap ? '上限 ' + r.cap.toLocaleString('en-US') + (r.capUnit || ' 元') + (r.capPeriod ? '／' + r.capPeriod : '') : '';
    var bits = [cap, r.needs && r.needs.length ? r.needs.join('、') : '', period(r)].filter(Boolean);
    return '<li><span class="cr-rate">' + rate(r.rate) + '</span><div><p class="cr-label">' + esc(r.label || catNames(r.cats)) + '</p>' +
      '<p class="cr-cats">適用：' + esc(catNames(r.cats)) + '</p>' + (bits.length ? '<p class="cr-cond">' + esc(bits.join('｜')) + '</p>' : '') +
      (r.note ? '<p class="cr-cond">' + esc(r.note) + '</p>' : '') + '</div></li>';
  }
  function cardBody(c) {
    var h = [], b = c.base || {};
    var base = ['domestic', 'overseas', 'insurance'].filter(function (k) { return b[k] && live(b[k]); }).map(function (k) {
      return '<li><span class="cr-rate">' + rate(b[k].rate) + '</span><div><p class="cr-label">' + esc(b[k].label) + '</p>' + (b[k].note ? '<p class="cr-cond">' + esc(b[k].note) + '</p>' : '') + '</div></li>';
    });
    var rules = (c.rules || []).filter(live).slice().sort(function (x, y) { return y.rate - x.rate; });
    if (base.length) h.push('<h5>基本回饋</h5><ul class="cr-list">' + base.join('') + '</ul>');
    if (rules.length) h.push('<h5>加碼與指定通路</h5><ul class="cr-list">' + rules.map(ruleLine).join('') + '</ul>');
    if (c.basePoints) h.push('<h5>點數回饋</h5><p class="cr-cond">' + esc(c.basePoints) + '</p>');
    var pk = livePerks(c);
    if (pk.length) {
      h.push('<h5>卡片權益（非現金，不換算金額）</h5>');
      TYPES.forEach(function (k) {
        var l = pk.filter(function (p) { return p.type === k; });
        if (l.length) h.push('<p class="pv-group">' + TYPE_ICON[k] + ' ' + TYPE_LABEL[k] + '</p><ul class="pv-list">' + l.map(function (p) { return perkHTML(p, c); }).join('') + '</ul>');
      });
    }
    if (c.notes && c.notes.length) h.push('<h5>其他說明</h5><ul class="pk-notes">' + c.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>');
    if (!base.length && !rules.length && !c.basePoints && !pk.length) h.push('<p class="cr-cond">官網未取得可確認的回饋數字。</p>');
    h.push('<p class="cr-meta">資料完整度：' + esc(c.dataLevel || '—') + '｜回饋形式：' + esc(c.rewardUnit || '—') + '</p>');
    h.push((c.sourceUrls || []).slice(0, 2).map(function (u) { return src(u); }).join(''));
    return h.join('');
  }
  function maxRate(c) {
    var r = 0, b = c.base || {};
    ['domestic', 'overseas'].forEach(function (k) { if (b[k] && live(b[k])) r = Math.max(r, b[k].rate); });
    (c.rules || []).forEach(function (x) { if (live(x)) r = Math.max(r, x.rate); });
    return r;
  }
  function cardItem(c, open) {
    var mr = maxRate(c), ts = {};
    livePerks(c).forEach(function (p) { ts[p.type] = 1; });
    var tl = TYPES.filter(function (k) { return ts[k]; });
    return '<details class="cr"' + (open ? ' open' : '') + ' data-cid="' + esc(c.id) + '"><summary>' +
      '<span class="cr-sw" style="background:linear-gradient(135deg,' + esc((c.colors || ['#24497d'])[0]) + ',' + esc((c.colors || [])[1] || '#0e2240') + ')"></span>' +
      '<span class="cr-name"><small>' + esc(c.bank) + '</small>' + esc(c.name) + '</span>' +
      '<span class="cr-tags">' + (mr ? '<span class="tag hot">最高 ' + rate(mr) + '</span>' : '<span class="tag">' + esc(c.dataLevel || '') + '</span>') +
      (tl.length ? '<span class="tag tag-pk" title="' + esc(tl.map(function (k) { return TYPE_LABEL[k]; }).join('、')) + '">' + tl.map(function (k) { return TYPE_ICON[k]; }).join('') + '</span>' : '') + '</span></summary>' +
      '<div class="cr-body">' + (open ? cardBody(c) : '') + '</div></details>';
  }
  function renderAll() {
    var banks = []; D.cards.forEach(function (c) { if (banks.indexOf(c.bank) === -1) banks.push(c.bank); });
    var q = ui.cq.trim().toLowerCase();
    var list = D.cards.filter(function (c) {
      if (ui.bank && c.bank !== ui.bank) return false;
      if (!q) return true;
      return (c.name + c.bank + (c.tagline || '') + (c.keywords || []).join(' ')).toLowerCase().indexOf(q) !== -1;
    });
    return '<div class="pk-bar"><select id="cr-bank" aria-label="篩選銀行"><option value="">全部銀行（' + D.cards.length + ' 張）</option>' +
      banks.map(function (b) { return '<option' + (ui.bank === b ? ' selected' : '') + '>' + esc(b) + '</option>'; }).join('') + '</select>' +
      '<input type="search" class="pk-q" id="cr-q" placeholder="搜尋卡名，例如 CUBE、世界卡" value="' + esc(ui.cq) + '" aria-label="搜尋卡片"></div>' +
      '<p class="pk-sum">共 ' + list.length + ' 張，點開看完整回饋、條件與卡片權益。</p>' +
      '<div id="cr-list">' + list.map(function (c) { return cardItem(c, false); }).join('') + '</div>';
  }

  var TABS = { overview: ['我的卡權益總覽', renderOverview], park: ['哪裡可以停車', renderPark], all: ['全部卡片優惠整理', renderAll] };
  function render() {
    root.innerHTML = '<div class="pk-tabs" role="tablist">' + Object.keys(TABS).map(function (k) {
      return '<button type="button" role="tab" data-tab="' + k + '" aria-selected="' + (ui.tab === k) + '">' + TABS[k][0] + '</button>'; }).join('') + '</div>' +
      '<div class="pk-pane">' + TABS[ui.tab][1]() + '</div>';
  }
  function keepFocus(id, fn) { var el = document.activeElement, pos = el && el.id === id ? el.selectionStart : null; fn(); if (pos != null) { var n = document.getElementById(id); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) { /* ignore */ } } }

  root.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab],[data-ptype],[data-otype]');
    if (!t) return;
    if (t.hasAttribute('data-tab')) ui.tab = t.getAttribute('data-tab');
    else if (t.hasAttribute('data-ptype')) ui.ptype = t.getAttribute('data-ptype');
    else ui.otype = t.getAttribute('data-otype');
    render();
  });
  root.addEventListener('input', function (e) {
    if (e.target.id === 'pk-q') { ui.q = e.target.value; keepFocus('pk-q', render); }
    if (e.target.id === 'cr-q') { ui.cq = e.target.value; keepFocus('cr-q', render); }
  });
  root.addEventListener('change', function (e) { if (e.target.id === 'cr-bank') { ui.bank = e.target.value; render(); } });
  root.addEventListener('toggle', function (e) {
    var d = e.target;
    if (d.classList && d.classList.contains('cr') && d.open) { var b = d.querySelector('.cr-body'); if (!b.innerHTML) b.innerHTML = cardBody(CARD[d.getAttribute('data-cid')]); }
  }, true);

  var stat = document.getElementById('stat-parking'); if (stat) stat.textContent = P.programs.filter(live).length;
  window.KeynesPerks = {
    refresh: render,
    forTarget: forTarget,
    open: function (tab, ptype) { ui.tab = tab || 'overview'; if (ptype) ui.ptype = ptype; render(); document.getElementById('perks').scrollIntoView(); },
    data: P
  };
  render();
})();
