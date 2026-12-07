/* =========================================================
   專屬信用卡顧問｜凱因斯 — 本機儲存（window.KeynesStore）
   所有模組的 localStorage 讀寫都經過這裡：
   - localStorage 可用：照常寫入，同時保留一份記憶體副本
   - localStorage 不可用（Artifact／沙盒 iframe 的 opaque origin 會丟 SecurityError、
     Safari 無痕模式寫入丟 QuotaExceededError、部分 file:// 環境）：退回記憶體變數，
     本次開啟期間「我的卡、方案、次數、點數」都照常運作，只是關掉頁面後不保留。
   舊版每個模組各自 try/catch 後「靜默丟掉寫入」→ 模擬開通後重新讀取仍是免費、
   app.js 設的卡 member.js 讀不到 → 附近優惠與次數整條流程在沙盒裡都不能用。
   ========================================================= */
(function () {
  'use strict';
  var mem = {};          // 記憶體副本（同一頁面內所有模組共用）
  var ls = null;
  try {
    var t = '__keynes_probe__';
    window.localStorage.setItem(t, '1');
    window.localStorage.removeItem(t);
    ls = window.localStorage;
  } catch (e) { ls = null; }

  function getRaw(k) {
    if (Object.prototype.hasOwnProperty.call(mem, k)) return mem[k];
    if (!ls) return null;
    try { var v = ls.getItem(k); if (v != null) mem[k] = v; return v; } catch (e) { return null; }
  }
  function setRaw(k, v) {
    v = String(v); mem[k] = v;
    if (!ls) return false;
    try { ls.setItem(k, v); return true; } catch (e) { return false; }
  }
  function remove(k) {
    delete mem[k];
    if (ls) { try { ls.removeItem(k); } catch (e) { /* ignore */ } }
  }
  function get(k, d) {
    var raw = getRaw(k);
    if (raw == null) return d;
    try { var v = JSON.parse(raw); return v == null ? d : v; } catch (e) { return d; }
  }
  function set(k, v) { return setRaw(k, JSON.stringify(v)); }

  window.KeynesStore = {
    get: get, set: set, getRaw: getRaw, setRaw: setRaw, remove: remove,
    persistent: !!ls,                      // false＝只存在記憶體（關掉頁面就沒了）
    clear: function () { mem = {}; if (ls) { try { ls.clear(); } catch (e) { /* ignore */ } } }
  };
})();
