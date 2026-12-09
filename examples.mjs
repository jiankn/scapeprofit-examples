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

export function dryStreak({ attempts, denominator }) {
  amount(attempts, 'Attempts');
  amount(denominator, 'Drop denominator');
  if (denominator === 0) throw new RangeError('The drop denominator must be positive');
  if (attempts === 0) return { noDrop: 1, atLeastOne: 0 };
  const logOdds = attempts * Math.log1p(-1 / denominator);
  return { noDrop: Math.exp(logOdds), atLeastOne: -Math.expm1(logOdds) };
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

export function evaluateScenarios(scenarios) {
  const output = new Map();
  const models = new Map([
    ['account', xpChanges], ['dry', dryStreak], ['dps', sustainedDps],
    ['ge-tax', breakEvenSale], ['money-making', hourlyProfit],
  ]);
  for (const { id, model, input } of scenarios) {
    if (typeof id !== 'string' || output.has(id)) throw new RangeError(`Invalid or duplicate ID: ${id}`);
    if (!models.has(model)) throw new RangeError(`Unknown model: ${model}`);
    output.set(id, models.get(model)(input));
  }
  return Object.fromEntries(output);
}
