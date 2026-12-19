// Stage 4 unit tests (written before the code moved into time-words.js)
const test = require('node:test'); const assert = require('node:assert/strict');
const T = require('../../www/apps/clock-buddy/time-words.js');

test('h12 wraps hours into 1..12', () => {
  assert.equal(T.h12(0), 12); assert.equal(T.h12(12), 12); assert.equal(T.h12(13), 1); assert.equal(T.h12(-1), 11); assert.equal(T.h12(24), 12);
});

test('words: o\'clock, quarter past, half past, quarter to', () => {
  assert.deepEqual(T.words(3, 0), { digital: '3:00', en: "three o'clock", hi: 'तीन बजे' });
  assert.deepEqual(T.words(3, 15), { digital: '3:15', en: 'quarter past three', hi: 'सवा तीन बजे' });
  assert.deepEqual(T.words(3, 30), { digital: '3:30', en: 'half past three', hi: 'साढ़े तीन बजे' });
  assert.deepEqual(T.words(3, 45), { digital: '3:45', en: 'quarter to four', hi: 'पौने चार बजे' });
});

test('words: special Hindi forms डेढ़ and ढाई, and 12 wraps to 1', () => {
  assert.equal(T.words(1, 30).hi, 'डेढ़ बजे'); assert.equal(T.words(2, 30).hi, 'ढाई बजे');
  assert.equal(T.words(12, 45).en, 'quarter to one'); assert.equal(T.words(12, 45).hi, 'पौने एक बजे');
  assert.equal(T.words(0, 0).digital, '12:00'); assert.equal(T.words(13, 5).digital, '1:05');
});

test('words: minutes past and minutes to', () => {
  assert.deepEqual(T.words(7, 10), { digital: '7:10', en: '10 minutes past seven', hi: 'सात बजकर 10 मिनट' });
  assert.deepEqual(T.words(7, 50), { digital: '7:50', en: '10 minutes to eight', hi: 'आठ बजने में 10 मिनट' });
});

test('levels list the allowed minutes', () => {
  assert.deepEqual(T.levelMinutes(1), [0, 30]); assert.deepEqual(T.levelMinutes(2), [0, 15, 30, 45]);
  assert.equal(T.levelMinutes(3).length, 12); assert.deepEqual(T.levelMinutes(9), [0, 30]);
});

test('randTime stays inside the level and avoids the last time', () => {
  let seq = [0.0, 0.0, 0.5, 0.9]; const rnd = () => seq.length ? seq.shift() : 0.3;
  const t = T.randTime(2, { h: 1, m: 0 }, rnd);
  assert.ok(t.h >= 1 && t.h <= 12); assert.ok([0, 15, 30, 45].includes(t.m)); assert.notDeepEqual(t, { h: 1, m: 0 });
  for (let i = 0; i < 200; i++) { const r = T.randTime(3); assert.ok(r.h >= 1 && r.h <= 12 && r.m % 5 === 0 && r.m < 60); }
});

test('choices: right answer plus two different wrong ones, no repeats', () => {
  for (const lv of [1, 2, 3]) for (let h = 1; h <= 12; h++) for (const m of T.levelMinutes(lv)) {
    const c = T.choices({ h, m }, lv, () => 0.42);
    assert.equal(c.length, 3);
    assert.ok(c.some(x => x.h === h && x.m === m), 'right answer present');
    assert.equal(new Set(c.map(x => x.h + ':' + x.m)).size, 3, 'no repeats');
    for (const x of c) { assert.ok(x.h >= 1 && x.h <= 12); assert.ok(T.levelMinutes(lv).includes(x.m)); }
  }
});

test('angleFromCenter: 12 is 0°, 3 is 90°, 6 is 180°, 9 is 270°', () => {
  assert.equal(Math.round(T.angleFromCenter(0, -1)), 0); assert.equal(Math.round(T.angleFromCenter(1, 0)), 90);
  assert.equal(Math.round(T.angleFromCenter(0, 1)), 180); assert.equal(Math.round(T.angleFromCenter(-1, 0)), 270);
});

test('dragMinutes: moving the long hand past 12 changes the hour', () => {
  assert.equal(T.dragMinutes(0, 90, 1), 15);          // 12:00 → 12:15
  assert.equal(T.dragMinutes(55, 0, 1), 60);          // 12:55 forward past 12 → 1:00
  assert.equal(T.dragMinutes(60, 330, -1), 55);       // 1:00 back past 12 → 12:55
  assert.equal(T.dragMinutes(0, 354, -1), 719);       // 12:00 back → 11:59
  assert.equal(T.dragMinutes(700, 6, 1), 1);          // 11:40 forward past 12 → 12:01
});

test('snap and step keep the time inside one 12-hour turn', () => {
  assert.equal(T.snap(17, 5), 15); assert.equal(T.snap(718, 5), 0); assert.equal(T.snap(44, 30), 30);
  assert.equal(T.step(0, -5), 715); assert.equal(T.step(715, 10), 5); assert.equal(T.step(100, 60), 160);
  assert.deepEqual(T.fromMinutes(0), { h: 12, m: 0 }); assert.deepEqual(T.fromMinutes(125), { h: 2, m: 5 });
});
