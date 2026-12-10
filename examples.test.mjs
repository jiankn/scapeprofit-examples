import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import {
  attemptsForConfidence, batchesForTarget, breakEvenSale, damageInWindows,
  dryStreak, evaluateScenarios, exchangeTax, hourlyProfit, maxBuyForProfit,
  mixedDropOdds, observedDamage, xpEta,
} from './examples.mjs';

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

test('planning fixture has reproducible output', async () => {
  const fixture = JSON.parse(await readFile(new URL('./fixtures/planning.json', import.meta.url), 'utf8'));
  const report = evaluateScenarios(fixture);
  assert.equal(report['rarity-goal'], 1151);
  assert.deepEqual(report['phase-a'].map(window => window.attacks), [2, 2, 1]);
  assert.deepEqual(report['phase-b'].map(window => window.attacks), [2, 1, 1]);
  assert.equal(report['hourly-target'], '334');
  assert.equal(report['normal-sale'], 255_000_000);
  assert.equal(report['exempt-sale'], 250_000_000);
});

test('planning boundaries preserve exact goals and empty windows', () => {
  assert.equal(attemptsForConfidence({ denominator: 2, confidence: 0.875 }), 3);
  assert.equal(attemptsForConfidence({ denominator: 500, confidence: 1 }), null);
  assert.equal(attemptsForConfidence({ denominator: 1, confidence: 1 }), 1);
  assert.deepEqual(damageInWindows({
    windows: [0, 3, 4], ticks: 4, firstAttackTicks: 3, accuracy: 1, meanSuccessfulHit: 10,
  }), [
    { attacks: 0, expectedDamage: 0 }, { attacks: 0, expectedDamage: 0 },
    { attacks: 1, expectedDamage: 10 },
  ]);
  assert.equal(batchesForTarget({ targetGp: 1, inputs: [], outputs: [] }), null);
});

test('validation input gives the versioned report results', async () => {
  const fixture = JSON.parse(await readFile(new URL('./fixtures/validation.json', import.meta.url), 'utf8'));
  const report = evaluateScenarios(fixture);
  assert.deepEqual(report['skill-forecast'], { remainingXp: 60_000, projectedHours: 3 });
  assert.ok(Math.abs(report['two-reward-pools'].noDrop - 0.28125) < 1e-12);
  assert.ok(Math.abs(report['two-reward-pools'].atLeastOne - 0.71875) < 1e-12);
  assert.deepEqual(report['encounter-observed'], { totalDamage: 36, elapsedTicks: 20, damagePerSecond: 3 });
  assert.equal(report['purchase-ceiling'], 929);
  assert.deepEqual(report['recipe-quote-risk'].map(row => row.perHourGp), ['54000', '21600', '-8400']);
});

test('validation functions honor zero, excluded and infeasible cases', () => {
  assert.deepEqual(mixedDropOdds({ rollGroups: [{ attempts: 0, denominator: 1 }] }), { noDrop: 1, atLeastOne: 0 });
  assert.deepEqual(mixedDropOdds({ rollGroups: [{ attempts: 1, denominator: 1 }] }), { noDrop: 0, atLeastOne: 1 });
  assert.equal(maxBuyForProfit({ sell: 50, minimumProfit: 50 }), null);
  assert.equal(maxBuyForProfit({ sell: 50, minimumProfit: 50, exempt: true }), 0);
  assert.throws(() => observedDamage({ elapsedTicks: 3, damageEvents: [{ tick: 3, hit: 1 }] }), RangeError);
  assert.deepEqual(xpEta({
    currentXp: 10, targetXp: 20, observedXp: 0, observedMinutes: 5,
  }), { remainingXp: 10, projectedHours: null });
});
