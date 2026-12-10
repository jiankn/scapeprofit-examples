const MAX_PRICE = 2_147_483_647;
const TAX_CAP = 5_000_000;

function amount(value, name, max = Number.MAX_SAFE_INTEGER) {
  if (!Number.isSafeInteger(value) || value < 0 || value > max) {
    throw new RangeError(`${name} must be a non-negative integer up to ${max}`);
  }
  return value;
}

export function xpChanges({ before, after }) {
  const earlier = new Map();
  for (const skill of before.skills) {
    if (earlier.has(skill.name)) throw new RangeError(`Duplicate skill: ${skill.name}`);
    earlier.set(skill.name, skill);
  }
  const names = new Set();
  return after.skills.map(skill => {
    const { name, xp, rank } = skill;
    if (names.has(name)) throw new RangeError(`Duplicate skill: ${name}`);
    names.add(name);
    const previous = earlier.get(name);
    if (!previous || previous.rank <= 0 || rank <= 0) return { name, xpChange: null };
    const xpChange = amount(xp, 'Current XP') - amount(previous.xp, 'Previous XP');
    if (xpChange < 0) throw new RangeError(`Snapshots are out of order or XP declined for ${name}`);
    return { name, xpChange };
  });
}

export function xpEta({ currentXp, targetXp, observedXp, observedMinutes }) {
  const remainingXp = Math.max(0, amount(targetXp, 'Target XP') - amount(currentXp, 'Current XP'));
  amount(observedXp, 'Observed XP gained');
  if (!Number.isFinite(observedMinutes) || observedMinutes <= 0) {
    throw new RangeError('Observation length must be positive');
  }
  return {
    remainingXp,
    projectedHours: remainingXp === 0 ? 0 : observedXp ? (remainingXp / observedXp) * (observedMinutes / 60) : null,
  };
}

export function dryStreak({ attempts, denominator }) {
  amount(attempts, 'Attempts');
  amount(denominator, 'Drop denominator');
  if (denominator === 0) throw new RangeError('The drop denominator must be positive');
  if (attempts === 0) return { noDrop: 1, atLeastOne: 0 };
  const logOdds = attempts * Math.log1p(-1 / denominator);
  return { noDrop: Math.exp(logOdds), atLeastOne: -Math.expm1(logOdds) };
}

export function mixedDropOdds({ rollGroups }) {
  let logFailure = 0;
  for (const { attempts, denominator } of rollGroups) {
    amount(attempts, 'Attempts');
    amount(denominator, 'Drop denominator');
    if (denominator === 0) throw new RangeError('The drop denominator must be positive');
    if (attempts > 0) logFailure += attempts * Math.log1p(-1 / denominator);
  }
  return { noDrop: Math.exp(logFailure), atLeastOne: logFailure === 0 ? 0 : -Math.expm1(logFailure) };
}

export function attemptsForConfidence({ denominator, confidence }) {
  amount(denominator, 'Drop denominator');
  if (denominator === 0 || !Number.isFinite(confidence) || confidence < 0 || confidence > 1) {
    throw new RangeError('Use a positive denominator and confidence from 0 to 1');
  }
  if (confidence === 0) return 0;
  if (denominator === 1) return 1;
  if (confidence === 1) return null;
  const attempts = Math.ceil(Math.log1p(-confidence) / Math.log1p(-1 / denominator));
  return Number.isSafeInteger(attempts) ? attempts : null;
}

export function sustainedDps({ accuracy, meanSuccessfulHit, ticks }) {
  if (!Number.isFinite(accuracy) || accuracy < 0 || accuracy > 1 ||
      !Number.isFinite(meanSuccessfulHit) || meanSuccessfulHit < 0) {
    throw new RangeError('Use an accuracy between 0 and 1 and a non-negative mean hit');
  }
  amount(ticks, 'Attack interval');
  if (ticks === 0) throw new RangeError('The attack interval must be positive');
  return accuracy * meanSuccessfulHit / (ticks * 0.6);
}

export function damageInWindows({ windows, firstAttackTicks, ...setup }) {
  const { ticks } = setup;
  const expectedPerAttack = sustainedDps(setup) * (ticks * 0.6);
  amount(firstAttackTicks, 'First attack tick');
  return windows.map(availableTicks => {
    amount(availableTicks, 'Available ticks');
    const attacks = availableTicks <= firstAttackTicks
      ? 0
      : 1 + Math.floor((availableTicks - 1 - firstAttackTicks) / ticks);
    return { attacks, expectedDamage: attacks * expectedPerAttack };
  });
}

export function observedDamage({ elapsedTicks, damageEvents }) {
  amount(elapsedTicks, 'Elapsed ticks');
  if (elapsedTicks === 0) throw new RangeError('Elapsed ticks must be positive');
  const totalDamage = damageEvents.reduce((total, { tick, hit }) => {
    amount(tick, 'Event tick', elapsedTicks - 1);
    return amount(total + amount(hit, 'Hit'), 'Total damage');
  }, 0);
  return { totalDamage, elapsedTicks, damagePerSecond: totalDamage / (elapsedTicks * 0.6) };
}

export function exchangeTax(price, exempt = false) {
  amount(price, 'Price', MAX_PRICE);
  return exempt ? 0 : Math.min(TAX_CAP, Math.floor(price / 50));
}

export function breakEvenSale({ buy, exempt = false }) {
  amount(buy, 'Purchase price', MAX_PRICE);
  if (buy === 0 || exempt) return buy;
  const price = buy + Math.min(TAX_CAP, Math.floor((buy - 1) / 49));
  return price > MAX_PRICE ? null : price;
}

export function maxBuyForProfit({ sell, minimumProfit, exempt = false }) {
  amount(minimumProfit, 'Minimum profit');
  const netSales = sell - exchangeTax(sell, exempt);
  return netSales < minimumProfit ? null : netSales - minimumProfit;
}

export function hourlyProfit({ inputs, outputs, batches }) {
  amount(batches, 'Batches per hour');
  function batchValue(lines, deductTax) {
    return lines.reduce((total, entry) => {
      const { price, quantity, exempt = false } = entry;
      amount(price, 'Price', MAX_PRICE);
      amount(quantity, 'Quantity');
      const proceeds = deductTax ? price - exchangeTax(price, exempt) : price;
      return total + BigInt(quantity) * BigInt(proceeds);
    }, 0n);
  }
  const perBatch = batchValue(outputs, true) - batchValue(inputs, false);
  return { perBatchGp: String(perBatch), perHourGp: String(perBatch * BigInt(batches)) };
}

export function batchesForTarget({ inputs, outputs, targetGp }) {
  amount(targetGp, 'Target GP per hour');
  if (targetGp === 0) return '0';
  const profit = BigInt(hourlyProfit({ inputs, outputs, batches: 1 }).perBatchGp);
  if (profit <= 0n) return null;
  const target = BigInt(targetGp);
  return String((target + profit - 1n) / profit);
}

export function evaluateQuoteSets({ quoteSets, batches }) {
  amount(batches, 'Batches per hour');
  return quoteSets.map(({ label, inputs, outputs }) => ({ label, ...hourlyProfit({ inputs, outputs, batches }) }));
}

export function evaluateScenarios(scenarios) {
  const output = new Map();
  const models = new Map([
    ['account', xpChanges], ['dry', dryStreak], ['dps', sustainedDps],
    ['ge-tax', breakEvenSale], ['money-making', hourlyProfit],
    ['confidence', attemptsForConfidence], ['combat-windows', damageInWindows],
    ['profit-target', batchesForTarget],
    ['xp-eta', xpEta], ['mixed-drops', mixedDropOdds], ['observed-damage', observedDamage],
    ['max-buy', maxBuyForProfit], ['quote-sets', evaluateQuoteSets],
  ]);
  for (const { id, model, input } of scenarios) {
    if (typeof id !== 'string' || output.has(id)) throw new RangeError(`Invalid or duplicate ID: ${id}`);
    if (!models.has(model)) throw new RangeError(`Unknown model: ${model}`);
    output.set(id, models.get(model)(input));
  }
  return Object.fromEntries(output);
}
