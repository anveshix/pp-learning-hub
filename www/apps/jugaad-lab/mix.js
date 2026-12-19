/* Jugaad Lab mixing logic (stage 3 unit, tested in tests/unit/jugaad-mix.test.cjs).
   Works in the page (window.JugaadMix) and in Node tests (module.exports). */
(function (root) {
  'use strict';
  function pairKey(a, b) { return [a, b].sort().join('+'); }
  function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }

  /* rows: [id, English, Hindi, icon, category, band, fact, "a+b" recipe or ""] */
  function engine(rows) {
    var ITEMS = rows.map(function (a) { return { id: a[0], en: a[1], hi: a[2], ic: a[3], cat: a[4], band: a[5], fact: a[6], rec: a[7] ? a[7].split('+') : null }; });
    var BY = {}; ITEMS.forEach(function (i) { BY[i.id] = i; });
    var BASE = ITEMS.filter(function (i) { return !i.rec; }).map(function (i) { return i.id; });
    var DISC = ITEMS.filter(function (i) { return i.rec; });
    var PAIR = {}; DISC.forEach(function (i) { PAIR[pairKey(i.rec[0], i.rec[1])] = i.id; });
    var USES = {}; DISC.forEach(function (i) { i.rec.forEach(function (r) { (USES[r] = USES[r] || new Set()).add(i.id); }); });
    var DEP = {};

    function mix(a, b) { return PAIR[pairKey(a, b)] || null; }
    function depth(id) { if (DEP[id] != null) return DEP[id]; var it = BY[id]; return (DEP[id] = it.rec ? 1 + Math.max(depth(it.rec[0]), depth(it.rec[1])) : 0); }
    /* The next discovery on the way to `id` that the player can make with what they have found */
    function nextStep(id, found, seen) {
      seen = seen || new Set();
      if (found[id] || seen.has(id)) return null; seen.add(id);
      var it = BY[id], a = it.rec[0], b = it.rec[1];
      if (found[a] && found[b]) return it;
      return nextStep(found[a] ? b : a, found, seen) || nextStep(found[a] ? a : b, found, seen);
    }
    /* Same target for everyone in a class band on one day; needs 3 or more mixes */
    function daily(key, band) {
      var pool = DISC.filter(function (i) { return i.band <= (band || 1) && depth(i.id) >= 3; });
      var h = 0, s = key + 'jl' + band;
      for (var k = 0; k < s.length; k++) h = (h * 31 + s.charCodeAt(k)) >>> 0;
      return pool[h % pool.length].id;
    }
    return { ITEMS: ITEMS, BY: BY, BASE: BASE, DISC: DISC, PAIR: PAIR, USES: USES, mix: mix, depth: depth, nextStep: nextStep, daily: daily };
  }

  var api = { engine: engine, pairKey: pairKey, dayKey: dayKey };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.JugaadMix = api;
})(typeof window !== 'undefined' ? window : this);
