import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { breakEvenSale, dryStreak, evaluateScenarios, exchangeTax, hourlyProfit } from './examples.mjs';

test('published fixtures match the guide', async () => {
  const fixture = JSON.parse(await readFile(new URL('./fixtures/scenarios.json', import.meta.url), 'utf8'));
  const report = evaluateScenarios(fixture);
  assert.deepEqual(report['account-delta'], [
    { name: 'Fishing', xpChange: 10_000 }, { name: 'Sailing', xpChange: null },
  ]);
  assert.ok(Math.abs(report['drop-500'].noDrop - 0.3675112548571586) < 1e-12);
  assert.equal(report['four-tick-dps'], 4);
  assert.equal(report['break-even-1000'], 1020);
  assert.deepEqual(report['hypothetical-batch'], { perBatchGp: '180', perHourGp: '64800' });
});

test('break-even handles integer boundaries, cap, exemptions and allowed price range', () => {
  for (const buy of [1, 49, 50, 1000, 245_000_000, 249_000_000]) {
    const price = breakEvenSale({ buy });
    assert.equal(price - exchangeTax(price), buy);
    assert.ok(price - 1 - exchangeTax(price - 1) < buy);
  }
  assert.equal(breakEvenSale({ buy: 0 }), 0);
  assert.equal(breakEvenSale({ buy: 1000, exempt: true }), 1000);
  assert.equal(breakEvenSale({ buy: 2_147_483_647 }), null);
});

test('drop and model input boundaries', () => {
  assert.deepEqual(dryStreak({ attempts: 0, denominator: 1 }), { noDrop: 1, atLeastOne: 0 });
  assert.deepEqual(dryStreak({ attempts: 1, denominator: 1 }), { noDrop: 0, atLeastOne: 1 });
  assert.throws(() => dryStreak({ attempts: 1, denominator: 0 }), RangeError);
  assert.throws(() => hourlyProfit({ inputs: [{ price: -1, quantity: 1 }], outputs: [], batches: 1 }), RangeError);
});
