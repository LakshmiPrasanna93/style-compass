const test = require('node:test');
const assert = require('node:assert');
const S = require('./engine.js');
const me = { warmth: 'cool', depth: 'deep', line: 'sharp', pattern: 'one', week: 'desk', weather: 'hot', care: 'none' };

function* everyAnswer(i = 0, a = {}) {
  if (i === S.QUESTIONS.length) { yield { ...a }; return; }
  for (const [v] of S.QUESTIONS[i].options) yield* everyAnswer(i + 1, { ...a, [S.QUESTIONS[i].id]: v });
}

test('every possible set of answers gives a complete guide', () => {
  let n = 0;
  for (const a of everyAnswer()) {
    const g = S.guide(a);
    assert.ok(g.palette && g.items.length >= 9 && g.outfits > 0 && g.fabrics.every(Boolean));
    n++;
  }
  assert.strictEqual(n, S.QUESTIONS.reduce((x, q) => x * q.options.length, 1));
});
test('unfinished or unknown answers give no guide', () => {
  assert.strictEqual(S.guide({ warmth: 'cool' }), null);
  assert.strictEqual(S.guide({ ...me, line: 'wobbly' }), null);
});
test('palette colours are valid and unique within a palette', () => {
  for (const p of Object.values(S.PALETTES)) {
    const hex = [...p.base, ...p.accent].map((c) => c.hex);
    assert.ok(hex.every((h) => /^#[0-9a-f]{6}$/.test(h)));
    assert.strictEqual(new Set(hex).size, 7);
  }
});
test('outfit count is tops × bottoms + dresses, with and without layers', () => {
  const items = [['top', 5], ['bottom', 3], ['layer', 2], ['dress', 1]].flatMap(([kind, n]) => Array.from({ length: n }, () => ({ kind })));
  assert.strictEqual(S.outfits(items), (5 * 3 + 1) * 3);
});
test('machine wash only means no linen or wool', () => {
  assert.ok(!S.guide({ ...me, care: 'none' }).fabrics.includes('Linen'));
  assert.ok(S.guide({ ...me, care: 'some' }).fabrics.includes('Linen'));
});
test('plain means no patterned pieces', () => {
  const count = (pattern) => S.guide({ ...me, pattern }).items.filter((i) => i.name.startsWith('Patterned')).length;
  assert.strictEqual(count('plain'), 0);
  assert.ok(count('lots') > 0);
});
test('colour distance is zero for the same colour and large for opposites', () => {
  assert.strictEqual(S.distance('#aa3366', '#aa3366'), 0);
  assert.ok(Math.abs(S.distance('#000000', '#ffffff') - 100) < 0.5);
});
test('a palette colour you would wear often is a yes', () => {
  const r = S.shouldBuy(me, { colour: '#0b6b4f', matches: 5, price: 3000, wears: 60, like: true });
  assert.strictEqual(r.verdict, 'Buy it');
  assert.strictEqual(r.perWear, 50);
});
test('an off-palette bargain is a no', () => {
  const r = S.shouldBuy(me, { colour: '#ff8800', matches: 1, price: 500, wears: 2, like: false });
  assert.strictEqual(r.verdict, 'Leave it');
});
test('zero wears does not divide by zero', () => {
  assert.strictEqual(S.shouldBuy(me, { colour: '#000000', matches: 3, price: 500, wears: 0 }).perWear, null);
});
