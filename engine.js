/* =========================================================
   專屬信用卡顧問｜凱因斯 — 計算引擎（純函式，無 DOM）
   瀏覽器：window.KeynesEngine；Node：module.exports
   估算回饋 = 不封頂部分 + min(封頂部分, 上限)
   ========================================================= */
(function (root) {
  'use strict';

  function makeEngine(DATA, today) {
    var CAT_BY_ID = {}, CARD_BY_ID = {};
    DATA.categories.forEach(function (c) { CAT_BY_ID[c.id] = c; });
    DATA.cards.forEach(function (c) { CARD_BY_ID[c.id] = c; });

    function isActive(rule) {
      if (rule.start && today < rule.start) return false;
      if (rule.end && today > rule.end) return false;
      return true;
    }

    function isMiles(card) { return card.type === 'miles'; }

    function estimate(rule, amount) {
      if (rule.perMile) {
        return { reward: null, miles: amount ? Math.floor(amount / rule.perMile) : null, effRate: null, capped: false };
      }
      var rate = rule.rate;
      if (!amount) return { reward: null, effRate: rate, capped: false };
      var unc = Math.min(rule.uncapped || 0, rate);
      var capPart = (rate - unc) / 100 * amount;
      var capped = false;
      if (rule.cap != null && capPart > rule.cap) { capPart = rule.cap; capped = true; }
      var reward = unc / 100 * amount + capPart;
      return { reward: reward, effRate: reward / amount * 100, capped: capped };
    }

    function baseRuleFor(card, cat) {
      var scope = cat.scope || 'domestic';
      var b = card.base && card.base[scope];
      if (!b) return null;
      var r = {};
      for (var k in b) r[k] = b[k];
      r.cats = [cat.id];
      r.isBase = true;
      r.label = r.label || (scope === 'overseas' ? '海外一般消費' : '國內一般消費');
      return r;
    }

    function condCount(r) { return (r.needs ? r.needs.length : 0) + (r.plan ? 1 : 0) + (r.minTxn ? 1 : 0); }

    // 某卡在某類別的最佳方案；null 表示沒有可確認的資料
    function evaluate(card, catId, amount) {
      var cat = CAT_BY_ID[catId];
      if (!cat) return null;
      var scope = cat.scope || 'domestic';
      var excluded = card.excludes && card.excludes[catId];
      if (cat.onlyCards && cat.onlyCards.indexOf(card.id) === -1) excluded = cat.onlyNote || '此通路不接受這張卡';
      var cands = [];
      (card.rules || []).forEach(function (r) {
        // '@domestic'／'@overseas' 萬用規則：套用到該範圍的所有類別（被排除者除外）
        var hit = r.cats.indexOf(catId) !== -1 ||
          (!excluded && r.cats.indexOf('@' + scope) !== -1 && (!r.exceptCats || r.exceptCats.indexOf(catId) === -1));
        if (!hit || !isActive(r)) return;
        if (amount && r.minTxn && amount < r.minTxn) return;
        cands.push(r);
      });
      if (!excluded) {
        var b = baseRuleFor(card, cat);
        if (b && isActive(b)) cands.push(b);
      }
      if (!cands.length) return excluded ? { card: card, excluded: excluded, rule: null, value: -1, alts: [] } : null;

      var scored = cands.map(function (r) {
        var e = estimate(r, amount);
        if (r.perMile) return { rule: r, est: e, value: 1 / r.perMile };
        return { rule: r, est: e, value: amount ? e.reward : r.rate };
      });
      scored.sort(function (a, b) {
        if (Math.abs(b.value - a.value) > 1e-9) return b.value - a.value;
        return condCount(a.rule) - condCount(b.rule);
      });
      var best = scored[0];
      return { card: card, rule: best.rule, est: best.est, value: best.value, alts: scored.slice(1) };
    }

    // 現金／點數卡排序（哩程卡另由 rankMiles 處理，兩者單位不同不混排）
    function rankFor(cardIds, catId, amount, miles) {
      var out = [];
      cardIds.forEach(function (id) {
        var c = CARD_BY_ID[id];
        if (!c || isMiles(c) !== !!miles) return;
        var ev = evaluate(c, catId, amount);
        if (ev) out.push(ev);
      });
      out.sort(function (a, b) {
        if (Math.abs(b.value - a.value) > 1e-9) return b.value - a.value;
        return a.rule && b.rule ? condCount(a.rule) - condCount(b.rule) : 0;
      });
      return out;
    }

    function rankMiles(cardIds, catId, amount) { return rankFor(cardIds, catId, amount, true); }

    // 加碼上限資訊：本筆用掉多少、（假設本期尚未使用）還剩多少、約刷多少會滿
    function capInfo(rule, amount) {
      if (!rule || rule.perMile || rule.cap == null) return null;
      var bonus = rule.rate - Math.min(rule.uncapped || 0, rule.rate);
      if (!(bonus > 0)) return null;
      var used = amount ? Math.min(rule.cap, amount * bonus / 100) : 0;
      return {
        cap: rule.cap, unit: rule.capUnit || '元', period: rule.capPeriod || '月',
        used: used, left: Math.max(0, rule.cap - used),
        spendToCap: Math.round(rule.cap / (bonus / 100)), capped: amount ? amount * bonus / 100 >= rule.cap : false
      };
    }

    // 反向查詢主功能：某類別＋金額 → 我的卡第 1～3 名、哩程卡、你沒有但更划算的卡
    // ownedIds 為空時 best 等欄位以「全部收錄卡」計算（allMode = true）
    function recommend(ownedIds, catId, amount, opts) {
      opts = opts || {};
      var cat = CAT_BY_ID[catId];
      if (!cat) return null;
      var allIds = DATA.cards.map(function (c) { return c.id; });
      var mine = (ownedIds || []).filter(function (id) { return CARD_BY_ID[id]; });
      var allMode = !mine.length;
      var pool = allMode ? allIds : mine;
      var ranked = rankFor(pool, catId, amount);
      var usable = ranked.filter(function (e) { return !e.excluded && e.value > 0; });
      var excluded = ranked.filter(function (e) { return e.excluded; });
      var bestVal = usable.length ? usable[0].value : 0;
      var better = [];
      if (!allMode) {
        var others = allIds.filter(function (id) { return mine.indexOf(id) === -1; });
        better = rankFor(others, catId, amount).filter(function (e) {
          return !e.excluded && e.value > bestVal + 1e-9;
        }).slice(0, opts.betterN || 3);
      }
      return {
        cat: cat, amount: amount, allMode: allMode,
        best: usable[0] || null, alts: usable.slice(1, 1 + (opts.altN || 2)),
        usable: usable, excluded: excluded,
        miles: rankMiles(pool, catId, amount).filter(function (e) { return !e.excluded; }),
        better: better, bestValue: bestVal
      };
    }

    return {
      isMiles: isMiles, rankMiles: rankMiles,
      today: today, CAT_BY_ID: CAT_BY_ID, CARD_BY_ID: CARD_BY_ID,
      isActive: isActive, estimate: estimate, evaluate: evaluate, rankFor: rankFor, condCount: condCount,
      capInfo: capInfo, recommend: recommend
    };
  }

  /* =========================================================
     店家比對（拍照 OCR 文字／店名搜尋）
     makeMatcher(MERCHANT_DATA, CARD_DATA)
       .search(query, n)    → 自動完成候選
       .matchText(ocrText)  → { list: 依分數排序的店家, confident: bool, top }
     類別一律在執行時對應到 CARD_DATA 實際存在的 id，找不到就 fallback，不會報錯。
     ========================================================= */
  var CJK = /[぀-ヿ㐀-鿿豈-﫿]/;
  var KEEP = /[a-z0-9぀-ヿ㐀-鿿豈-﫿]/;
  var VARIANTS = { '臺': '台', '峯': '峰', '舖': '鋪', '裏': '裡', '着': '著', '綫': '線', '麪': '麵', '麺': '麵', '亀': '龜', '髙': '高', '寿': '壽', '国': '國' };

  function baseNorm(s) {
    s = String(s == null ? '' : s);
    if (s.normalize) s = s.normalize('NFKC');     // 全形 → 半形、相容字元
    s = s.toLowerCase();
    return s.replace(/[臺峯舖裏着綫麪麺亀髙寿国]/g, function (c) { return VARIANTS[c] || c; });
  }
  // 緊縮正規化：去掉空白與符號，只留英數、漢字、假名
  function norm(s) {
    var t = baseNorm(s), out = '';
    for (var i = 0; i < t.length; i++) if (KEEP.test(t[i])) out += t[i];
    return out;
  }
  // OCR 文字：緊縮並記錄每個位置前是否為「字詞邊界」（給短英文／數字別名用）
  function normWithBounds(s) {
    var t = baseNorm(s), out = '', bnd = [], sep = true, prev = '';
    for (var i = 0; i < t.length; i++) {
      var c = t[i];
      if (!KEEP.test(c)) { sep = true; continue; }
      var asciiPair = /[a-z0-9]/.test(c) && /[a-z0-9]/.test(prev);
      bnd.push(sep || !asciiPair);
      out += c; prev = c; sep = false;
    }
    bnd.push(true);
    return { s: out, b: bnd };
  }

  function lev(a, b) {
    var m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    var prev = new Array(n + 1), cur = new Array(n + 1), i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      var t = prev; prev = cur; cur = t;
    }
    return prev[n];
  }
  function sim(a, b) { var L = Math.max(a.length, b.length); return L ? 1 - lev(a, b) / L : 0; }

  function splitList(v) {
    if (!v) return [];
    if (Array.isArray(v)) return v;
    return String(v).split('|').map(function (x) { return x.trim(); }).filter(Boolean);
  }

  function makeMatcher(MDATA, CDATA) {
    var cats = (CDATA && CDATA.categories) || [];
    var CAT = {}; cats.forEach(function (c) { CAT[c.id] = c; });
    var LABEL = {}; cats.forEach(function (c) { var k = norm(c.label); if (k && !LABEL[k]) LABEL[k] = c.id; });
    var DEFAULT_CAT = CAT.general ? 'general' :
      ((cats.filter(function (c) { return (c.scope || 'domestic') === 'domestic'; })[0] || cats[0] || {}).id || null);

    var rows = (MDATA && (MDATA.rows || MDATA.merchants)) || [];
    var merchants = [];
    rows.forEach(function (r, i) {
      var m = Array.isArray(r) ? { name: r[0], cat: r[1], aliases: splitList(r[2]) } : {
        name: r.name, cat: r.cat, aliases: splitList(r.aliases)
      };
      var x = (Array.isArray(r) ? r[3] : r) || {};
      m.id = 'm' + i;
      m.corp = splitList(x.corp); m.tax = splitList(x.tax); m.kw = splitList(x.kw);
      m.note = x.note || ''; m.short = x.short || '';
      if (!m.name) return;
      // 類別 fallback：類別標籤與店名／別名相同者（新資料若有更細類別會優先）→ 原指定 → general → 第一個類別
      var resolved = null, how = 'exact';
      [m.name].concat(m.aliases).some(function (a) { var id = LABEL[norm(a)]; if (id) { resolved = id; return true; } return false; });
      if (resolved && resolved !== m.cat) how = 'label';
      if (!resolved && CAT[m.cat]) resolved = m.cat;
      if (!resolved) { resolved = DEFAULT_CAT; how = 'fallback'; }
      m.catId = resolved; m.catHow = how;
      // 比對鍵
      var keys = [], seen = {};
      function add(raw, kind) {
        var k = norm(raw);
        if (!k || seen[k + kind]) return; seen[k + kind] = 1;
        keys.push({ k: k, kind: kind, cjk: CJK.test(k), digits: /^[0-9]+$/.test(k) });
      }
      add(m.name, 'name');
      m.aliases.forEach(function (a) { add(a, 'alias'); });
      m.corp.forEach(function (a) { add(a, 'corp'); });
      m.tax.forEach(function (a) { add(a, 'tax'); });
      m.kw.forEach(function (a) { add(a, 'kw'); });
      m.keys = keys;
      merchants.push(m);
    });
    var BY_NAME = {}; merchants.forEach(function (m) { BY_NAME[m.name] = m; });
    var popularity = {};
    ((MDATA && MDATA.popular) || []).forEach(function (n, i) { popularity[n] = 100 - i; });

    function catLabel(id) { return CAT[id] ? CAT[id].label : ''; }

    /* ---------- 搜尋（自動完成）---------- */
    function search(q, n) {
      n = n || 8;
      var nq = norm(q);
      if (!nq) return [];
      var out = [];
      function scoreKey(k) {
        if (k === nq) return 100;
        if (k.indexOf(nq) === 0) return 92 - Math.min(10, (k.length - nq.length) * 0.5);
        if (k.indexOf(nq) > 0) return 80 - Math.min(10, (k.length - nq.length) * 0.3);
        if (k.length >= 2 && nq.indexOf(k) !== -1) return 66 + Math.min(14, k.length * 2);
        if (nq.length < 2) return 0;
        // 簡單 fuzzy：與整串、或與等長子字串比相似度
        var best = sim(nq, k);
        if (k.length > nq.length) {
          for (var i = 0; i + nq.length <= k.length; i++) best = Math.max(best, sim(nq, k.substr(i, nq.length)) - 0.05);
        }
        var th = nq.length <= 3 ? 0.66 : 0.6;
        return best >= th ? 40 + 30 * best : 0;
      }
      merchants.forEach(function (m) {
        var s = 0;
        m.keys.forEach(function (key) {
          if (key.kind === 'tax' && key.k !== nq) return;
          var v = scoreKey(key.k) - (key.kind === 'kw' ? 4 : key.kind === 'corp' ? 2 : 0);
          if (v > s) s = v;
        });
        if (s > 0) out.push({ type: 'merchant', merchant: m, name: m.name, catId: m.catId, score: s + (popularity[m.name] ? 1 : 0) });
      });
      // 類別本身也可搜（新資料多出的類別自動可用）
      cats.forEach(function (c) {
        var s = Math.max(scoreKey(norm(c.label)), c.hint ? scoreKey(norm(c.hint)) - 20 : 0) - 3;
        if (s > 0) out.push({ type: 'category', name: c.label, catId: c.id, score: s });
      });
      out.sort(function (a, b) { return b.score - a.score || a.name.length - b.name.length; });
      // 同名去重
      var seen = {}, res = [];
      out.forEach(function (r) {
        if (res.length >= n || seen[r.type + r.name]) return;
        // 類別名稱與已列出的店家同名同類別（如「好市多」）→ 不重複列出
        if (r.type === 'category' && res.some(function (x) {
          return x.type === 'merchant' && x.catId === r.catId && x.merchant.keys.some(function (k) { return k.k === norm(r.name); });
        })) return;
        seen[r.type + r.name] = 1; res.push(r);
      });
      return res;
    }

    /* ---------- OCR 文字比對 ---------- */
    function baseScore(key, textLen) {
      var L = key.k.length;
      if (key.kind === 'tax') return 99;
      if (key.kind === 'corp') return L >= 6 ? 97 : 90;
      if (key.cjk) {
        if (L >= 4) return 94;
        if (L === 3) return 88;
        // 兩字店名：若整張圖幾乎只有店名（招牌），可信度高；長文中則較低
        return textLen <= 3 * L + 4 ? 88 : 76;
      }
      if (key.digits) return 60;
      if (L >= 7) return 92;
      if (L >= 5) return 86;
      if (L === 4) return 80;
      return 70;
    }

    function findHits(text, m, out) {
      var T = text.s, B = text.b;
      m.keys.forEach(function (key) {
        if (key.kind === 'kw') return;
        var k = key.k, L = k.length;
        if (key.kind === 'tax') { if (L !== 8) return; }
        else if (key.cjk ? L < 2 : L < 3) return;
        var needBound = !key.cjk && (L <= 5 || key.digits || key.kind === 'tax');
        var base = baseScore(key, T.length);
        // 精確命中
        var from = 0, idx, exact = false;
        while ((idx = T.indexOf(k, from)) !== -1) {
          from = idx + 1;
          var okB = B[idx] && B[idx + L];
          if (needBound && !okB) continue;
          var sc = base - (!key.cjk && !okB ? 5 : 0);
          out.push({ m: m, key: key, s: idx, e: idx + L, score: sc, fuzzy: false });
          exact = true;
          break;
        }
        if (exact || key.digits || key.kind === 'tax') return;
        // 模糊命中（OCR 錯字）：中文 4 字以上、英文 6 字以上
        if (key.cjk ? L < 4 : L < 6) return;
        var present = 0;
        for (var i = 0; i < L; i++) if (T.indexOf(k[i]) !== -1) present++;
        if (present < Math.ceil(L * 0.6)) return;
        var th = key.cjk ? 0.74 : 0.78, best = null;
        var tried = {};
        for (var a = 0; a < 3 && a < L; a++) {
          var p = -1;
          while ((p = T.indexOf(k[a], p + 1)) !== -1) {
            var start = p - a;
            for (var w = L - 1; w <= L + 1; w++) {
              for (var d = -1; d <= 1; d++) {
                var st = start + d;
                if (st < 0 || st + w > T.length || tried[st + ':' + w]) continue;
                tried[st + ':' + w] = 1;
                var v = sim(T.substr(st, w), k);
                if (v >= th && (!best || v > best.v)) best = { v: v, s: st, e: st + w };
              }
            }
          }
        }
        if (best) out.push({ m: m, key: key, s: best.s, e: best.e, score: Math.round(base * best.v) - 6, fuzzy: true });
      });
    }

    function matchText(raw) {
      var text = normWithBounds(raw);
      var res = { text: text.s, list: [], confident: false, top: null };
      if (text.s.length < 2) return res;
      var hits = [];
      merchants.forEach(function (m) { findHits(text, m, hits); });
      // 被其他店家更長的命中完全包住的短命中（如 Uber 在 Uber Eats 內）移除
      hits = hits.filter(function (h) {
        return !hits.some(function (o) {
          return o.m !== h.m && o.s <= h.s && o.e >= h.e && (o.e - o.s) > (h.e - h.s) && o.score >= h.score - 10;
        });
      });
      var byM = {};
      hits.forEach(function (h) {
        var g = byM[h.m.id] || (byM[h.m.id] = { merchant: h.m, catId: h.m.catId, name: h.m.name, hits: [], score: 0 });
        g.hits.push(h);
      });
      var list = Object.keys(byM).map(function (id) {
        var g = byM[id];
        g.hits.sort(function (a, b) { return b.score - a.score; });
        var distinct = {};
        g.hits.forEach(function (h) { distinct[h.key.k] = 1; });
        g.score = Math.min(100, g.hits[0].score + Math.min(10, 4 * (Object.keys(distinct).length - 1)));
        g.matched = g.hits.map(function (h) { return T_SLICE(text.s, h); });
        return g;
      });
      list.sort(function (a, b) { return b.score - a.score || (popularity[b.name] || 0) - (popularity[a.name] || 0); });
      res.list = list;
      var top = list[0];
      if (top) {
        res.top = top;
        var rival = list.filter(function (g) { return g.catId !== top.catId; })[0];
        res.confident = top.score >= 85 && (!rival || rival.score <= top.score - 10);
      }
      return res;
    }
    function T_SLICE(s, h) { return s.slice(h.s, h.e) + (h.fuzzy ? '≈' + h.key.k : ''); }

    return {
      merchants: merchants, byName: function (n) { return BY_NAME[n] || null; },
      search: search, matchText: matchText, catLabel: catLabel, defaultCat: DEFAULT_CAT,
      popular: ((MDATA && MDATA.popular) || []).map(function (n) { return BY_NAME[n]; }).filter(Boolean)
    };
  }

  function todayStr(d) {
    d = d || new Date();
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }

  var api = { makeEngine: makeEngine, makeMatcher: makeMatcher, norm: norm, todayStr: todayStr };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.KeynesEngine = api;
})(this);
