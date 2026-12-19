/* Clock Buddy time logic (stage 3 unit, tested in tests/unit/time-words.test.cjs).
   Works in the page (window.ClockWords) and in Node tests (module.exports). */
(function (root) {
  'use strict';
  var HN = ['बारह', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ', 'दस', 'ग्यारह', 'बारह'];
  var EN = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  var LEVELS = { 1: [0, 30], 2: [0, 15, 30, 45], 3: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55] };

  function h12(h) { return ((h - 1) % 12 + 12) % 12 + 1; }

  /* English and Hindi words for a time, e.g. 3:15 = quarter past three = सवा तीन बजे */
  function words(h, m) {
    h = h12(h); var nx = h12(h + 1), en, hi;
    if (m === 0) { en = EN[h] + " o'clock"; hi = HN[h] + ' बजे'; }
    else if (m === 15) { en = 'quarter past ' + EN[h]; hi = 'सवा ' + HN[h] + ' बजे'; }
    else if (m === 30) { en = 'half past ' + EN[h]; hi = h === 1 ? 'डेढ़ बजे' : h === 2 ? 'ढाई बजे' : 'साढ़े ' + HN[h] + ' बजे'; }
    else if (m === 45) { en = 'quarter to ' + EN[nx]; hi = 'पौने ' + HN[nx] + ' बजे'; }
    else if (m < 30) { en = m + ' minutes past ' + EN[h]; hi = HN[h] + ' बजकर ' + m + ' मिनट'; }
    else { en = (60 - m) + ' minutes to ' + EN[nx]; hi = HN[nx] + ' बजने में ' + (60 - m) + ' मिनट'; }
    return { digital: h + ':' + String(m).padStart(2, '0'), en: en, hi: hi };
  }

  function levelMinutes(lv) { return (LEVELS[lv] || LEVELS[1]).slice(); }

  /* A random time for a level, never the same as `avoid` */
  function randTime(lv, avoid, rnd) {
    rnd = rnd || Math.random; var ms = levelMinutes(lv), t, guard = 0;
    do { t = { h: 1 + Math.floor(rnd() * 12), m: ms[Math.floor(rnd() * ms.length)] }; guard++; }
    while (avoid && t.h === avoid.h && t.m === avoid.m && guard < 50);
    if (avoid && t.h === avoid.h && t.m === avoid.m) t = { h: h12(t.h + 1), m: t.m };
    return t;
  }

  /* Three answers: the right one and two common mistakes, shuffled */
  function choices(t, lv, rnd) {
    rnd = rnd || Math.random; var ms = levelMinutes(lv), c = [];
    var swap = { h: h12(Math.round(t.m / 5) || 12), m: ((t.h % 12) * 5) % 60 };     // hands read the wrong way round
    if (ms.indexOf(swap.m) >= 0) c.push(swap);
    if (t.m >= 30) c.push({ h: h12(t.h + 1), m: t.m });                             // hour hand already near the next number
    c.push({ h: h12(t.h - 1), m: t.m });
    c.push({ h: t.h, m: ms[(ms.indexOf(t.m) + 1 + Math.floor(rnd() * (ms.length - 1))) % ms.length] });
    var out = [];
    for (var i = 0; i < c.length && out.length < 2; i++) {
      var x = c[i];
      if ((x.h !== t.h || x.m !== t.m) && !out.some(function (o) { return o.h === x.h && o.m === x.m; })) out.push(x);
    }
    var tries = 0;
    while (out.length < 2 && tries < 100) {
      var y = randTime(lv, t, rnd); tries++;
      if (!out.some(function (o) { return o.h === y.h && o.m === y.m; })) out.push(y);
    }
    var all = [t].concat(out);
    for (var j = all.length - 1; j > 0; j--) { var k = Math.floor(rnd() * (j + 1)); var tmp = all[j]; all[j] = all[k]; all[k] = tmp; }
    return all;
  }

  /* Angle in degrees from 12 o'clock, clockwise, for a point (x, y) relative to the centre (y down) */
  function angleFromCenter(x, y) { return (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360; }

  /* New time in minutes (0..719) after the long hand moves to `angle`; dir > 0 forward, < 0 back */
  function dragMinutes(cur, angle, dir) {
    var hourBase = Math.floor(cur / 60) * 60, m = Math.round(angle / 6) % 60, nm = hourBase + m;
    if (dir > 0 && m < cur % 60 - 30) nm += 60;
    if (dir < 0 && m > cur % 60 + 30) nm -= 60;
    return (nm % 720 + 720) % 720;
  }

  function snap(min, by) { return (Math.round(min / by) * by) % 720; }
  function step(min, by) { return ((min + by) % 720 + 720) % 720; }
  function fromMinutes(min) { return { h: Math.floor(min / 60) || 12, m: min % 60 }; }

  var api = { h12: h12, words: words, levelMinutes: levelMinutes, randTime: randTime, choices: choices,
    angleFromCenter: angleFromCenter, dragMinutes: dragMinutes, snap: snap, step: step, fromMinutes: fromMinutes };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ClockWords = api;
})(typeof window !== 'undefined' ? window : this);
