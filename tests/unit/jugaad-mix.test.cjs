// Stage 4 unit tests for Jugaad Lab's mixing logic (written before it moved into mix.js)
const test = require('node:test'); const assert = require('node:assert/strict');
global.window = {}; require('../../www/apps/jugaad-lab/data.js');
const M = require('../../www/apps/jugaad-lab/mix.js');
const E = M.engine(window.JL_ITEMS);

test('reads all items: 5 starting elements and 101 discoveries', () => {
  assert.equal(E.BASE.length, 5); assert.equal(E.DISC.length, 101);
  assert.deepEqual(E.BASE.sort(), ['air', 'earth', 'fire', 'sky', 'water']);
});

test('mixing is the same either way round', () => {
  assert.equal(E.mix('earth', 'water'), 'mud'); assert.equal(E.mix('water', 'earth'), 'mud');
  assert.equal(E.mix('air', 'sky'), null); assert.equal(E.mix('nope', 'earth'), null);
});

test('every recipe uses known items and no two recipes clash', () => {
  const seen = new Set();
  for (const it of E.DISC) {
    for (const r of it.rec) assert.ok(E.BY[r], `${it.id} uses unknown ${r}`);
    const k = M.pairKey(it.rec[0], it.rec[1]); assert.ok(!seen.has(k), `two recipes for ${k}`); seen.add(k);
  }
});

test('every discovery can be reached from the five elements', () => {
  const found = {}; E.BASE.forEach(b => found[b] = 1); let grew = true;
  while (grew) { grew = false; for (const it of E.DISC) if (!found[it.id] && it.rec.every(r => found[r])) { found[it.id] = 1; grew = true; } }
  assert.equal(Object.keys(found).length, 106);
});

test('depth counts mixes from the start', () => {
  assert.equal(E.depth('earth'), 0); assert.equal(E.depth('mud'), 1);
  for (const it of E.DISC) assert.ok(E.depth(it.id) >= 1);
});

test('nextStep gives a pair the player can make now', () => {
  const found = {}; E.BASE.forEach(b => found[b] = 1);
  for (const it of E.DISC) {
    const st = E.nextStep(it.id, found);
    assert.ok(st, `no step for ${it.id}`); assert.ok(st.rec.every(r => found[r]), `step for ${it.id} needs something not found`);
  }
  found.mud = 1; assert.equal(E.nextStep('mud', found), null);
});

test('daily challenge is the same all day for a class band and needs 3+ mixes', () => {
  for (const band of [1, 2, 3]) {
    const a = E.daily('2026-12-20', band), b = E.daily('2026-12-20', band);
    assert.equal(a, b); assert.ok(E.depth(a) >= 3); assert.ok(E.BY[a].band <= band);
  }
  const days = new Set(); for (let d = 1; d <= 28; d++) days.add(E.daily('2027-1-' + d, 2)); assert.ok(days.size > 3, 'changes over the month');
});

test('dayKey uses the local date', () => {
  assert.equal(M.dayKey(new Date(2026, 11, 20, 9)), '2026-12-20');
});
